"""Beastmen with heads taken from free animal models (mint.gg, CC0) on the dog-man's soldier body.
python3 heads.py OUT [dogman goatman sheepman ratman pigman]"""
import sys, os, math, inspect
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import creatures as K, creature_heads_extra as B
from creatures import mix, V3, noise, unit, layer, Layer
from sculpt import bake, unwrap, vnormals
from glb import load

# eye and neck cut in the source model's own units (y up, z forward); size = our head units per source unit
ANIMALS = {
  'dogman': dict(file='german-shepherd-dog', eye=(.49, .755), size=2.15, cut=((.22, .59), (.74, .67)), tilt=0, horns=None),
  'goatman': dict(file='billy-goat', eye=(.515, .74), size=1.85, cut=((.33, .62), (.55, .83)), tilt=0, horns=(.13, .4, .2), keep=(.72, .02)),
  'sheepman': dict(file='merino-sheep', eye=(.64, .74), size=1.75, cut=((.44, .64), (.5, .87)), tilt=0, horns=(.15, .36, .42)),
  'ratman': dict(file='brown-rat', eye=(.62, .765), size=1.9, cut=((.33, .65), (.58, .81)), tilt=0, horns=None),
  'pigman': dict(file='farm-boar', eye=(.17, .72), size=1.75, cut=((.05, .50), (.3, .95)), tilt=.22, horns=None),
}

def clip(V, F, UV, s):
    """Keep where s > 0; triangles that cross are cut. Returns corners per face and the new edge points."""
    faces = []; edge = []
    for f in F:
        sv = s[f]
        if (sv <= 0).all(): continue
        poly = []
        for i in range(3):
            a, b = f[i], f[(i + 1) % 3]
            if s[a] > 0: poly.append((V[a], UV[a]))
            if (s[a] > 0) != (s[b] > 0):
                t = s[a] / (s[a] - s[b]); q = (V[a] + (V[b] - V[a]) * t, UV[a] + (UV[b] - UV[a]) * t); poly.append(q); edge.append(q)
        for i in range(1, len(poly) - 1): faces.append([poly[0], poly[i], poly[i + 1]])
    return faces, edge

def head(name, O, k, neck, H):
    a = ANIMALS[name]; V, F, UV, tex, nor = load(f"/root/w/mint/{a['file']}.glb")
    (cy, cz), (ny, nz) = a['cut']
    front = V[((V[:, 1] - cy) * ny + (V[:, 2] - cz) * nz > 0) & (V[:, 2] > cz)]; off = (front[:, 0].min() + front[:, 0].max()) / 2   # not every model sits on x = 0
    V = V - [off, 0, 0]; print(name, 'head was off centre by', round(float(off), 3))
    s = (V[:, 1] - cy) * ny + (V[:, 2] - cz) * nz
    if a['horns']:
        x, y, z = a['horns']; s = np.where((np.abs(V[:, 0]) > x) & (V[:, 1] > y) & (V[:, 2] > z), 1., s)
    if a.get('keep'): s = np.where((V[:, 2] > a['keep'][0]) & (V[:, 1] > a['keep'][1]), 1., s)
    faces, edge = clip(V, F, UV, s)
    eye = V3(0, *a['eye']); ours = O + V3(0, .025, .27) * k; t = a['tilt']; R = np.array([[1, 0, 0], [0, math.cos(t), math.sin(t)], [0, -math.sin(t), math.cos(t)]])
    T = lambda p: ours + (p - eye) @ R.T * a['size'] * k
    tris = [(T(np.array([c[0] for c in f])), np.array([c[1] for c in f])) for f in faces]
    # a neck from the cut down into the collar
    n3 = R @ V3(0, ny, nz); E = [(T(p), u) for p, u in edge if abs((p[1] - cy) * ny + (p[2] - cz) * nz) < 1e-6 and abs(p[0]) < .3]
    if E:
        P = np.array([e[0] for e in E]); U = np.array([e[1] for e in E]); c = (P.max(0) + P.min(0)) / 2; up = unit(np.cross(n3, [1, 0, 0]));
        if up[2] > 0: up = -up
        ang = np.arctan2((P - c) @ up, P[:, 0]); n = 28; ring = []; ru = []
        for q in np.linspace(-math.pi, math.pi, n + 1):
            d = np.abs((ang - q + math.pi) % math.tau - math.pi); m = d < .28
            i = np.flatnonzero(m)[np.argmax(np.linalg.norm(P[m] - c, axis=1))] if m.any() else np.argmin(d)
            ring.append(c + (P[i] - c) * .97); ru.append(U[i])
        ring = np.array(ring); ru = np.array(ru)
        T_ = np.asarray(tex, np.float64); cols = T_[np.clip(((1 - ru[:, 1]) * T_.shape[0]).astype(int), 0, T_.shape[0] - 1), np.clip((ru[:, 0] * T_.shape[1]).astype(int), 0, T_.shape[1] - 1)]
        off = np.linalg.norm(cols - np.median(cols, 0), axis=1); ru[off > 55] = ru[np.argmin(off)]
        low = np.array([neck + V3(math.cos(q) * .25 * k, -.05 * k, -math.sin(q) * .24 * k - .02 * k) for q in np.linspace(-math.pi, math.pi, n + 1)])
        # leave the cut heading back and down, so the nape is round rather than a flat roof
        ctrl = ring - n3 * .3 * k; ctrl[:, 0] *= .97
        rows = [(1 - t) ** 2 * ring + 2 * t * (1 - t) * ctrl + t * t * low for t in np.linspace(0, 1, 6)]
        for r in range(5):
            for j in range(n):
                q = [rows[r][j], rows[r][j + 1], rows[r + 1][j + 1], rows[r + 1][j]]; u = [ru[j], ru[j + 1], ru[j + 1], ru[j]]
                for ids in ((0, 1, 2), (0, 2, 3)):
                    p3 = np.array([q[i] for i in ids]); nn = np.cross(p3[1] - p3[0], p3[2] - p3[0])
                    if nn @ (p3.mean(0) - (c + neck) / 2) < 0: ids = ids[::-1]
                    tris.append((np.array([q[i] for i in ids]), np.array([u[i] for i in ids])))
    # weld, unwrap afresh, and carry the source colour and relief across
    at = {}; vs = []; fs = []
    for p, u in tris:
        ids = []
        for q in p:
            key = tuple(np.round(q, 4)); i = at.get(key)
            if i is None: i = at[key] = len(vs); vs.append(q)
            ids.append(i)
        if len(set(ids)) == 3: fs.append((ids, p, u))
    Vn = np.array(vs); F2 = [f[0] for f in fs]; uv = unwrap(Vn, F2)
    extra = []
    for ids, p, u in fs:
        e1, e2 = p[1] - p[0], p[2] - p[0]; d1, d2 = u[1] - u[0], u[2] - u[0]; r = d1[0] * d2[1] - d2[0] * d1[1]
        tb = (unit((e1 * d2[1] - e2 * d1[1]) / r), unit((e2 * d1[0] - e1 * d2[0]) / r)) if abs(r) > 1e-12 else (V3(1, 0, 0), V3(0, 1, 0))
        extra.append(np.array([np.r_[u[i], tb[0], tb[1]] for i in range(3)]))
    C_ = np.asarray(tex, np.float64) / 255; M = np.asarray(nor, np.float64) / 127.5 - 1 if nor else None
    def look(img, u):
        h, w = img.shape[:2]; return img[np.clip(((1 - u[:, 1]) * h).astype(int), 0, h - 1), np.clip((u[:, 0] * w).astype(int), 0, w - 1)]
    def paint(P, N, X):
        u = X[:, :2]; col = look(C_, u)
        fur = noise(P, (95, 17, 95), 2) * .6 + noise(P, (180, 45, 180), 3) * .4
        col = col * (.8 + .4 * fur)[:, None]
        hn = N
        if M is not None:
            m = look(M, u); t = unit(X[:, 2:5] - N * (X[:, 2:5] * N).sum(1)[:, None]); b = np.cross(N, t); b *= np.sign((b * X[:, 5:8]).sum(1) + 1e-12)[:, None]
            hn = unit(t * m[:, 0:1] + b * m[:, 1:2] + N * m[:, 2:3])
        e = .003; g = np.stack([(noise(P + d, (95, 17, 95), 2) - noise(P - d, (95, 17, 95), 2)) / (2 * e) for d in np.eye(3) * e], 1) * .0045
        g -= N * (g * N).sum(1)[:, None]
        return col, unit(hn - g)
    texture, normal = bake(Vn, F2, uv, 1024, paint, extra)
    # the colour of the coat at the neck, for the arms and hands
    low_ = look(C_, np.array([u for _, u in E])) if E else C_[::16, ::16].reshape(-1, 3)
    print(name, 'head triangles', len(F2))
    return Layer(Vn, F2, uv, texture, normal, 1500, rough=.72, ao=.6), np.median(low_, 0)

_src = inspect.getsource(K.dogman)
_old = _src[_src.index('    S = Shape()'):_src.index('    # body\n')]
_new = '''    neck = J['neck_01']; hl, coat = head(NAME, O, k, neck, H); L = [hl]
    def fur(p, n): return coat * (.7 + .6 * (noise(p, (90, 16, 90), 2) * .6 + noise(p, (170, 40, 170), 3) * .4))[:, None]
    fine = lambda p: .0075 * noise(p, (85, 14, 85), 2) + .003 * noise(p, (200, 60, 200), 7)
    if NAME == 'ratman': B.extras('ratman', L, T, k); L = L[:2]
'''
_src = _src.replace(_old, _new).replace('def dogman(out):', 'def soldier(out, NAME):').replace("'dogman'", 'NAME')
_ns = dict(K.__dict__); _ns.update(head=head, B=B)
exec(_src, _ns); soldier = _ns['soldier']

if __name__ == '__main__':
    import bpy
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True)
    for n in sys.argv[2:] or ANIMALS: soldier(out, n)
