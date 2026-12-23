// A small path tracer for toy-like 3D art: soft light, rounded edges, glow. gcc -O3 -march=native -ffast-math -fopenmp pt.c -o pt -lm
// pt scene.txt out.bin   (out: W*H*3 floats, linear light, already cleaned of noise, then W*H distances)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
typedef struct { float x, y, z; } V;
static inline V v(float x, float y, float z) { return (V){x, y, z}; }
static inline V add(V a, V b) { return v(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline V sub(V a, V b) { return v(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline V mul(V a, float s) { return v(a.x * s, a.y * s, a.z * s); }
static inline V hm(V a, V b) { return v(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(V a, V b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline V cross(V a, V b) { return v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x); }
static inline V norm(V a) { return mul(a, 1 / sqrtf(dot(a, a) + 1e-20f)); }
static inline float mx(float a, float b) { return a > b ? a : b; }
static inline float mn(float a, float b) { return a < b ? a : b; }
enum { BOX, CYL, ELL, CONE, TOR, COR, HALF };
typedef struct { int t; V c, a[3], h; float r; V col, em; float rough, metal; V lo, hi; } O;
static O *ob; static int n, cap, *ix; typedef struct { V lo, hi; int l, r, s, c; } N; static N *nd; static int nn;
static int W = 640, H = 360, SPP = 32; static V eye, tgt, sund = {0, 1, 0}, sunc, zen, hor, fogc; static float fov = 45, ap = 0, foc = 0, sunr = .03f, fogd = 0, fogs = 0; static V lp[64], lc[64]; static float lr[64]; static int nl;
static unsigned rs = 1;
#pragma omp threadprivate(rs)
static inline float rn(void) { rs ^= rs << 13; rs ^= rs >> 17; rs ^= rs << 5; return (rs >> 8) / 16777216.f; }
static float sdf(const O *o, V p) {
  V h = o->h; float r = o->r;
  switch (o->t) {
    case BOX: { V q = v(fabsf(p.x) - h.x + r, fabsf(p.y) - h.y + r, fabsf(p.z) - h.z + r); V m = v(mx(q.x, 0), mx(q.y, 0), mx(q.z, 0)); return sqrtf(dot(m, m)) + mn(mx(q.x, mx(q.y, q.z)), 0) - r; }
    case CYL: { float k = h.x / h.z, s = mn(1, 1 / k), dx = (sqrtf(p.x * p.x + p.z * p.z * k * k) - h.x) * s + r, dy = fabsf(p.y) - h.y + r; float a = mx(dx, 0), b = mx(dy, 0); return sqrtf(a * a + b * b) + mn(mx(dx, dy), 0) - r; }
    case CONE: { float k = h.x / h.z, s = mn(1, 1 / k), q = sqrtf(p.x * p.x + p.z * p.z * k * k), l = sqrtf(4 * h.y * h.y + h.x * h.x), d = ((q - h.x) * 2 * h.y + (p.y + h.y) * h.x) / l + r; float a = mx(d * s, 0), b = mx(-h.y - p.y + r, 0); return sqrtf(a * a + b * b) + mn(mx(d * s, -h.y - p.y + r), 0) - r; }
    case TOR: { float k = h.x / h.y, s = mn(1, 1 / k), q = sqrtf(p.x * p.x + p.y * p.y * k * k) - (h.x - r); return sqrtf(q * q * s * s + p.z * p.z) - r; }
    case COR: { V q = v(p.x / h.x, p.y / h.y, p.z / h.z); float m = mn(h.x, mn(h.y, h.z)); return mx(mx(mx(q.x, q.z * -1), -q.y) - 1, mx((q.y - q.x) * .5f, (q.y + q.z) * .5f)) * m; }
  } return 1e9f;
}
static int slab(V lo, V hi, V o, V iv, float tm, float *te) { float a = (lo.x - o.x) * iv.x, b = (hi.x - o.x) * iv.x, t0 = mn(a, b), t1 = mx(a, b); a = (lo.y - o.y) * iv.y; b = (hi.y - o.y) * iv.y; t0 = mx(t0, mn(a, b)); t1 = mn(t1, mx(a, b)); a = (lo.z - o.z) * iv.z; b = (hi.z - o.z) * iv.z; t0 = mx(t0, mn(a, b)); t1 = mn(t1, mx(a, b)); *te = t0; return t1 >= mx(t0, 0) && t0 < tm; }
static float hit(const O *o, V ro, V rd, float tm, V *nr) {
  V q = sub(ro, o->c), p = v(dot(q, o->a[0]), dot(q, o->a[1]), dot(q, o->a[2])), d = v(dot(rd, o->a[0]), dot(rd, o->a[1]), dot(rd, o->a[2])), h = o->h, m; float t;
  if (o->t == ELL || o->t == HALF) {
    V e = o->t == HALF ? v(h.x, h.y * 2, h.z) : h; if (o->t == HALF) p.y += h.y; V a = v(p.x / e.x, p.y / e.y, p.z / e.z), b = v(d.x / e.x, d.y / e.y, d.z / e.z); float A = dot(b, b), B = dot(a, b), C = dot(a, a) - 1, D = B * B - A * C; if (D < 0) return -1; D = sqrtf(D);
    for (int i = 0; i < 2; i++) { t = (-B + (i ? D : -D)) / A; if (t > 1e-3f && (o->t == ELL || p.y + d.y * t >= 0)) break; t = -1; }
    if (o->t == HALF && fabsf(d.y) > 1e-6f) { float u = -p.y / d.y; V z = add(a, mul(b, u)); if (u > 1e-3f && dot(z, z) < 1 && (t < 0 || u < t)) { if (u >= tm) return -1; *nr = mul(o->a[1], -1); return u; } }
    if (t < 0 || t >= tm) return -1; m = add(a, mul(b, t)); m = norm(v(m.x / e.x, m.y / e.y, m.z / e.z));
  } else {
    V iv = v(1 / (fabsf(d.x) < 1e-8f ? 1e-8f : d.x), 1 / (fabsf(d.y) < 1e-8f ? 1e-8f : d.y), 1 / (fabsf(d.z) < 1e-8f ? 1e-8f : d.z)); float te; V b = o->t == TOR ? v(h.x, h.y, o->r) : h; if (!slab(mul(b, -1), b, p, iv, tm, &te)) return -1; t = mx(te, 1e-3f); int ok = 0; float eps = 2e-4f * (1 + t * .5f);
    if (o->t == BOX && te > 1e-3f) { V z = add(p, mul(d, te)); float ex = h.x - fabsf(z.x), ey = h.y - fabsf(z.y), ez = h.z - fabsf(z.z), r = o->r; if ((ex > r) + (ey > r) + (ez > r) >= 2) { m = ex < ey && ex < ez ? v(copysignf(1, z.x), 0, 0) : ey < ez ? v(0, copysignf(1, z.y), 0) : v(0, 0, copysignf(1, z.z)); if (te >= tm) return -1; *nr = add(add(mul(o->a[0], m.x), mul(o->a[1], m.y)), mul(o->a[2], m.z)); return te; } }
    for (int i = 0; i < 70; i++) { V z = add(p, mul(d, t)); float s = sdf(o, z); if (s < eps) { ok = 1; break; } t += s; if (t >= tm) return -1; if (fabsf(z.x) > b.x + s + 1 && i > 3 && 0) return -1; V y = v(fabsf(z.x) - b.x, fabsf(z.y) - b.y, fabsf(z.z) - b.z); if (i > 1 && ((y.x > .01f && z.x * d.x > 0) || (y.y > .01f && z.y * d.y > 0) || (y.z > .01f && z.z * d.z > 0))) return -1; }
    if (!ok) return -1; V z = add(p, mul(d, t)); float e = 1e-3f * mx(1, t * .02f); m = norm(v(sdf(o, v(z.x + e, z.y, z.z)) - sdf(o, v(z.x - e, z.y, z.z)), sdf(o, v(z.x, z.y + e, z.z)) - sdf(o, v(z.x, z.y - e, z.z)), sdf(o, v(z.x, z.y, z.z + e)) - sdf(o, v(z.x, z.y, z.z - e)))); if (dot(m, d) > 0.2f) return -1;
  }
  *nr = add(add(mul(o->a[0], m.x), mul(o->a[1], m.y)), mul(o->a[2], m.z)); return t;
}
static int ax; static int cmp(const void *a, const void *b) { float p = (&ob[*(int *)a].c.x)[ax], q = (&ob[*(int *)b].c.x)[ax]; return p < q ? -1 : p > q; }
static int build(int s, int c) { int k = nn++; V lo = v(1e30f, 1e30f, 1e30f), hi = mul(lo, -1); for (int i = s; i < s + c; i++) { O *o = &ob[ix[i]]; lo = v(mn(lo.x, o->lo.x), mn(lo.y, o->lo.y), mn(lo.z, o->lo.z)); hi = v(mx(hi.x, o->hi.x), mx(hi.y, o->hi.y), mx(hi.z, o->hi.z)); } nd[k].lo = lo; nd[k].hi = hi; nd[k].s = s; nd[k].c = c; if (c <= 2) return k; V e = sub(hi, lo); ax = e.x > e.y ? (e.x > e.z ? 0 : 2) : (e.y > e.z ? 1 : 2); qsort(ix + s, c, sizeof(int), cmp); int l = build(s, c / 2), r = build(s + c / 2, c - c / 2); nd[k].l = l; nd[k].r = r; nd[k].c = 0; return k; }
static int trace(V ro, V rd, float *tt, V *nr, int any) {
  V iv = v(1 / (fabsf(rd.x) < 1e-8f ? 1e-8f : rd.x), 1 / (fabsf(rd.y) < 1e-8f ? 1e-8f : rd.y), 1 / (fabsf(rd.z) < 1e-8f ? 1e-8f : rd.z)); int st[64], sp = 0, best = -1; float te, t = *tt; if (!slab(nd[0].lo, nd[0].hi, ro, iv, t, &te)) return -1; st[sp++] = 0;
  while (sp) { N *k = &nd[st[--sp]]; if (k->c) { for (int i = k->s; i < k->s + k->c; i++) { O *o = &ob[ix[i]]; if (!slab(o->lo, o->hi, ro, iv, t, &te)) continue; V m; float q = hit(o, ro, rd, t, &m); if (q > 0 && q < t) { if (any && o->em.x + o->em.y + o->em.z > .01f) continue; t = q; best = ix[i]; *nr = m; if (any) return best; } } }
    else { float a, b; int A = slab(nd[k->l].lo, nd[k->l].hi, ro, iv, t, &a), B = slab(nd[k->r].lo, nd[k->r].hi, ro, iv, t, &b); if (A && B) { if (a < b) { st[sp++] = k->r; st[sp++] = k->l; } else { st[sp++] = k->l; st[sp++] = k->r; } } else if (A) st[sp++] = k->l; else if (B) st[sp++] = k->r; } }
  *tt = t; return best;
}
static V sky(V d) { float k = mx(0, mn(1, d.y * 1.5f + .08f)); k = sqrtf(k); return add(mul(hor, 1 - k), mul(zen, k)); }
static V onb(V m, float a, float b, float c) { V t = fabsf(m.y) > .9f ? v(1, 0, 0) : v(0, 1, 0), u = norm(cross(t, m)), w = cross(m, u); return norm(add(add(mul(u, a), mul(w, b)), mul(m, c))); }
static V cosd(V m) { float a = 6.2832f * rn(), r = rn(), s = sqrtf(r); return onb(m, s * cosf(a), s * sinf(a), sqrtf(1 - r)); }
static V path(V ro, V rd, V *alb, V *nrm, float *dep) {
  V L = v(0, 0, 0), T = v(1, 1, 1); int spec = 1;
  for (int b = 0; b < 5; b++) {
    float t = 1e9f; V m; int i = trace(ro, rd, &t, &m, 0);
    if (i < 0) { V s = sky(rd); if (b == 0) { *alb = v(1, 1, 1); *nrm = v(0, 0, 0); *dep = 1e4f; } return add(L, hm(T, s)); }
    O *o = &ob[i]; V p = add(ro, mul(rd, t)); if (dot(m, rd) > 0) m = mul(m, -1);
    if (b == 0) { *alb = o->em.x + o->em.y + o->em.z > .01f ? v(1, 1, 1) : o->col; *nrm = m; *dep = t; if (fogd > 0) { float f = 1 - expf(-mx(0, t - fogs) * fogd); L = mul(fogc, f); T = mul(T, 1 - f); } }
    if (o->em.x + o->em.y + o->em.z > .01f) { V e = hm(T, o->em); if (b && !spec) { float q = mx(e.x, mx(e.y, e.z)); if (q > 3) e = mul(e, 3 / q); } return add(L, e); }
    p = add(p, mul(m, 2e-3f)); float c = -dot(rd, m), F = .04f + .96f * powf(1 - c, 5) * (1 - o->rough * .8f); if (o->metal > 0) F = mx(F, o->metal);
    if (rn() < F) { V r = sub(rd, mul(m, 2 * dot(rd, m))); float g = o->rough * o->rough; V j = cosd(r); rd = norm(add(mul(r, 1 - g), mul(j, g))); if (dot(rd, m) < 0) rd = sub(rd, mul(m, 2 * dot(rd, m))); if (o->metal > 0) T = hm(T, o->col); ro = p; spec = 1; continue; }
    T = hm(T, o->col); V s = onb(sund, sunr * (rn() * 2 - 1), sunr * (rn() * 2 - 1), 1); float k = dot(s, m); V q; float f = 1e9f; if (k > 0 && trace(p, s, &f, &q, 1) < 0) L = add(L, mul(hm(T, sunc), k));
    for (int z = 0; z < nl; z++) { V w = sub(add(lp[z], mul(cosd(v(0, 1, 0)), lr[z] * (rn() * 2 - 1))), p); float d2 = dot(w, w), d = sqrtf(d2); w = mul(w, 1 / d); k = dot(w, m); if (k <= 0 || d2 > 1600 * (lc[z].x + lc[z].y + lc[z].z)) continue; f = d - lr[z]; if (f <= 0 || trace(p, w, &f, &q, 1) < 0) L = add(L, mul(hm(T, lc[z]), k / (1 + d2))); }
    float pr = mx(T.x, mx(T.y, T.z)); if (b > 1) { if (rn() > pr) return L; T = mul(T, 1 / pr); } rd = cosd(m); ro = p; spec = 0;
  } return L;
}
int main(int ac, char **av) {
  FILE *f = fopen(av[1], "r"); char w[32]; cap = 1 << 16; ob = malloc(cap * sizeof(O));
  while (fscanf(f, "%31s", w) == 1) {
    if (!strcmp(w, "size")) fscanf(f, "%d %d %d", &W, &H, &SPP); else if (!strcmp(w, "cam")) fscanf(f, "%f %f %f %f %f %f %f", &eye.x, &eye.y, &eye.z, &tgt.x, &tgt.y, &tgt.z, &fov); else if (!strcmp(w, "lens")) fscanf(f, "%f %f", &ap, &foc);
    else if (!strcmp(w, "sun")) { fscanf(f, "%f %f %f %f %f %f %f", &sund.x, &sund.y, &sund.z, &sunc.x, &sunc.y, &sunc.z, &sunr); sund = norm(sund); } else if (!strcmp(w, "sky")) fscanf(f, "%f %f %f %f %f %f", &zen.x, &zen.y, &zen.z, &hor.x, &hor.y, &hor.z); else if (!strcmp(w, "fog")) fscanf(f, "%f %f %f %f %f", &fogd, &fogs, &fogc.x, &fogc.y, &fogc.z);
    else if (!strcmp(w, "light")) { fscanf(f, "%f %f %f %f %f %f %f", &lp[nl].x, &lp[nl].y, &lp[nl].z, &lc[nl].x, &lc[nl].y, &lc[nl].z, &lr[nl]); nl++; }
    else if (!strcmp(w, "o")) { if (n == cap) ob = realloc(ob, (cap *= 2) * sizeof(O)); O *o = &ob[n++]; float *q = &o->c.x; fscanf(f, "%d", &o->t); for (int i = 0; i < 3; i++) fscanf(f, "%f", q + i); for (int r = 0; r < 3; r++) for (int c = 0; c < 3; c++) fscanf(f, "%f", (&o->a[c].x) + r); fscanf(f, "%f %f %f %f %f %f %f %f %f %f %f %f", &o->h.x, &o->h.y, &o->h.z, &o->r, &o->col.x, &o->col.y, &o->col.z, &o->em.x, &o->em.y, &o->em.z, &o->rough, &o->metal);
      V h = o->t == TOR ? v(o->h.x, o->h.y, o->r) : o->h, e = v(fabsf(o->a[0].x) * h.x + fabsf(o->a[1].x) * h.y + fabsf(o->a[2].x) * h.z + .01f, fabsf(o->a[0].y) * h.x + fabsf(o->a[1].y) * h.y + fabsf(o->a[2].y) * h.z + .01f, fabsf(o->a[0].z) * h.x + fabsf(o->a[1].z) * h.y + fabsf(o->a[2].z) * h.z + .01f); o->lo = sub(o->c, e); o->hi = add(o->c, e); }
  } fclose(f); ix = malloc(n * sizeof(int)); for (int i = 0; i < n; i++) ix[i] = i; nd = malloc(2 * n * sizeof(N)); build(0, n);
  V fw = norm(sub(tgt, eye)), rt = norm(cross(fw, v(0, 1, 0))), up = cross(rt, fw); float s = tanf(fov * .00872665f), as = (float)W / H; int P = W * H; V *C = calloc(P, sizeof(V)), *A = calloc(P, sizeof(V)), *M = calloc(P, sizeof(V)), *Q = malloc(P * sizeof(V)); float *D = calloc(P, sizeof(float));
#pragma omp parallel for schedule(dynamic, 2)
  for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { rs = (y * 1973 + x * 9277 + 26699) | 1; for (int k = 0; k < 6; k++) rn(); int i = y * W + x;
    for (int k = 0; k < SPP; k++) { float u = ((x + rn()) / W * 2 - 1) * s * as, z = (1 - (y + rn()) / H * 2) * s; V d = norm(add(fw, add(mul(rt, u), mul(up, z)))), o = eye; if (ap > 0) { float a = 6.2832f * rn(), r = ap * sqrtf(rn()), g = foc / dot(d, fw); V q = add(eye, mul(d, g)); o = add(eye, add(mul(rt, r * cosf(a)), mul(up, r * sinf(a)))); d = norm(sub(q, o)); }
      V al, no; float de; V c = path(o, d, &al, &no, &de); float l = mx(c.x, mx(c.y, c.z)); if (!(l < 1e6f)) c = v(0, 0, 0); else if (l > 12) c = mul(c, 12 / l); C[i] = add(C[i], c); A[i] = add(A[i], al); M[i] = add(M[i], no); D[i] += mn(de, 2000); } float r = 1.f / SPP; C[i] = mul(C[i], r); A[i] = mul(A[i], r); M[i] = mul(M[i], r); D[i] *= r; }
  // clean the noise: smooth the light, not the colours or edges
#define DV(i) v(C[i].x / (A[i].x + .02f), C[i].y / (A[i].y + .02f), C[i].z / (A[i].z + .02f))
  for (int i = 0; i < P; i++) C[i] = DV(i); static const float kr[3] = {.375f, .25f, .0625f};
  for (int it = 0; it < 5; it++) { int st = 1 << it; float sc = 1.2f / sqrtf(SPP / 32.f) / (1 << it);
#pragma omp parallel for schedule(dynamic, 8)
    for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) { int i = y * W + x; V S = v(0, 0, 0); float ws = 0, li = C[i].x + C[i].y + C[i].z;
      for (int b = -2; b <= 2; b++) for (int a = -2; a <= 2; a++) { int X = x + a * st, Y = y + b * st; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; int j = Y * W + X; V dn = sub(M[i], M[j]), da = sub(A[i], A[j]); float dl = (C[j].x + C[j].y + C[j].z - li) / (li + .3f), dz = (D[i] - D[j]) / (.02f * D[i] * st * .5f + .05f), k = kr[abs(a)] * kr[abs(b)] * expf(-dot(dn, dn) * 24 - dot(da, da) * 90 - dl * dl / (sc * sc) * .35f - mn(dz * dz, 60)); S = add(S, mul(C[j], k)); ws += k; }
      Q[i] = mul(S, 1 / ws); } V *t = C; C = Q; Q = t; }
  for (int i = 0; i < P; i++) C[i] = v(C[i].x * (A[i].x + .02f), C[i].y * (A[i].y + .02f), C[i].z * (A[i].z + .02f));
  f = fopen(av[2], "wb"); fwrite(C, sizeof(V), P, f); fwrite(D, sizeof(float), P, f); fclose(f); return 0;
}
