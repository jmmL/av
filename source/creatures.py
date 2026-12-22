"""Three creatures to the standard of the textured people: a dog-man trooper, a true varumani and one of the
heqeti Chosen. python3 creatures.py OUT [name ...]   Same files per creature as people2.py writes."""
import sys, os, math
import numpy as np, bpy
from PIL import Image, ImageDraw
sys.path.insert(0, '/root/w/people'); sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import people as P, people2 as Q
from people2 import Layer, grid, tube, join, cloth, mail, solid, asset, ring_at, support, bumps, rgb, MH
from sculpt import Shape, sculpted, bake, bumped, noise, cells, unit, vnormals

def C(h): return rgb(h).astype(float)
def mix(a, b, t): t = np.clip(t, 0, 1)[:, None]; return a * (1 - t) + b * t
def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
V3 = lambda *a: np.array(a, float)

def layer(parts, tile, **kw):
    v, f, uv, tex, nor = parts; return Layer(v, f, uv, tex, nor, tile, **kw)
def plain(v, f, uv, tn, tile, **kw): return Layer(v, f, uv, tn[0], tn[1], tile, **kw)
def rod(a, b, r0, r1, tn, seg=8, tile=64, **kw): return plain(*tube([a, b], [r0, r1], seg), tn, tile, **kw)
def chain(pts, radii, tn, seg=10, tile=96, **kw): return plain(*tube(pts, radii, seg), tn, tile, **kw)
def torus(c, axis, R, r, tn, seg=24, tile=64, **kw):
    a = unit(V3(*axis)); e1 = unit(np.cross(a, [1, 0, 0] if abs(a[0]) < .9 else [0, 0, 1])); e2 = np.cross(a, e1)
    pts = [c + (e1 * math.cos(t) + e2 * math.sin(t)) * R for t in np.linspace(0, math.tau, seg + 1)]
    return chain(pts, [r] * len(pts), tn, 8, tile, **kw)

# ---------- eyes and teeth ----------
def eyeball(c, r, look, iris, sclera, pupil=(1, 1), glow=0.):
    """A painted ball; pupil = (width, height) as parts of the iris."""
    look = unit(V3(*look)); side = unit(np.cross([0, 1, 0], look)); up = np.cross(look, side)
    rows = [[c + r * (look * math.cos(a) + (side * math.cos(t) + up * math.sin(t)) * math.sin(a)) for t in np.linspace(0, math.tau, 17)] for a in np.linspace(.001, math.pi * .75, 11)]
    v, f, uv = grid(rows, flip=False)
    a0 = v[f[20]]
    if np.cross(a0[1] - a0[0], a0[2] - a0[0]) @ (a0.mean(0) - c) < 0: f = [q[::-1] for q in f]; uv = [q[::-1] for q in uv]
    def paint(p, n):
        d = unit(p - c); x, y, z = d @ side, d @ up, d @ look; rr = np.hypot(x, y)
        col = np.tile(C(sclera), (len(p), 1))
        ic = C(iris) * (.55 + .75 * noise(np.stack([np.arctan2(y, x), rr, rr], 1), (7, 3, 3), 5))[:, None]
        col = mix(col, ic, smooth(.74, .68, rr) * (z > 0))
        col *= np.where((np.abs(rr - .72) < .06) & (z > 0), .35, 1.)[:, None]
        col[(np.hypot(x / (.4 * pupil[0]), y / (.4 * pupil[1])) < 1) & (z > 0)] = .02
        col[np.hypot(x - .2, y - .3) < .09] = .9 + glow
        return col, None
    tex, nor = bake(v, f, uv, 128, paint)
    return Layer(v, f, uv, tex, nor, 200, rough=.1, ao=.35, shadow=False)
def fangs(points, dirs, length, r):
    ivory = solid('#d9ceae', 32, .1); return [chain([p, p + d * length * .55 + V3(0, 0, -length * .08), p + d * length], [r, r * .6, .0015], ivory, 5, 24, rough=.3, ao=.45, shadow=False) for p, d in zip(points, dirs)]

# ---------- shared gear ----------
def spear(x0, grip, top, r=.045):
    wood = cloth('brown_leather', '#5a3d22', 128, 1, None, None, 1.1); steel = solid('#aab0b8', 128, .12)
    d = unit(grip - x0); tip = x0 + d * top
    out = [rod(x0, tip, r, r * .85, wood, 8, 128, rough=.65)]
    head = [tip - d * .06, tip + d * .08, tip + d * .28, tip + d * .62, tip + d * .85]
    out.append(Layer(*tube(head, [r * 1.5, r * 1.3, r * 3.4, r * 1.8, .002], 4, squash=.28), *steel, 96, rough=.3, metal=.85))
    out.append(rod(x0 - d * .02, x0 + d * .22, r * 1.45, r * 1.25, steel, 8, 48, rough=.4, metal=.8))
    for h in (-.2, -.1, .0, .1, .2): out.append(torus(grip + d * h, d, r * 1.08, r * .3, cloth('brown_leather', '#2c1a10', 64, 1), 12, 32, rough=.6))
    return out

def shield(c, nn, R, paintcol, emblem):
    size = 768; y, x = np.mgrid[0:size, 0:size] / size; rg = np.random.default_rng(9)
    tone = rg.uniform(.75, 1.1, 8)[(x * 7).astype(int)]
    grain = np.asarray(Image.fromarray((rg.random((12, 220)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
    seam = np.clip(1 - np.abs((x * 7) % 1 - .5) * 2, 0, 1) ** .15
    chip = np.asarray(Image.fromarray((rg.random((40, 40)) * 255).astype(np.uint8)).resize((size, size), Image.BICUBIC), np.float32) / 255
    col = rgb(paintcol) * (tone * (.75 + .5 * grain) * seam)[..., None]
    rr = np.hypot(x - .5, y - .5) * 2; ang = np.arctan2(y - .5, x - .5)
    star = rr < .36 + .22 * np.clip(np.cos(ang * 8), 0, 1) ** 3
    col[star] = (rgb(emblem) * (.8 + .4 * grain[..., None]))[star]
    worn = (chip > .76) & (grain > .55); col[worn] = (rgb('#6b4a2a') * (.7 + .6 * grain[..., None]))[worn]
    for _ in range(90):
        x0, y0 = rg.uniform(.1, .9, 2); a = rg.uniform(-.5, .5) + 1.2; t = np.clip((x - x0) * math.cos(a) + (y - y0) * math.sin(a), 0, rg.uniform(.02, .12))
        col[np.hypot(x - x0 - t * math.cos(a), y - y0 - t * math.sin(a)) < .0022] *= rg.uniform(.5, 1.5)
    col *= (.8 + .35 * chip)[..., None]
    iron = rr > .9; col[iron] = rgb('#76787c') * (.65 + .6 * chip[iron])[..., None]
    rivet = (np.abs(rr - .95) < .025) & (np.abs((ang * 24 / math.tau) % 1 - .5) < .14); col[rivet] = rgb('#a8aaae')
    sd = Q.img(np.dstack([col, np.ones_like(rr)])); sn = bumps((seam * .5 + grain * .1 + iron * .6 + rivet * .5 - worn * .08).astype(np.float32), 2.5)
    nn = unit(V3(*nn)); e1 = unit(np.cross([0, 1, 0], nn)); e2 = np.cross(nn, e1)
    prof = [(.001, .14), (.14, .135), (.5, .09), (.9, .04), (1, .02), (1, -.02), (.9, -.01), (.001, .02)]
    v, f, _ = grid([[c + nn * dz * R + (e1 * math.cos(t) + e2 * math.sin(t)) * rad * R for t in np.linspace(0, math.tau, 33)] for rad, dz in prof])
    flat = lambda i: (.5 + float((v[i] - c) @ e1) / R * .5, .5 + float((v[i] - c) @ e2) / R * .5)
    a0 = v[f[40]]
    if np.cross(a0[1] - a0[0], a0[2] - a0[0]) @ nn < 0: f = [q[::-1] for q in f]
    steel = solid('#b0b4ba', 64, .12)
    return [Layer(v, f, [[flat(i) for i in q] for q in f], sd, sn, 700, rough=.6, metal=.15),
            chain([c + nn * R * h for h in (.11, .17, .22, .235)], [R * .2, R * .17, R * .09, .002], steel, 14, 96, rough=.35, metal=.85)]

def belt(under, y, H, col='#3a2416', buckle='#a8843c', wide=.014):
    rows = [ring_at(under, y + d * H, 44, .022 * H, .007 * H) for d in (-wide, 0, wide)]
    z = max(p[2] for p in rows[1]); b = solid(buckle, 64, .12)
    return [plain(*grid(rows, flip=True), cloth('brown_leather', col, 256, 1), 256, rough=.55, ao=.5),
            chain([V3(0, y, z - .003 * H), V3(0, y, z + .006 * H), V3(0, y, z + .007 * H)], [.019 * H, .016 * H, .001], b, 14, 64, rough=.35, metal=.8)], rows[1]

def strips(ring, top, drop, H, col='#4a2c18', n=18):
    """Hanging leather straps with brass studs round the hips."""
    tn = cloth('brown_leather', col, 256, 1, None, None, .9); brass = solid('#8d7136', 32, .15); out = []
    ring = np.array(ring); c = ring[:-1].mean(0)
    for i in range(n):
        k = i * (len(ring) - 1) / n; p = ring[int(k)] * 1.; d = unit(V3(p[0] - c[0], 0, p[2] - c[2])); s = V3(d[2], 0, -d[0]); w = math.tau * np.hypot(p[0] - c[0], p[2] - c[2]) / n * .42
        L = drop * (1 + .08 * math.sin(i * 2.7))
        rows = [[p + d * (.008 * H + t * drop * .24) + s * q * w + V3(0, top - p[1] - L * t, 0) for q in (-1, 0, 1)] for t in (0, .33, .66, 1)]
        for r in rows: r[1] = r[1] + d * .003 * H
        v, f, uv = grid(rows); out.append(plain(v, f, uv, tn, 96, rough=.65, ao=.6))
        e = rows[-1][1] + V3(0, L * .12, 0) + d * .002 * H; out.append(chain([e, e + d * .008 * H], [.008 * H, .002], brass, 6, 24, rough=.35, metal=.8, shadow=False))
    return out

def hugging(body, a, b, ts, grow, n=17, arc=math.pi, facing=None, q=.92):
    """Rings round a limb that follow its own shape: how far the skin reaches in each direction, plus a little."""
    d = unit(b - a); L = np.linalg.norm(b - a); f = V3(0, 0, 1) if facing is None else facing
    e1 = unit(f - d * (f @ d)); e2 = np.cross(d, e1); v = body[:13380] - a; s = v @ d; x, y = v @ e1, v @ e2; r = np.hypot(x, y); ang = np.arctan2(y, x)
    rows = []
    for t, g in zip(ts, np.broadcast_to(grow, len(ts))):
        row = []
        for th in np.linspace(-arc, arc, n):
            m = (np.abs(s - t * L) < .09 * L) & (np.abs((ang - th + math.pi) % math.tau - math.pi) < .35) & (r < .24 * L)
            row.append(np.quantile(r[m], q) if m.any() else np.nan)
        row = np.array(row); row[np.isnan(row)] = np.nanmedian(row) if np.isfinite(row).any() else .14 * L
        k = row.copy(); row[1:-1] = (k[:-2] + 2 * k[1:-1] + k[2:]) / 4
        rows.append([a + d * t * L + (e1 * math.cos(th) + e2 * math.sin(th)) * (rr + g) for th, rr in zip(np.linspace(-arc, arc, n), row)])
    return rows

def bracer(body, a, b, t0, t1, H, col='#4a2c18'):
    tn = cloth('brown_leather', col, 256, 1, None, None, .9); brass = solid('#8d7136', 32, .15)
    rows = hugging(body, a, b, np.linspace(t0, t1, 5), .0035 * H, 19)
    return [plain(*grid(rows), tn, 160, rough=.6, ao=.6)] + [chain(r, [.0022 * H] * len(r), brass, 6, 24, rough=.35, metal=.8, shadow=False) for r in (rows[0], rows[-1])]

def pauldron(body, a, b, x, H, tn, edge, plates=3, **kw):
    """Overlapping curved plates over the shoulder."""
    out = []
    for i in range(plates):
        t0, t1 = .02 + i * .11, .17 + i * .12
        rows = hugging(body, a, b, np.linspace(t0, t1, 4), np.linspace(.006, .013, 4) * H * (1 - .18 * i), 15, 1.45, V3(x * .8, .75, 0))
        if i == 0:   # dome closing over the top of the shoulder
            top = rows[0]; c = sum(top) / len(top); d = unit(b - a)
            cap = [[c + (p - c) * s - d * .018 * H * math.sqrt(1 - s * s) + V3(0, .012 * H * math.sqrt(1 - s * s), 0) for p in top] for s in (.25, .65, .9)]
            rows = cap + rows
        out.append(plain(*grid(rows), tn, 224, **kw))
        out.append(chain(rows[-1], [.0025 * H] * len(rows[-1]), edge, 6, 24, rough=.3, metal=.8, shadow=False))
    return out

# ---------- the body, painted for a creature ----------
def body_layer(body, J, faces, uvs, skin_name, paint_fn, detail, size=1024, skin_strength=1.0, tris=6500, **kw):
    """MakeHuman body mesh and UVs; its own skin's painting and folds under our colour and relief."""
    used = sorted({i for f in faces for i in f}); at = {v: k for k, v in enumerate(used)}; v = body[used]; F = [[at[i] for i in f] for f in faces]
    import glob
    sk = np.asarray(Image.open(glob.glob(f'{MH}/skins/{skin_name}/*diffuse*.png')[0]).convert('L').resize((size, size), Image.LANCZOS), np.float32) / 255
    med = np.median(sk[sk > .1]); sh = np.clip(1 + (sk / med - 1) * skin_strength, .55, 1.3)
    _, sn = Q.skin_maps(skin_name, (1, 1, 1), 6.); sn = np.asarray(sn.resize((size, size), Image.LANCZOS), np.float32)
    def paint(p, n):
        return paint_fn(p, n), bumped(p, n, detail)
    tex, nor = bake(v, F, uvs, size, paint)
    # lay the skin's painted shading and pores over the baked maps
    t = np.asarray(tex, np.float32).copy(); t[..., :3] *= sh[..., None]
    a = np.asarray(nor, np.float32) / 127.5 - 1; b = sn / 127.5 - 1
    m = unit(np.dstack([a[..., 0] + b[..., 0], a[..., 1] + b[..., 1], a[..., 2] * b[..., 2]]))
    tex = Image.fromarray(np.clip(t, 0, 255).astype(np.uint8), 'RGBA'); nor = Image.fromarray(((m * .5 + .5) * 255).astype(np.uint8), 'RGB')
    return Layer(v, F, uvs, tex, nor, 1100, tris, ao=.75, **kw)

def body_faces(drop_bases, W3, hidden, neck=True):
    hide = set()
    for k in hidden: hide |= W3[k][1][5]
    F, U = [], []
    for i, f in enumerate(Q.BF):
        d = [P.DOM[j] for j in f]; base = max(set(d), key=d.count).split('_')[0]
        if base in drop_bases or (all(j in hide for j in f) and base not in ('head', 'neck')): continue
        F.append(f); U.append([tuple(Q.VT[j]) for j in Q.BU[i]])
    return F, U

def mail_layers(W3, J, H, under_extra, arm_keep=None):
    """A ring-mail shirt from the fitted sweater, and the mail skirt hanging below it."""
    md, mn = mail(1024, 58); waist = J['spine_01'][1]
    out = [asset(W3, 'shirt', md, mn, 768, 4200, push=.004 * H, rough=.4, metal=.65, keep=arm_keep)]
    under = under_extra; rows = []; prev = None; knee = J['calf_l'][1]
    for i in range(7):
        yy = waist + .01 * H - (waist - (knee + .12 * H)) * i / 6; c, r, a = support(under, yy, 40, .027 * H, (.008 + .0022 * i) * H)
        if prev is not None: r = np.maximum(r, prev)
        prev = r; rows.append([c + V3(math.sin(t) * rr * (1 + .03 * math.sin(t * 11) * i / 6), 0, math.cos(t) * rr * (1 + .03 * math.sin(t * 11) * i / 6)) for t, rr in zip(a, r)])
    out.append(plain(*grid(rows, (0, 0, 1, .42)), (md, mn), 640, rough=.4, metal=.65, ao=.6))
    return out, rows

def build(name, L, out): Q.build(name, L, out)

# ================= the dog-man =================
def dogman(out):
    H = 5.6
    o = dict(H=H, body=dict(sex='male', muscle=.8, weight=.55, height=.55), arms={'r': ((-.34, -1, .02), (-.1, -.35, 1)), 'l': ((.62, -1, -.05), (.18, -.55, .75))}, grips=('r', 'l'),
             assets=dict(shirt=Q.SW, suit=Q.SUIT, boots=Q.BOOT, eyes=MH + '/eyes/low-poly'))
    body, J, E, W3, s = Q.person('dogman', o, out)
    ec = W3['eyes'][0].mean(0); k = H * .19; O = ec + V3(0, -.03 * k, -.27 * k)     # head unit and centre
    T = lambda *a: O + V3(*a) * k
    S = Shape()
    S.ball(T(0, .02, 0), V3(.29, .28, .33) * k, .03)
    S.ball(T(0, -.07, .1), V3(.27, .2, .25) * k, .12 * k)                                   # cheeks
    S.cone(T(0, .0, .18), T(0, -.04, .74), .165 * k, .09 * k, .07 * k)                     # muzzle
    S.cone(T(0, -.05, .2), T(0, -.09, .72), .15 * k, .085 * k, .05 * k)
    S.cone(T(0, -.215, .04), T(0, -.19, .66), .125 * k, .052 * k, .06 * k)                   # lower jaw
    S.ball(T(0, -.147, .52), V3(.3, .016, .34) * k, .012 * k, cut=True)                      # open mouth
    for x in (-1, 1):
        S.ball(T(x * .2, .1, .2), V3(.13, .07, .13) * k, .07 * k)                            # brows
        S.ball(T(x * .14, .025, .29), .082 * k, .04 * k, cut=True)                          # sockets
        S.cone(T(x * .08, .03, .34), T(x * .19, .085, .27), .034 * k, .022 * k, .03 * k)     # lids
        S.cone(T(x * .09, -.03, .32), T(x * .19, .03, .27), .022 * k, .018 * k, .025 * k)
        S.cone(T(x * .18, .2, -.04), T(x * .31, .6, -.11), .17 * k, .022 * k, .05 * k, flat=((1, 1, 2.3),))
        S.ball(T(x * .25, .36, -.015), V3(.065, .15, .035) * k, .02 * k, cut=True, axes=[[.95, -.3 * x, 0], [.3 * x, .95, 0], [0, 0, 1]])
        S.ball(T(x * .045, -.005, .8), V3(.022, .018, .045) * k, .01 * k, cut=True)          # nostrils
    S.ball(T(0, .01, .765), V3(.085, .062, .062) * k, .012 * k)                             # nose leather
    neck = J['neck_01']; S.cone(T(0, -.08, -.08), neck + V3(0, -.005 * H, -.004 * H), .23 * k, .34 * k, .11 * k)
    tan, dark, cream = C('#a8743c'), C('#2b1c12'), C('#d8c194')
    def fur(p, n):
        q = (p - O) / k; x, y, z = q.T
        streak = noise(p, (90, 16, 90), 2) * .6 + noise(p, (170, 40, 170), 3) * .4
        col = mix(np.tile(tan, (len(p), 1)), dark, smooth(.35, .75, noise(p, (3, 3, 3), 4)) * .35)
        muzzle = smooth(.3, .55, z) * smooth(-.14, .02, y) * (y < .2) * (np.abs(x) < .3)
        col = mix(col, dark, muzzle * .85 + smooth(.12, .3, y) * smooth(.25, -.05, z) * .5 * (y < .9))
        col = mix(col, dark, smooth(.36, .6, y))                                              # ear tips
        col = mix(col, cream, smooth(-.1, -.22, y) * smooth(.6, .2, np.abs(x)) * smooth(-.15, .1, z) * (y > -1.1))
        col = mix(col, cream, np.exp(-(((np.abs(x) - .15) / .06) ** 2 + ((y - .15) / .045) ** 2)) * (z > .15))   # brow spots
        col = mix(col, C('#8a5a50'), (np.abs(x) < .36) * smooth(.06, .02, np.abs(y - .38) - .14) * (np.abs(np.abs(x) - .26) < .055) * (z > -.06))  # inner ear
        return col * (.62 + .76 * streak)[:, None]
    fine = lambda p: .0075 * noise(p, (85, 14, 85), 2) + .003 * noise(p, (200, 60, 200), 7)
    def headpaint(p, n):
        col = fur(p, n); q = (p - O) / k; x, y, z = q.T
        nose = smooth(.7, .74, z) * (y > -.065) * (y < .09)
        col = mix(col, C('#171210') * (.7 + .6 * noise(p, (60, 60, 60), 9))[:, None], nose)
        mouth = (np.abs(y + .147) < .02) * (z > .2) * (np.abs(x) < .2)
        col = mix(col, C('#3c1512'), mouth * .95)
        lip = smooth(.06, .04, np.abs(y + .147)) * (np.abs(y + .147) >= .02) * smooth(.08, .2, z)
        col = mix(col, C('#1c120e'), lip * .92)
        rim = np.exp(-((np.linalg.norm(np.stack([np.abs(x) - .14, y - .025, z - .29], 1), axis=1) - .09) / .018) ** 2)
        return mix(col, C('#160e0a'), rim)
    nose_smooth = lambda p: fine(p) * np.clip(1 - smooth(.66, .72, (p - O)[:, 2] / k), 0, 1) + .006 * cells(p, 42)[0] * smooth(.68, .73, (p - O)[:, 2] / k)
    head = sculpted(S, nose_smooth, headpaint, .011, 7600, 1024)
    L = [layer(head[0], 1500, rough=.72, ao=.6)]
    for x in (-1, 1):
        L.append(eyeball(T(x * .132, .025, .268), .062 * k, (x * .38, .02, 1), '#c07a18', '#3a2414'))
    teeth, dirs = [], []
    for x in (-1, 1):
        for z, w, l in ((.71, .048, .075), (.62, .082, .038), (.54, .097, .036), (.45, .112, .034), (.37, .122, .032)):
            teeth.append(T(x * w, -.122, z)); dirs.append(V3(0, -1, 0))
        for z, w, l in ((.62, .058, .055), (.5, .085, .03), (.41, .098, .03)):
            teeth.append(T(x * w, -.172, z)); dirs.append(V3(0, 1, 0))
    for i, (p, d) in enumerate(zip(teeth, dirs)): L += fangs([p], [d], (.07 if i % 8 in (0, 5) else .03) * k, (.017 if i % 8 in (0, 5) else .01) * k)
    # body
    F, U = body_faces(('head',), W3, ['shirt', 'suit', 'boots'])
    F2, U2 = [], []
    for f, u in zip(F, U):
        c = body[f].mean(0); base = P.DOM[f[0]].split('_')[0]
        if base in ('neck', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky', 'lowerarm', 'upperarm', 'clavicle') and c[1] < neck[1] + .05 * H: F2.append(f); U2.append(u)
    bfur = lambda p, n: fur(p, n) * np.where((p[:, 1] < J['lowerarm_l'][1] - .02 * H) & (np.abs(p[:, 0]) > .1 * H), .8, 1.)[:, None]
    L.append(body_layer(body, J, F2, U2, 'young_caucasian_male', bfur, lambda p: fine(p) * 1.2, skin_strength=.7, tris=5000, rough=.8))
    # legs and boots
    legtex = cloth('rough_linen', '#4a3a30', 768, 9, None, Image.open(Q.SUIT + '/male_casualsuit01_normal.png'), .5)
    bootT = W3['boots'][0][:, 1].max(); waist = J['spine_01'][1]
    L += [asset(W3, 'suit', *legtex, 512, 2400, keep=lambda c: bootT - .025 * H < c[1] < waist - .015 * H, rough=.95),
          asset(W3, 'boots', *cloth('brown_leather', '#3a2618', 768, 3, Image.open(Q.BOOT + '/boot.png'), None, .8, .5), 448, 2200, push=.001 * H, rough=.55)]
    under = np.concatenate([Q.torso_only(body), W3['suit'][0][W3['suit'][0][:, 1] < waist]])
    ml, rows = mail_layers(W3, J, H, under, arm_keep=lambda c: not (abs(c[0]) > abs(J['lowerarm_l'][0]) * .9 and c[1] < J['lowerarm_l'][1] + .03 * H)); L += ml
    torso = np.concatenate([W3['shirt'][0][np.abs(W3['shirt'][0][:, 0]) < .11 * H], np.array([p for r in rows for p in r])])
    bl, ring = belt(torso, waist + .012 * H, H); L += bl + strips(ring, waist, .15 * H, H)
    # leather shoulder guards
    lt = cloth('brown_leather', '#5a3820', 512, 2, None, None, 1.0)
    for x, sd in ((1, 'l'), (-1, 'r')):
        L += pauldron(body, J['upperarm_' + sd], J['lowerarm_' + sd], x, H, lt, solid('#8d7136', 32), rough=.55, ao=.55)
        L += bracer(body, J['lowerarm_' + sd], J['hand_' + sd], .3, .9, H)
    grip = (J['middle_01_r'] + J['index_01_r'] + E['thumb_01_r']) / 3
    butt = V3(grip[0] - .02 * H, .02, grip[2] - .1 * H)
    L += spear(butt, grip, 6.3 - .02, .048)
    lh = J['hand_l']; la = J['lowerarm_l']
    L += shield((lh + la) / 2 + V3(.1 * H, -.03 * H, .045 * H), (.72, 0, .7), .2 * H, '#7a2a20', '#c9a050')
    build('dogman', L, out)

# ================= the varumani =================
def varumani(out):
    H = 9.0
    face = [(f'ears/{x}-ear-{n}', w) for x in 'lr' for n, w in (('shape-pointed', 1.), ('scale-incr', .7), ('scale-vert-incr', 1.), ('wing-incr', .5))]
    face += [('chin/chin-width-incr', 1.), ('chin/chin-bones-incr', 1.), ('chin/chin-prominent-incr', .8), ('head/head-square', .7), ('head/head-scale-vert-incr', .5),
             ('forehead/forehead-temple-incr', .5), ('nose/nose-scale-vert-decr', .6), ('nose/nose-nostrils-width-incr', .8), ('forehead/forehead-trans-backward', .3)]
    o = dict(H=H, body=dict(sex='male', muscle=.93, weight=.5, height=.8, extra=face), arms={'r': ((-.4, -1, 0), (-.14, -.4, 1)), 'l': ((.34, -1, 0), (.08, -1, .18))}, grips=('r', 'l'),
             assets=dict(shirt=Q.SW, eyes=MH + '/eyes/low-poly'))
    body, J, E, W3, s = Q.person('varumani', o, out)
    ec = W3['eyes'][0].mean(0)
    base, deep, pale = C('#8a4426'), C('#4a1e12'), C('#ab6a46')
    def skin(p, n):
        col = mix(np.tile(base, (len(p), 1)), deep, smooth(.45, .75, noise(p, (2.2, 2.2, 2.2), 4)) * .75)
        col = mix(col, pale, smooth(.55, .8, noise(p, (5, 5, 5), 6)) * .4)
        col *= (.82 + .36 * noise(p, (38, 38, 38), 8))[:, None]
        d, v = cells(p, 9, 3); col = mix(col, deep, smooth(.3, .12, d) * (v > .82) * .6)
        # ritual scars down the upper arms
        arm = (np.abs(p[:, 0]) > abs(J['upperarm_l'][0]) + .01 * H) & (p[:, 1] > J['lowerarm_l'][1])
        band = (np.abs((p[:, 1] * 9) % 1 - .5) < .13) & (np.abs(p[:, 1] - (J['upperarm_l'][1] - .06 * H)) < .03 * H)
        return mix(col, C('#c08a68'), (arm & band) * .7)
    def relief(p):
        d1 = cells(p, 26, 5)[0]; return -.006 * smooth(.55, .9, d1) + .007 * noise(p, (11, 11, 11), 2) + .002 * noise(p, (60, 60, 60), 3)
    F, U = body_faces((), W3, ['shirt'])
    head = [(f, u) for f, u in zip(F, U) if P.DOM[f[0]].split('_')[0] in ('head', 'neck')]
    rest = [(f, u) for f, u in zip(F, U) if P.DOM[f[0]].split('_')[0] not in ('head', 'neck', 'spine')]
    def headpaint(p, n):
        col = skin(p, n); d = p - ec; hh = .135 * H
        lips = np.exp(-((d[:, 0] / (.2 * hh)) ** 4 + ((d[:, 1] + .33 * hh) / (.055 * hh)) ** 2)) * (d[:, 2] > -.1 * hh)
        col = mix(col, C('#38140e'), lips * .8)
        lid = np.exp(-(((np.abs(d[:, 0]) - .155 * hh) / (.1 * hh)) ** 2 + (d[:, 1] / (.07 * hh)) ** 2)) * (d[:, 2] > -.12 * hh)
        return mix(col, C('#2a0e08'), lid * .65)
    L = [body_layer(body, J, [f for f, _ in head], [u for _, u in head], 'old_caucasian_male', headpaint, relief, 1024, .55, 6000, rough=.55),
         body_layer(body, J, [f for f, _ in rest], [u for _, u in rest], 'young_caucasian_male', skin, relief, 1024, .5, 7000, rough=.58)]
    L[0].tile = 1100; L[1].tile = 1000
    black = Image.new('RGBA', (64, 64), (6, 5, 5, 255))
    L.append(asset(W3, 'eyes', black, None, 64, rough=.05, ao=.2, shadow=False))
    waist = J['spine_01'][1]
    under = Q.torso_only(body)
    ml, rows = mail_layers(W3, J, H, under, arm_keep=lambda c: not (abs(c[0]) > abs(J['upperarm_l'][0]) + .045 * H and c[1] < (J['upperarm_l'][1] + J['lowerarm_l'][1]) / 2)); L += ml
    torso = np.concatenate([W3['shirt'][0][np.abs(W3['shirt'][0][:, 0]) < .11 * H], np.array([p for r in rows for p in r])])
    bl, ring = belt(torso, waist + .012 * H, H, '#2e1c10', '#c09a48', .017); L += bl + strips(ring, waist, .19 * H, H, '#3a2214', 16)
    # baldric across the chest, bronze shoulder caps and torc
    lt = cloth('brown_leather', '#2e1c10', 256, 1); bronze = solid('#8a6630', 128, .22)
    sh = J['upperarm_l']; y0, y1 = J['neck_01'][1] - .05 * H, waist + .02 * H
    for front in (1, -1):
        rws = []
        for i in range(9):
            t = i / 8; x = abs(sh[0]) * (.72 - 1.36 * t) * 1; y = y0 + (y1 - y0) * t; row = []
            for q in (-1, 0, 1):
                xx, yy = x + q * .014 * H, y + q * .012 * H
                m = (np.abs(torso[:, 0] - xx) < .025 * H) & (np.abs(torso[:, 1] - yy) < .03 * H)
                z = (torso[m, 2].max() if front > 0 else torso[m, 2].min()) if m.any() else J['spine_03'][2] + front * .08 * H
                row.append(V3(xx, yy, z + front * .007 * H))
            rws.append(row)
        L.append(plain(*grid(rws if front > 0 else [r[::-1] for r in rws]), lt, 256, rough=.55, ao=.55))
    for x, sd in ((1, 'l'), (-1, 'r')):
        L += pauldron(body, J['upperarm_' + sd], J['lowerarm_' + sd], x, H, solid('#8a6630', 128, .22), bronze, rough=.42, metal=.7, ao=.6)
        L += bracer(body, J['lowerarm_' + sd], J['hand_' + sd], .3, .92, H, '#2e1c10')
        L += bracer(body, J['calf_' + sd], J['foot_' + sd], .26, .88, H, '#3a2214')
    # polearm
    grip = (J['middle_01_r'] + J['index_01_r'] + E['thumb_01_r']) / 3; butt = V3(grip[0] - .005 * H, .02, grip[2] - .03 * H)
    L += spear(butt, grip, 8.9, .065)
    d = unit(grip - butt); hp = butt + d * 8.2; steel = solid('#c4cad2', 256, .16); side = unit(V3(-1, 0, .35) - d * (V3(-1, 0, .35) @ d)); th = unit(np.cross(d, side))
    outer = [hp + d * (.62 * math.sin(t)) + side * (.34 + .46 * math.cos(t) ** 1) for t in np.linspace(-1.35, 1.35, 9)]
    inner = [hp + d * (.2 * u) + side * .06 for u in np.linspace(-1, 1, 9)]
    for o_ in (1, -1):
        rows = [[p + th * .03 * o_ for p in inner], [(p + q) / 2 + th * .022 * o_ for p, q in zip(inner, outer)], [q + th * .002 * o_ for q in outer]]
        L.append(plain(*grid(rows, flip=o_ < 0), (steel[0], steel[1]), 192, rough=.34, metal=.55))
    L.append(rod(hp - side * .03, hp - side * .55, .09, .004, steel, 8, 48, rough=.3, metal=.6))
    for t in (-.3, .3): L.append(torus(hp + d * t, d, .085, .028, steel, 16, 32, rough=.4, metal=.6))
    build('varumani', L, out)

# ================= the heqeti =================
def posture(v, kind):
    """Bend the Chosen's frame into the other sorts: hopper, builder, weaver."""
    v = np.array(v, float); x, y, z = v.T.copy(); hs, snout, leg, wide, legx, lean = dict(chosen=(1, 1, 1, 1, 1, 0), hopper=(1.28, 1, .74, 1.1, 1.3, .5), builder=(.86, .8, 1.2, 1.12, .82, 0), weaver=(.88, .6, 1.16, .86, .8, 0))[kind]
    head = smooth(4.75, 5.1, y); z = z + head * np.where(z > .55, (z - .55) * (snout - 1), 0)
    k = 1 + head * (hs - 1); x, y, z = x * k, 5.2 + (y - 5.2) * k, .4 + (z - .4) * k
    low = smooth(2.5, 1.9, y); x = x * (1 + low * (legx - 1)) * (1 + smooth(2.2, 3, y) * (1 - head) * (wide - 1))
    up = np.clip(y - 2.2, 0, None); y = np.where(y < 2.2, y * leg, y + 2.2 * (leg - 1)) - up * lean * .22; z = z + up * lean
    return np.stack([x, y, z], 1)

def heqeti(out, kind='chosen', name='heqeti'):
    S = Shape(); A = lambda *a: V3(*a); chosen = kind == 'chosen'
    # long tubular trunk, short neck
    S.ball((0, 2.25, -.06), (.55, .5, .46), .1)
    S.cone((0, 2.25, -.06), (0, 3.2, .08), .46, .5, .25); S.cone((0, 3.2, .08), (0, 4.25, .1), .5, .6, .22)
    S.ball((0, 4.2, .08), (.68, .5, .48), .22); S.cone((0, 4.3, .08), (0, 5.05, .3), .42, .34, .2)
    # head: a flattened bullet, set at a right angle to the trunk
    S.ball((0, 5.34, .55), (.55, .34, .62), .16); S.cone((0, 5.34, .6), (0, 5.3, 1.55), .34, .13, .1, flat=((.62, 1.15, 1),))
    S.cone((0, 5.08, .4), (0, 5.12, 1.45), .24, .085, .07, flat=((.62, 1.3, 1),))
    for x in (-1, 1):
        S.ball((x * .34, 5.57, .74), (.2, .17, .24), .09)                       # eye mounds
        S.ball((x * .45, 5.6, .82), .112, .03, cut=True)
        S.ball((x * .075, 5.4, 1.62), (.028, .028, .06), .015, cut=True)        # nostrils
        S.ball((x * .53, 5.42, .2), (.05, .15, .022), .02, cut=True)            # ear slits
        S.ball((x * .47, 5.2, .55), (.14, .13, .3), .1)                         # jaw muscle
    # the maw: a wide slit curving up at the back
    xs = [-.56, -.48, -.33, -.16, 0, .16, .33, .48, .56]; line = [(x, 5.19 + .07 * (abs(x) / .56) ** 2, 1.58 - 1.5 * (abs(x) / .56) ** 2.2) for x in xs]
    for a, b in zip(line, line[1:]): S.cone(a, b, .04, .04, .025, cut=True)
    S.ball((0, 5.2, 1.0), (.4, .035, .55), .03, cut=True)
    hands = {}
    for x in (-1, 1):
        # legs: short, bowed and heavy
        hip, knee, ankle, ball = A(x * .34, 2.15, -.08), A(x * .98, 1.4, .42), A(x * .72, .38, -.2), A(x * .8, .14, .22)
        S.cone(hip, knee, .4, .22, .16); S.ball((x * .6, 1.82, .14), (.3, .46, .33), .18, axes=[[.82, .57 * x, 0], [-.57 * x, .82, 0], [0, 0, 1]])
        S.cone(knee, ankle, .22, .11, .07); S.ball((x * .9, 1.05, .16), (.2, .34, .2), .12); S.cone(ankle, ball, .12, .1, .09)
        tips = [ball + A(x * dx, -.08, dz) for dx, dz in ((-.3, .5), (.02, .72), (.36, .62), (.56, .28))]
        for t in tips: S.cone(ball, t, .085, .045, .05); S.ball(t, .058, .02)
        for a, b in zip(tips, tips[1:]):
            for f in (.25, .5, .75): S.cone(ball * .9 + a * .1, a + (b - a) * f - (a + (b - a) * f - ball) * .22, .035, .022, .06)
        # arms: long, hanging, webbed hands
        sh, el, wr = A(x * .66, 4.28, .06), A(x * 1.16, 3.22, -.1), A(x * 1.22, 2.3, .42)
        S.ball(sh, .27, .16); S.cone(sh, el, .24, .14, .14); S.cone(el, wr, .16, .085, .06); S.ball(sh + (el - sh) * .45, (.2, .3, .2), .12); S.ball(el + (wr - el) * .25, (.15, .22, .16), .09)
        palm = wr + A(x * .02, -.2, .1); S.ball(palm, (.11, .17, .14), .07)
        if x < 0:      # right hand closed round the spear
            grip = palm + A(.02, -.05, .1)
            for j, dy in enumerate((.1, .01, -.08, -.16)):
                pts = [palm + A(-.07, dy, .02), grip + A(-.1, dy, .02), grip + A(-.02, dy - .01, .11), grip + A(.08, dy - .01, .05)]
                for a, b in zip(pts, pts[1:]): S.cone(a, b, .048, .042, .02)
            S.cone(palm + A(.04, .08, 0), grip + A(.1, .12, -.02), .055, .042, .03)
            hands[x] = grip
        else:
            tips = [palm + A(x * dx, dy, dz) for dx, dy, dz in ((-.14, -.3, .24), (-.02, -.4, .14), (.11, -.38, .02), (.19, -.28, -.08))]
            for t in tips: m = (palm + t) / 2 + A(x * .02, -.02, .05); S.cone(palm, m, .058, .043, .03); S.cone(m, t, .043, .028, .02); S.ball(t, .038, .015)
            for a, b in zip(tips, tips[1:]):
                for f in (.2, .4, .6, .8): S.cone(palm, palm + ((a + (b - a) * f) - palm) * .72, .03, .016, .04)
            S.cone(palm, palm + A(x * -.2, -.12, .2), .065, .034, .03)
            hands[x] = palm
    tail = [A(0, 2.15, -.35), A(0, 1.45, -.95), A(.08, .75, -1.35), A(.28, .3, -1.75), A(.6, .14, -2.05)]
    for a, b, r0, r1 in zip(tail, tail[1:], (.34, .24, .15, .085), (.24, .15, .085, .02)): S.cone(a, b, r0, r1, .14)
    black, deep, orange, yellow, white = C('#201c22'), C('#0c0a0e'), C('#e8701a'), C('#f0b424'), C('#d9d2bc')
    def paint(p, n):
        col = mix(np.tile(black, (len(p), 1)), deep, smooth(.4, .7, noise(p, (2.4, 2.4, 2.4), 3)))
        col = mix(col, C('#38323c'), smooth(.55, .85, noise(p, (9, 9, 9), 5)) * .7)
        warp = p + (np.stack([noise(p, (7, 7, 7), s) for s in (21, 22, 23)], 1) - .5) * .2
        for freq, seed, chance, rad in ((3.6, 7, .34, .42), (9, 17, .2, .4)):
            d, v = cells(warp, freq, seed); m = smooth(rad, rad * .72, d) * (v < chance)
            col = mix(col, mix(np.tile(orange, (len(p), 1)), yellow, (v / chance - .3) * 1.4), m)
        x, y, z = p.T
        front = smooth(.12, .5, n[:, 2] + (noise(p, (6, 6, 6), 9) - .5) * .5) * (np.abs(x) < .62)
        belly = front * smooth(1.9, 2.3, y) * smooth(5.2, 4.8, y + np.maximum(z - .5, 0))
        throat = smooth(.1, -.35, n[:, 1]) * (y > 4.6) * (y < 5.25) * (np.abs(x) < .5)
        col = mix(col, (white if chosen else C('#4a3a30')) * (.88 + .24 * noise(p, (30, 14, 30), 4))[:, None], np.clip(belly + throat, 0, 1))
        col *= (.85 + .3 * noise(p, (45, 45, 45), 11))[:, None]
        mouth = smooth(.085, .045, np.abs(y - (5.19 + .07 * np.clip(np.abs(x) / .56, 0, 1) ** 2))) * (z > .15) * (np.abs(x) < .53) * smooth(.55, .1, np.abs(n[:, 0]) + .35 * (n[:, 2] > .8))
        inside = (np.abs(y - (5.19 + .07 * (np.abs(x) / .56) ** 2)) < .05) & (z > .1) & (z < 1.63 - 1.5 * (np.abs(x) / .56) ** 2.2)
        col = mix(col, C('#8a2a26'), inside.astype(float))
        lip = np.exp(-((np.abs(y - (5.19 + .07 * (np.abs(x) / .56) ** 2)) - .062) / .02) ** 2) * (z > .2) * (y > 5) * (y < 5.45)
        return mix(col, C('#6a3a34'), lip * .7)
    def pebbles(p):
        d, v = cells(p, 17, 1); d2, v2 = cells(p, 40, 2)
        ribs = (p[:, 2] > .25) * (p[:, 1] > 2.3) * (p[:, 1] < 4.6) * (np.abs(p[:, 0]) < .45)
        return (.017 * np.clip(1 - d * 1.5, 0, 1) * (.3 + v) + .006 * np.clip(1 - d2 * 1.5, 0, 1)) * (1 - ribs * .75) - ribs * .012 * np.exp(-(((p[:, 1] * 4.2) % 1 - .5) / .12) ** 2)
    parts = sculpted(S, pebbles, paint, .024, 15500, 1536, keep=lambda c: c[1] > 4.75)
    L = [layer(parts[0], 1000, rough=.3, ao=.75), layer(parts[1], 1500, rough=.3, ao=.75)]
    for x in (-1, 1): L.append(eyeball(A(x * .435, 5.6, .805), .108, (x * .72, .28, .65), '#f2b414', '#e8a010', pupil=(.34, 2.1)))
    # teeth along the lips
    rg = np.random.default_rng(2)
    for x in np.linspace(-.46, .46, 23):
        t = abs(x) / .56; y = 5.19 + .07 * t * t; z = 1.58 - 1.5 * t ** 2.2
        ys = np.linspace(y, y + .1, 2)
        for up in (1, -1):
            p = A(x * .96, y + up * .048, z - .05)
            for _ in range(20):   # sit on the lip, just inside the surface
                if S(p[None])[0] < .0: break
                p = p + A(-x * .012, up * .001, -.012)
            L += fangs([p + A(0, up * .012, .01)], [A(0, -up, .12)], rg.uniform(.055, .1) if up > 0 else rg.uniform(.04, .075), .019)
    # harness, belt, trinkets
    def hug(c, d, start=.95, off=.02):
        for r in np.arange(start, 0, -.012):
            q = c + d * r
            if S(q[None])[0] < off: return q
        return c + d * .1
    def around(y, n=36, off=.03, tilt=0.):
        return [hug(A(0, y + tilt * math.sin(a), .05), A(math.sin(a), 0, math.cos(a)), .85, off) for a in np.linspace(0, math.tau, n + 1)]
    lt = cloth('brown_leather', '#5a4026', 256, 1, None, None, 1.1); gold = solid('#c09a40', 128, .18); green = solid('#4f8a6a', 64, .2)
    rows = [around(y, off=.035) for y in (2.52, 2.62, 2.72)]; L.append(plain(*grid(rows, flip=True), lt, 256, rough=.5, ao=.55))
    front = hug(A(0, 2.62, 0), A(0, 0, 1)); L.append(chain([front + A(0, 0, -.02), front + A(0, 0, .05), front + A(0, 0, .06)], [.13, .11, .002], gold, 14, 64, rough=.3, metal=.85))
    # pouches and a loin flap of scaled hide
    for a, sz in ((1.15, .17), (-2.2, .15)):
        d = A(math.sin(a), 0, math.cos(a)); p = hug(A(0, 2.4, .02), d) + d * .08
        L.append(chain([p + A(0, .17, 0), p + A(0, .06, 0), p + A(0, -.1, 0), p + A(0, -.18, 0)], [sz * .5, sz * .95, sz, .01], lt, 12, 96, rough=.55))
    if kind in ('chosen', 'weaver'):
        flap = []
        for i, y in enumerate(np.linspace(2.55, 1.5, 6)):
            z = max(hug(A(0, max(y, 2.15), 0), A(0, 0, 1))[2], .5) + .03 + .04 * i
            flap.append([A(q * (.24 - .02 * i), y, z - abs(q) * .06) for q in (-1, -.5, 0, .5, 1)])
        L.append(plain(*grid(flap), cloth('rough_linen', '#6a2018', 512, 5), 320, rough=.9, ao=.6))
        L.append(chain(flap[-1], [.02] * 5, gold, 6, 24, rough=.3, metal=.85))
    for sx in (-1, 1):
        pts = []
        for i in range(17):
            t = i / 16; y = 4.62 - 1.95 * t; x = sx * (.42 - .84 * t)
            pts.append(hug(A(x * .7, y, .02), unit(A(x * .5, 0, 1)), .9, .025))
        rws = [[p + A(q * .06, q * .04 * sx, .006) for q in (-1, 0, 1)] for p in pts]
        L.append(plain(*grid(rws), lt, 200, rough=.5, ao=.55))
    # necklaces
    for drop, r, tn, met in ((.34, .022, gold, .85), (.62, .016, gold, .85)) if kind in ('chosen', 'weaver') else ():
        pts = [hug(A(0, 4.68 - drop * max(0, math.cos(a)) ** 2, .12), A(math.sin(a), 0, math.cos(a)), .8, .025) for a in np.linspace(0, math.tau, 41)]
        L.append(chain(pts, [r] * len(pts), tn, 6, 64, rough=.3, metal=met, shadow=False))
        for i in (38, 0, 2) if drop < .5 else (0,):
            p = pts[i] + A(0, -.08, .02); L.append(chain([p + A(0, .07, 0), p, p + A(0, -.07, 0)], [.008, .05, .004], green if i == 0 else gold, 8, 32, rough=.2, metal=.4 if i == 0 else .85, shadow=False))
    for x in (-1, 1):
        sh, el, wr = A(x * .66, 4.28, .06), A(x * 1.16, 3.22, -.1), A(x * 1.22, 2.3, .42)
        for c, d, R in ((sh + (el - sh) * .55, el - sh, .2), (el + (wr - el) * .78, wr - el, .12), (el + (wr - el) * .88, wr - el, .108)):
            d = unit(d); e1 = unit(np.cross(d, [0, 0, 1])); e2 = np.cross(d, e1)
            pts = [hug(c, e1 * math.cos(a) + e2 * math.sin(a), .4, .012) for a in np.linspace(0, math.tau, 25)]
            L.append(chain(pts, [.022] * len(pts), gold, 8, 48, rough=.3, metal=.85))
        # claws of the feet are blunt; rings on the free hand
    for j, a in enumerate((-.14, -.02, .11)):
        p = hands[1] + A(a * .5, -.2, .1 - j * .05); L.append(torus(p, (a, -1, .3), .048, .014, gold, 14, 24, rough=.3, metal=.85, shadow=False))
    if kind == 'builder':   # a smith's thick hide apron, hugging the front
        rws = []
        for i, y in enumerate(np.linspace(3.35, 1.85, 9)):
            row = []
            for q in np.linspace(-1, 1, 9):
                x = q * (.34 + .02 * i); c = A(x, max(y, 2.2), 0); p = hug(c, A(0, 0, 1), 1.0, .045)
                row.append(A(x, y, max(p[2], .42)))
            rws.append(row)
        for r0, r1 in zip(rws, rws[1:]):
            for j in range(9): r1[j][2] = max(r1[j][2], r0[j][2] - .03)
        L.append(plain(*grid(rws), cloth('brown_leather', '#2e2018', 512, 3, None, None, 1.4), 512, rough=.7, ao=.6))
    if kind == 'weaver':    # a long open robe from the hips and a mantle
        rws = []
        for i in range(8):
            t = i / 7; rws.append([A(math.sin(a) * (.66 + .75 * t) * (1 + .05 * math.sin(a * 9) * t), 2.6 - 2.2 * t, .02 - .1 * t + math.cos(a) * (.56 + .6 * t)) for a in np.linspace(.42, math.tau - .42, 31)])
        L.append(plain(*grid(rws), cloth('wool_boucle', '#4a1c3c', 768, 6), 768, rough=.92, ao=.6))
        L.append(chain(rws[-1], [.03] * 31, gold, 6, 64, rough=.3, metal=.85))
    for l in L: l.v = posture(l.v, kind)
    g = posture([hands[-1]], kind)[0]; butt = V3(g[0] - .06, .03, g[2] - .25)
    if kind in ('chosen', 'hopper'): L += spear(butt, g, 6.9 if chosen else 5.6, .045)
    elif kind == 'weaver':
        top = g + V3(.02, 2.9, .06); wood = cloth('brown_leather', '#2e2416', 128, 1, None, None, 1.2)
        L.append(rod(V3(g[0] - .02, .03, g[2] - .05), top, .05, .065, wood, 8, 128, rough=.6))
        L.append(chain([top, top + V3(0, .14, 0), top + V3(0, .3, 0), top + V3(0, .44, 0)], [.06, .17, .15, .002], green, 14, 96, rough=.12, metal=.45))
    else:
        head_ = g + V3(0, 1.05, .12); steel = solid('#80848a', 128, .2)
        L.append(rod(g + V3(0, -.8, -.08), head_, .05, .05, cloth('brown_leather', '#4a321c', 128, 1), 8, 96, rough=.65))
        L.append(chain([head_ + V3(0, 0, z) for z in (-.34, -.3, 0, .24, .3)], [.002, .17, .14, .17, .002], steel, 8, 128, rough=.4, metal=.7))
    build(name, L, out)

if __name__ == '__main__':
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True)
    fns = {'dogman': dogman, 'varumani': varumani, 'heqeti': heqeti, **{k: (lambda k: lambda o: heqeti(o, k, k))(k) for k in ('hopper', 'builder', 'weaver')}}
    for n in sys.argv[2:] or fns: fns[n](out)
