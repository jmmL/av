"""Read a plain GLB (one textured mesh) into numpy, without running anything in the file."""
import json, struct, io
import numpy as np
from PIL import Image
def load(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; J = json.loads(b[20:20 + n]); bin_ = b[28 + n:]
    def view(i):
        v = J['bufferViews'][i]; o = v.get('byteOffset', 0); return bin_[o:o + v['byteLength']], v.get('byteStride')
    def acc(i):
        a = J['accessors'][i]; data, stride = view(a['bufferView']); o = a.get('byteOffset', 0)
        t = {5121: np.uint8, 5123: np.uint16, 5125: np.uint32, 5126: np.float32, 5122: np.int16, 5120: np.int8}[a['componentType']]
        c = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4}[a['type']]; sz = np.dtype(t).itemsize * c
        if stride and stride != sz: arr = np.stack([np.frombuffer(data, t, c, o + k * stride) for k in range(a['count'])])
        else: arr = np.frombuffer(data, t, a['count'] * c, o).reshape(-1, c)
        arr = arr.astype(np.float64)
        if a.get('normalized'): arr /= np.iinfo(t).max
        return arr
    assert not J.get('extensionsRequired'), J.get('extensionsRequired')
    p = J['meshes'][0]['primitives'][0]; V = acc(p['attributes']['POSITION']); UV = acc(p['attributes']['TEXCOORD_0']); F = acc(p['indices']).astype(int).reshape(-1, 3)
    for node in J.get('nodes', []):
        if 'mesh' in node:
            assert 'matrix' not in node and 'rotation' not in node, node
            V = V * node.get('scale', [1, 1, 1]) + node.get('translation', [0, 0, 0])
    m = J['materials'][p.get('material', 0)]
    def img(ref):
        t = J['textures'][ref['index']]; src = t.get('source', t.get('extensions', {}).get('EXT_texture_webp', {}).get('source'))
        return Image.open(io.BytesIO(view(J['images'][src]['bufferView'])[0])).convert('RGB')
    UV = np.c_[UV[:, 0], 1 - UV[:, 1]]
    return V, F, UV, img(m['pbrMetallicRoughness']['baseColorTexture']), img(m['normalTexture']) if 'normalTexture' in m else None
