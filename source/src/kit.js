// Building kit: collects rounded, shaded parts into one geometry. Units are feet, +z is "front".
// Each part carries a finish (t) that finish.js turns into stone, wood, metal, cloth, skin and so on. Kit(true) makes the plain far-off version.
import * as THREE from 'three';
const tmp = new THREE.Color();
export const lin = (c) => { tmp.set(c); return [tmp.r, tmp.g, tmp.b]; };
export const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
export const T = { stone: 0, wood: 1, metal: 2, cloth: 3, skin: 4, plant: 5, glow: 6, glass: 7, fur: 8 };
const METAL = new Set(['#9aa0a4', '#a8813c', '#8a6a30', '#c9a040', '#d8b040', '#4a4c50', '#44464a', '#55575c', '#4a4c52', '#55575e', '#8a8e92', '#8a9098', '#b08a3c', '#5a5c60', '#8f6a34', '#d2a53a', '#b8bcc2', '#a5623a', '#7a7c80', '#d8ac3e', '#60646c', '#8a8e92', '#7a7e84']);
const WOOD = new Set(['#6a4a2a', '#5e4228', '#4e3820', '#7a5634', '#6e4a2a', '#4e3420', '#4a3424', '#3a2a20', '#7a4b2a']);
const cache = new Map();
const proto = (k, f) => { if (!cache.has(k)) { let g = f(); if (g.index) g = g.toNonIndexed(); cache.set(k, g); } return cache.get(k); };
const flat = (g) => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); return g; };
const V = () => new THREE.Vector3(), A = V(), B = V(), C = V(), Qt = new THREE.Quaternion(), Eu = new THREE.Euler(), M = new THREE.Matrix4(), N3 = new THREE.Matrix3(), UP = new THREE.Vector3(0, 1, 0);
export class Kit {
  constructor(lo = false) { this.lo = lo; this.t = null; this.mono = null; this.p = []; this.n = []; this.c = []; this.a = []; this.leafP = []; this.leafN = []; this.leafC = []; this.leafA = []; this.m = new THREE.Matrix4(); this.stack = []; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) { this.stack.push(this.m.clone()); this.m.multiply(M.compose(A.set(x, y, z), Qt.setFromEuler(Eu.set(rx, ry, rz, 'YXZ')), B.set(s, s, s))); return this; }
  pop() { this.m = this.stack.pop(); return this; }
  // colour and finish of the next part; a statue keeps only light and dark, in its own stone
  tint(col) {
    let c = lin(col), t = this.t; const h = typeof col === 'string' ? col.toLowerCase() : ''; if (this.mono) { const l = Math.sqrt(c[0] * .3 + c[1] * .6 + c[2] * .1), b = lin(this.mono), k = .74 + .4 * Math.min(1, l); return [b[0] * k, b[1] * k, b[2] * k, this.monoT ?? 0]; }
    if (METAL.has(h)) t = 2; else if (WOOD.has(h) && t !== 0) t = 1; return [...c, t ?? 0];
  }
  add(g, col, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const m = this.m.clone().multiply(M.compose(A.set(x, y, z), Qt.setFromEuler(Eu.set(rx, ry, rz, 'YXZ')), B.set(sx, sy, sz))), nm = N3.getNormalMatrix(m), P = g.attributes.position, N = g.attributes.normal, [r, gg, b, t] = this.tint(col);
    for (let i = 0; i < P.count; i++) { A.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(A.x, A.y, A.z); A.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(A.x, A.y, A.z); this.c.push(r, gg, b); this.a.push(0, 0, t); }
    return this;
  }
  // box standing on y, its edges eased where it is big enough to notice
  box(col, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    w = Math.abs(w); h = Math.abs(h); d = Math.abs(d); const s = Math.min(w, h, d); if (this.lo || s < .13) return this.add(proto('b', () => flat(new THREE.BoxGeometry(1, 1, 1))), col, x, y + h / 2, z, w, h, d, rx, ry, rz);
    const e = Math.min(.07, s * .16), [r, g, b, t] = this.tint(col), m = this.m.clone().multiply(M.compose(A.set(x, y + h / 2, z), Qt.setFromEuler(Eu.set(rx, ry, rz, 'YXZ')), B.set(1, 1, 1))), nm = N3.getNormalMatrix(m), H = [w / 2, h / 2, d / 2];
    const put = (q, n) => { A.set(...q).applyMatrix4(m); this.p.push(A.x, A.y, A.z); A.set(...n).applyMatrix3(nm).normalize(); this.n.push(A.x, A.y, A.z); this.c.push(r, g, b); this.a.push(0, 0, t); }, quad = (v, n) => { const cr = B.subVectors(new THREE.Vector3(...v[1]), new THREE.Vector3(...v[0])).cross(C.subVectors(new THREE.Vector3(...v[2]), new THREE.Vector3(...v[0]))), o = cr.x * n[0][0] + cr.y * n[0][1] + cr.z * n[0][2] >= 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const i of o) if (v[i]) put(v[i], n[i]); };
    for (let a = 0; a < 3; a++) for (const s1 of [-1, 1]) { const u = (a + 1) % 3, v = (a + 2) % 3, n = [0, 0, 0]; n[a] = s1; quad([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const q = [0, 0, 0]; q[a] = s1 * H[a]; q[u] = i * (H[u] - e); q[v] = j * (H[v] - e); return q; }), [n, n, n, n]);
      for (const s2 of [-1, 1]) { const n1 = [0, 0, 0], n2 = [0, 0, 0]; n1[a] = s1; n2[u] = s2; const mk = (f, j) => { const q = [0, 0, 0]; q[v] = j * (H[v] - e); if (f) { q[a] = s1 * H[a]; q[u] = s2 * (H[u] - e); } else { q[a] = s1 * (H[a] - e); q[u] = s2 * H[u]; } return q; }; quad([mk(1, -1), mk(1, 1), mk(0, 1), mk(0, -1)], [n1, n1, n2, n2]); } }
    for (const i of [-1, 1]) for (const j of [-1, 1]) for (const k of [-1, 1]) { const v = [[i * H[0], j * (H[1] - e), k * (H[2] - e)], [i * (H[0] - e), j * H[1], k * (H[2] - e)], [i * (H[0] - e), j * (H[1] - e), k * H[2]]], n = [i, j, k]; const o = i * j * k > 0 ? [0, 1, 2] : [0, 2, 1]; for (const q of o) put(v[q], n); }
    return this;
  }
  // cylinder or cone standing on y; r1 bottom, r2 top. Four sides or fewer stay sharp-edged
  cyl(col, r1, r2, h, x = 0, y = 0, z = 0, seg = 8, rx = 0, ry = 0, rz = 0) {
    const big = Math.max(r1, r2) || 1, k = Math.round(r2 / big * 20) / 20, j = Math.round(r1 / big * 20) / 20, S = seg <= 4 ? seg : this.lo ? Math.min(seg, 8) : big < .12 ? Math.max(6, seg) : Math.max(12, Math.round(seg * 1.6));
    return this.add(proto(`c${S}|${j}|${k}`, () => { const g = new THREE.CylinderGeometry(k, j, 1, S); return S <= 4 ? flat(g) : g; }), col, x, y + h / 2, z, big, h, big, rx, ry, rz);
  }
  ball(col, rx_, ry_, rz_, x = 0, y = 0, z = 0, d = 1, rx = 0, ry = 0, rz = 0) { const R = Math.max(rx_, ry_ ?? 0, rz_ ?? 0), D = d < 0 || d === 0 && R > .3 && !this.round ? 0 : this.lo ? 1 : R > .9 ? 3 : R > .16 ? 2 : 1; return this.add(proto('s' + D + (d < 0), () => D === 0 ? flat(new THREE.IcosahedronGeometry(1, 0)) : ballGeo(D)), col, x, y, z, rx_, ry_ ?? rx_, rz_ ?? rx_, rx, ry, rz); }
  // a lump of rock: a ball pushed out of true, different for every seed
  rock(col, rx, ry, rz, x = 0, y = 0, z = 0, seed = 1, rough = .22) {
    const D = this.lo ? 1 : Math.max(rx, ry, rz) > .7 ? 3 : 2; return this.add(proto(`r${D}|${seed % 7}|${rough}`, () => { const g = new THREE.IcosahedronGeometry(1, D), P = g.attributes.position, s = seed % 7 * 5.1; for (let i = 0; i < P.count; i++) { A.fromBufferAttribute(P, i).normalize(); const n = Math.sin(A.x * 3.1 + s) * Math.cos(A.y * 2.7 - s) + Math.sin(A.z * 4.3 + s * 2) * .7 + Math.sin(A.x * 9 + A.y * 7 + s) * .25; let q = 1 + n * rough; const cut = A.x * Math.cos(s) + A.z * Math.sin(s) + A.y * .4; if (cut > .55) q *= .55 / cut * .3 + .7; P.setXYZ(i, A.x * q, A.y * q, A.z * q); } return smooth(g, .5); }), col, x, y, z, rx, ry, rz, 0, seed * 1.3, 0);
  }
  ring(col, R, r, x = 0, y = 0, z = 0, rx = Math.PI / 2, ry = 0, seg = 14) { const S = this.lo ? Math.min(12, seg) : Math.max(18, Math.round(seg * 1.5)), Q = this.lo ? 5 : r / R < .06 ? 6 : 9; return this.add(proto(`t${S}|${Q}|${(r / R).toFixed(2)}`, () => new THREE.TorusGeometry(1, r / R, Q, S)), col, x, y, z, R, R, R, rx, ry); }
  // rounded, tapered limb from a to b; joints meet without gaps
  limb(col, a, b, r1, r2 = r1, seg = 6) {
    const thin = Math.max(r1, r2) < .05; if (thin || this.lo && Math.max(r1, r2) < .2) { A.set(...a); B.set(...b); const d = C.subVectors(B, A), l = d.length() || .01, big = Math.max(r1, r2), k = Math.round(r2 / big * 10) / 10, j = Math.round(r1 / big * 10) / 10, S = this.lo ? 4 : 5, g = proto(`l${S}|${j}|${k}`, () => new THREE.CylinderGeometry(k, j, 1, S)); const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.normalize()), 'YXZ'); return this.add(g, col, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, big, l, big, e.x, e.y, e.z); }
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d) || .01, u = d.map((v) => v / l), R = [], slim = Math.max(r1, r2) < .17, caps = this.lo ? [.0] : slim ? [.7] : [.35, .8], at = (t, r) => [a[0] + u[0] * t, a[1] + u[1] * t, a[2] + u[2] * t, r, r];
    R.push(at(-r1 * .98, r1 * .12)); for (const c of caps) R.push(at(-r1 * Math.sqrt(1 - (c * .95 + .05) ** 2) * .98, r1 * (c * .95 + .05))); R.push(at(0, r1), at(l, r2)); for (const c of [...caps].reverse()) R.push(at(l + r2 * Math.sqrt(1 - (c * .95 + .05) ** 2) * .98, r2 * (c * .95 + .05))); R.push(at(l + r2 * .98, r2 * .12)); return this.tube(col, R, this.lo ? 6 : slim ? 7 : Math.max(9, seg + 3), {}, u);
  }
  // skin stretched over rings [x, y, z, rx, rz]. Rings lie flat (axis y), stand upright (axis z) or face the way given
  loft(col, rings, seg = 14, o = {}) { return this.tube(col, rings, this.lo ? Math.max(6, Math.round(seg * .55)) : seg, o, o.axis === 'z' ? [0, 0, 1] : o.axis === 'x' ? [1, 0, 0] : [0, 1, 0]); }
  tube(col, R, seg, o, u) {
    const [r, g, b, t] = this.tint(col), ax = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], z1 = o.axis === 'z'; let e1, e2; if (z1) { e1 = [1, 0, 0]; e2 = [0, 1, 0]; } else if (u[1] === 1 && !u[0]) { e1 = [1, 0, 0]; e2 = [0, 0, 1]; } else { A.set(...u).cross(B.set(...ax)).normalize(); e1 = [A.x, A.y, A.z]; B.set(...u).cross(A); e2 = [B.x, B.y, B.z]; }
    const n = R.length, P = [], sq = o.sq || 1, rag = o.rough || 0; for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { const a = j / seg * 6.28319, cs = Math.cos(a), sn = Math.sin(a), [x, y, z, rx, rz = rx, fo] = R[i], f = 1 + (fo ?? o.fold ?? 0) * Math.cos(a * (o.n || 6) + (o.ph || 0) + (o.twist || 0) * i) + (rag ? rag * (Math.sin(a * 3 + i * 1.7 + (o.ph || 0)) + Math.sin(a * 5 - i * 2.3)) * .5 : 0), c1 = Math.sign(cs) * Math.abs(cs) ** sq * rx * f, s1 = Math.sign(sn) * Math.abs(sn) ** sq * rz * f; P.push([x + e1[0] * c1 + e2[0] * s1, y + e1[1] * c1 + e2[1] * s1, z + e1[2] * c1 + e2[2] * s1]); }
    const at = (i, j) => P[Math.max(0, Math.min(n - 1, i)) * seg + (j + seg) % seg], nrm = [], hand = Math.sign((e1[1] * e2[2] - e1[2] * e2[1]) * u[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * u[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * u[2]) * Math.sign((R[n - 1][0] - R[0][0]) * u[0] + (R[n - 1][1] - R[0][1]) * u[1] + (R[n - 1][2] - R[0][2]) * u[2] || 1);
    for (let i = 0; i < n; i++) for (let j = 0; j < seg; j++) { A.set(...at(i, j + 1)).sub(B.set(...at(i, j - 1))); C.set(...at(i + 1, j)).sub(B.set(...at(i - 1, j))); A.cross(C).multiplyScalar(hand); if (A.lengthSq() < 1e-14) A.set(...u).multiplyScalar(i ? 1 : -1); nrm.push([A.x, A.y, A.z]); }
    const nm = N3.getNormalMatrix(this.m).clone(), put = (q, m) => { A.set(...q).applyMatrix4(this.m); this.p.push(A.x, A.y, A.z); A.set(...m).applyMatrix3(nm).normalize(); this.n.push(A.x, A.y, A.z); this.c.push(r, g, b); this.a.push(0, 0, t); };
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b2 = i * seg + (j + 1) % seg, c = a + seg, d = b2 + seg; for (const q of hand > 0 ? [a, b2, d, a, d, c] : [a, d, b2, a, c, d]) put(P[q], nrm[q]); }
    for (const [i, s] of [[0, -1], [n - 1, 1]]) { if (o.open || Math.max(R[i][3], R[i][4] ?? R[i][3]) < .004) continue; const ctr = R[i].slice(0, 3), way = Math.sign((R[n - 1][0] - R[0][0]) * u[0] + (R[n - 1][1] - R[0][1]) * u[1] + (R[n - 1][2] - R[0][2]) * u[2] || 1) * s, m = u.map((v) => v * way); for (let j = 0; j < seg; j++) { const a = P[i * seg + j], b2 = P[i * seg + (j + 1) % seg]; for (const q of hand * s > 0 ? [ctr, a, b2] : [ctr, b2, a]) put(q, m); } }
    return this;
  }
  // a card of leaves: k picks the picture (0 oak, 1 birch, 2 pine, 3 grass); shaded as part of a round crown about (cx, cy, cz)
  leaf(col, k, x, y, z, w, h, yaw, pitch = 0, roll = 0, cx = x, cy = y - 3, cz = z) {
    const [r, g, b] = this.tint(col), u0 = k % 2 * .5, v0 = Math.floor(k / 2) * .5; Qt.setFromEuler(Eu.set(pitch, yaw, roll, 'YXZ'));
    for (const [i, j] of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { A.set(i * w / 2, k === 3 ? j * h : (j - .5) * h, 0).applyQuaternion(Qt); A.x += x; A.y += y; A.z += z; B.set(A.x - cx, (A.y - cy) * .9 + .6, A.z - cz).normalize(); A.applyMatrix4(this.m); this.leafP.push(A.x, A.y, A.z); this.leafN.push(B.x, B.y, B.z); const s = k === 3 ? .55 + j * .6 : 1; this.leafC.push(r * s, g * s, b * s); this.leafA.push(u0 + (i + 1) / 2 * .5, v0 + j * .5, 5); }
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry(), F = (a, b, n) => { const o = new Float32Array(a.length + b.length); o.set(a); if (b.length) o.set(b, a.length); return new THREE.BufferAttribute(o, n); }, s = this.p.length / 3, l = this.leafP.length / 3; g.setAttribute('position', F(this.p, this.leafP, 3)); g.setAttribute('normal', F(this.n, this.leafN, 3)); g.setAttribute('color', F(this.c, this.leafC, 3)); g.setAttribute('aux', F(this.a, this.leafA, 3));
    g.addGroup(0, s, 0); if (l) g.addGroup(s, l, 1); return g;
  }
}
function ballGeo(D) { const g = new THREE.IcosahedronGeometry(1, D), P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) N.setXYZ(i, P.getX(i), P.getY(i), P.getZ(i)); return g; }
// normals averaged between neighbours, mixed with the face's own by k so edges still read
function smooth(g, k) { g.computeVertexNormals(); const P = g.attributes.position, N = g.attributes.normal, m = new Map(), key = (i) => `${P.getX(i).toFixed(3)},${P.getY(i).toFixed(3)},${P.getZ(i).toFixed(3)}`; for (let i = 0; i < P.count; i++) { const s = m.get(key(i)) || m.set(key(i), [0, 0, 0]).get(key(i)); s[0] += N.getX(i); s[1] += N.getY(i); s[2] += N.getZ(i); } for (let i = 0; i < P.count; i++) { const s = m.get(key(i)), l = Math.hypot(...s) || 1; A.set(N.getX(i) * k + s[0] / l * (1 - k), N.getY(i) * k + s[1] / l * (1 - k), N.getZ(i) * k + s[2] / l * (1 - k)).normalize(); N.setXYZ(i, A.x, A.y, A.z); } return g; }
// repeatable random numbers
export const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
