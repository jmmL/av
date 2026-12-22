# Mint GLBs to the figure format of people2.py: <name>.bin (position, normal, uv, shade, roughness, metal), _d.png, _n.jpg
# python3 mint.py <dir of glb> <out>
import sys, numpy as np, bpy
from PIL import Image
from mathutils import bvhtree, Vector  # after bpy
import bpy, glb
# name: (file, axis the size is measured on, size in feet, colour multiplier, roughness)
FIG = {'troll': ('cave-troll', 1, 9.0, (.56, .57, .47), .85), 'mummy': ('bandaged-mummy', 1, 5.8, (.92, .88, .80), .9), 'wolfspider': ('wolf-spider', 0, 5.7, (.72, .68, .66), .75)}
src, out = sys.argv[1:]
for name, (f, axis, size, tint, rough) in FIG.items():
    V, F, UV, tex, nor = glb.load(f'{src}/{f}.glb')
    V = V - [(V[:, 0].min() + V[:, 0].max()) / 2, V[:, 1].min(), (V[:, 2].min() + V[:, 2].max()) / 2]; V *= size / np.ptp(V[:, axis])
    _, weld = np.unique(np.round(V, 4), axis=0, return_inverse=True); weld = weld.ravel()
    fn = np.cross(V[F[:, 1]] - V[F[:, 0]], V[F[:, 2]] - V[F[:, 0]]); N = np.zeros((weld.max() + 1, 3))
    for c in range(3): np.add.at(N, weld[F[:, c]], fn)
    N /= np.maximum(np.linalg.norm(N, axis=1)[:, None], 1e-12); N = N[weld]
    B = bvhtree.BVHTree.FromPolygons([Vector(p) for p in V], F.tolist()); rg = np.random.default_rng(4)
    dirs = rg.normal(size=(24, 3)); dirs /= np.linalg.norm(dirs, axis=1)[:, None]; H = V[:, 1].max(); ao = np.ones(len(V)); cache = {}
    for i in range(len(V)):
        k = weld[i]
        if k not in cache:
            p = Vector(V[i] + N[i] * H * .003); s = 0.
            for d in dirs:
                dd = d if d @ N[i] > 0 else -d; h = B.ray_cast(p, Vector(dd), H * .09); s += 1 if h[0] is None else (h[3] / (H * .09)) ** .8
            cache[k] = s / len(dirs)
        ao[i] = cache[k]
    ao = np.clip(ao * 1.15, .25, 1)
    c = F.ravel(); n = len(c)
    np.concatenate([V[c], N[c], UV[c], ao[c, None], np.full((n, 1), rough), np.zeros((n, 1))], 1).astype(np.float32).tofile(f'{out}/{name}.bin')
    Image.fromarray((np.asarray(tex.resize((1024, 1024), Image.LANCZOS)) * np.array(tint)).astype(np.uint8)).save(f'{out}/{name}_d.png')
    (nor.resize((1024, 1024), Image.LANCZOS) if nor else Image.new('RGB', (64, 64), (128, 128, 255))).save(f'{out}/{name}_n.jpg', quality=90)
    print(name, len(F), np.round(V.min(0), 2), np.round(V.max(0), 2))
