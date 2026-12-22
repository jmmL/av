// Poly Haven glTF (CC0) in /root/w/dl to the small files the page loads: fp/site/models/<key>.bin (near and far mesh, feet, base at y 0) and pictures.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import * as THREE from '/root/w/viewer/node_modules/three/build/three.module.js';
import { MeshoptSimplifier as S } from '/root/w/viewer/node_modules/meshoptimizer/index.js';
await S.ready;
const OUT = '/root/w/fp/site/models/'; fs.mkdirSync(OUT, { recursive: true });
//            key: source, near triangles, far triangles, picture size
const LIST = { chest: ['treasure_chest', 2600, 420, 512], barrel: ['wine_barrel_01', 1100, 260, 512], table: ['WoodenTable_01', 800, 220, 512], chair: ['WoodenChair_01', 1600, 320, 512], cabinet: ['GothicCabinet_01', 2600, 420, 512], vase: ['ceramic_vase_01', 700, 180, 256], vase2: ['ceramic_vase_03', 700, 180, 256], bust: ['marble_bust_01', 2600, 500, 512], rat: ['street_rat', 900, 260, 512] };
for (const [key, [name, near, far, px]] of Object.entries(LIST)) {
  const dir = `/root/w/dl/${name}/`, G = JSON.parse(fs.readFileSync(dir + name + '.gltf')), bins = G.buffers.map((b) => fs.readFileSync(dir + b.uri));
  const read = (i) => { const a = G.accessors[i], v = G.bufferViews[a.bufferView], n = { SCALAR: 1, VEC2: 2, VEC3: 3 }[a.type], T = { 5126: Float32Array, 5123: Uint16Array, 5125: Uint32Array }[a.componentType], step = (v.byteStride || n * T.BYTES_PER_ELEMENT), out = [], buf = bins[v.buffer], base = (v.byteOffset || 0) + (a.byteOffset || 0); for (let k = 0; k < a.count; k++) { const s = buf.subarray(base + k * step, base + k * step + n * T.BYTES_PER_ELEMENT); out.push(...new T(new Uint8Array(s).buffer)); } return out; };
  const pos = [], nor = [], uv = [], idx = [];
  const walk = (ni, parent) => { const n = G.nodes[ni], m = new THREE.Matrix4().compose(new THREE.Vector3(...(n.translation || [0, 0, 0])), new THREE.Quaternion(...(n.rotation || [0, 0, 0, 1])), new THREE.Vector3(...(n.scale || [1, 1, 1]))).premultiply(parent), nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3();
    if (n.mesh !== undefined) for (const p of G.meshes[n.mesh].primitives) { const base = pos.length / 3, P = read(p.attributes.POSITION), N = read(p.attributes.NORMAL), U = read(p.attributes.TEXCOORD_0); for (let i = 0; i < P.length; i += 3) { v.fromArray(P, i).applyMatrix4(m); pos.push(v.x, v.y, v.z); v.fromArray(N, i).applyMatrix3(nm).normalize(); nor.push(v.x, v.y, v.z); } uv.push(...U); for (const i of read(p.indices)) idx.push(base + i); }
    for (const c of n.children || []) walk(c, m); };
  for (const r of G.scenes[G.scene || 0].nodes) walk(r, new THREE.Matrix4());
  const lo_ = [1e9, 1e9, 1e9], hi_ = [-1e9, -1e9, -1e9]; for (let i = 0; i < pos.length; i++) { lo_[i % 3] = Math.min(lo_[i % 3], pos[i]); hi_[i % 3] = Math.max(hi_[i % 3], pos[i]); }
  const P = Float32Array.from(pos, (v, i) => (v - (i % 3 === 1 ? lo_[1] : (lo_[i % 3] + hi_[i % 3]) / 2)) * 3.281), size = [0, 1, 2].map((i) => +((hi_[i] - lo_[i]) * 3.281).toFixed(3));
  const attr = new Float32Array(P.length / 3 * 5); for (let i = 0; i < P.length / 3; i++) attr.set([nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2], uv[i * 2], uv[i * 2 + 1]], i * 5);
  const head = { size, lods: [] }, chunks = [];
  for (const tris of [near, far]) {
    const run = (flags) => S.simplifyWithAttributes(Uint32Array.from(idx), P, 3, attr, 5, [.4, .4, .4, .6, .6], null, tris * 3, .1, flags)[0];
    let ind = run([]); if (ind.length > tris * 3.9) ind = run(['Permissive']);
    if (ind.length > tris * 3.9) [ind] = S.simplifySloppy(Uint32Array.from(idx), P, 3, null, tris * 3, 1);
    const map = new Map(), v = [], I = new Uint16Array(ind.length); ind.forEach((o, k) => { let q = map.get(o); if (q === undefined) { map.set(o, q = map.size); v.push(o); } I[k] = q; });
    const a = new Float32Array(v.length * 8); v.forEach((o, k) => a.set([P[o * 3], P[o * 3 + 1], P[o * 3 + 2], nor[o * 3], nor[o * 3 + 1], nor[o * 3 + 2], uv[o * 2], uv[o * 2 + 1]], k * 8));
    const ib = Buffer.alloc(Math.ceil(I.byteLength / 4) * 4); ib.set(new Uint8Array(I.buffer)); head.lods.push([v.length, I.length]); chunks.push(Buffer.from(a.buffer), ib);
  }
  const hj = JSON.stringify(head), h = Buffer.from(hj + ' '.repeat((4 - hj.length % 4) % 4)), n4 = Buffer.alloc(4); n4.writeUInt32LE(h.length); fs.writeFileSync(OUT + key + '.mesh', Buffer.concat([n4, h, ...chunks]));
  const mat = G.materials[0], img = (t) => dir + G.images[G.textures[t.index].source].uri;
  execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nfor src,out,px,q in ((sys.argv[1],sys.argv[2],int(sys.argv[5]),82),(sys.argv[3],sys.argv[4],int(sys.argv[5])//2,86)): Image.open(src).convert("RGB").resize((px,px),Image.LANCZOS).save(out,quality=q)', img(mat.pbrMetallicRoughness.baseColorTexture), OUT + key + '.jpg', img(mat.normalTexture), OUT + key + '_n.jpg', String(px)]);
  console.log(key, idx.length / 3, '->', head.lods.map((l) => l[1] / 3), size, fs.statSync(OUT + key + '.mesh').size);
}
