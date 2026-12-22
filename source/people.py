"""People for the walkthrough: MakeHuman (MPFB, CC0) base body and shape targets, posed, dressed and thinned
in Blender (pip bpy). Usage: python3 people.py OUTDIR [name ...]   MPFB=<repo>/src/mpfb/data
Writes <name>.glb-free JSON: non-indexed position, normal, linear colour and finish type, in feet, +y up, +z front."""
import sys, os, json, gzip, math
import numpy as np, bpy, bmesh
from mathutils import Vector

D = os.environ.get('MPFB', '/root/mh/mpfb2/src/mpfb/data')
V0 = []; F = {}; g = None
for l in open(D + '/3dobjs/base.obj'):
    if l.startswith('v '): V0.append([float(a) for a in l.split()[1:4]])
    elif l.startswith('g '): g = l.split()[1]
    elif l.startswith('f '): F.setdefault(g, []).append([int(a.split('/')[0]) - 1 for a in l.split()[1:]])
V0 = np.array(V0); NV = len(V0)
GROUPS = json.load(open(D + '/mesh_metadata/basemesh_vertex_groups.json'))
RIG = json.load(open(D + '/rigs/standard/rig.game_engine.json')); RIG = RIG.get('bones', RIG)
WJ = json.load(open(D + '/rigs/standard/weights.game_engine.json'))['weights']
BONES = list(RIG); W = np.zeros((NV, len(BONES)))
for b, lst in WJ.items():
    for i, w in lst:
        if i < NV: W[i, BONES.index(b)] = w
W /= np.maximum(W.sum(1), 1e-9)[:, None]
DOM = np.array(BONES)[W.argmax(1)]

def target(name, weight, V):
    if weight < 1e-3: return
    with gzip.open(f'{D}/targets/{name}.target.gz', 'rt') as f:
        for l in f:
            if l[0] != '#':
                p = l.split()
                if len(p) == 4 and int(p[0]) < NV: V[int(p[0])] += weight * np.array([float(p[1]), float(p[2]), float(p[3])])

def shape(sex='male', age='young', muscle=.5, weight=.5, height=.5, race=(1, 0, 0), extra=()):
    V = V0.copy()
    ms = [('minmuscle', max(0, 1 - 2 * muscle)), ('averagemuscle', 1 - abs(2 * muscle - 1)), ('maxmuscle', max(0, 2 * muscle - 1))]
    ws = [('minweight', max(0, 1 - 2 * weight)), ('averageweight', 1 - abs(2 * weight - 1)), ('maxweight', max(0, 2 * weight - 1))]
    for r, x in zip(('caucasian', 'african', 'asian'), race): target(f'macrodetails/{r}-{sex}-{age}', x, V)
    for m, a in ms:
        for w, b in ws:
            if a * b < 1e-3: continue
            target(f'macrodetails/universal-{sex}-{age}-{m}-{w}', a * b, V)
            if height != .5: target(f'macrodetails/height/{sex}-{age}-{m}-{w}-{"max" if height > .5 else "min"}height', a * b * abs(2 * height - 1), V)
    for n, x in extra: target(n, x, V)
    return V

def joint(V, spec):
    s = spec['strategy']
    if s == 'CUBE': a, b = GROUPS[spec['cube_name']][0]; return V[a:b + 1].mean(0)
    if s == 'VERTEX': return V[spec['vertex_index']]
    if s == 'MEAN': return V[spec['vertex_indices']].mean(0)
    raise ValueError(s)

def unit(v): return v / (np.linalg.norm(v) + 1e-12)
def rot(axis, ang):
    x, y, z = unit(axis); c, s = math.cos(ang), math.sin(ang); C = 1 - c
    return np.array([[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]])
def aim(a, b):
    a, b = unit(a), unit(b); ax = np.cross(a, b)
    return np.eye(3) if np.linalg.norm(ax) < 1e-6 else rot(ax, math.acos(np.clip(a @ b, -1, 1)))

def pose(V, arms, grips, headY=0.):
    """arms: {'l'|'r': (upper direction, fore direction)}. Linear blend skinning in numpy."""
    H = {b: joint(V, RIG[b]['head']) for b in BONES}; T = {b: joint(V, RIG[b]['tail']) for b in BONES}
    local = {}
    for s, (up, fore) in arms.items():
        R1 = aim(T['upperarm_' + s] - H['upperarm_' + s], np.array(up, float)); local['upperarm_' + s] = R1
        local['lowerarm_' + s] = R1.T @ aim(R1 @ (T['lowerarm_' + s] - H['lowerarm_' + s]), np.array(fore, float)) @ R1
    for s in grips:
        across = H['index_01_' + s] - H['pinky_01_' + s]; finger = T['middle_01_' + s] - H['middle_01_' + s]
        n = unit(np.cross(across, finger))
        if n @ (T['thumb_03_' + s] - H['index_01_' + s]) < 0: n = -n    # the palm side is the thumb's side
        ax = np.cross(finger, n)
        for f in ('index', 'middle', 'ring', 'pinky'):
            for j, a in (('01', 1.0), ('02', 1.25), ('03', .9)): local[f'{f}_{j}_{s}'] = rot(ax, a)
    if headY: local['head'] = rot([0, 1, 0], headY)
    M = {}
    def world(b):
        if b in M: return M[b]
        p = RIG[b].get('parent'); R, t = world(p) if p else (np.eye(3), np.zeros(3))
        L = local.get(b, np.eye(3)); h = H[b]
        M[b] = (R @ L, R @ (h - L @ h) + t); return M[b]
    out = np.zeros_like(V)
    for i, b in enumerate(BONES):
        R, t = world(b); out += W[:, i:i + 1] * (V @ R.T + t)
    free = W.sum(1) < .5; out[free] = V[free]
    J = {b: M[b][0] @ H[b] + M[b][1] for b in BONES}; E = {b: M[b][0] @ T[b] + M[b][1] for b in BONES}
    return out, J, E

# ---------- meshes ----------
def lin(h):
    c = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(c < .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
def mixh(a, b, t): return '#%02x%02x%02x' % tuple(int(int(a[i:i + 2], 16) * (1 - t) + int(b[i:i + 2], 16) * t) for i in (1, 3, 5))

class Figure:
    def __init__(self): self.parts = []
    def part(self, verts, faces, col, fin, tris=None, smooth=True, mats=None):
        """col: '#rrggbb' or an (n,3) linear array. tris: thin to about this many in Blender."""
        verts = np.asarray(verts, float); C = col if isinstance(col, np.ndarray) else np.tile(lin(col), (len(verts), 1))
        used = sorted({i for f in faces for i in f}); at = {v: k for k, v in enumerate(used)}
        me = bpy.data.meshes.new('p'); me.from_pydata([tuple(verts[i]) for i in used], [], [[at[i] for i in f] for f in faces]); me.validate()
        a = me.color_attributes.new('c', 'FLOAT_COLOR', 'POINT'); a.data.foreach_set('color', np.c_[C[used], np.ones(len(used))].astype(np.float32).ravel())
        if mats:
            for k in mats[1]: me.materials.append(bpy.data.materials.new('m'))
            me.polygons.foreach_set('material_index', np.array(mats[0], np.int32))
        o = bpy.data.objects.new('p', me); bpy.context.scene.collection.objects.link(o)
        n = sum(len(f) - 2 for f in faces)
        if tris and n > tris:
            m = o.modifiers.new('d', 'DECIMATE'); m.ratio = tris / n
        dg = bpy.context.evaluated_depsgraph_get(); ev = o.evaluated_get(dg).to_mesh()
        ev.calc_loop_triangles()
        P = np.empty(len(ev.vertices) * 3, np.float32); ev.vertices.foreach_get('co', P); P = P.reshape(-1, 3)
        T = np.empty(len(ev.loop_triangles) * 3, np.int32); ev.loop_triangles.foreach_get('vertices', T)
        col4 = np.empty(len(ev.vertices) * 4, np.float32); ev.color_attributes['c'].data.foreach_get('color', col4); col4 = col4.reshape(-1, 4)[:, :3]
        N = np.empty(len(ev.vertices) * 3, np.float32); ev.vertices.foreach_get('normal', N); N = N.reshape(-1, 3)
        if not smooth:
            tp = P[T].reshape(-1, 3, 3); fn = np.cross(tp[:, 1] - tp[:, 0], tp[:, 2] - tp[:, 0]); fn /= np.linalg.norm(fn, axis=1)[:, None] + 1e-12; NN = np.repeat(fn, 3, 0)
        else: NN = N[T]
        C3 = col4[T].copy(); FT = np.full(len(T), fin)
        if mats:
            mi = np.array([ev.polygons[t.polygon_index].material_index for t in ev.loop_triangles]).repeat(3)
            for k, (c, f) in enumerate(mats[1]):
                if c is not None: C3[mi == k] = c * (1 + .06 * np.sin(P[T][mi == k] @ [9.1, 13.7, 11.3]))[..., None]; FT[mi == k] = f
        self.parts.append((P[T], NN, C3, FT))
        bpy.data.objects.remove(o); bpy.data.meshes.remove(me)
    def loft(self, rings, col, fin, seg=14, cap=False, **kw):
        """rings: list of (centre, rx, rz) level ellipses or an (n,seg,3) array of points."""
        if isinstance(rings, np.ndarray): P = rings; seg = P.shape[1]
        else:
            a = np.arange(seg) / seg * math.tau
            P = np.array([[c + np.array([math.sin(q) * rx, 0, math.cos(q) * rz]) for q in a] for c, rx, rz in rings])
        n = len(P); V = P.reshape(-1, 3)
        Fc = [[i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j] for i in range(n - 1) for j in range(seg)]
        if cap: Fc += [[j for j in range(seg)][::-1], [(n - 1) * seg + j for j in range(seg)]]
        # outward
        c = V.mean(0); f0 = V[Fc[len(Fc) // 2]];
        if np.cross(f0[1] - f0[0], f0[2] - f0[0]) @ (f0.mean(0) - P[len(P) // 2].mean(0)) < 0: Fc = [f[::-1] for f in Fc]
        self.part(V, Fc, col, fin, **kw)
    def rod(self, a, b, r0, r1, col, fin, seg=7):
        a, b = np.array(a, float), np.array(b, float); u = unit(b - a); e1 = unit(np.cross(u, [0, 0, 1] if abs(u[2]) < .9 else [1, 0, 0])); e2 = np.cross(u, e1)
        P = np.array([[c + (e1 * math.cos(q) + e2 * math.sin(q)) * r for q in np.arange(seg) / seg * math.tau] for c, r in ((a, r0), (b, r1))])
        self.loft(P, col, fin, cap=True, smooth=seg > 6)
    def ball(self, c, r, col, fin, seg=8):
        r = np.array([r, r, r] if np.isscalar(r) else r, float)
        P = np.array([[np.array(c) + r * [math.sin(t) * math.sin(q), -math.cos(t), math.sin(t) * math.cos(q)] for q in np.arange(seg) / seg * math.tau] for t in np.linspace(.12, math.pi - .12, max(4, seg - 2))])
        self.loft(P, col, fin, cap=True)
    def data(self):
        P, N, C, T = (np.concatenate([p[i] for p in self.parts]) for i in range(4))
        return dict(p=np.round(P, 4).ravel().tolist(), n=np.round(N, 3).ravel().tolist(), c=np.round(C, 4).ravel().tolist(), t=T.astype(int).tolist()), len(T) // 3

def normals(V, faces):
    N = np.zeros_like(V)
    for f in faces:
        p = V[f]; n = np.cross(p[2] - p[0], p[3 % len(f)] - p[1]) if len(f) == 4 else np.cross(p[1] - p[0], p[2] - p[0])
        N[f] += n
    return N / (np.linalg.norm(N, axis=1)[:, None] + 1e-12)

# ---------- one person ----------
def person(o):
    V = shape(**o['body'])
    # small folk and others: a larger head and feet about their own joints, before posing
    for key, bones, pivot in (('headS', ('head',), 'head'), ('footS', ('foot_l', 'ball_l'), 'foot_l'), ('footS', ('foot_r', 'ball_r'), 'foot_r')):
        s = o.get(key, 1)
        if s == 1: continue
        w = sum(W[:, BONES.index(b)] for b in bones)[:, None]; c = joint(V, RIG[pivot]['head']); sel = np.zeros(NV, bool)
        sel |= w[:, 0] > 0
        if pivot == 'head':   # eyes and the hair helper go with the head
            for n in ('helper-l-eye', 'helper-r-eye'): a, b = GROUPS[n][0]; w[a:b + 1] = 1; sel[a:b + 1] = True
        V = V + sel[:, None] * w * (V - c) * (s - 1)
    V, J, E = pose(V, o['arms'], o.get('grips', ()), o.get('turn', 0))
    body = F['body']; used = sorted({i for f in body for i in f})
    lo, hi = V[used, 1].min(), V[used, 1].max(); k = o['H'] / (hi - lo); mid = np.array([V[used, 0].mean(), lo, J['pelvis'][2]])
    V = (V - mid) * k; J = {b: (p - mid) * k for b, p in J.items()}; E = {b: (p - mid) * k for b, p in E.items()}
    H = o['H']; u = H / 6; fig = Figure(); N = normals(V, body)
    eyes = [V[GROUPS[n][0][0]:GROUPS[n][0][1] + 1] for n in ('helper-l-eye', 'helper-r-eye')]
    ec = [e.mean(0) for e in eyes]; er = (eyes[0].max(0) - eyes[0].min(0))[1] / 2; eyeY = (ec[0][1] + ec[1][1]) / 2
    headv = np.where(DOM == 'head')[0]; headv = headv[headv < 13380]
    crown = V[headv, 1].max(); hs = crown - eyeY                        # eye line to top of skull
    front = V[headv, 2].max(); hz = (V[headv, 2].min() + front) / 2
    chinY = eyeY - hs * 1.0
    face = lambda fs, test: [f for f in fs if all(test(i) for i in f)]
    zone = lambda names: np.isin(DOM, names)
    ARMS = ['clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r']; FORE = ['lowerarm_l', 'lowerarm_r']
    TORSO = ['pelvis', 'spine_01', 'spine_02', 'spine_03']; LEGS = ['thigh_l', 'thigh_r', 'calf_l', 'calf_r']; FEET = ['foot_l', 'foot_r', 'ball_l', 'ball_r']
    hipY, kneeY, ankleY = J['thigh_l'][1], J['calf_l'][1], J['foot_l'][1]; waistY = J['spine_02'][1] - .02 * u; neckY = J['neck_01'][1]

    skin = o['skin']; hair = o['hair']
    # ---- skin: head, neck, hands (and bare feet) ----
    skinC = np.tile(lin(skin), (NV, 1))
    def tint(mask, col, a=1.): skinC[mask] = skinC[mask] * (1 - a) + lin(col) * a
    x, y, z = V.T
    for c in ec:                                                          # eyebrows and lash line
        tint(((x - c[0]) / (er * 1.3)) ** 2 + ((y - c[1]) / (er * .75)) ** 2 < 1, '#3a2018', .35)
    mouthY = eyeY - hs * .58
    tint((np.abs(x) < er * 1.7) & (np.abs(y - mouthY) < hs * .06) & (z > ec[0][2] - er * .2), '#8a3a34', .55)
    tint(((np.abs(x) - er * 2.6) ** 2 + (y - (eyeY - hs * .34)) ** 2 < (er * 1.5) ** 2) & (z > ec[0][2] - er), '#c0503c', .16)
    if o.get('stubble'): tint((y < mouthY + hs * .14) & (y > chinY - hs * .05) & (z > hz) & (DOM == 'head'), hair, .28)
    keep = zone(['head', 'neck_01'] + [b for b in BONES if b.split('_')[0] in ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky')]) | (zone(FORE) if o.get('bareForearms') else False)
    if o.get('barefoot'): keep = keep | zone(FEET) | (zone(['calf_l', 'calf_r']) & (y < ankleY + .09 * u))
    near = keep.copy()
    for f in body:                                                        # one ring more, so no gap shows at cuffs
        if any(keep[i] for i in f): near[f] = True
    headF = face(body, lambda i: DOM[i] in ('head', 'neck_01'))
    headF += [f for f in body if f not in headF and any(DOM[i] in ('head', 'neck_01') for i in f) and max(set(DOM[f]), key=list(DOM[f]).count) in ('head', 'neck_01')]
    fig.part(V, headF, skinC, 11, tris=o.get('headTris', 2100))
    for s in 'lr':
        fig.part(V, [f for f in body if any(DOM[i].endswith('_' + s) and DOM[i].split('_')[0] in ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky') for i in f)], skinC, 11, tris=550)
    if o.get('barefoot'):
        for s in 'lr':
            fig.part(V, [f for f in body if any(DOM[i] in ('foot_' + s, 'ball_' + s) for i in f)], skinC, 11, tris=380)
    for c in ec:
        side = 1 if c[0] > 0 else -1; pts = []
        for dx, dy in ((-1.3, 1.45), (0, 1.72), (1.35, 1.45)):
            q = np.array([c[0] + side * dx * er, c[1] + dy * er, 0]); m = (np.abs(x[headv] - q[0]) < er * .7) & (np.abs(y[headv] - q[1]) < er * .7)
            q[2] = (z[headv][m].max() if m.any() else c[2] + er) + .004 * u; pts.append(q)
        for a, b in zip(pts, pts[1:]): fig.rod(a, b, .011 * u, .011 * u, mixh(hair, '#3a2a20', .4), 8, seg=4)
    for e, c in zip(eyes, ec):                                            # eyes: white ball, iris and pupil set on it
        r = er * .93
        fig.ball(c, r, '#cfc4b4', 7, seg=8)
        fig.ball(c + [0, 0, r * .82], [r * .52, r * .52, r * .24], o.get('iris', '#4a2c14'), 7, seg=8)
        fig.ball(c + [0, 0, r * 1.02], [r * .22, r * .22, r * .09], '#0a0605', 7, seg=6)

    # ---- the clothed body: one skin, pushed out where covered, so there are no gaps between garments ----
    mats = [(None, None, 0)]
    def mat(col, out, fin):
        mats.append((col, out, fin)); return len(mats) - 1
    top = mat(o['top'], .05, o.get('topFin', 3)); slv = mat(o['sleeve'], o.get('sleeveOut', .052), o.get('sleeveFin', 3))
    legm = mat(o['legs'], .028, 3) if o.get('legs') else 0
    boot = mat(o['boots'], .058, 1) if o.get('boots') else 0
    long = any(h['bottom'] == 'ankle' for h in o.get('hang', ())); shinH = any(h['bottom'] == 'shin' for h in o.get('hang', ()))
    hands = ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky')
    fs, fm = [], []
    for f in body:
        ds = [DOM[i] for i in f]; d = max(set(ds), key=ds.count); cy = y[f].mean(); base = d.split('_')[0]
        if base in ('head', 'neck') or base in hands: continue
        if base in ('clavicle', 'upperarm', 'spine'):
            cc = V[f].mean(0); sd = 'l' if cc[0] > 0 else 'r'; p0 = J['upperarm_' + sd]; ax = unit(J['lowerarm_' + sd] - p0)
            base = 'upperarm' if (cc - p0) @ ax > .02 * u and abs(cc[0]) > abs(p0[0]) * .8 else 'spine'
        if o.get('barefoot') and base in ('foot', 'ball'): continue
        if (long and base in ('thigh', 'calf') and cy > ankleY + .3 * u) or (shinH and base == 'thigh' and cy < hipY - .5 * u): continue   # never seen
        if base in ('foot', 'ball') or (base == 'calf' and boot and cy < ankleY + (kneeY - ankleY) * .5): m = boot
        elif base in ('thigh', 'calf') or (base == 'pelvis' and cy < waistY): m = legm or (top if base == 'pelvis' else 0)
        elif base == 'lowerarm': m = 0 if o.get('bareForearms') else slv
        elif base in ('upperarm',): m = slv
        else: m = top
        fs.append(f); fm.append(m)
    off = np.zeros(NV); cnt = np.zeros(NV)
    for f, m in zip(fs, fm):
        off[f] += mats[m][1] or 0; cnt[f] += 1
    off /= np.maximum(cnt, 1)
    Vc = V + N * (off * u)[:, None]; total = max(1, len(fs))
    for m, (c, _, fin) in enumerate(mats):
        part = [f for f, q in zip(fs, fm) if q == m]
        if part: fig.part(Vc, part, c if c else skinC, fin if c else 11, tris=max(120, int(o.get('bodyTris', 3000) * len(part) / total)))

    # ---- hanging cloth: rings that follow the body below and never draw in again ----
    torsoish = np.isin(DOM, TORSO + LEGS + FEET); torsoish[13380:] = False
    def section(yy, seg, out, band=.16):
        m = torsoish & (np.abs(y - yy) < band * u)
        if m.sum() < 8: m = torsoish & (np.abs(y - yy) < band * 3 * u)
        c = np.array([0, yy, (V[m, 2].max() + V[m, 2].min()) / 2]); d = V[m] - c; a = np.arange(seg) / seg * math.tau
        r = np.array([max(.08 * u, (d[:, 0] * math.sin(q) + d[:, 2] * math.cos(q)).max()) for q in a])      # support function: a convex wrap
        return c, r + out * u
    def hang(top, bottom, col, fin, flare=0., folds=0., seg=22, rows=7, out=.07, tris=None, ragged=0.):
        a = np.arange(seg) / seg * math.tau; P = []; prev = None; z0 = None
        for i in range(rows):
            t = i / (rows - 1); yy = top + (bottom - top) * t; c, r = section(max(yy, ankleY + .05 * u), seg, out)
            if prev is not None: r = np.maximum(r, prev)
            prev = r; rr = (r + flare * u * t) * (1 + folds * t * np.cos(a * 9 + i * .4))
            yo = np.full(seg, yy) + (ragged * u * np.array([((j * 7919) % 11) / 11 - .5 for j in range(seg)]) if i == rows - 1 else 0)
            P.append(np.c_[np.sin(a) * rr, yo, c[2] + np.cos(a) * rr])
        P = np.array(P); cloth.append(P); fig.loft(P, col, fin, tris=tris)
    cloth = []
    for s in o.get('hang', ()):
        kw = dict(s); kw['top'] = {'waist': waistY, 'hip': hipY + .1 * u, 'chest': J['spine_03'][1]}[kw.pop('top', 'waist')]
        kw['bottom'] = {'thigh': (hipY + kneeY) / 2, 'knee': kneeY, 'shin': (kneeY + ankleY) / 2, 'ankle': ankleY * .6, 'hip': hipY}[kw.pop('bottom')]
        hang(**kw)
    def band(yy, h, col, fin, out, seg=22):
        P = []
        for d in (-h / 2, h / 2):
            c, r = section(yy + d, seg, out); a = np.arange(seg) / seg * math.tau; P.append(np.c_[np.sin(a) * r, np.full(seg, yy + d), c[2] + np.cos(a) * r])
        fig.loft(np.array(P), col, fin)
    if o.get('belt'):
        band(waistY, .13 * u, o['belt'], 1, .095)
        c, r = section(waistY, 22, .1); fig.ball(c + [0, 0, r[0]], [.075 * u, .075 * u, .03 * u], '#b08a3c', 2)
    def stripe(w, top, bottom, col, fin, out):     # a tabard panel or apron down the front
        P = []; prev = 0
        for i in range(9):
            yy = top + (bottom - top) * i / 8; c, r = section(max(yy, ankleY + .05 * u), 40, out)
            zz = c[2] + r[0]
            for Q in cloth:
                ys = Q[:, 0, 1]
                if ys[-1] - .05 <= yy <= ys[0] + .05: zz = max(zz, np.interp(yy, ys[::-1], Q[::-1, :, 2].max(1)) + .05 * u)
            prev = max(prev, zz)
            P.append([[q * w * u * (1 + .25 * i / 8), yy, prev - abs(q) ** 2 * .05 * u] for q in np.linspace(-1, 1, 5)])
        P = np.array(P); n, m = P.shape[:2]; fs = [[i * m + j, (i + 1) * m + j, (i + 1) * m + j + 1, i * m + j + 1] for i in range(n - 1) for j in range(m - 1)]
        fig.part(P.reshape(-1, 3), fs, col, fin)
    for p in o.get('panels', ()):
        stripe(p[0], {'waist': waistY, 'chest': J['spine_03'][1] + .25 * u, 'neck': neckY - .1 * u}[p[1]], {'thigh': (hipY + kneeY) / 2, 'shin': (kneeY + ankleY) / 2, 'ankle': ankleY, 'waist': waistY}[p[2]], p[3], 3, p[4])
    if o.get('buttons'):
        for i in range(o['buttons']):
            yy = waistY + (neckY - waistY) * (.22 + i * .2); c, r = section(yy, 40, .07); fig.ball(c + [0, 0, r[0]], .032 * u, '#d8b040', 2, seg=6)
    if o.get('collar'):
        cz = J['neck_01'][2]; m = (np.abs(y - (neckY + .07 * u)) < .08 * u) & np.isin(DOM, ['neck_01', 'head']); rx = np.abs(x[m]).max(); rz = (z[m].max() - z[m].min()) / 2; zc = (z[m].max() + z[m].min()) / 2
        fig.loft([(np.array([0, neckY - .04 * u, zc]), rx * 1.36, rz * 1.3), (np.array([0, neckY + .09 * u, zc]), rx * 1.1, rz * 1.08)], o['collar'], 3, seg=16)

    # ---- hair, beard, hats ----
    hv = (DOM == 'head'); hv[13380:] = False
    def shell(mask, out, col, fin, tris, wave=0., seed=0):
        fs = [f for f in body if sum(mask[i] for i in f) >= 3]
        if not fs: return
        d = out * u * (1 + wave * np.sin(V[:, 0] * 47 / u + seed) * np.sin(V[:, 1] * 41 / u + 1.3) * np.sin(V[:, 2] * 43 / u + 2.1))
        C = np.tile(lin(col), (NV, 1)) * (1 + .22 * np.sin(V[:, 0] * 90 / u + V[:, 1] * 37 / u))[:, None]
        fig.part(V + N * d[:, None], fs, C, fin, tris=tris)
    nz = (z - hz) / max(1e-6, front - hz)                                # +1 at the face, -1 at the back
    hairline = eyeY + hs * np.interp(nz, [-1, -.35, .05, .3, 1], [-.6, -.5, .02, .46, .52])
    hairline = hairline + hs * .4 * np.clip(1 - ((np.abs(nz - .05)) / .3) ** 2, 0, 1) * (np.abs(x) > er * 3)
    scalp = hv & (y > hairline)
    st = o.get('style')
    skull = V[headv]; hc = np.array([0, eyeY + hs * .1, hz])
    rel = skull - hc; rl = np.linalg.norm(rel, axis=1); rd = rel / rl[:, None]
    def radius(d):
        m = rd @ d > .975
        return rl[m].max() if m.any() else rl[np.argmax(rd @ d)]
    def cap(edge, out, col, fin, wave=0., seg=28, rows=7):
        """edge: hairline height (in head units above the eyes) by azimuth 0 = face, pi = nape."""
        P = []
        for i in range(rows):
            ring = []
            for j in range(seg):
                q = j / seg * math.tau; aq = abs(math.atan2(math.sin(q), math.cos(q)))
                yy = eyeY + hs * np.interp(aq, [0, .6, 1.15, 1.6, 2.2, math.pi], edge)
                lo, hi = -1.2, 1.5                          # elevation at which the skull reaches that height
                for _ in range(14):
                    e = (lo + hi) / 2; d = np.array([math.sin(q) * math.cos(e), math.sin(e), math.cos(q) * math.cos(e)])
                    if hc[1] + d[1] * radius(d) < yy: lo = e
                    else: hi = e
                e = lo + (math.pi / 2 - .06 - lo) * i / (rows - 1); d = np.array([math.sin(q) * math.cos(e), math.sin(e), math.cos(q) * math.cos(e)])
                r = radius(d) + out * u * (.35 if i == 0 else 1) * (1 + wave * math.sin(q * 11 + i * 2.1) * math.sin(q * 5 + i * 3.7))
                ring.append(hc + d * r)
            P.append(ring)
        top = hc + [0, radius(np.array([0, 1., 0])) + out * u, 0]
        P.append([top + (p - top) * .02 for p in P[-1]])
        P = np.array(P); n = len(P)
        C = np.array([lin(col) * (1 + .2 * math.sin(j * 4.3 + i * .7)) for i in range(n) for j in range(seg)])
        fig.loft(P, C, fin)
    if st and st != 'none':
        curly = st == 'curls'
        edge = [.5, .55, .2, .02, -.45, -.55] if st not in ('long', 'braids', 'bun', 'tail') else [.52, .5, .1, -.15, -.5, -.6]
        if st == 'short' and o.get('hat') == 'helm': edge = [.5, .45, .1, -.05, -.45, -.55]
        cap(edge, .1 if curly else .06, hair, 8, wave=.45 if curly else .08)
        if curly:
            rg = np.random.default_rng(o.get('seed', 3))
            for _ in range(30):
                q = rg.uniform(0, math.tau); e = rg.uniform(.15, 1.4) if abs(math.atan2(math.sin(q), math.cos(q))) < 1.3 else rg.uniform(-.2, 1.4)
                d = np.array([math.sin(q) * math.cos(e), math.sin(e), math.cos(q) * math.cos(e)])
                if hc[1] + d[1] * radius(d) < eyeY + hs * .5 and d[2] > .3: continue
                fig.ball(hc + d * (radius(d) + .075 * u), .08 * u * rg.uniform(.75, 1.1), mixh(hair, '#d8b070', rg.uniform(0, .25)), 8, seg=6)
        back = np.array([0, eyeY - hs * .2, V[hv, 2].min() + .08 * u]); rx = np.abs(x[hv & (np.abs(y - eyeY) < hs * .2)]).max()
        if st in ('long', 'braids'):
            L = o.get('hairLen', 1.7) * hs; P = []
            for i in range(7):
                t = i / 6; yy = eyeY + hs * .25 - L * t; zc = hz - (front - hz) * .42 - .06 * u * math.sin(t * 3)
                wx = rx * (.98 + .08 * math.sin(t * 3)) * (1 - .5 * t ** 3); dz = (front - hz) * .62 * (1 - .6 * t)
                P.append([[math.sin(q) * wx, yy, zc - math.cos(q) * dz] for q in np.linspace(-2.0, 2.0, 11)])
            P = np.array(P); n, m = P.shape[:2]
            if st == 'long':
                fs = [[i * m + j, (i + 1) * m + j, (i + 1) * m + j + 1, i * m + j + 1] for i in range(n - 1) for j in range(m - 1)]
                C = np.tile(lin(hair), (n * m, 1)) * (1 + .25 * np.sin(np.arange(n * m) * 2.7))[:, None]
                fig.part(P.reshape(-1, 3), fs, C, 8); fig.part(P.reshape(-1, 3), [f[::-1] for f in fs], C * .7, 8)
            else:
                for s in (-1, 1):
                    for i in range(9):
                        t = i / 8; c = [s * (rx * (1.02 - .2 * t)), eyeY - hs * .25 - L * t * .85, hz - .02 * u + .13 * u * min(1, t * 2)]
                        fig.ball(c, [.065 * u, .09 * u, .065 * u], mixh(hair, '#000000', .18 * (i % 2)), 8, seg=6)
                    fig.ball([c[0], c[1] - .09 * u, c[2]], .045 * u, '#b0402a', 3, seg=6)
        if st == 'bun': fig.ball(back + [0, hs * .25, -.08 * u], [.2 * u, .19 * u, .17 * u], hair, 8, seg=10)
        if st == 'tail':
            for i in range(6): fig.ball(back + [0, hs * .15 - i * .14 * u, -.1 * u - .015 * u * i], [.11 * u * (1 - i * .09), .13 * u, .1 * u * (1 - i * .08)], hair, 8, seg=8)
    bd = o.get('beard')
    if bd:
        below = y < mouthY - hs * .09; moust = (y < mouthY + hs * .2) & (y > mouthY + hs * .07) & (np.abs(x) < er * 2.4) & (z > ec[0][2])
        jaw = hv & (y > chinY - hs * .22) & (z > hz - (front - hz) * .15) & (below | ((np.abs(x) > er * 2.3) & (y < eyeY - hs * .3)))
        if bd == 'sideburns': jaw = hv & (np.abs(x) > er * 3.6) & (y < eyeY) & (y > mouthY) & (z > hz - (front - hz) * .1) & (z < hz + (front - hz) * .45)
        else: jaw = jaw | (hv & moust)
        shell(jaw, .03, hair, 8, 450, wave=.6)
        if bd == 'long':
            fm = hv & (y < mouthY - hs * .2) & (z > hz)
            cz = V[fm, 2].max()
            P = [(np.array([0, mouthY - hs * .25 - t * hs * 1.5, cz - .14 * u + .1 * u * math.sin(t * 2.6)]), (.27 - .2 * t ** 1.5) * u, (.14 - .09 * t) * u) for t in np.linspace(0, 1, 6)]
            fig.loft(P, hair, 8, seg=10, cap=True)
    hat = o.get('hat')
    if hat == 'helm':
        cap = hv & (y > eyeY + hs * np.interp(nz, [-1, 0, 1], [-.3, .05, .42]))
        shell(cap, .1, o.get('hatC', '#9aa0a4'), 2, 500)
        ys = eyeY + hs * .42; fig.rod([0, ys + .05 * u, front - .02 * u], [0, eyeY - hs * .1, front + .01 * u], .028 * u, .018 * u, o.get('hatC', '#9aa0a4'), 2, seg=6)
    if hat == 'hood':
        cap = hv & ((y > eyeY + hs * .55) | (z < hz + (front - hz) * .1))
        shell(cap | (np.isin(DOM, ['neck_01']) & (z < hz)), .11, o['hatC'], 3, 600)

    # ---- things worn and held ----
    def grip(s): return (J['middle_01_' + s] + J['index_01_' + s] + E['thumb_01_' + s]) / 3
    for it in o.get('items', ()):
        kind, s = it[0], it[1]; p = grip(s)
        if kind in ('staff', 'spear'):
            L = it[2] * u if len(it) > 2 else H * 1.12; bot = np.array([p[0], .03, p[2]]); top = np.array([p[0], min(L, H * 1.4), p[2]])
            fig.rod(bot, top, .035 * u, .032 * u, '#6a4a2a', 1)
            if kind == 'spear':
                fig.rod(top, top + [0, .14 * u, 0], .02 * u, .085 * u, '#aab0b6', 2, seg=4); fig.rod(top + [0, .14 * u, 0], top + [0, .55 * u, 0], .085 * u, .002, '#aab0b6', 2, seg=4)
            else:
                c = top + [0, .2 * u, 0]; a = np.linspace(0, math.tau, 13)
                for q0, q1 in zip(a[:-1], a[1:]): fig.rod(c + [math.cos(q0) * .19 * u, math.sin(q0) * .19 * u, 0], c + [math.cos(q1) * .19 * u, math.sin(q1) * .19 * u, 0], .028 * u, .028 * u, '#c8ccd8', 2, seg=5)
                fig.ball(c, [.085 * u, .14 * u, .085 * u], '#8ab8ff', 6)
        if kind == 'sword':
            d = unit(np.array([0, -.55, .83])); L = it[2] * u; e = np.array([1., 0, 0])
            fig.rod(p - d * .18 * u, p + d * .1 * u, .035 * u, .035 * u, '#3a2a1c', 1); fig.rod(p + d * .12 * u - e * .17 * u, p + d * .12 * u + e * .17 * u, .03 * u, .03 * u, '#8a6a30', 2)
            fig.rod(p + d * .13 * u, p + d * L, .055 * u, .03 * u, '#b8bcc2', 2, seg=4); fig.rod(p + d * L, p + d * (L + .2 * u), .03 * u, .002, '#b8bcc2', 2, seg=4)
        if kind == 'shield':
            r = it[2] * u; side = 1 if s == 'l' else -1
            c = (J['hand_' + s] + J['lowerarm_' + s]) / 2 + np.array([side * .2 * u, 0, .12 * u]); nn = unit(np.array([side * .55, 0, .83])); e1 = unit(np.cross([0, 1, 0], nn)); e2 = np.cross(nn, e1)
            rings = [(0., -.03), (r * .98, -.02), (r, .02), (r * .9, .06), (r * .3, .12), (.001, .14)]
            P = np.array([[c + nn * d * u + (e1 * math.cos(q) + e2 * math.sin(q)) * max(rr, .001) for q in np.arange(16) / 16 * math.tau] for rr, d in rings])
            C = np.array([lin('#8a8e94' if i in (1, 2) else it[3]) * (1 + (.18 if j % 3 == 0 else 0)) for i in range(6) for j in range(16)])
            fig.loft(P, C, 1); fig.ball(c + nn * .15 * u, r * .2, '#9aa0a4', 2)
    if o.get('emblem'):
        col = o['emblem']; yy = J['spine_03'][1] + .02 * u; c, r = section(yy, 40, .17); p = c + [0, 0, r[0]]
        for i in range(8):
            q = i * math.pi / 8; d = np.array([math.cos(q), math.sin(q), 0]) * .15 * u; fig.rod(p - d, p + d, .014 * u, .014 * u, col, 2, seg=4)
        fig.ball(p, [.05 * u, .05 * u, .025 * u], col, 2)
    if o.get('cloak'):
        col, bot = o['cloak']; yt = neckY - .02 * u; P = []
        shx = max(abs(J['upperarm_l'][0]), abs(J['upperarm_r'][0]))
        backz = min(V[torsoish & (y > hipY), 2].min(), V[DOM == 'spine_03', 2].min())
        for i in range(9):
            t = i / 8; yy = yt + (ankleY + (hipY - ankleY) * bot - yt) * t; wx = shx * (1.02 + .28 * t)
            P.append([[math.sin(q) * wx, yy + (.02 * u if abs(q) > 1.2 else 0), backz - .1 * u - .22 * u * t + (1 - math.cos(q)) * .3 * u * (1 - .4 * t) + .035 * u * math.cos(q * 7) * t] for q in np.linspace(-1.45, 1.45, 13)])
        P = np.array(P); n, m = P.shape[:2]; fs = [[i * m + j, (i + 1) * m + j, (i + 1) * m + j + 1, i * m + j + 1] for i in range(n - 1) for j in range(m - 1)]
        fig.part(P.reshape(-1, 3), [f[::-1] for f in fs], col, 3); fig.part(P.reshape(-1, 3) + [0, 0, -.012], fs, col, 3)
    if o.get('pouch'):
        c, r = section(waistY, 16, .1); q = 3; a = q / 16 * math.tau
        fig.ball(c + [math.sin(a) * r[q], -.18 * u, math.cos(a) * r[q]], [.11 * u, .14 * u, .09 * u], o['pouch'], 1)
    return fig

# ---------- the sample cast ----------
def down(x, f=0.): return (x, -1, f)
RELAX = {'l': (down(.22, -.04), down(.1, .16)), 'r': (down(-.22, -.04), down(-.1, .16))}
CAST = {
 'halfling-man': dict(H=3.25, headS=1.27, footS=1.35, body=dict(sex='male', muscle=.6, weight=.9, height=.2), arms=RELAX, turn=.12, barefoot=1,
    skin='#c99a72', hair='#6a4020', iris='#4a3418', style='curls', beard='sideburns', top='#6a7a3a', sleeve='#d8ccb0', legs='#5a4028',
    hang=[dict(bottom='hip', col='#6a7a3a', fin=3, flare=.05, out=.085, rows=4)], belt='#3a2414', buttons=3, collar='#d8ccb0', pouch='#6a4a2a', seed=4),
 'halfling-woman': dict(H=3.1, headS=1.27, footS=1.3, body=dict(sex='female', muscle=.45, weight=.8, height=.2), arms=RELAX, turn=-.15, barefoot=1,
    skin='#d8ac88', hair='#a0501e', iris='#3a5030', style='braids', hairLen=1.5, top='#8a3a3a', sleeve='#e0d6bc', bareForearms=1, legs=None,
    hang=[dict(bottom='shin', col='#4a6a5a', fin=3, flare=.34, folds=.07, seg=30, out=.08)], panels=[(.26, 'waist', 'shin', '#e8e2d0', .44)], belt='#4a3020', buttons=0, collar='#e0d6bc'),
 'halfling-guard': dict(H=3.3, headS=1.25, footS=1.35, body=dict(sex='male', muscle=.85, weight=.78, height=.2), arms={'r': ((-.3, -1, 0), (-.05, -.25, 1)), 'l': ((.34, -1, 0), (.1, -.35, .9))}, grips=('r', 'l'), barefoot=1,
    skin='#b98a62', hair='#2a1c12', style='short', stubble=1, hat='helm', top='#6a4424', topFin=1, sleeve='#c8b890', bareForearms=1, legs='#3a3a44', collar='#4a2e18',
    hang=[dict(bottom='thigh', col='#4a2e18', fin=1, flare=.08, folds=.12, seg=20, out=.09, ragged=.25)], belt='#2e1c10', items=[('spear', 'r'), ('shield', 'l', .72, '#7a4b2a')]),
 'priscian-mage': dict(H=5.4, body=dict(sex='female', muscle=.45, weight=.45, height=.55), arms={'r': ((-.26, -1, .02), (-.06, -.28, 1)), 'l': (down(.2, -.02), down(.1, .2))}, grips=('r',),
    skin='#c99a72', hair='#1c120c', iris='#3a2a18', style='bun', top='#1e3470', sleeve='#1e3470', sleeveOut=.075, legs=None, boots='#2a2026',
    hang=[dict(bottom='ankle', col='#1e3470', fin=3, flare=.22, folds=.06, seg=30, rows=9, out=.08)], panels=[(.11, 'neck', 'ankle', '#c8ccd8', .12)], belt='#c8ccd8', emblem='#e0e4f0', collar='#c8ccd8', cloak=('#101830', .12), items=[('staff', 'r')]),
 'oathbound': dict(H=5.6, body=dict(sex='male', age='old', muscle=.6, weight=.35, height=.55), arms={'r': ((-.28, -1, 0), (-.06, -.4, .9)), 'l': ((.34, -1, 0), (.1, -.4, .9))}, grips=('r', 'l'),
    skin='#c0a08a', hair='#e4e2da', iris='#5a6a78', style='long', hairLen=1.9, beard='long', top='#777b82', topFin=2, sleeve='#777b82', sleeveFin=2, legs='#55595f', boots='#3a2a1c',
    hang=[dict(bottom='knee', col='#b89c40', fin=3, flare=.1, folds=.08, seg=26, out=.085, ragged=.4)], panels=[(.34, 'neck', 'waist', '#c0a84a', .09)], belt='#3a2414', emblem='#5a1a1a', items=[('sword', 'r', 2.0), ('shield', 'l', 1.02, '#8a7a3a')]),
}

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    for n in sys.argv[2:] or CAST:
        d, tris = person(CAST[n]).data(); json.dump(d, open(f'{out}/{n}.json', 'w')); print(n, tris, flush=True)
