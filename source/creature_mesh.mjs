// Textured people (figure output: <name>.bin of 11 floats a corner, _d.png, _n.jpg) to what the page loads:
// fp/site/models/p-<name>.mesh (near, middle and far copies, indexed), .webp (colour and cut-out) and _n.jpg.
// node people_mesh.mjs [dir of people2.py output]
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
import { MeshoptSimplifier as S } from '/root/w/viewer/node_modules/meshoptimizer/index.js';
await S.ready;
const IN = (process.argv[2] || '/root/w/creatures/game') + '/', OUT = '/root/w/fp/site/models/'; fs.mkdirSync(OUT, { recursive: true });
const NAMES = fs.readdirSync(IN).filter((f) => f.endsWith('.bin')).map((f) => f.slice(0, -4));
for (const name of NAMES) {
  const raw = fs.readFileSync(IN + name + '.bin'), A = new Float32Array(raw.buffer, raw.byteOffset, raw.length / 4), W = 11;
  const map = new Map(), first = [], idx = new Uint32Array(A.length / W);
  for (let i = 0; i < idx.length; i++) { const o = i * W, k = Array.from(A.subarray(o, o + W), (v) => Math.round(v * 512)).join(); let q = map.get(k); if (q === undefined) { map.set(k, q = first.length); first.push(o); } idx[i] = q; }
  const n = first.length, P = new Float32Array(n * 3), At = new Float32Array(n * 5);
  first.forEach((o, v) => { P.set(A.subarray(o, o + 3), v * 3); At.set(A.subarray(o + 3, o + 8), v * 5); });
  const head = { lods: [] }, chunks = [];
  for (const tris of [0, 6000, 1400]) {
    let ind = idx;
    if (tris) {
      const run = (flags) => S.simplifyWithAttributes(idx, P, 3, At, 5, [.3, .3, .3, .8, .8], null, tris * 3, .05, flags)[0];
      ind = run(['Prune']); if (ind.length > tris * 3.6) ind = run(['Permissive', 'Prune']); if (ind.length > tris * 4.5) [ind] = S.simplifySloppy(idx, P, 3, null, tris * 3, .05);
    }
    const at = new Map(), v = [], I = new Uint16Array(ind.length); ind.forEach((o, k) => { let q = at.get(o); if (q === undefined) { at.set(o, q = v.length); v.push(o); } I[k] = q; });
    if (v.length > 65535) throw new Error('too many vertices');
    const pos = Buffer.alloc(v.length * 12), rest = Buffer.alloc(v.length * 12);
    v.forEach((o, k) => { const s = first[o]; for (let c = 0; c < 3; c++) { pos.writeFloatLE(A[s + c], k * 12 + c * 4); rest.writeInt8(Math.round(A[s + 3 + c] * 127), k * 12 + c); } for (let c = 0; c < 2; c++) rest.writeUInt16LE(Math.round(Math.min(1, Math.max(0, A[s + 6 + c])) * 65535), k * 12 + 4 + c * 2); for (let c = 0; c < 3; c++) rest.writeUInt8(Math.round(Math.min(1, Math.max(0, A[s + 8 + c])) * 255), k * 12 + 8 + c); });
    const ib = Buffer.alloc(Math.ceil(I.byteLength / 4) * 4); ib.set(new Uint8Array(I.buffer)); head.lods.push([v.length, I.length]); chunks.push(pos, rest, ib);
  }
  const hj = JSON.stringify(head), h = Buffer.from(hj + ' '.repeat((4 - hj.length % 4) % 4)), n4 = Buffer.alloc(4); n4.writeUInt32LE(h.length);
  fs.writeFileSync(`${OUT}p-${name}.mesh`, Buffer.concat([n4, h, ...chunks]));
  execFileSync('python3', ['-I', '-c', 'import sys\nfrom PIL import Image\nImage.open(sys.argv[1]).convert("RGBA").save(sys.argv[2],quality=88,method=6,exact=True)\nImage.open(sys.argv[3]).convert("RGB").save(sys.argv[4],quality=86)', IN + name + '_d.png', `${OUT}p-${name}.webp`, IN + name + '_n.jpg', `${OUT}p-${name}_n.jpg`]);
  console.log(name, head.lods.map((l) => l[1] / 3), ['.mesh', '.webp', '_n.jpg'].map((e) => `${fs.statSync(`${OUT}p-${name}${e}`).size / 1024 | 0}K`).join(' '));
}
