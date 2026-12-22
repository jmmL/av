// Loads one level file and answers questions about it: floor height, region, room, walkability.
import * as THREE from 'three';
const TILE = { ashlar: 8, plaster: 12, granite: 8, pebble: 7, octa: 12, rock: 14, flag: 12, tile: 10, dirt: 14, relief: 8, wood: 8, water: 22, slime: 10, grass: 18, cobble: 13 };
const CHUNK = 80, texCache = {};
const loader = new THREE.TextureLoader();
export function texture(name) {
  if (!texCache[name]) { const t = texCache[name] = loader.load(window.FILES ? `data:image/jpeg;base64,${window.FILES[`tex/${name}.jpg`]}` : `tex/${name}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.repeat.setScalar(1 / 8 / TILE[name]); }
  return texCache[name];
}
export async function fetchLevel(key) {
  const r = await fetch(`data/${key}.bin`); if (!r.ok) throw new Error(`Level ${key} did not load (${r.status})`);
  let buf = await r.arrayBuffer(); const b = new Uint8Array(buf);
  if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); // some servers unpack it on the way
  return new Level(buf);
}
const LUT = new Uint16Array(256).map((_, i) => { const s = i / 255; return Math.round((s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4) * 65535); });
// two floors that touch on the map but share no opening: one's ceiling is below the other's floor
export const shutOff = (h, c, q) => Math.abs(q.h - h) > 3.1 && (q.h + q.reg[1] < h + 6 || q.h > h + c - 1);
export class Level {
  constructor(buf) {
    const n = new DataView(buf).getUint32(0, true), J = this.J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), base = 4 + n;
    this.key = J.key; this.rooms = J.rooms; this.regs = J.regs;
    const arr = (T, i) => { const [o, l] = J.blobs[i]; return new T(buf, base + o, l / T.BYTES_PER_ELEMENT); };
    this.pieces = J.pieces.map((p) => ({ ...p, reg: arr(Uint16Array, p.grid), fl: arr(Uint8Array, p.grid + 1), z16: p.zg ? arr(Int16Array, p.zg[0]) : null }));
    this.group = new THREE.Group(); this.ceil = new THREE.Group(); this.group.add(this.ceil);
    for (const [name, m] of Object.entries(J.mesh)) this.addMesh(name, m, arr);
  }
  addMesh(name, m, arr) {
    const pos = arr(Int16Array, m.v), uv = arr(Int16Array, m.v + 1), rgb = arr(Uint8Array, m.v + 2), src = arr(Uint32Array, m.i), col = new Uint16Array(rgb.length);
    for (let i = 0; i < rgb.length; i++) col[i] = LUT[rgb[i]];
    const P = new THREE.BufferAttribute(pos, 3), U = new THREE.BufferAttribute(uv, 2), C = new THREE.BufferAttribute(col, 3, true), out = new Uint32Array(src.length), idx = new THREE.BufferAttribute(out, 1), S = CHUNK * 16;
    let w = 0; const parts = [];
    for (const [mat, start, count] of m.g) { // sort triangles into squares so the camera can skip what it can't see
      const bins = new Map();
      for (let i = start; i < start + count; i += 3) { const a = src[i] * 3, k = Math.floor(pos[a] / S) * 4096 + Math.floor(pos[a + 2] / S); let b = bins.get(k); if (!b) bins.set(k, b = []); b.push(src[i], src[i + 1], src[i + 2]); }
      for (const b of bins.values()) { out.set(b, w); parts.push([mat, w, b.length]); w += b.length; }
    }
    const org = this.J.org, water = name === 'water';
    for (const [mat, s, c] of parts) {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', P); g.setAttribute('uv', U); g.setAttribute('color', C); g.setIndex(idx); g.setDrawRange(s, c);
      const bx = new THREE.Box3(), v = new THREE.Vector3(); for (let i = s; i < s + c; i++) { const a = out[i] * 3; bx.expandByPoint(v.set(pos[a], pos[a + 1], pos[a + 2])); } g.boundingBox = bx; g.boundingSphere = bx.getBoundingSphere(new THREE.Sphere());
      const mesh = new THREE.Mesh(g, material(this.J.mats[mat], water)); mesh.scale.setScalar(1 / 16); mesh.position.set(org[0], org[1], org[2]); mesh.updateMatrixWorld(); mesh.matrixAutoUpdate = false; (name === 'ceil' ? this.ceil : this.group).add(mesh); if (water) mesh.renderOrder = 2;
    }
  }
  // floor under a point of one piece, or null. Result is reused between calls.
  at(p, x, z, o = this._o ||= {}) {
    const i = Math.floor((x - p.x) / p.cell), j = Math.floor((z - p.z) / p.cell); if (i < 0 || j < 0 || i >= p.w || j >= p.h) return null;
    const c = j * p.w + i, r = p.reg[c]; if (!r) return null;
    const R = this.regs[r - 1]; o.reg = R; o.f = p.fl[c]; o.room = R[2]; o.h = R[0];
    if (R[4] && p.z16) { const [, W, H, s] = p.zg, fx = Math.min(Math.max((x - p.x) / s, 0), W - 1.001), fz = Math.min(Math.max((z - p.z) / s, 0), H - 1.001), a = Math.floor(fx), b = Math.floor(fz), u = fx - a, v = fz - b, Z = p.z16, q = b * W + a; o.h = ((Z[q] * (1 - u) + Z[q + 1] * u) * (1 - v) + (Z[q + W] * (1 - u) + Z[q + W + 1] * u) * v) / 16; }
    return o;
  }
  // nearest standing place to a point, over all pieces
  settle(x, y, z, reach = 30) {
    let best = null, bd = 1e9;
    for (const p of this.pieces) {
      if (x < p.x - reach || z < p.z - reach || x > p.x + p.w * p.cell + reach || z > p.z + p.h * p.cell + reach) continue;
      for (let r = 0; r <= reach; r += r < 6 ? 1 : 2) { const n = r ? Math.ceil(r * 3) : 1; for (let i = 0; i < n; i++) { const a = i / n * 6.283, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, o = this.at(p, X, Z); if (!o) continue; const d = r + Math.abs(o.h - y) * .6; if (d < bd && this.clear(p, X, Z, 1.2)) { bd = d; best = { p, x: X, y: this.at(p, X, Z).h, z: Z }; } } if (bd < r) break; }
    }
    return best;
  }
  clear(p, x, z, r) {
    const c = this.at(p, x, z, {}); if (!c) return false;
    for (let i = 0; i < 8; i++) { const q = this.at(p, x + Math.cos(i * .785) * r, z + Math.sin(i * .785) * r, this._c ||= {}); if (!q || shutOff(c.h, c.reg[1], q)) return false; }
    return true;
  }
  dispose() { this.group.traverse((m) => m.geometry?.dispose()); }
}
const mats = {};
function material(n, water) {
  return mats[n] ||= new THREE.MeshLambertMaterial({ map: texture(n), vertexColors: true, flatShading: true, ...(water ? { transparent: true, opacity: .8, depthWrite: false } : {}), ...(n === 'slime' ? { polygonOffset: true, polygonOffsetFactor: -1 } : {}) });
}
