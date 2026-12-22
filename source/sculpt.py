"""Sculpting and baking for the creatures: signed-distance shapes meshed and thinned in Blender, then colour and
fine detail baked into each mesh's texture and tangent-space normal map. Feet, +y up, +z front."""
import numpy as np, bpy
from PIL import Image
from scipy import ndimage
from skimage.measure import marching_cubes

def unit(v): return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-12)

# ---------- noise ----------
_R = np.random.default_rng(11).random(1 << 16).astype(np.float32)
def _h(i, j, k, s=0): return _R[((i * 73856093) ^ (j * 19349663) ^ (k * 83492791) ^ (s * 2654435)) & 0xffff]
def noise(p, f, seed=0):
    q = p * np.array(f, np.float32); i = np.floor(q).astype(np.int64); t = q - i; t = t * t * (3 - 2 * t); x, y, z = i.T
    tx, ty, tz = t.T; out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                out = out + _h(x + dx, y + dy, z + dz, seed) * (tx if dx else 1 - tx) * (ty if dy else 1 - ty) * (tz if dz else 1 - tz)
    return out
def cells(p, f, seed=0):
    """Distance to the nearest scattered point (0..~1), and that cell's random number."""
    q = p * f; i = np.floor(q).astype(np.int64); best = np.full(len(p), 9.); val = np.zeros(len(p))
    for dx in (-1, 0, 1):
        for dy in (-1, 0, 1):
            for dz in (-1, 0, 1):
                c = i + (dx, dy, dz); x, y, z = c.T
                pt = c + np.stack([_h(x, y, z, seed + 1), _h(x, y, z, seed + 2), _h(x, y, z, seed + 3)], 1)
                d = np.linalg.norm(q - pt, axis=1); m = d < best; best[m] = d[m]; val[m] = _h(x, y, z, seed + 4)[m]
    return best, val

# ---------- shapes ----------
class Shape:
    """A list of rounded cones and ellipsoids joined smoothly, or cut away, in order."""
    def __init__(s): s.ops = []
    def cone(s, a, b, ra, rb, k=.05, cut=False, flat=None):
        a, b = np.array(a, float), np.array(b, float); r = max(ra, rb); lo = np.minimum(a, b) - r; hi = np.maximum(a, b) + r
        def f(p):
            q = p
            fl = 1.
            if flat: q = a + (p - a) * np.array(flat[0]); fl = 1 / max(flat[0])
            ba = b - a; h = np.clip((q - a) @ ba / max(ba @ ba, 1e-9), 0, 1)
            return (np.linalg.norm(q - a - h[:, None] * ba, axis=1) - (ra + (rb - ra) * h)) * fl
        s.ops.append((f, lo, hi, k, cut)); return s
    def ball(s, c, r, k=.05, cut=False, axes=None):
        c = np.array(c, float); r = np.array(r if np.ndim(r) else (r, r, r), float); M = np.eye(3) if axes is None else np.array(axes, float)
        def f(p):
            q = (p - c) @ M.T; k0 = np.linalg.norm(q / r, axis=1); k1 = np.linalg.norm(q / (r * r), axis=1)
            return k0 * (k0 - 1) / np.maximum(k1, 1e-9)
        s.ops.append((f, c - r.max(), c + r.max(), k, cut)); return s
    def __call__(s, p, cull=True):
        d = np.full(len(p), 9.)
        for f, lo, hi, k, cut in s.ops:
            m = np.all((p > lo - k - .12) & (p < hi + k + .12), axis=1) if cull else slice(None)
            if cull and not m.any(): continue
            e = f(p[m]); c = d[m]
            if cut:
                h = np.clip(.5 - .5 * (c + e) / k, 0, 1); d[m] = c * (1 - h) - e * h + k * h * (1 - h)
            else:
                h = np.clip(.5 + .5 * (c - e) / k, 0, 1); d[m] = c * (1 - h) + e * h - k * h * (1 - h)
        return d
    def bounds(s):
        a = [o for o in s.ops if not o[4]]; return np.min([o[1] for o in a], 0) - .1, np.max([o[2] for o in a], 0) + .1

def mesh_of(shape, voxel, tris):
    lo, hi = shape.bounds(); axes = [np.arange(lo[i], hi[i] + voxel, voxel) for i in range(3)]
    G = np.zeros([len(a) for a in axes], np.float32)
    for i, x in enumerate(axes[0]):
        Y, Z = np.meshgrid(axes[1], axes[2], indexing='ij'); p = np.stack([np.full(Y.size, x), Y.ravel(), Z.ravel()], 1); G[i] = shape(p).reshape(Y.shape)
    v, f, _, _ = marching_cubes(G, 0., spacing=(voxel,) * 3); v = v + lo
    me = bpy.data.meshes.new('s'); me.from_pydata(v.tolist(), [], f.tolist())
    o = bpy.data.objects.new('s', me); bpy.context.scene.collection.objects.link(o)
    n = len(f)
    if n > tris: o.modifiers.new('d', 'DECIMATE').ratio = tris / n
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); ev.calc_loop_triangles()
    V = np.array([v.co for v in ev.vertices]); F = [list(t.vertices) for t in ev.loop_triangles]
    bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    # outward winding, judged against the field
    T = V[np.array(F)]; fn = np.cross(T[:, 1] - T[:, 0], T[:, 2] - T[:, 0]); c = T.mean(1); e = 1e-3
    if ((shape(c + unit(fn) * e * 5) - shape(c - unit(fn) * e * 5)) < 0).mean() > .5: F = [q[::-1] for q in F]
    return V, F

def unwrap(V, F):
    me = bpy.data.meshes.new('u'); me.from_pydata(V.tolist(), [], F)
    o = bpy.data.objects.new('u', me); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.objects.active = o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.15, island_margin=.004); bpy.ops.object.mode_set(mode='OBJECT')
    d = np.array([x.vector for x in me.uv_layers.active.uv]); uv = []; i = 0
    for p in me.polygons: uv.append(d[p.loop_start:p.loop_start + p.loop_total].tolist())
    bpy.data.objects.remove(o); bpy.data.meshes.remove(me); return uv

# ---------- baking ----------
def vnormals(V, F):
    N = np.zeros_like(V)
    for f in F:
        p = V[f]; n = np.cross(p[2] - p[0], p[-1] - p[1]) if len(f) == 4 else np.cross(p[1] - p[0], p[2] - p[0]); N[f] += n
    return unit(N)

def bake(V, F, UV, size, paint, extra=None):
    """paint(P, N) -> (rgb 0..1, detailed normal or None). Returns albedo and normal images."""
    N = vnormals(V, F); P = np.zeros((size, size, 3)); Nn = np.zeros_like(P); Tt = np.zeros_like(P); Bb = np.zeros_like(P); mask = np.zeros((size, size), bool)
    Ex = None if extra is None else np.zeros((size, size, np.shape(extra[0])[1]))
    for fi, (f, uv) in enumerate(zip(F, UV)):
        for t in range(1, len(f) - 1):
            ids = [f[0], f[t], f[t + 1]]; u = np.array([uv[0], uv[t], uv[t + 1]], float); q = np.stack([u[:, 0] * size - .5, (1 - u[:, 1]) * size - .5], 1)
            x0, y0 = np.maximum(np.floor(q.min(0)).astype(int) - 1, 0); x1, y1 = np.minimum(np.ceil(q.max(0)).astype(int) + 2, size)
            if x1 <= x0 or y1 <= y0: continue
            a, b, c = q; den = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
            if abs(den) < 1e-9: continue
            X, Y = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
            w1 = ((X - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (Y - a[1])) / den; w2 = ((b[0] - a[0]) * (Y - a[1]) - (X - a[0]) * (b[1] - a[1])) / den; w0 = 1 - w1 - w2
            m = (w0 > -.02) & (w1 > -.02) & (w2 > -.02)
            if not m.any(): continue
            W = np.stack([w0[m], w1[m], w2[m]], 1); yy, xx = Y[m], X[m]
            P[yy, xx] = W @ V[ids]; Nn[yy, xx] = W @ N[ids]; mask[yy, xx] = True
            if Ex is not None: Ex[yy, xx] = W @ np.asarray(extra[fi])[[0, t, t + 1]]
            e1, e2 = V[ids[1]] - V[ids[0]], V[ids[2]] - V[ids[0]]; d1, d2 = u[1] - u[0], u[2] - u[0]; r = d1[0] * d2[1] - d2[0] * d1[1]
            if abs(r) > 1e-12: Tt[yy, xx] = (e1 * d2[1] - e2 * d1[1]) / r; Bb[yy, xx] = (e2 * d1[0] - e1 * d2[0]) / r
    pts = P[mask]; n = unit(Nn[mask]); col, hn = paint(pts, n) if Ex is None else paint(pts, n, Ex[mask])
    D = np.zeros((size, size, 3), np.float32); D[mask] = np.clip(col, 0, 1)
    NM = np.zeros((size, size, 3), np.float32); NM[..., 2] = 1
    if hn is not None:
        t = Tt[mask]; t = unit(t - n * (t * n).sum(1)[:, None]); b = np.cross(n, t); b *= np.sign((b * Bb[mask]).sum(1) + 1e-12)[:, None]
        v = np.stack([(hn * t).sum(1), (hn * b).sum(1), np.maximum((hn * n).sum(1), .25)], 1); NM[mask] = unit(v)
    # bleed outwards so seams do not show
    idx = ndimage.distance_transform_edt(~mask, return_distances=False, return_indices=True)
    D = D[tuple(idx)]; NM = NM[tuple(idx)]
    return (Image.fromarray((np.dstack([D, np.ones((size, size))]) * 255 + .5).astype(np.uint8), 'RGBA'),
            Image.fromarray(((NM * .5 + .5) * 255 + .5).astype(np.uint8), 'RGB'))

def bumped(P, N, height, e=.004):
    """Normal of a surface raised by height(p) feet along N."""
    g = np.stack([(height(P + d) - height(P - d)) / (2 * e) for d in np.eye(3) * e], 1)
    g -= N * (g * N).sum(1)[:, None]; return unit(N - g)

def sculpted(shape, detail, colour, voxel, tris, size, keep=None):
    """Mesh a shape, unwrap it and bake: detail(p) is fine relief in feet, colour(p, n) the paint."""
    V, F = mesh_of(shape, voxel, tris); out = []
    groups = [F] if keep is None else [[f for f in F if keep(V[f].mean(0))], [f for f in F if not keep(V[f].mean(0))]]
    for g in groups:
        used = sorted({i for f in g for i in f}); at = {v: k for k, v in enumerate(used)}; v = V[used]; g = [[at[i] for i in f] for f in g]
        uv = unwrap(v, g)
        def paint(P, N, shape=shape):
            p = P.copy()
            for _ in range(2):   # onto the true surface, closer than the thinned mesh
                d = shape(p); G = np.stack([shape(p + dd) - shape(p - dd) for dd in np.eye(3) * .003], 1); G = unit(G); p -= G * np.clip(d, -.04, .04)[:, None]
            G = unit(np.stack([shape(p + dd) - shape(p - dd) for dd in np.eye(3) * .006], 1))
            G[(G * N).sum(1) < .2] = N[(G * N).sum(1) < .2]
            hn = bumped(p, G, detail)
            # creases darken
            occ = sum(np.clip(1 - shape(p + G * h) / h, 0, 1) * w for h, w in ((.04, .5), (.12, .35), (.3, .25)))
            return colour(p, G) * np.clip(1 - .55 * occ, .35, 1)[:, None], hn
        tex, nor = bake(v, g, uv, size, paint); out.append((v, g, uv, tex, nor))
    return out
