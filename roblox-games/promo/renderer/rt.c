// Tiny ray tracer for blocky Roblox-style scenes.
// Scene file lines:
//   size W H SPP
//   cam ex ey ez  tx ty tz  fov
//   sun dx dy dz  r g b
//   sky r g b  r g b       (zenith, horizon)
//   fog density
//   box  cx cy cz hx hy hz yaw pitch roll  r g b  er eg eb  [spec]
//   cyl  cx cy cz radius halflen yaw pitch roll  r g b  er eg eb   (axis = local X)
//   sph  cx cy cz radius  r g b  er eg eb
// Output: binary PPM to stdout.
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { V r = {x, y, z}; return r; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V hm(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline V norm(V a) { float l = sqrtf(dot(a, a)); return l > 0 ? mul(a, 1 / l) : a; }

enum { BOX, CYL, SPH };
typedef struct {
  int type;
  V c, h;          // center, half extents (cyl: h.x = halflen, h.y = radius)
  V ax[3];         // local axes in world space
  V col, emit;
  float spec;
  V bmin, bmax;    // world AABB
} Obj;

static Obj *objs; static int nobj, cap;
static int W = 640, H = 360, SPP = 4;
static V eye, target; static float fov = 50;
static V sundir, suncol, skyZ, skyH; static float fogd = 0.0015f;

static unsigned int rs = 1234567;
#pragma omp threadprivate(rs)
static inline float rnd(void) { rs ^= rs << 13; rs ^= rs >> 17; rs ^= rs << 5; return (rs & 0xffffff) / 16777216.0f; }

static void axes(V *ax, float yaw, float pitch, float roll) {
  float cy = cosf(yaw), sy = sinf(yaw), cp = cosf(pitch), sp = sinf(pitch), cr = cosf(roll), sr = sinf(roll);
  // R = Ry(yaw) * Rx(pitch) * Rz(roll)
  float m[3][3] = {
    {cy * cr + sy * sp * sr, -cy * sr + sy * sp * cr, sy * cp},
    {cp * sr, cp * cr, -sp},
    {-sy * cr + cy * sp * sr, sy * sr + cy * sp * cr, cy * cp}};
  for (int i = 0; i < 3; i++) ax[i] = v(m[0][i], m[1][i], m[2][i]);
}

static void bounds(Obj *o) {
  V e;
  if (o->type == SPH) e = v(o->h.x, o->h.x, o->h.x);
  else {
    V hh = o->type == BOX ? o->h : v(o->h.x, o->h.y, o->h.y);
    e = v(fabsf(o->ax[0].x) * hh.x + fabsf(o->ax[1].x) * hh.y + fabsf(o->ax[2].x) * hh.z,
          fabsf(o->ax[0].y) * hh.x + fabsf(o->ax[1].y) * hh.y + fabsf(o->ax[2].y) * hh.z,
          fabsf(o->ax[0].z) * hh.x + fabsf(o->ax[1].z) * hh.y + fabsf(o->ax[2].z) * hh.z);
  }
  o->bmin = sub(o->c, e); o->bmax = add(o->c, e);
}

// ---------- BVH ----------
typedef struct { V mn, mx; int left, right, start, count; } Node;
static Node *nodes; static int nnodes; static int *idx;
static int build(int start, int count) {
  int ni = nnodes++;
  Node *n = &nodes[ni];
  V mn = v(1e30f, 1e30f, 1e30f), mx = v(-1e30f, -1e30f, -1e30f);
  for (int i = start; i < start + count; i++) {
    Obj *o = &objs[idx[i]];
    mn = v(fminf(mn.x, o->bmin.x), fminf(mn.y, o->bmin.y), fminf(mn.z, o->bmin.z));
    mx = v(fmaxf(mx.x, o->bmax.x), fmaxf(mx.y, o->bmax.y), fmaxf(mx.z, o->bmax.z));
  }
  n->mn = mn; n->mx = mx;
  if (count <= 3) { n->start = start; n->count = count; n->left = n->right = -1; return ni; }
  V ext = sub(mx, mn);
  int axis = ext.x > ext.y ? (ext.x > ext.z ? 0 : 2) : (ext.y > ext.z ? 1 : 2);
  // sort by centroid on axis (insertion-ish via qsort)
  int cmpaxis = axis;
  for (int i = start + 1; i < start + count; i++) {
    int k = idx[i]; float key = ((float *)&objs[k].c)[cmpaxis]; int j = i - 1;
    while (j >= start && ((float *)&objs[idx[j]].c)[cmpaxis] > key) { idx[j + 1] = idx[j]; j--; }
    idx[j + 1] = k;
  }
  int half = count / 2;
  int l = build(start, half);
  int r = build(start + half, count - half);
  nodes[ni].left = l; nodes[ni].right = r; nodes[ni].count = 0;
  return ni;
}

static inline int hitAABB(V mn, V mx, V o, V inv, float tmax) {
  float t1 = (mn.x - o.x) * inv.x, t2 = (mx.x - o.x) * inv.x;
  float tn = fminf(t1, t2), tf = fmaxf(t1, t2);
  t1 = (mn.y - o.y) * inv.y; t2 = (mx.y - o.y) * inv.y;
  tn = fmaxf(tn, fminf(t1, t2)); tf = fminf(tf, fmaxf(t1, t2));
  t1 = (mn.z - o.z) * inv.z; t2 = (mx.z - o.z) * inv.z;
  tn = fmaxf(tn, fminf(t1, t2)); tf = fminf(tf, fmaxf(t1, t2));
  return tf >= fmaxf(tn, 0) && tn < tmax;
}

static float intersect(Obj *ob, V ro, V rd, V *nOut) {
  if (ob->type == SPH) {
    V oc = sub(ro, ob->c); float b = dot(oc, rd), c = dot(oc, oc) - ob->h.x * ob->h.x, d = b * b - c;
    if (d < 0) return -1; d = sqrtf(d);
    float t = -b - d; if (t < 1e-3f) t = -b + d; if (t < 1e-3f) return -1;
    *nOut = norm(sub(add(ro, mul(rd, t)), ob->c)); return t;
  }
  V d = sub(ro, ob->c);
  V lo = v(dot(d, ob->ax[0]), dot(d, ob->ax[1]), dot(d, ob->ax[2]));
  V ld = v(dot(rd, ob->ax[0]), dot(rd, ob->ax[1]), dot(rd, ob->ax[2]));
  if (ob->type == BOX) {
    float tn = -1e30f, tf = 1e30f; int axn = 0; float sgn = 1;
    float *O = &lo.x, *D = &ld.x, *Hh = &ob->h.x;
    for (int i = 0; i < 3; i++) {
      if (fabsf(D[i]) < 1e-9f) { if (O[i] < -Hh[i] || O[i] > Hh[i]) return -1; continue; }
      float t1 = (-Hh[i] - O[i]) / D[i], t2 = (Hh[i] - O[i]) / D[i];
      float s = -1; if (t1 > t2) { float tt = t1; t1 = t2; t2 = tt; s = 1; }
      if (t1 > tn) { tn = t1; axn = i; sgn = s; }
      if (t2 < tf) tf = t2;
      if (tn > tf) return -1;
    }
    if (tn < 1e-3f) return -1;
    *nOut = mul(ob->ax[axn], sgn); return tn;
  }
  // cylinder along local x, radius h.y, half length h.x
  float r = ob->h.y, L = ob->h.x, best = -1; V bn = v(0, 0, 0);
  float a = ld.y * ld.y + ld.z * ld.z;
  if (a > 1e-9f) {
    float b = lo.y * ld.y + lo.z * ld.z, c = lo.y * lo.y + lo.z * lo.z - r * r, disc = b * b - a * c;
    if (disc >= 0) {
      float t = (-b - sqrtf(disc)) / a;
      if (t > 1e-3f) { float x = lo.x + ld.x * t; if (fabsf(x) <= L) { best = t; V p = v(0, lo.y + ld.y * t, lo.z + ld.z * t); bn = add(mul(ob->ax[1], p.y / r), mul(ob->ax[2], p.z / r)); } }
    }
  }
  if (fabsf(ld.x) > 1e-9f) {
    for (int s = -1; s <= 1; s += 2) {
      float t = (s * L - lo.x) / ld.x;
      if (t > 1e-3f && (best < 0 || t < best)) {
        float y = lo.y + ld.y * t, z = lo.z + ld.z * t;
        if (y * y + z * z <= r * r) { best = t; bn = mul(ob->ax[0], (float)s); }
      }
    }
  }
  if (best > 0) *nOut = bn;
  return best;
}

static int trace(V ro, V rd, float tmax, float *tOut, V *nOut, int anyHit) {
  V inv = v(1 / rd.x, 1 / rd.y, 1 / rd.z);
  int stack[128], sp = 0, hit = -1; float best = tmax; V bn;
  stack[sp++] = 0;
  while (sp) {
    Node *n = &nodes[stack[--sp]];
    if (!hitAABB(n->mn, n->mx, ro, inv, best)) continue;
    if (n->count) {
      for (int i = n->start; i < n->start + n->count; i++) {
        V nn; float t = intersect(&objs[idx[i]], ro, rd, &nn);
        if (t > 0 && t < best) { best = t; hit = idx[i]; bn = nn; if (anyHit) return hit; }
      }
    } else { stack[sp++] = n->left; stack[sp++] = n->right; }
  }
  if (hit >= 0) { *tOut = best; *nOut = bn; }
  return hit;
}

static V sky(V rd) {
  float t = fmaxf(rd.y, 0); t = powf(t, 0.55f);
  V c = add(mul(skyH, 1 - t), mul(skyZ, t));
  float s = dot(rd, sundir); if (s > 0.9985f) c = add(c, mul(suncol, 3)); else if (s > 0.97f) c = add(c, mul(suncol, (s - 0.97f) * 8));
  return c;
}

static V shade(V ro, V rd, int depth) {
  float t; V n; int h = trace(ro, rd, 1e9f, &t, &n, 0);
  if (h < 0) return sky(rd);
  Obj *o = &objs[h];
  if (dot(n, rd) > 0) n = mul(n, -1);
  V p = add(add(ro, mul(rd, t)), mul(n, 2e-3f));
  // soft sun shadow
  V jl = norm(add(sundir, v((rnd() - .5f) * .06f, (rnd() - .5f) * .06f, (rnd() - .5f) * .06f)));
  float ndl = fmaxf(dot(n, jl), 0), sh = 1; float tt; V nn;
  if (ndl > 0 && trace(p, jl, 1e9f, &tt, &nn, 1) >= 0) {
    // emissive (glowing) things don't cast shadows
    sh = 0;
  }
  // ambient occlusion, one cosine sample, short range
  V tz = n, tx = norm(cross(fabsf(n.y) < .9f ? v(0, 1, 0) : v(1, 0, 0), n)), ty = cross(n, tx);
  float r1 = rnd() * 6.2831853f, r2 = rnd(), sr = sqrtf(r2);
  V ad = norm(add(add(mul(tx, cosf(r1) * sr), mul(ty, sinf(r1) * sr)), mul(tz, sqrtf(1 - r2))));
  float ao = trace(p, ad, 7.0f, &tt, &nn, 1) >= 0 ? 0.35f : 1.0f;
  V skyAmb = add(mul(skyZ, 0.55f + 0.45f * n.y), mul(v(0.35f, 0.3f, 0.25f), 0.25f * (1 - n.y)));
  V lit = add(mul(hm(suncol, v(ndl * sh, ndl * sh, ndl * sh)), 1.0f), mul(skyAmb, 1.25f * ao));
  V c = add(hm(o->col, lit), o->emit);
  // specular / reflection for shiny things
  if (o->spec > 0 && depth < 1) {
    V rr = sub(rd, mul(n, 2 * dot(rd, n)));
    float fres = o->spec * (0.3f + 0.7f * powf(1 - fabsf(dot(rd, n)), 4));
    c = add(mul(c, 1 - fres), mul(shade(p, rr, depth + 1), fres));
  }
  float hl = powf(fmaxf(dot(norm(sub(jl, rd)), n), 0), 60) * sh * 0.25f;
  c = add(c, mul(suncol, hl));
  float f = 1 - expf(-t * fogd);
  V fogc = sky(v(rd.x, fmaxf(rd.y, 0.02f), rd.z));
  return add(mul(c, 1 - f), mul(fogc, f));
}

int main(void) {
  char kw[16];
  cap = 1024; objs = malloc(sizeof(Obj) * cap);
  while (scanf("%15s", kw) == 1) {
    if (!strcmp(kw, "size")) scanf("%d %d %d", &W, &H, &SPP);
    else if (!strcmp(kw, "cam")) scanf("%f %f %f %f %f %f %f", &eye.x, &eye.y, &eye.z, &target.x, &target.y, &target.z, &fov);
    else if (!strcmp(kw, "sun")) { scanf("%f %f %f %f %f %f", &sundir.x, &sundir.y, &sundir.z, &suncol.x, &suncol.y, &suncol.z); sundir = norm(sundir); }
    else if (!strcmp(kw, "sky")) scanf("%f %f %f %f %f %f", &skyZ.x, &skyZ.y, &skyZ.z, &skyH.x, &skyH.y, &skyH.z);
    else if (!strcmp(kw, "fog")) scanf("%f", &fogd);
    else {
      if (nobj == cap) { cap *= 2; objs = realloc(objs, sizeof(Obj) * cap); }
      Obj *o = &objs[nobj]; memset(o, 0, sizeof(Obj));
      float yaw = 0, pitch = 0, roll = 0;
      if (!strcmp(kw, "box")) {
        o->type = BOX;
        scanf("%f %f %f %f %f %f %f %f %f %f %f %f %f %f %f %f", &o->c.x, &o->c.y, &o->c.z, &o->h.x, &o->h.y, &o->h.z, &yaw, &pitch, &roll,
              &o->col.x, &o->col.y, &o->col.z, &o->emit.x, &o->emit.y, &o->emit.z, &o->spec);
      } else if (!strcmp(kw, "cyl")) {
        o->type = CYL;
        scanf("%f %f %f %f %f %f %f %f %f %f %f %f %f %f %f", &o->c.x, &o->c.y, &o->c.z, &o->h.y, &o->h.x, &yaw, &pitch, &roll,
              &o->col.x, &o->col.y, &o->col.z, &o->emit.x, &o->emit.y, &o->emit.z, &o->spec);
      } else if (!strcmp(kw, "sph")) {
        o->type = SPH;
        scanf("%f %f %f %f %f %f %f %f %f %f %f", &o->c.x, &o->c.y, &o->c.z, &o->h.x, &o->col.x, &o->col.y, &o->col.z, &o->emit.x, &o->emit.y, &o->emit.z, &o->spec);
      } else { fprintf(stderr, "bad keyword %s\n", kw); return 1; }
      axes(o->ax, yaw, pitch, roll);
      bounds(o);
      nobj++;
    }
  }
  idx = malloc(sizeof(int) * nobj); for (int i = 0; i < nobj; i++) idx[i] = i;
  nodes = malloc(sizeof(Node) * nobj * 2 + 16);
  build(0, nobj);
  V fw = norm(sub(target, eye)), rt = norm(cross(fw, v(0, 1, 0))), up = cross(rt, fw);
  float th = tanf(fov * 3.14159265f / 360);
  unsigned char *img = malloc(W * H * 3);
  #pragma omp parallel for schedule(dynamic, 4)
  for (int y = 0; y < H; y++) {
    rs = 1234567 + y * 7919;
    for (int x = 0; x < W; x++) {
      V acc = v(0, 0, 0);
      for (int s = 0; s < SPP; s++) {
        float u = ((x + rnd()) / W * 2 - 1) * th * W / H, vv = (1 - (y + rnd()) / H * 2) * th;
        V rd = norm(add(add(fw, mul(rt, u)), mul(up, vv)));
        acc = add(acc, shade(eye, rd, 0));
      }
      acc = mul(acc, 1.0f / SPP);
      // gentle filmic curve + gamma
      float *c = &acc.x;
      for (int k = 0; k < 3; k++) {
        float q = c[k]; q = q / (1 + q * 0.18f); q = powf(fmaxf(q, 0), 1 / 2.2f) * 1.08f;
        img[(y * W + x) * 3 + k] = (unsigned char)(fminf(q, 1) * 255 + .5f);
      }
    }
  }
  printf("P6\n%d %d\n255\n", W, H); fwrite(img, 1, W * H * 3, stdout);
  return 0;
}
