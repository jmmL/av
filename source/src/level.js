// Loads one level file and answers questions about it: floor height, region, room, walkability.
import * as THREE from 'three';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { lit } from './light.js';
const TILE = { ashlar: 8, plaster: 11, granite: 8, pebble: 7, octa: 8, rock: 17, flag: 12, tile: 8, dirt: 13, relief: 9, wood: 7, water: 20, slime: 9, grass: 14, cobble: 11, slab: 11 };
const CHUNK = 80, texCache = {};
const loader = new THREE.TextureLoader();
// GPU-compressed copies take about a quarter of the memory or less. Where they cannot be used (the one-file copy, an old browser) the JPEGs load instead.
let ktx = null, aniso = 8;
export function initTextures(renderer) { if (!window.FILES) try { ktx = new KTX2Loader().setTranscoderPath(new URL('basis/', document.baseURI).href).detectSupport(renderer); } catch (e) { console.warn(e); } }
export function setAniso(n) { aniso = n; for (const t of Object.values(texCache)) if (t.anisotropy !== n) { t.anisotropy = n; if (t.version) t.needsUpdate = true; } }
function dress(t, name, relief) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = relief ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = aniso; t.repeat.setScalar(1 / 8 / TILE[name]); return t; }
async function loadTextures(names) {
  if (!ktx) return; await Promise.all(names.flatMap((n) => ['', '_n'].map(async (relief) => { const f = n + relief; if (texCache[f]) return; try { texCache[f] = dress(await ktx.loadAsync(`tex/${f}.ktx2`), n, relief); } catch (e) { console.warn('compressed texture unavailable', f, e); } })));
}
export function texture(name, relief = '') {
  const f = name + relief; if (!texCache[f]) { const t = texCache[f] = loader.load(window.FILES ? `data:image/jpeg;base64,${window.FILES[`tex/${f}.jpg`]}` : `tex/${f}.jpg`); dress(t, name, relief); }
  return texCache[f];
}
export async function fetchLevel(key) {
  const r = await fetch(`data/${key}.bin`); if (!r.ok) throw new Error(`Level ${key} did not load (${r.status})`);
  let buf = await r.arrayBuffer(); const b = new Uint8Array(buf);
  if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); // some servers unpack it on the way
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, new DataView(buf).getUint32(0, true))));
  const used = new Set([...Object.values(head.mesh).flatMap((m) => m.g.map((g) => g[0])), ...head.doors.flatMap((d) => [d[7], d[9] ?? d[7]])]);
  await loadTextures([...used].map((i) => head.mats[i]).filter(Boolean));
  return new Level(buf);
}
const LUT = new Uint16Array(256).map((_, i) => { const s = i / 255; return Math.round((s <= .04045 ? s / 12.92 : ((s + .055) / 1.055) ** 2.4) * 65535); });
// two floors that touch on the map but share no opening: one's ceiling is below the other's floor
export const shutOff = (h, c, q) => Math.abs(q.h - h) > 3.1 && (q.h + q.reg[1] < h + 6 || q.h > h + c - 1);
export class Level {
  constructor(buf) {
    const n = new DataView(buf).getUint32(0, true), J = this.J = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), base = 4 + n;
    this.key = J.key; this.rooms = J.rooms; this.regs = J.regs;
    const arr = this.blob = (T, i) => { const [o, l] = J.blobs[i]; return new T(buf, base + o, l / T.BYTES_PER_ELEMENT); };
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
const mats = {}, rough = { rock: 1.15, dirt: .8, relief: 1.2, water: .5, slime: .7, plaster: .7 };
// a wall or floor finish: its colour picture, its relief picture, and the light read from light.js
export function surface(n, more = {}, id = '') {
  const m = new THREE.MeshLambertMaterial({ map: texture(n), normalMap: texture(n, '_n'), vertexColors: true, flatShading: true, ...more }), water = n === 'water', k = rough[n] || 1; m.normalScale.set(k, -k);
  return lit(m, `world${water ? 'w' : ''}${id}`, (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n{ float big = dot(texture2D(map, vMapUv.yx * .137 + .31).rgb, vec3(.4)) + .06; diffuseColor.rgb *= mix(1., big * 1.12, .5); }').replace('#include <normal_fragment_maps>', `{ vec3 nt = texture2D(normalMap, vNormalMapUv${water ? ' + vec2(uTime * .012, uTime * .007)' : ''}).xyz; ${water ? 'nt = .5 * (nt + texture2D(normalMap, vNormalMapUv * 1.37 + vec2(-uTime * .009, uTime * .011)).xyz);' : ''} gPolish = nt.z; vec2 d = (nt.xy * 2. - 1.) * normalScale * uRelief; normal = normalize(tbn * vec3(d, sqrt(max(.05, 1. - dot(d, d))))); }`); });
}
function material(n, water) {
  return mats[n] ||= surface(n, { ...(water ? { transparent: true, opacity: .86, depthWrite: false } : {}), ...(n === 'slime' ? { polygonOffset: true, polygonOffsetFactor: -1 } : {}) });
}
