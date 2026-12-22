"""The other beastman kinds (pig, goat, sheep, rat): same soldier body and kit as the dog-man, their own heads."""
import sys, os, math, re, inspect
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import creatures as K
from creatures import C, mix, smooth, V3, noise, cells, unit, Shape, sculpted, layer, eyeball, fangs, chain, solid, rod, plain, grid, cloth

def lids(S, T, k, x, z=.3, y=.025, r=.082):
    for s in (-1, 1):
        S.ball(T(s * x, y, z), r * k, .04 * k, cut=True)
        S.cone(T(s * (x - .065), y + .005, z + .045), T(s * (x + .05), y + .06, z - .02), .032 * k, .022 * k, .03 * k)
        S.cone(T(s * (x - .055), y - .055, z + .03), T(s * (x + .05), y - .005, z - .02), .022 * k, .018 * k, .025 * k)
def base(S, T, k, J, H, neckr=.34, skull=(.29, .28, .33)):
    S.ball(T(0, .02, 0), V3(*skull) * k, .03)
    neck = J['neck_01']; S.cone(T(0, -.08, -.08), neck + V3(0, -.005 * H, -.004 * H), .23 * k, neckr * k, .11 * k)

# ---- pig ----
def pig_shape(S, T, k, J, H):
    base(S, T, k, J, H, .4, (.32, .29, .33))
    for x in (-1, 1): S.ball(T(x * .14, -.14, .12), V3(.2, .19, .22) * k, .12 * k); S.ball(T(x * .2, .11, .2), V3(.14, .08, .13) * k, .07 * k)
    S.cone(T(0, -.02, .18), T(0, -.055, .58), .19 * k, .135 * k, .08 * k)
    S.cone(T(0, -.24, .08), T(0, -.235, .5), .14 * k, .08 * k, .07 * k)
    S.ball(T(0, -.055, .66), V3(.165, .14, .045) * k, .025 * k)
    for x in (-1, 1): S.ball(T(x * .062, -.05, .71), V3(.032, .048, .055) * k, .012 * k, cut=True)
    S.ball(T(0, -.172, .46), V3(.3, .017, .28) * k, .012 * k, cut=True)
    lids(S, T, k, .15, .29, .045, .062)
    for x in (-1, 1):
        S.cone(T(x * .2, .2, -.02), T(x * .38, .42, .04), .14 * k, .085 * k, .05 * k, flat=((1, 1, 2.6),))
        S.cone(T(x * .38, .42, .04), T(x * .46, .3, .2), .085 * k, .018 * k, .04 * k, flat=((1, 1, 2.2),))
        for j in range(3): S.cone(T(x * .05, .14 + j * .05, .34 - j * .07), T(x * .17, .15 + j * .055, .29 - j * .08), .018 * k, .012 * k, .02 * k)
def pig_colour(p, q):
    x, y, z = q.T
    col = mix(np.tile(C('#a5705a'), (len(p), 1)), C('#4a2e24'), smooth(.4, .75, noise(p, (2.6, 2.6, 2.6), 4)) * .8)
    col = mix(col, C('#3a241a'), smooth(-.02, .2, y - z * .5) * .7)
    col = mix(col, C('#c98a80'), smooth(.56, .64, z) * (y > -.24) * (y < .13))
    col = mix(col, C('#b57a70'), (np.abs(x) > .27) * (y > .2) * (z > 0) * .6)
    return col * (.72 + .5 * (noise(p, (120, 60, 120), 2)))[:, None]
pig_fine = lambda p: .006 * noise(p, (45, 45, 45), 2) + .004 * cells(p, 30)[0]

# ---- goat ----
def goat_shape(S, T, k, J, H):
    base(S, T, k, J, H, .32, (.27, .28, .31))
    for x in (-1, 1): S.ball(T(x * .13, -.08, .1), V3(.17, .18, .24) * k, .1 * k); S.ball(T(x * .19, .1, .17), V3(.12, .07, .13) * k, .07 * k)
    S.cone(T(0, .07, .18), T(0, -.14, .68), .16 * k, .09 * k, .08 * k)
    S.cone(T(0, -.23, .06), T(0, -.27, .6), .11 * k, .055 * k, .06 * k)
    S.ball(T(0, -.225, .5), V3(.3, .013, .26) * k, .01 * k, cut=True)
    for x in (-1, 1):
        S.ball(T(x * .045, -.13, .745), V3(.018, .034, .05) * k, .01 * k, cut=True, axes=[[.8, -.6 * x, 0], [.6 * x, .8, 0], [0, 0, 1]])
        S.cone(T(x * .23, .08, -.05), T(x * .5, .06, -.04), .075 * k, .095 * k, .05 * k, flat=((1, 2.4, 1),))
        S.cone(T(x * .5, .06, -.04), T(x * .68, -.02, .0), .095 * k, .012 * k, .03 * k, flat=((1, 2.4, 1),))
    for x, z, l in ((0, .5, .34), (-.05, .44, .26), (.05, .45, .27), (0, .38, .2)):
        S.cone(T(x, -.3, z), T(x * 1.4, -.3 - l, z - .04), .06 * k, .006 * k, .05 * k)
    lids(S, T, k, .165, .27, .035)
def goat_colour(p, q):
    x, y, z = q.T
    col = mix(np.tile(C('#77604a'), (len(p), 1)), C('#33271e'), smooth(.4, .72, noise(p, (2.4, 2.4, 2.4), 4)))
    col = mix(col, C('#d8ccb4'), smooth(.46, .6, z) * (y < .0))
    col = mix(col, C('#241a14'), np.exp(-(x / .06) ** 2) * (y > -.02))
    col = mix(col, C('#d8ccb4'), np.exp(-(((np.abs(x) - .14) / .04) ** 2)) * (z > .25) * (y < -.03) * (y > -.18))
    col = mix(col, C('#bfae92'), (y < -.33) * .6)
    col = mix(col, C('#9a6a60'), (np.abs(x) > .3) * (y > -.06) * (z > -.02) * .7)
    return col * (.62 + .76 * (noise(p, (90, 18, 90), 2) * .6 + noise(p, (170, 45, 170), 3) * .4))[:, None]
goat_fine = lambda p: .0075 * noise(p, (80, 15, 80), 2) + .003 * noise(p, (200, 60, 200), 7)

# ---- sheep ----
def sheep_shape(S, T, k, J, H):
    base(S, T, k, J, H, .4, (.29, .28, .31))
    for x in (-1, 1): S.ball(T(x * .13, -.1, .1), V3(.18, .19, .24) * k, .11 * k); S.ball(T(x * .18, .11, .17), V3(.12, .07, .13) * k, .07 * k)
    S.cone(T(0, .06, .2), T(0, -.03, .45), .16 * k, .145 * k, .08 * k)          # roman nose
    S.cone(T(0, -.03, .45), T(0, -.14, .63), .145 * k, .095 * k, .05 * k)
    S.cone(T(0, -.24, .08), T(0, -.24, .54), .115 * k, .065 * k, .06 * k)
    S.ball(T(0, -.195, .48), V3(.3, .012, .26) * k, .01 * k, cut=True)
    for x in (-1, 1):
        S.ball(T(x * .045, -.11, .715), V3(.015, .045, .05) * k, .01 * k, cut=True, axes=[[.75, -.66 * x, 0], [.66 * x, .75, 0], [0, 0, 1]])
        S.cone(T(x * .25, .03, -.06), T(x * .48, -.08, -.02), .065 * k, .09 * k, .05 * k, flat=((1, 1.8, 1.4),))
        S.cone(T(x * .48, -.08, -.02), T(x * .6, -.2, .03), .09 * k, .02 * k, .03 * k, flat=((1, 1.8, 1.4),))
    lids(S, T, k, .165, .27, .03)
def woolly(q):
    x, y, z = q.T; return np.clip(smooth(.14, .26, y - z * .35) + smooth(.12, -.05, z) + smooth(-.36, -.5, y), 0, 1) * (~((np.abs(x) > .34) & (y < .1) & (y > -.3)))
def sheep_colour(p, q):
    x, y, z = q.T; w = woolly(q)
    face = mix(np.tile(C('#8a705c'), (len(p), 1)), C('#4d3b30'), smooth(.35, .75, noise(p, (3, 3, 3), 4)))
    face *= (.75 + .5 * noise(p, (110, 40, 110), 2))[:, None]
    wool = C('#d9ceb4') * (.55 + .65 * np.clip(1 - cells(p, 17, 8)[0], 0, 1) + .2 * noise(p, (60, 60, 60), 3))[:, None]
    col = face * (1 - w[:, None]) + wool * w[:, None]
    return mix(col, C('#5a3a34'), smooth(.64, .7, z) * (y > -.2) * .5)

# ---- rat ----
def rat_shape(S, T, k, J, H):
    base(S, T, k, J, H, .3, (.26, .25, .3))
    for x in (-1, 1): S.ball(T(x * .12, -.07, .1), V3(.17, .16, .24) * k, .1 * k)
    S.cone(T(0, .02, .14), T(0, -.1, .76), .165 * k, .045 * k, .08 * k)
    S.cone(T(0, -.2, .06), T(0, -.21, .56), .095 * k, .032 * k, .05 * k)
    S.ball(T(0, -.172, .47), V3(.26, .012, .27) * k, .01 * k, cut=True)
    S.ball(T(0, -.095, .795), V3(.055, .046, .035) * k, .012 * k)
    for x in (-1, 1):
        S.ball(T(x * .03, -.095, .832), V3(.012, .016, .03) * k, .008 * k, cut=True)
        S.cone(T(x * .17, .16, -.06), T(x * .24, .28, -.08), .08 * k, .07 * k, .05 * k, flat=((1, 1, 1.8),))
        S.ball(T(x * .31, .39, -.08), V3(.19, .2, .045) * k, .045 * k)
        S.ball(T(x * .31, .4, -.025), V3(.14, .15, .045) * k, .02 * k, cut=True)
    lids(S, T, k, .14, .255, .035, .07)
def rat_colour(p, q):
    x, y, z = q.T
    col = mix(np.tile(C('#6a5b4e'), (len(p), 1)), C('#2e2620'), smooth(.4, .72, noise(p, (2.8,) * 3, 4)) * .8 + smooth(.05, .2, y - z * .4) * .4)
    col = mix(col, C('#b8aa96'), smooth(-.1, -.2, y) * smooth(-.1, .15, z))
    col = col * (.6 + .8 * (noise(p, (100, 18, 100), 2) * .6 + noise(p, (190, 45, 190), 3) * .4))[:, None]
    ear = (np.abs(x) > .17) * (y > .24) * (np.hypot(np.abs(x) - .31, y - .39) < .15) * (z > -.1)
    col = mix(col, C('#c08880') * (.85 + .3 * noise(p, (40, 40, 40), 6))[:, None], ear * .95)
    return mix(col, C('#c07a74'), smooth(.74, .78, z) * (y > -.16))
fur_fine = lambda p: .007 * noise(p, (90, 15, 90), 2) + .003 * noise(p, (200, 60, 200), 7)

KINDS = {
  'pigman': dict(shape=pig_shape, colour=pig_colour, fine=pig_fine, mouth=(-.172, .18), eye=(.143, .045, .268, .048, '#7a4a20', '#2e1a14', (1, 1)), arm='#8a5a48'),
  'goatman': dict(shape=goat_shape, colour=goat_colour, fine=goat_fine, mouth=(-.225, .24), eye=(.158, .035, .245, .062, '#d8a020', '#a87a18', (2.0, .55))),
  'sheepman': dict(shape=sheep_shape, colour=sheep_colour, fine=lambda p: fur_fine(p), mouth=(-.195, .22), eye=(.158, .03, .245, .06, '#b07a28', '#4a2e18', (1.9, .6))),
  'ratman': dict(shape=rat_shape, colour=rat_colour, fine=fur_fine, mouth=(-.172, .2), eye=(.135, .035, .232, .064, '#1a0c08', '#0c0706', (1.5, 1.5))),
}

def horns(L, T, k, pts, r0, ridge):
    bone = solid('#bfae88', 128, .22, 7)
    pts = np.array([T(*p) for p in pts]); n = 40; t = np.linspace(0, len(pts) - 1, n)
    P4 = np.vstack([2 * pts[0] - pts[1], pts, 2 * pts[-1] - pts[-2]]); path = []
    for u in t:
        i = min(int(u), len(pts) - 2); f = u - i; a, b, c, d = P4[i:i + 4]
        path.append(.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3))
    radii = [r0 * k * (1 - .93 * (i / (n - 1)) ** 1.3) * (1 + ridge * (i % 3 == 0)) for i in range(n)]
    L.append(chain(path, radii, bone, 10, 220, rough=.45, ao=.7))

def extras(name, L, T, k):
    if name == 'goatman':
        for x in (-1, 1): horns(L, T, k, [(x * .11, .22, .06), (x * .18, .52, -.06), (x * .28, .68, -.3), (x * .38, .62, -.55), (x * .42, .42, -.66)], .085, .16)
    if name == 'sheepman':
        for x in (-1, 1): horns(L, T, k, [(x * .17, .23, .0), (x * .33, .33, -.18), (x * .47, .13, -.27), (x * .48, -.14, -.14), (x * .5, -.19, .08), (x * .57, -.04, .17)], .1, .18)
    if name == 'pigman':
        for x in (-1, 1): L.extend(fangs([T(x * .14, -.2, .47)], [unit(V3(x * .45, 1, .25))], .17 * k, .032 * k))
    if name == 'ratman':
        O = T(0, 0, 0); hy = 5.6 * .54; skin = solid('#b07c72', 128, .18, 5)
        L.append(chain([V3(0, hy, -.3), V3(.05, hy - 1.0, -1.0), V3(.3, .75, -1.35), V3(.8, .14, -1.25), V3(1.35, .07, -.75), V3(1.55, .06, -.1)], [.14, .11, .085, .06, .038, .008], skin, 10, 220, rough=.55, ao=.7))
        yellow = solid('#d8a84a', 32, .1)
        for x in (-1, 1):
            L.append(rod(T(x * .022, -.135, .715), T(x * .02, -.245, .7), .02 * k, .012 * k, yellow, 4, 32, rough=.3))
            for j, (dy, dz) in enumerate(((.02, .0), (-.02, -.05), (-.06, -.02))):
                a = T(x * .07, -.11 + dy * .4, .7 + dz * .5); L.append(chain([a, a + V3(x * .2, .02 + dy, -.04) * k, a + V3(x * .42, -.02 + dy * 2.2, -.16) * k], [.0045 * k, .0035 * k, .0012 * k], solid('#d8d0c0', 16), 3, 16, rough=.5, shadow=False))

def teeth(name, L, T, k):
    y, z0 = KINDS[name]['mouth']
    if name == 'ratman': return
    big = name == 'pigman'
    for x in (-1, 1):
        for z, w in ((.56, .05), (.5, .08), (.43, .1), (.36, .115)):
            L += fangs([T(x * w * (1.1 if big else .9), y + .02, z)], [V3(0, -1, 0)], .028 * k, .01 * k)

# the soldier: the dog-man's code with the head swapped out
_src = inspect.getsource(K.dogman)
_head = _src[_src.index('    S = Shape()'):_src.index('    # body\n')]
_new = '''    S = Shape(); spec = KINDS[NAME]; spec['shape'](S, T, k, J, H)
    def fur(p, n): return spec['colour'](p, (p - O) / k)
    fine = spec['fine']; my, mz = spec['mouth']
    def headpaint(p, n):
        col = fur(p, n); q = (p - O) / k; x, y, z = q.T; ex, ey, ez = spec['eye'][:3]
        col = mix(col, C('#3c1512'), (np.abs(y - my) < .018) * (z > mz) * (np.abs(x) < .24) * .95)
        col = mix(col, C('#221612'), smooth(.05, .032, np.abs(y - my)) * (np.abs(y - my) >= .018) * smooth(mz - .1, mz + .02, z) * .8)
        rim = np.exp(-((np.linalg.norm(np.stack([np.abs(x) - ex, y - ey, z - ez - .025], 1), axis=1) - spec['eye'][3] * 1.45) / .018) ** 2)
        return mix(col, C('#1a100c'), rim * .85)
    head = sculpted(S, fine, headpaint, .011, 7600, 1024)
    L = [layer(head[0], 1500, rough=.72, ao=.6)]
    ex, ey, ez, er, iris, white, pupil = spec['eye']
    for x in (-1, 1):
        L.append(eyeball(T(x * ex, ey, ez), er * k, (x * .5, .02, 1), iris, white, pupil=pupil))
    teeth(NAME, L, T, k); extras(NAME, L, T, k)
'''
_src = _src.replace(_head, _new).replace('def dogman(out):', 'def soldier(out, NAME):').replace("'dogman'", 'NAME')
if True:
    _ns = dict(K.__dict__); _ns.update(KINDS=KINDS, teeth=teeth, extras=extras)
    exec(_src, _ns); soldier = _ns['soldier']

if __name__ == '__main__':
    import bpy
    out = sys.argv[1]; os.makedirs(out, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True)
    for n in sys.argv[2:] or KINDS: soldier(out, n)
