// Small building kit: collects flat-shaded primitives into one vertex-coloured geometry. Units are feet, +z is "front".
import * as THREE from 'three';
const tmp = new THREE.Color();
export const lin = (c) => { tmp.set(c); return [tmp.r, tmp.g, tmp.b]; };
export const mix = (a, b, t) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();
const cache = new Map();
const proto = (k, f) => { if (!cache.has(k)) { let g = f(); if (g.index) g = g.toNonIndexed(); g.computeVertexNormals(); cache.set(k, g); } return cache.get(k); };
export class Kit {
  constructor() { this.p = []; this.n = []; this.c = []; this.m = new THREE.Matrix4(); this.stack = []; }
  push(x = 0, y = 0, z = 0, ry = 0, s = 1, rx = 0, rz = 0) {
    this.stack.push(this.m.clone());
    this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s)));
    return this;
  }
  pop() { this.m = this.stack.pop(); return this; }
  add(g, col, x, y, z, sx, sy, sz, rx = 0, ry = 0, rz = 0) {
    const m = this.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz)));
    const nm = new THREE.Matrix3().getNormalMatrix(m), v = new THREE.Vector3(), P = g.attributes.position, N = g.attributes.normal, [r, gg, b] = lin(col);
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m); this.p.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); this.n.push(v.x, v.y, v.z);
      this.c.push(r, gg, b);
    }
    return this;
  }
  // box standing on y
  box(col, w, h, d, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) { return this.add(proto('b', () => new THREE.BoxGeometry(1, 1, 1)), col, x, y + h / 2, z, w, h, d, rx, ry, rz); }
  // cylinder / cone standing on y; r1 bottom, r2 top
  cyl(col, r1, r2, h, x = 0, y = 0, z = 0, seg = 8, rx = 0, ry = 0, rz = 0) {
    const big = Math.max(r1, r2) || 1, k = Math.round(r2 / big * 20) / 20, j = Math.round(r1 / big * 20) / 20;
    return this.add(proto(`c${seg}|${j}|${k}`, () => new THREE.CylinderGeometry(k, j, 1, seg)), col, x, y + h / 2, z, big, h, big, rx, ry, rz);
  }
  ball(col, rx_, ry_, rz_, x = 0, y = 0, z = 0, d = 1, rx = 0, ry = 0, rz = 0) { return this.add(proto('s' + d, () => d === -1 ? new THREE.IcosahedronGeometry(1, 0) : d === 0 ? new THREE.OctahedronGeometry(1, 0) : new THREE.IcosahedronGeometry(1, d)), col, x, y, z, rx_, ry_ ?? rx_, rz_ ?? rx_, rx, ry, rz); }
  ring(col, R, r, x = 0, y = 0, z = 0, rx = Math.PI / 2, ry = 0, seg = 14) { return this.add(proto(`t${seg}|${(r / R).toFixed(2)}`, () => new THREE.TorusGeometry(1, r / R, 5, seg)), col, x, y, z, R, R, R, rx, ry); }
  // tapered limb from a to b
  limb(col, a, b, r1, r2 = r1, seg = 6) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length() || .01, big = Math.max(r1, r2), k = Math.round(r2 / big * 10) / 10, j = Math.round(r1 / big * 10) / 10;
    const g = proto(`c${seg}|${j}|${k}`, () => new THREE.CylinderGeometry(k, j, 1, seg)), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), e = new THREE.Euler().setFromQuaternion(q, 'YXZ'), c = A.add(B).multiplyScalar(.5);
    return this.add(g, col, c.x, c.y, c.z, big, l, big, e.x, e.y, e.z);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    return g;
  }
}
// repeatable random numbers
export const rng = (s) => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
