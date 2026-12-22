// Craastonistorex (AV-40), a green dragon on the wing above the city.
import * as THREE from 'three';

const HIDE = '#3c6b34', BELLY = '#9a9a5a', DARK = '#1f3a1e', WEB = '#56783a', BONE = '#c8c0a0';
function paint(g, hex) { const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; }
const V = (p) => new THREE.Vector3(...p);
// a tapering length between two points
function limb(a, b, r0, r1, hex, seg = 9) {
  const A = V(a), B = V(b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r1, r0, d.length(), seg, 1, false);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize())); g.translate(...A.add(B).multiplyScalar(.5).toArray()); return paint(g, hex);
}
function chain(pts, rad, hex) { const out = []; for (let i = 0; i + 1 < pts.length; i++) out.push(limb(pts[i], pts[i + 1], rad[i], rad[i + 1], hex), ball(pts[i + 1], rad[i + 1], hex)); return out; }
function ball(p, r, hex, s = [1, 1, 1]) { const g = new THREE.SphereGeometry(r, 10, 8); g.scale(...s); g.translate(...p); return paint(g, hex); }
function sheet(tris, hex) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(tris.flat(2), 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(tris.length * 6, 2)); g.computeVertexNormals(); return paint(g, hex); }
function merge(list, mat) {
  const P = [], N = [], C = []; for (let g of list) { if (g.index) g = g.toNonIndexed(); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); C.push(...g.attributes.color.array); }
  const g = new THREE.BufferGeometry(); for (const [n, a] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(n, new THREE.Float32BufferAttribute(a, 3)); return new THREE.Mesh(g, mat);
}

export function makeDragon() { // flies toward +z; about 64 ft from wingtip to wingtip
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), root = new THREE.Group(), body = [];
  body.push(ball([0, 0, 0], 3, HIDE, [1, .95, 2.3]), ball([0, -.7, .3], 2.6, BELLY, [.95, .8, 2.3]));
  body.push(...chain([[0, .5, 5], [0, 1.6, 8.5], [0, 3, 11.5], [0, 3.4, 14]], [2.1, 1.4, 1, .85], HIDE));
  body.push(ball([0, 3.5, 15], 1.25, HIDE, [1, .85, 1.25]), limb([0, 3.6, 15.5], [0, 3.1, 19], .95, .38, HIDE), limb([0, 2.7, 15.3], [0, 2, 18.2], .65, .2, DARK));
  for (const x of [-1, 1]) body.push(limb([x * .7, 4.2, 14.6], [x * 1.9, 6, 11.6], .34, .04, BONE, 6), ball([x * .78, 3.95, 15.9], .24, '#e0b030'), limb([x * .5, 3.2, 14.2], [x * 2, 3.2, 12.6], .22, .03, DARK, 5));
  body.push(...chain([[0, .3, -5], [0, .2, -10], [0, -.4, -15], [0, -.6, -20], [0, -.2, -24], [0, .3, -27]], [2.2, 1.5, 1, .65, .35, .12], HIDE));
  body.push(sheet([[[0, .3, -26], [-2.2, .3, -28], [0, .4, -31]], [[0, .3, -26], [0, .4, -31], [2.2, .3, -28]]], WEB));
  for (let i = 0; i < 12; i++) { const z = 9 - i * 2.4, y = z > 5 ? 1.6 + (z - 5) * .42 + 1.3 : Math.max(.6, 2.9 - Math.max(0, -z - 3) * .2); body.push(sheet([[[0, y - .5, z + .8], [0, y + 1.1, z - .5], [0, y - .5, z - .9]]], DARK)); }
  for (const x of [-1, 1]) { body.push(...chain([[x * 2.2, -1, 3], [x * 2.8, -3.2, 1.6], [x * 2.6, -3.6, 3.4]], [.9, .55, .3], HIDE), ...chain([[x * 2.3, -.8, -3.4], [x * 3.1, -3.4, -5.4], [x * 2.8, -3.2, -9]], [1.35, .75, .35], HIDE)); }
  root.add(merge(body, mat));
  // each wing is an arm with a second joint, so that the tip trails the stroke
  const wings = [-1, 1].map((s) => {
    const sh = new THREE.Group(), el = new THREE.Group(); sh.position.set(s * 2.2, 1.4, 1.5); el.position.set(s * 13, .6, 1);
    const E = [s * 13, .6, 1], inner = [limb([0, 0, 0], E, .95, .6, HIDE), ball(E, .65, HIDE), limb(E, [s * 14, .9, 2.8], .25, .03, BONE, 5),
      sheet([[[0, 0, 0], E, [s * 12, .1, -7]], [[0, 0, 0], [s * 12, .1, -7], [s * 5, -.2, -5]], [[0, 0, 0], [s * 5, -.2, -5], [s * -.5, -.6, -7]]], WEB)];
    const tips = [[s * 17, .3, -.5], [s * 14, 0, -7.5], [s * 8, -.3, -10], [s * 0, -.5, -9]], outer = [limb([0, 0, 0], [s * 8, .3, 1], .6, .35, HIDE), ball([s * 8, .3, 1], .4, HIDE)], W = [s * 8, .3, 1];
    for (const t of tips) outer.push(limb(W, t, .3, .04, DARK, 5));
    const rim = [tips[0], [s * 13.5, .2, -4], tips[1], [s * 9, -.1, -6.5], tips[2], [s * 3, -.3, -6.5], tips[3], [s * -1, -.5, -8]];
    for (let i = 0; i + 1 < rim.length; i++) outer.push(sheet([[W, rim[i], rim[i + 1]]], WEB));
    outer.push(sheet([[[0, 0, 0], W, tips[3]]], WEB));
    el.add(merge(outer, mat)); sh.add(merge(inner, mat), el); root.add(sh); return { sh, el, s };
  });
  root.scale.setScalar(1.35);
  // round and round over the middle of the city; a lap takes about a minute and a half
  const C = { x: 120, z: 60, rx: 470, rz: 390, y: 170 }, roll = new THREE.Euler(0, 0, 0, 'YXZ');
  root.userData.step = (t) => {
    const a = t * .07, x = C.x + Math.cos(a) * C.rx, z = C.z + Math.sin(a) * C.rz, dx = -Math.sin(a) * C.rx, dz = Math.cos(a) * C.rz;
    root.position.set(x, C.y + Math.sin(a * 2.3) * 40, z); roll.set(-.08 * Math.cos(a * 2.3), Math.atan2(dx, dz), -.26); root.quaternion.setFromEuler(roll);
    // a few strokes, then a long glide
    const beat = Math.max(0, Math.min(1, Math.sin(t * .23) * 2 + .6)), f = Math.sin(t * 2.6);
    for (const w of wings) { w.sh.rotation.z = w.s * (.12 + f * .5 * beat); w.el.rotation.z = w.s * (-.05 + Math.sin(t * 2.6 - 1) * .38 * beat); }
    root.updateMatrixWorld();
  };
  root.userData.step(0);
  return root;
}
