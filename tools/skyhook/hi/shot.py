"""Pictures of the sculpted models.  python3 shot.py out.jpg NAME NAME ...   (NAME = a model, all its joints put together)"""
import sys, math, bpy, numpy as np; sys.path.insert(0, __file__.rsplit('/', 1)[0])
import build
def scene(names, out, w=1600, h=760, cols=None, gap=1.7, dist=None, smp=24):
    bpy.ops.wm.read_factory_settings(use_empty=True); S = bpy.context.scene; S.render.engine = 'CYCLES'; S.cycles.samples = smp; S.cycles.use_denoising = False; S.render.resolution_x, S.render.resolution_y = w, h; S.view_settings.view_transform = 'Standard'; cols = cols or len(names); mats = {}
    def mat(c, glow):
        if (c, glow) in mats: return mats[c, glow]
        m = bpy.data.materials.new(c); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]; q = [int(c[i:i + 2], 16) / 255 for i in (1, 3, 5)]; q = [x / 12.92 if x < .04 else ((x + .055) / 1.055) ** 2.4 for x in q] + [1]; b.inputs["Base Color"].default_value = q; b.inputs["Roughness"].default_value = .45
        if glow: b.inputs["Emission Color"].default_value = q; b.inputs["Emission Strength"].default_value = 2.5
        mats[c, glow] = m; return m
    top = 0
    for i, n in enumerate(names):
        ox, oz = (i % cols - (cols - 1) / 2) * gap, (i // cols) * gap * 1.25
        for key, at, r, mir in build.assemble(n):
            V, N, C, F = build.G[key].join(); R = build.rot(*r); V = V @ R.T + np.array(at); top = max(top, V[:, 1].max()); me = bpy.data.meshes.new(key); me.from_pydata([(v[0] + ox, -v[2] + oz, v[1]) for v in V], [], F.tolist()); u = list(dict.fromkeys(C)); [me.materials.append(mat(c, 'glow' in key or 'GLOW' in key or 'core' in key)) for c in u]; idx = {c: j for j, c in enumerate(u)}
            for p in me.polygons: p.material_index = idx[C[p.vertices[0]]]; p.use_smooth = True
            me.normals_split_custom_set_from_vertices([(v[0], -v[2], v[1]) for v in N @ R.T]); o = bpy.data.objects.new(key, me); S.collection.objects.link(o)
    rows = (len(names) - 1) // cols; W2 = bpy.data.worlds.new("w"); S.world = W2; W2.use_nodes = True; W2.node_tree.nodes["Background"].inputs[0].default_value = (.55, .5, .7, 1); W2.node_tree.nodes["Background"].inputs[1].default_value = .8
    l = bpy.data.lights.new("s", 'SUN'); l.energy = 3.2; l.color = (1, .85, .7); l.angle = .1; o = bpy.data.objects.new("s", l); o.rotation_euler = (.8, .15, .6); S.collection.objects.link(o)
    bpy.ops.mesh.primitive_plane_add(size=80); bpy.context.object.data.materials.append(mat("#8a7f9c", False)); c = bpy.data.cameras.new("c"); c.lens = 70; o = bpy.data.objects.new("c", c); S.collection.objects.link(o); d = dist or max(cols * gap * 1.95, top * 3.2) + rows * 1.5; o.location = (-d * .22, -d, top * .75 + d * .16 + rows * .7); from mathutils import Vector; o.rotation_euler = (Vector((0, rows * gap * .5, top * .47)) - o.location).to_track_quat('-Z', 'Y').to_euler(); S.camera = o
    S.render.image_settings.file_format = 'JPEG'; S.render.filepath = out; bpy.ops.render.render(write_still=True)
if __name__ == "__main__": scene([a for a in sys.argv[2:] if "=" not in a], sys.argv[1], **{k: float(v) if "." in v else int(v) for k, v in (a.split("=") for a in sys.argv[2:] if "=" in a)})
