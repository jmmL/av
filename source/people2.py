"""Textured people: MakeHuman body, skin, hair and clothes (all CC0) with Poly Haven cloth and leather (CC0),
fitted, posed and packed into one albedo+alpha atlas and one normal atlas per person.
python3 people2.py OUT [name ...]"""
import sys, os, json, math, glob
import numpy as np, bpy
from PIL import Image, ImageDraw, ImageFilter
from mathutils import Vector, bvhtree
import people as P
from people import unit, lin

A = '/root/mh/assets'; PH = '/root/mh/ph'; MH = A + '/makehuman_system_assets'
ATLAS = int(os.environ.get('ATLAS', 2048))

# ---------- base mesh with UVs ----------
VT = []; BF = []; BU = []; g = None
for l in open(P.D + '/3dobjs/base.obj'):
    if l.startswith('vt '): VT.append([float(a) for a in l.split()[1:3]])
    elif l.startswith('g '): g = l.split()[1]
    elif l.startswith('f ') and g == 'body':
        s = [a.split('/') for a in l.split()[1:]]; BF.append([int(a[0]) - 1 for a in s]); BU.append([int(a[1]) - 1 for a in s])
VT = np.array(VT)

def read_obj(path):
    v, vt, f, fu = [], [], [], []
    for l in open(path):
        if l.startswith('v '): v.append([float(a) for a in l.split()[1:4]])
        elif l.startswith('vt '): vt.append([float(a) for a in l.split()[1:3]])
        elif l.startswith('f '):
            s = [a.split('/') for a in l.split()[1:]]; f.append([int(a[0]) - 1 for a in s]); fu.append([int(a[1]) - 1 for a in s])
    return np.array(v), np.array(vt), f, fu

def fit(folder, V):
    """A MakeHuman clothes asset fitted to the morphed body: vertices, their bone weights, uvs, faces, hidden body vertices."""
    mc = glob.glob(folder + '/*.mhclo')[0]; scale = [1., 1., 1.]; refs = []; wts = []; off = []; hide = set(); mode = None; obj = None
    for l in open(mc, errors='ignore'):
        p = l.split()
        if not p or p[0].startswith('#'): continue
        if p[0] == 'obj_file': obj = folder + '/' + p[1]
        elif p[0] in ('x_scale', 'y_scale', 'z_scale'):
            i = 'xyz'.index(p[0][0]); scale[i] = abs(V[int(p[1]), i] - V[int(p[2]), i]) / float(p[3])
        elif p[0] == 'verts': mode = 'v'
        elif p[0] == 'delete_verts': mode = 'd'
        elif mode == 'v' and p[0].lstrip('-').isdigit():
            if len(p) == 1: refs.append([int(p[0])] * 3); wts.append([1, 0, 0]); off.append([0, 0, 0])
            else: refs.append([int(a) for a in p[:3]]); wts.append([float(a) for a in p[3:6]]); off.append([float(a) for a in p[6:9]])
        elif mode == 'd' and p[0].isdigit():
            i = 0
            while i < len(p):
                if i + 2 < len(p) and p[i + 1] == '-': hide.update(range(int(p[i]), int(p[i + 2]) + 1)); i += 3
                else: hide.add(int(p[i])); i += 1
    ov, vt, f, fu = read_obj(obj); refs = np.array(refs); wts = np.array(wts, float)
    assert len(refs) == len(ov), (folder, len(refs), len(ov))
    v = (V[refs] * wts[:, :, None]).sum(1) + np.array(off) * scale
    W = (P.W[np.clip(refs, 0, P.NV - 1)] * np.clip(wts, 0, 1)[:, :, None]).sum(1); W /= np.maximum(W.sum(1), 1e-9)[:, None]
    return v, W, vt, f, fu, hide

def skinner(V, arms, grips, turn):
    """The bone transforms people.pose would use, so fitted assets can be posed with the body."""
    H = {b: P.joint(V, P.RIG[b]['head']) for b in P.BONES}; T = {b: P.joint(V, P.RIG[b]['tail']) for b in P.BONES}; local = {}
    for s, (up, fore) in arms.items():
        R1 = P.aim(T['upperarm_' + s] - H['upperarm_' + s], np.array(up, float)); local['upperarm_' + s] = R1
        local['lowerarm_' + s] = R1.T @ P.aim(R1 @ (T['lowerarm_' + s] - H['lowerarm_' + s]), np.array(fore, float)) @ R1
    for s in grips:
        across = H['index_01_' + s] - H['pinky_01_' + s]; finger = T['middle_01_' + s] - H['middle_01_' + s]; n = unit(np.cross(across, finger))
        if n @ (T['thumb_03_' + s] - H['index_01_' + s]) < 0: n = -n
        for f in ('index', 'middle', 'ring', 'pinky'):
            for j, a in (('01', 1.0), ('02', 1.25), ('03', .9)): local[f'{f}_{j}_{s}'] = P.rot(np.cross(finger, n), a)
    if turn: local['head'] = P.rot([0, 1, 0], turn)
    M = {}
    def world(b):
        if b in M: return M[b]
        p = P.RIG[b].get('parent'); R, t = world(p) if p else (np.eye(3), np.zeros(3)); L = local.get(b, np.eye(3)); M[b] = (R @ L, R @ (H[b] - L @ H[b]) + t); return M[b]
    for b in P.BONES: world(b)
    def skin(v, W):
        out = np.zeros_like(v)
        for i, b in enumerate(P.BONES):
            if W[:, i].any(): R, t = M[b]; out += W[:, i:i + 1] * (v @ R.T + t)
        free = W.sum(1) < .5; out[free] = v[free]; return out
    J = {b: M[b][0] @ H[b] + M[b][1] for b in P.BONES}; E = {b: M[b][0] @ T[b] + M[b][1] for b in P.BONES}
    return skin, J, E

# ---------- textures ----------
def arr(im): return np.asarray(im.convert('RGBA'), np.float32) / 255
def img(a): return Image.fromarray((np.clip(a, 0, 1) * 255 + .5).astype(np.uint8), 'RGBA' if a.shape[2] == 4 else 'RGB')
def rgb(h): return np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)], np.float32)
def flat_normal(s): return Image.new('RGB', (s, s), (128, 128, 255))
def ph(name, kind):
    f = glob.glob(f'{PH}/{name}_{kind}*.jpg')[0]; return Image.open(f).convert('RGB')
def tiled(im, size, reps):
    t = im.resize((max(8, int(size / reps)),) * 2, Image.LANCZOS); S = Image.new('RGB', (size, size))
    for y in range(0, size, t.height):
        for x in range(0, size, t.width): S.paste(t, (x, y))
    return S
def lum(a): return a[..., :3] @ np.array([.3, .59, .11], np.float32)
def shading(im, size, keep=.7):
    """An asset's own painted folds and seams as a multiplier around 1."""
    a = arr(im.resize((size, size), Image.LANCZOS)); l = lum(a); m = np.median(l[a[..., 3] > .5]) if (a[..., 3] > .5).any() else .5
    return np.clip(1 + (l / max(m, .05) - 1) * keep, .55, 1.4)[..., None]
def cloth(name, colour, size=1024, reps=6, garment=None, gnorm=None, contrast=.55, keep=.6):
    """Poly Haven weave recoloured, with the garment's painted shading and folds normal map over it."""
    a = arr(tiled(ph(name, 'diff') if glob.glob(f'{PH}/{name}_diff*') else ph(name, 'albedo'), size, reps))[..., :3]
    l = lum(a); d = rgb(colour) * np.clip(1 + (l / l.mean() - 1) * contrast, .5, 1.5)[..., None]
    if garment is not None: d = d * shading(garment, size, keep)
    n = arr(tiled(ph(name, 'nor_gl'), size, reps))[..., :3] * 2 - 1
    if gnorm is not None:
        m = arr(gnorm.resize((size, size), Image.LANCZOS))[..., :3] * 2 - 1; n = np.dstack([n[..., 0] + m[..., 0], n[..., 1] + m[..., 1], n[..., 2] * m[..., 2]])
    n /= np.linalg.norm(n, axis=2)[..., None]
    return img(np.dstack([d, np.ones(d.shape[:2])])), img(n * .5 + .5)
def bumps(height, strength):
    gy, gx = np.gradient(height); n = np.dstack([-gx * strength, gy * strength, np.ones_like(height)]); n /= np.linalg.norm(n, axis=2)[..., None]; return img(n * .5 + .5)
def mail(size=1024, rings=70):
    y, x = np.mgrid[0:size, 0:size].astype(np.float32) / size * rings
    h = np.zeros((size, size), np.float32)
    for ox, oy in ((0, 0), (.5, .5)):
        dx = (x - ox) % 1 - .5; dy = (y - oy) % 1 - .5; r = np.sqrt(dx * dx + (dy * 1.15) ** 2); h = np.maximum(h, np.clip(1 - ((r - .36) / .15) ** 2, 0, 1) * (.8 + .2 * dx))
    rg = np.random.default_rng(2); grime = np.asarray(Image.fromarray((rg.random((32, 32)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
    c = (.16 + .46 * h) * (.8 + .4 * grime); d = np.dstack([c * .98, c, c * 1.04, np.ones_like(c)])
    return img(d), bumps(h, 3.2)
def recolour(im, colour, contrast=.8, boost=1.):
    a = arr(im); a[..., 3] = np.clip(a[..., 3] * boost, 0, 1); l = lum(a); m = l[a[..., 3] > .5].mean(); d = rgb(colour) * np.clip(1 + (l / max(m, .02) - 1) * contrast, .35, 1.7)[..., None]
    return img(np.dstack([d, a[..., 3]]))
def skin_maps(name, tint=(1, 1, 1), strength=5.):
    f = glob.glob(f'{MH}/skins/{name}/*diffuse*.png')[0]; d = Image.open(f).convert('RGB'); a = np.asarray(d, np.float32) / 255 * np.array(tint, np.float32)
    l = a @ np.array([.3, .59, .11], np.float32); blur = np.asarray(d.convert('L').filter(ImageFilter.GaussianBlur(5)), np.float32) / 255 * np.mean(tint)
    rg = np.random.default_rng(1); pores = rg.random(l.shape).astype(np.float32)
    return img(np.dstack([a, np.ones_like(l)])), bumps((l - blur) + pores * .012, strength)
def solid(colour, size=64, noise=.08, seed=3):
    rg = np.random.default_rng(seed); n = 1 + (rg.random((size, size, 1)) - .5) * noise * 2
    return img(np.dstack([rgb(colour) * n, np.ones((size, size))])), flat_normal(size)

# ---------- the figure ----------
class Layer:
    def __init__(s, v, f, uv, tex, nor, tile, tris=None, rough=.9, metal=0., ao=1., shadow=True):
        s.v, s.f, s.uv, s.tex, s.nor, s.tile, s.tris, s.rough, s.metal, s.ao, s.shadow = v, f, uv, tex, nor or flat_normal(8), tile, tris, rough, metal, ao, shadow

def mesh(L):
    """Through Blender: thin if asked, then triangles with per-corner uv and smooth normals."""
    used = sorted({i for f in L.f for i in f}); at = {v: k for k, v in enumerate(used)}
    me = bpy.data.meshes.new('m'); me.from_pydata([tuple(L.v[i]) for i in used], [], [[at[i] for i in f] for f in L.f])
    uvl = me.uv_layers.new(name='u'); flat = np.array([c for f in L.uv for c in f], np.float32); assert len(flat) == len(uvl.uv), 'uv'
    uvl.uv.foreach_set('vector', flat.ravel())
    o = bpy.data.objects.new('m', me); bpy.context.scene.collection.objects.link(o); n = sum(len(f) - 2 for f in L.f)
    if L.tris and n > L.tris: o.modifiers.new('d', 'DECIMATE').ratio = L.tris / n
    ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()).to_mesh(); ev.calc_loop_triangles()
    co = np.array([v.co for v in ev.vertices]); no = np.array([v.normal for v in ev.vertices]); uu = np.array([d.vector for d in ev.uv_layers[0].uv])
    vi = np.array([t.vertices for t in ev.loop_triangles]).ravel(); li = np.array([t.loops for t in ev.loop_triangles]).ravel()
    out = co[vi], no[vi], uu[li]; bpy.data.objects.remove(o); bpy.data.meshes.remove(me); return out

def pack(layers):
    """Crop each layer's used part of its texture, place it in a shared atlas and move the uvs there."""
    k = 1.
    while True:
        rects = []; x = y = row = 0; ok = True
        order = sorted(range(len(layers)), key=lambda i: -layers[i].tile)
        pos = {}
        for i in order:
            L = layers[i]; u = np.concatenate([np.array(f) for f in L.uv]); lo = np.clip(u.min(0) - .004, 0, 1); hi = np.clip(u.max(0) + .004, 0, 1); sz = hi - lo
            w = max(8, int(L.tile * k * ATLAS / 2048 * min(1, sz[0] / max(sz)))); h = max(8, int(L.tile * k * ATLAS / 2048 * min(1, sz[1] / max(sz))))
            if x + w > ATLAS: x = 0; y += row + 4; row = 0
            if y + h > ATLAS: ok = False; break
            pos[i] = (x, y, w, h, lo, sz); x += w + 4; row = max(row, h)
        if ok: break
        k *= .94
    D = Image.new('RGBA', (ATLAS, ATLAS), (60, 50, 40, 255)); N = Image.new('RGB', (ATLAS, ATLAS), (128, 128, 255)); maps = []
    for i, L in enumerate(layers):
        x, y, w, h, lo, sz = pos[i]
        for src, dst in ((L.tex, D), (L.nor, N)):
            W, H = src.size; box = (lo[0] * W, (1 - lo[1] - sz[1]) * H, (lo[0] + sz[0]) * W, (1 - lo[1]) * H)
            dst.paste(src.convert(dst.mode).resize((w, h), Image.LANCZOS, box=box), (x, y))
        maps.append((np.array([x, ATLAS - y - h]) / ATLAS, np.array([w, h]) / ATLAS, lo, sz))
    return D, N, maps, k

def build(name, layers, out):
    D, N, maps, k = pack(layers); parts = []
    for L, (o0, os_, lo, sz) in zip(layers, maps):
        v, n, u = mesh(L); u = o0 + (u - lo) / sz * os_
        parts.append([v, n, u, np.full((len(v), 3), (L.rough, L.metal, L.ao), float), L.shadow])
    # baked occlusion: rays from every corner against everything solid
    solidv = np.concatenate([p[0] for p in parts if p[4]]); tri = np.arange(len(solidv)).reshape(-1, 3)
    B = bvhtree.BVHTree.FromPolygons([Vector(p) for p in solidv], tri.tolist()); rg = np.random.default_rng(4)
    dirs = rg.normal(size=(40, 3)); dirs /= np.linalg.norm(dirs, axis=1)[:, None]; H = solidv[:, 1].max(); reach = H * .09
    V = np.concatenate([p[0] for p in parts]); NN = np.concatenate([p[1] for p in parts]); cache = {}; ao = np.ones(len(V))
    for i in range(len(V)):
        key = tuple(np.round(np.r_[V[i], NN[i]], 2))
        if key not in cache:
            p = Vector(V[i] + NN[i] * H * .002); s = 0.
            for d in dirs:
                c = d @ NN[i]; dd = d if c > 0 else -d; h = B.ray_cast(p, Vector(dd), reach); s += 1 if h[0] is None else (h[3] / reach) ** .8
            cache[key] = s / len(dirs)
        ao[i] = cache[key]
    M = np.concatenate([p[3] for p in parts]); ao = 1 - (1 - np.clip(ao * 1.15, 0, 1)) * M[:, 2]; ao *= np.clip(.82 + V[:, 1] / (H * .5) * .18, .82, 1)
    U = np.concatenate([p[2] for p in parts])
    blob = np.concatenate([V, NN, U, np.c_[ao, M[:, :2]]], 1).astype(np.float32); blob.tofile(f'{out}/{name}.bin')
    D.save(f'{out}/{name}_d.png'); N.save(f'{out}/{name}_n.jpg', quality=90)
    print(name, 'triangles', len(V) // 3, 'atlas scale %.2f' % k, flush=True)

# ---------- shared pieces ----------
def grid(rows, uvbox=(0, 0, 1, 1), flip=False):
    """(n, m, 3) points to verts, quads and uvs."""
    R = np.asarray(rows, float); n, m = R.shape[:2]; v = R.reshape(-1, 3); f = []; uv = []
    x0, y0, x1, y1 = uvbox
    T = lambda i, j: (x0 + (x1 - x0) * j / (m - 1), y1 - (y1 - y0) * i / (n - 1))
    for i in range(n - 1):
        for j in range(m - 1):
            q = [(i, j), (i + 1, j), (i + 1, j + 1), (i, j + 1)]
            if flip: q = q[::-1]
            f.append([a * m + b for a, b in q]); uv.append([T(a, b) for a, b in q])
    return v, f, uv
def join(*parts):
    v = []; f = []; uv = []; n = 0
    for a, b, c in parts: v.append(a); f += [[i + n for i in q] for q in b]; uv += c; n += len(a)
    return np.concatenate(v), f, uv
def tube(pts, radii, seg=10, uvbox=(0, 0, 1, 1), squash=1.):
    pts = np.array(pts, float); rows = []
    for i, (p, r) in enumerate(zip(pts, radii)):
        t = unit(pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]); e1 = unit(np.cross(t, [0, 0, 1] if abs(t[2]) < .9 else [1, 0, 0])); e2 = np.cross(t, e1)
        rows.append([p + (e1 * math.cos(q) + e2 * math.sin(q) * squash) * r for q in np.linspace(0, math.tau, seg + 1)])
    v, f, uv = grid(rows, uvbox)
    mid = pts[len(pts) // 2]; a = v[f[len(f) // 2]]
    if np.cross(a[1] - a[0], a[2] - a[0]) @ (a.mean(0) - pts.mean(0)) < 0: f = [q[::-1] for q in f]; uv = [q[::-1] for q in uv]
    return v, f, uv

def person(name, o, out):
    V = P.shape(**o['body'])
    for key, bones, pivot in (('headS', ('head',), 'head'), ('footS', ('foot_l', 'ball_l'), 'foot_l'), ('footS', ('foot_r', 'ball_r'), 'foot_r')):
        s = o.get(key, 1)
        if s == 1: continue
        w = sum(P.W[:, P.BONES.index(b)] for b in bones)[:, None].copy(); c = P.joint(V, P.RIG[pivot]['head'])
        if pivot == 'head':
            for n in ('helper-l-eye', 'helper-r-eye'): a, b = P.GROUPS[n][0]; w[a:b + 1] = 1
        V = V + w * (V - c) * (s - 1)
    skin, J, E = skinner(V, o['arms'], o.get('grips', ()), o.get('turn', 0))
    worn = {k: fit(f, V) for k, f in o['assets'].items()}
    body = skin(V, P.W); used = sorted({i for f in BF for i in f}); lo, hi = body[used, 1].min(), body[used, 1].max(); s = o['H'] / (hi - lo)
    mid = np.array([body[used, 0].mean(), lo, J['pelvis'][2]])
    T = lambda v: (v - mid) * s
    if o.get('stocky'):
        wide, legs = o['stocky']; hip = J['thigh_l'][1] - lo; neck = J['neck_01'][1] - lo; zc = J['spine_02'][2]
        def warp(v):
            y = v[:, 1] - lo; out = v.copy(); k = np.interp(y, [0, hip * .5, hip, neck * .93, neck * 1.04, neck * 2], [1 + (wide - 1) * .7, wide, wide * 1.04, wide, 1.04, 1.04])
            out[:, 0] = mid[0] + (v[:, 0] - mid[0]) * k; out[:, 2] = zc + (v[:, 2] - zc) * (1 + (k - 1) * 1.15)
            out[:, 1] = lo + np.where(y < hip, y * legs, y - hip * (1 - legs)); return out
        hi = warp(body[used])[:, 1].max(); s = o['H'] / (hi - lo); mid = np.array([mid[0], lo, mid[2]])
        T = lambda v: (warp(v) - mid) * s
        J0, E0 = J, E; J = {b: warp(p[None])[0] for b, p in J0.items()}; E = {b: warp(p[None])[0] for b, p in E0.items()}
        T2 = lambda p: (p - mid) * s
        return T(body), {b: T2(p) for b, p in J.items()}, {b: T2(p) for b, p in E.items()}, {k: (T(skin(a[0], a[1])), a) for k, a in worn.items()}, s
    body = T(body); J = {b: T(p) for b, p in J.items()}; E = {b: T(p) for b, p in E.items()}
    W3 = {k: (T(skin(a[0], a[1])), a) for k, a in worn.items()}
    return body, J, E, W3, s

def normals(v, faces):
    N = np.zeros_like(v)
    for f in faces:
        p = v[f]; n = np.cross(p[2] - p[0], p[-1] - p[1]) if len(f) == 4 else np.cross(p[1] - p[0], p[2] - p[0]); N[f] += n
    return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-12)

def asset(W3, key, tex, nor, tile, tris=None, push=0., keep=None, **kw):
    v, (ov, W, vt, f, fu, hide) = W3[key]
    if push: v = v + normals(v, f) * push
    ids = [i for i, q in enumerate(f) if keep is None or keep(v[q].mean(0))]
    return Layer(v, [f[i] for i in ids], [[vt[j] for j in fu[i]] for i in ids], tex, nor, tile, tris, **kw)

def body_layers(body, W3, J, skin_tex, skin_nor, hidden, extra_hidden=None, headTris=4200, bodyTris=3000):
    hide = set()
    for k in hidden: hide |= W3[k][1][5]
    head = []; rest = []
    for i, f in enumerate(BF):
        d = [P.DOM[j] for j in f]; base = max(set(d), key=d.count).split('_')[0]
        if base in ('head', 'neck'): head.append(i); continue
        if all(j in hide for j in f): continue
        if extra_hidden and extra_hidden(base, body[f].mean(0)): continue
        rest.append(i)
    mk = lambda ids, tile, tris: Layer(body, [BF[i] for i in ids], [[VT[j] for j in BU[i]] for i in ids], skin_tex, skin_nor, tile, tris, rough=.62, ao=.75)
    return [mk(head, 900, headTris), mk(rest, 640, bodyTris)]

def face_layers(W3, eyes, brow_col, dirs):
    e = Image.open(f'{MH}/eyes/materials/{eyes}_eye.png').convert('RGBA')
    out = [asset(W3, 'eyes', e, None, 200, rough=.12, ao=.35, shadow=False)]
    for key, col in (('brows', brow_col), ('lashes', '#2a1c14')):
        f = [f for f in glob.glob(dirs[key] + '/*.png')][0]
        out.append(asset(W3, key, recolour(Image.open(f).convert('RGBA'), col, .5, 2.6), None, 256, rough=.8, ao=0, shadow=False))
    return out

def shells(body, W3, key):
    return W3[key][0]

def outline(v, yy, seg, band, front=True, xmax=None):
    """Furthest point of a garment in z (front or back) at a height, across a few x positions."""
    m = np.abs(v[:, 1] - yy) < band
    pts = v[m]
    return pts

def support(v, yy, seg, band, grow):
    m = np.abs(v[:, 1] - yy) < band
    if m.sum() < 6: m = np.abs(v[:, 1] - yy) < band * 3
    q = v[m]; c = np.array([0, yy, (q[:, 2].max() + q[:, 2].min()) / 2]); d = q - c; a = np.arange(seg + 1) / seg * math.tau
    r = np.array([(d[:, 0] * math.sin(t) + d[:, 2] * math.cos(t)).max() for t in a]) + grow
    return c, r, a

def ring_at(v, yy, seg, band, grow):
    """A hugging (not convex) ring: the furthest vertex in each direction."""
    m = np.abs(v[:, 1] - yy) < band; q = v[m]; c = np.array([0, yy, (q[:, 2].max() + q[:, 2].min()) / 2]); d = q - c
    ang = np.arctan2(d[:, 0], d[:, 2]) % math.tau; rad = np.hypot(d[:, 0], d[:, 2]); a = np.arange(seg) / seg * math.tau; r = np.zeros(seg)
    for i, t in enumerate(a):
        k = np.abs((ang - t + math.pi) % math.tau - math.pi) < math.tau / seg
        r[i] = rad[k].max() if k.any() else 0
    for i in range(seg):
        if not r[i]: r[i] = np.mean([x for x in (r[i - 1], r[(i + 1) % seg]) if x] or [rad.max() * .8])
    r = np.maximum(r, (np.roll(r, 1) + np.roll(r, -1)) / 2) + grow; a = np.r_[a, math.tau]; r = np.r_[r, r[0]]
    return [c + np.array([math.sin(t) * rr, 0, math.cos(t) * rr]) for t, rr in zip(a, r)]

def torso_only(body):
    m = np.isin(P.DOM, ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'thigh_l', 'thigh_r']); m[13380:] = False; return body[m]

def beard_cards(body, J, u, colour, length):
    """Layered strand cards over jaw, chin and upper lip, textured from a soft strand picture."""
    rg = np.random.default_rng(8); S = 256; A_ = Image.new('RGBA', (S, S), (0, 0, 0, 0)); d = ImageDraw.Draw(A_)
    for _ in range(420):
        x = rg.uniform(8, S - 8); l = rg.uniform(.55, 1) * S; c = rg.uniform(.6, 1.1); col = tuple(int(min(255, k * 255 * c)) for k in rgb(colour))
        y0 = rg.uniform(0, .22) * S + (abs(x - S / 2) / S) ** 2 * S * .5; pts = [(x + math.sin(t * 5 + x) * 7 * t + (S / 2 - x) * .35 * t * t, y0 + t * (l - y0)) for t in np.linspace(0, 1, 10)]; d.line(pts, fill=col + (255,), width=2)
    hv = np.where((P.DOM == 'head'))[0]; hv = hv[hv < 13380]; q = body[hv]
    eyes = [body[P.GROUPS[n][0][0]:P.GROUPS[n][0][1] + 1].mean(0) for n in ('helper-l-eye', 'helper-r-eye')]
    ey = (eyes[0][1] + eyes[1][1]) / 2; hs = q[:, 1].max() - ey; front = q[:, 2].max(); zc = (q[:, 2].min() + front) / 2; cx = (eyes[0][0] + eyes[1][0]) / 2
    def surface(ang, y):
        m = (np.abs(q[:, 1] - y) < hs * .09) & (np.abs(np.arctan2(q[:, 0] - cx, q[:, 2] - zc) - ang) < .2)
        if not m.any(): return np.array([cx + math.sin(ang) * .25 * u, y, zc + math.cos(ang) * .3 * u])
        r = np.hypot(q[m, 0] - cx, q[m, 2] - zc).max(); return np.array([cx + math.sin(ang) * r, y, zc + math.cos(ang) * r])
    cards = []
    def card(root, ang, L, w, lift):
        out = np.array([math.sin(ang), 0, math.cos(ang)]); side = np.array([math.cos(ang), 0, -math.sin(ang)])
        rows = []
        for i in range(5):
            t = i / 4; p = root + out * u * (.012 + lift * math.sin(t * 2.2)) - np.array([0, L * t, 0]); ww = w * (.55 + .75 * math.sin(min(1, t * 1.6) * 1.57) - .6 * t)
            rows.append([p - side * ww / 2 - out * w * .18, p + out * w * .08, p + side * ww / 2 - out * w * .18])
        cards.append(grid(rows, (rg.uniform(0, .5), 0, rg.uniform(.5, 1), 1)))
    for row, (dy, L, lift) in enumerate(((.66, .55, .03), (.8, 1., .05), (.93, 1.2, .09))):
        for ang in np.linspace(-1.25, 1.25, 9 - row):
            if row == 0 and abs(ang) < .5: continue
            a = ang + rg.uniform(-.06, .06); card(surface(a, ey - hs * dy), a, length * u * L * (1 - .35 * abs(a)) * rg.uniform(.85, 1.1), .17 * u, lift)
    for side in (-1, 1):   # moustache
        card(surface(side * .08, ey - hs * .5), side * .35, .2 * u, .13 * u, .035)
        card(surface(side * .3, ey - hs * .52), side * .55, .28 * u, .1 * u, .03)
    v, f, uv = join(*cards)
    return Layer(v, f, uv, A_, None, 256, rough=.85, ao=.5, shadow=False)

# ---------- the two samples ----------
BOOT = A + '/shoes01/clothes/culturalibre_male_boots'
SW = A + '/shirts01/clothes/toigo_fisherman_sweater'; BOD = A + '/shirts01/clothes/toigo_bodice-style_top'; SKIRT = A + '/skirts01/clothes/toigo_long_full_skirt'
SUIT = MH + '/clothes/male_casualsuit01'
def face_assets(brow, lash): return {'eyes': MH + '/eyes/low-poly', 'brows': f'{MH}/eyebrows/eyebrow{brow}', 'lashes': f'{MH}/eyelashes/eyelashes{lash}'}

def halfling(out):
    o = dict(H=3.1, stocky=(1.24, .84), headS=1.14, footS=1.2, body=dict(sex='female', muscle=.25, weight=.95, height=.2), arms={'l': ((.34, -1, 0), (.02, -.5, .85)), 'r': ((-.3, -1, 0), (-.05, -.75, .65))}, turn=-.15,
             assets=dict(shirt=SW, skirt=SKIRT, hair=MH + '/hair/braid01', **face_assets('001', '02')))
    body, J, E, W3, s = person('halfling-woman', o, out); u = o['H'] / 6
    st, sn = skin_maps('young_caucasian_female', (1.0, .95, .9), 4.)
    linen = cloth('rough_linen', '#e6dcc2', 1024, 9, Image.open(SW + '/shirt-knit.png').convert('L').filter(ImageFilter.GaussianBlur(6)), None, .5, .25)
    bod = cloth('wool_boucle', '#8c3430', 768, 7, None, None, .5)
    skirt = cloth('rough_linen', '#4f6b52', 1024, 9, None, None, .5)
    waist = J['spine_01'][1] + .12 * u
    skirtV = W3['skirt'][0]; top = skirtV[:, 1].max()
    L = body_layers(body, W3, J, st, sn, ['shirt'], lambda b, c: b in ('pelvis', 'thigh', 'spine', 'clavicle', 'upperarm') or (b == 'calf' and c[1] > .5 * u), 4600, 2200)
    L += [asset(W3, 'shirt', *linen, 640, 3600, rough=.95), asset(W3, 'shirt', *bod, 560, 2000, push=.022 * u, rough=.9, keep=lambda c: waist - .1 * u < c[1] < J['spine_03'][1] + .02 * u and abs(c[0]) < abs(J['upperarm_l'][0]) * .86), asset(W3, 'skirt', *skirt, 760, 5200, rough=.95)]
    ht = recolour(Image.open(MH + '/hair/braid01/braid01_diffuse.png'), '#a4531f', .75)
    L.append(asset(W3, 'hair', ht, None, 800, rough=.55, ao=.45, shadow=False))
    L += face_layers(W3, 'green', '#8a4a20', o['assets'])
    # apron, hugging the front of the skirt, and a leather belt
    ay = []; hem = skirtV[:, 1].min() + .28 * u; reach = 0
    for i in range(12):
        yy = waist - (waist - hem) * i / 11; near = skirtV[np.abs(skirtV[:, 1] - yy) < .24 * u]
        if not len(near): near = body[np.abs(body[:, 1] - yy) < .14 * u]
        row = []
        for q in np.linspace(-1, 1, 9):
            x = q * (.36 + .2 * i / 11) * u; m = np.abs(near[:, 0] - x) < .24 * u
            z = near[m, 2].max() if m.any() else near[:, 2].max() - .1 * u
            row.append([x, yy, z + .075 * u])
        row = np.array(row)
        if ay: row[:, 2] = np.maximum(row[:, 2], ay[-1][:, 2] - .03 * u)
        ay.append(row)
    ap = cloth('rough_linen', '#d9d0ba', 512, 5)
    L.append(Layer(*grid(ay, flip=False), ap[0], ap[1], 320, rough=.95, ao=.6))
    shirtV = W3['shirt'][0]
    sv = shirtV[(np.abs(shirtV[:, 0]) < .2 * u)]; cord = solid('#e0d2b0', 32)
    ys = np.linspace(waist + .05 * u, J['spine_03'][1] - .04 * u, 6); front = []
    for yy in ys:
        m = (np.abs(sv[:, 1] - yy) < .09 * u) & (np.abs(sv[:, 0]) < .1 * u); front.append(sv[m, 2].max() + .045 * u if m.any() else front[-1])
    for i in range(5):
        for sx in (-1, 1): L.append(Layer(*tube([[sx * .07 * u, ys[i], front[i]], [-sx * .07 * u, ys[i + 1], front[i + 1]]], [.011 * u, .011 * u], 5), *cord, 32, ao=.3, shadow=False))
    both = np.concatenate([torso_only(body), skirtV])
    rows = [ring_at(both, waist + d, 40, .12 * u, .035 * u) for d in (-.085 * u, 0, .085 * u)]
    lt = cloth('brown_leather', '#4a2c18', 256, 1) if True else None
    L.append(Layer(*grid(rows, flip=True), lt[0], lt[1], 256, rough=.6, ao=.5))
    build('halfling-woman', L, out)

def knight(out):
    o = dict(H=5.6, body=dict(sex='male', age='old', muscle=.62, weight=.45, height=.55), arms={'r': ((-.3, -1, 0), (-.08, -.55, .85)), 'l': ((.36, -1, .05), (.05, -.3, .95))}, grips=('r', 'l'),
             assets=dict(shirt=SW, suit=SUIT, boots=BOOT, hair=MH + '/hair/long01', **face_assets('006', '01')))
    body, J, E, W3, s = person('oathbound', o, out); u = o['H'] / 6
    st, sn = skin_maps('old_caucasian_male', (.95, .9, .86), 7.)
    md, mn = mail(1024, 62); hd, hn = mail(512, 46)
    waistY = J['spine_01'][1]; legtex = cloth('rough_linen', '#4a443e', 768, 9, None, Image.open(SUIT + '/male_casualsuit01_normal.png'), .5)
    L = body_layers(body, W3, J, st, sn, ['shirt', 'suit', 'boots'], lambda b, c: b in ('pelvis', 'thigh', 'spine', 'clavicle', 'upperarm', 'calf', 'foot', 'ball'), 5200, 900)
    boot = cloth('brown_leather', '#4a3120', 768, 3, Image.open(BOOT + '/boot.png'), None, .8, .5)
    L += [asset(W3, 'shirt', md, mn, 768, 4000, push=.012 * u, rough=.42, metal=.65),
          asset(W3, 'suit', *legtex, 512, 2600, keep=lambda c: W3['boots'][0][:, 1].max() - .14 * u < c[1] < waistY - .1 * u, rough=.95),
          asset(W3, 'boots', *boot, 448, 2400, push=.004 * u, rough=.55)]
    white = recolour(Image.open(MH + '/hair/long01/long01_diffuse.png'), '#d9d6cc', .6)
    L.append(asset(W3, 'hair', white, None, 800, rough=.6, ao=.45, shadow=False))
    L.append(beard_cards(body, J, u, '#d6d2c8', .55))
    L += face_layers(W3, 'grey', '#c8c4ba', o['assets'])
    # hauberk skirt, tabard, belt
    under = np.concatenate([torso_only(body), W3['suit'][0][W3['suit'][0][:, 1] < waistY]]); kneeY = J['calf_l'][1]
    rows = []; prev = None
    for i in range(8):
        yy = waistY + .05 * u - (waistY - (kneeY + .55 * u)) * i / 7; c, r, a = support(under, yy, 40, .16 * u, (.045 + .012 * i) * u)
        if prev is not None: r = np.maximum(r, prev)
        prev = r; rows.append([c + np.array([math.sin(t) * rr * (1 + .025 * math.sin(t * 11) * i / 7), 0, math.cos(t) * rr * (1 + .025 * math.sin(t * 11) * i / 7)]) for t, rr in zip(a, r)])
    L.append(Layer(*grid(rows, (0, 0, 1, .42), flip=False), md, mn, 640, rough=.42, metal=.65, ao=.6))
    # tabard: front and back cloth with a painted sun; ragged hem in the alpha
    torso = np.concatenate([W3['shirt'][0][np.abs(W3['shirt'][0][:, 0]) < .42 * u], np.array([p for row in rows for p in row])])
    td, tn = cloth('rough_linen', '#b8983a', 1024, 7); td = td.crop((0, 0, 280, 1024)); tn = tn.crop((0, 0, 280, 1024))
    a_ = arr(td); yy_, xx = np.mgrid[0:1024, 0:280].astype(float); yy_ /= 1024; xx /= 280
    stain = np.asarray(Image.fromarray((np.random.default_rng(5).random((24, 24)) * 255).astype(np.uint8)).resize((280, 1024), Image.BICUBIC), np.float32) / 255
    a_[..., :3] *= (.86 + .24 * stain)[..., None]
    td = img(a_); d = ImageDraw.Draw(td); cx, cy, R = 140, 270, 72
    for i in range(16):
        t = i / 16 * math.tau; d.polygon([(cx + math.cos(t - .09) * R * .55, cy + math.sin(t - .09) * R * .55), (cx + math.cos(t) * R * (1.25 if i % 2 == 0 else .95), cy + math.sin(t) * R * (1.25 if i % 2 == 0 else .95)), (cx + math.cos(t + .09) * R * .55, cy + math.sin(t + .09) * R * .55)], fill=(104, 30, 24, 255))
    d.ellipse([cx - R * .55, cy - R * .55, cx + R * .55, cy + R * .55], fill=(104, 30, 24, 255))
    a_ = arr(td); rg = np.random.default_rng(6); teeth = np.interp(np.arange(280), np.linspace(0, 279, 12), rg.uniform(.92, 1., 12))
    a_[..., 3] = (yy_ < teeth[None, :]).astype(np.float32)
    a_[(yy_ > .965) | False, 3] *= (stain > .45)[(yy_ > .965)]
    edge = (np.abs(xx - .5) > .465); a_[edge, :3] *= .6; td = img(a_)
    hemY = kneeY + .15 * u; neckY = J['neck_01'][1] - .05 * u
    for front in (True, False):
        g_ = []; prevz = None
        for i in range(16):
            yy = neckY - (neckY - hemY) * i / 15; near = torso[np.abs(torso[:, 1] - yy) < .12 * u]
            if len(near) < 4: near = torso[np.argsort(np.abs(torso[:, 1] - yy))[:40]]
            half = np.interp(i / 15, [0, .12, .4, 1], [.24, .46, .4, .5]) * u; row = []
            for q in np.linspace(-1, 1, 11):
                m = np.abs(near[:, 0] - q * half) < .11 * u
                z = (near[m, 2].max() if front else near[m, 2].min()) if m.any() else np.median(near[:, 2])
                row.append([q * half, yy, z + (.045 * u if front else -.045 * u)])
            row = np.array(row); k = row[:, 2].copy(); row[1:-1, 2] = (k[:-2] + 2 * k[1:-1] + k[2:]) / 4; row[:, 2] = (np.maximum if front else np.minimum)(row[:, 2], k)
            if i > 6 and prevz is not None: row[:, 2] = (np.maximum if front else np.minimum)(row[:, 2], prevz)
            prevz = row[:, 2]; g_.append(row)
        gv = grid(g_ if front else [r[::-1] for r in g_])
        if not front:   # the back hangs plain
            gv = (gv[0], gv[1], [[(x * .9, y * .4 + .02) for x, y in f] for f in gv[2]])
        L.append(Layer(*gv, td, tn, 760 if front else 380, rough=.92, ao=.6))
    belt = torso[np.abs(torso[:, 0]) < .6 * u]
    rows = [ring_at(belt, waistY + .1 * u + d, 44, .12 * u, .03 * u) for d in (-.075 * u, 0, .075 * u)]
    lt = cloth('brown_leather', '#3a2416', 256, 1); L.append(Layer(*grid(rows, flip=True), *lt, 256, rough=.55, ao=.5))
    bz = max(p[2] for p in rows[1]); by = waistY + .1 * u
    brass = solid('#a8843c', 64, .12)
    L.append(Layer(*tube([[0, by, bz - .02 * u], [0, by, bz + .03 * u], [0, by, bz + .035 * u]], [.1 * u, .09 * u, .001], 12), *brass, 64, rough=.35, metal=.8))
    # sword
    grip = (J['middle_01_r'] + J['index_01_r'] + E['thumb_01_r']) / 3; d_ = unit(np.array([0, -.62, .78])); ex = np.array([1., 0, 0])
    steel = solid('#b9bec6', 128, .1); leather = cloth('brown_leather', '#2c1a10', 128, 1)
    at = lambda t: grip + d_ * t * u
    L.append(Layer(*tube([at(-.17), at(.1)], [.034 * u, .034 * u], 10), *leather, 96, rough=.6))
    L.append(Layer(*tube([at(-.27), at(-.23), at(-.18), at(-.165)], [.001, .06 * u, .055 * u, .02 * u], 10), *brass, 64, rough=.35, metal=.8))
    L.append(Layer(*tube([at(.12) - ex * .2 * u, at(.12), at(.12) + ex * .2 * u], [.022 * u, .04 * u, .022 * u], 8), *brass, 64, rough=.35, metal=.8))
    L.append(Layer(*tube([at(.13), at(1.3), at(1.9), at(2.12)], [.07 * u, .056 * u, .042 * u, .001], 4, squash=.24), *steel, 128, rough=.28, metal=.85))
    # shield: planks, iron rim and boss, scarred paint
    size = 768; y_, x_ = np.mgrid[0:size, 0:size] / size; rg = np.random.default_rng(9)
    plank = (x_ * 7).astype(int); tone = rg.uniform(.75, 1.1, 8)[plank]
    grain = np.asarray(Image.fromarray((rg.random((12, 220)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
    seam = np.clip(1 - np.abs((x_ * 7) % 1 - .5) * 2, 0, 1) ** .15
    c = rgb('#8a743a') * (tone * (.75 + .5 * grain) * seam)[..., None]
    chip = np.asarray(Image.fromarray((rg.random((40, 40)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
    for _ in range(70):
        x0, y0 = rg.uniform(.1, .9, 2); a_ = rg.uniform(-.5, .5) + 1.2; t = np.clip((x_ - x0) * math.cos(a_) + (y_ - y0) * math.sin(a_), 0, rg.uniform(.02, .12))
        c[np.hypot(x_ - x0 - t * math.cos(a_), y_ - y0 - t * math.sin(a_)) < .0025] *= rg.uniform(.55, 1.5)
    c *= (.82 + .3 * chip)[..., None]
    rr = np.hypot(x_ - .5, y_ - .5) * 2; iron = rr > .9; c[iron] = rgb('#6a6c70') * (.75 + .5 * chip[iron])[..., None]
    rivet = (np.abs(rr - .95) < .025) & (np.abs((np.arctan2(y_ - .5, x_ - .5) * 24 / math.tau) % 1 - .5) < .14); c[rivet] = rgb('#a8aaae')
    sd = img(np.dstack([c, np.ones_like(rr)])); sn_ = bumps((seam * .5 + grain * .1 + iron * .6 + rivet * .5).astype(np.float32), 2.5)
    cpos = (J['hand_l'] + J['lowerarm_l']) / 2 + np.array([.2 * u, .02 * u, .13 * u]); nn = unit(np.array([.55, 0, .83])); e1 = unit(np.cross([0, 1, 0], nn)); e2 = np.cross(nn, e1); R = .98 * u
    prof = [(.001, .14), (.14, .135), (.5, .09), (.9, .04), (1, .02), (1, -.02), (.9, -.01), (.001, .02)]
    pts = [[cpos + nn * dz * u + (e1 * math.cos(t) + e2 * math.sin(t)) * rad * R for t in np.linspace(0, math.tau, 33)] for rad, dz in prof]
    sv, sf, _ = grid(pts)
    flat = lambda i: (.5 + float((sv[i] - cpos) @ e1) / R * .5, .5 + float((sv[i] - cpos) @ e2) / R * .5)
    a0 = sv[sf[40]];
    if np.cross(a0[1] - a0[0], a0[2] - a0[0]) @ nn < 0: sf = [q[::-1] for q in sf]
    L.append(Layer(sv, sf, [[flat(i) for i in q] for q in sf], sd, sn_, 640, rough=.6, metal=.15))
    L.append(Layer(*tube([cpos + nn * .11 * u, cpos + nn * .17 * u, cpos + nn * .22 * u, cpos + nn * .235 * u], [.2 * u, .17 * u, .09 * u, .001], 14), *steel, 96, rough=.35, metal=.85))
    build('oathbound', L, out)

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True)
    fns = {'halfling-woman': halfling, 'oathbound': knight}
    for n in sys.argv[2:] or fns: fns[n](out)
