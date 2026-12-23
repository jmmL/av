// The Great Chasm: one rough shaft from just above Level 2 to the floor of Level 9, with the few things that give light in it.
// Stone shows only where the lantern or a real light source reaches. Far-off sources are drawn however deep they are.
import * as THREE from 'three';
import { surface } from './level.js';
import { lit as lit_ } from './light.js';
// anything beyond the camera's reach is pulled in along its own line of sight, so depth tests still hide it behind walls
const PULL = 'vec3 d = w.xyz - cameraPosition; float len = length(d); if (len > 360.) w.xyz = cameraPosition + d * ((360. + 50. * (1. - exp((360. - len) / 900.))) / len);';
const glowMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  vertexShader: `varying vec3 vC; void main(){ vec4 w = modelMatrix * vec4(position, 1.); ${PULL} vC = color; gl_Position = projectionMatrix * viewMatrix * w; }`,
  fragmentShader: 'varying vec3 vC; void main(){ gl_FragColor = vec4(vC, 1.);\n#include <colorspace_fragment>\n}' });
const pointMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true, uniforms: { uPx: { value: 1 } },
  vertexShader: `attribute float size; varying vec3 vC; uniform float uPx; void main(){ vec4 w = modelMatrix * vec4(position, 1.); float far = distance(cameraPosition, w.xyz); ${PULL} vC = color * smoothstep(50., 160., far) * (.35 + .65 / (1. + far / 700.)); gl_Position = projectionMatrix * viewMatrix * w; gl_PointSize = uPx * size * clamp(900. / far, 2.6, 9.); }`,
  fragmentShader: 'varying vec3 vC; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vC * smoothstep(1., .1, r), 1.);\n#include <colorspace_fragment>\n}' });
const rnd = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
// is a point inside the chasm (or within `margin` of it) at this height?
export function inChasm(J, x, y, z, margin = 0) {
  if (!J.chasm) return false; const R = J.chasm.rings; let r = R[1]; for (const q of R.slice(1, -1)) if (Math.abs(q.y - y) < Math.abs(r.y - y)) r = q;
  const P = r.p, n = P.length / 2; let inside = false, near = 1e9;
  for (let i = 0, j = n - 1; i < n; j = i++) { const ax = P[i * 2], az = P[i * 2 + 1], bx = P[j * 2], bz = P[j * 2 + 1]; if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) inside = !inside; const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); near = Math.min(near, Math.hypot(x - ax - dx * t, z - az - dz * t)); }
  return inside || near < margin;
}
export function buildChasm(L) {
  const { rings, far } = L.J.chasm, n = rings[0].p.length / 2, rows = [];
  for (let a = 0; a + 1 < rings.length; a++) { const A = rings[a], B = rings[a + 1], k = Math.max(1, Math.round((A.y - B.y) / 18)); for (let s = 0; s < k; s++) rows.push([A, B, s / k]); }
  rows.push([rings[rings.length - 2], rings[rings.length - 1], 1]);
  const V = rows.map(([A, B, t], j) => { let cx = 0, cz = 0; const q = Array.from({ length: n }, (_, i) => { const x = A.p[i * 2] * (1 - t) + B.p[i * 2] * t, z = A.p[i * 2 + 1] * (1 - t) + B.p[i * 2 + 1] * t; cx += x / n; cz += z / n; return [x, z]; }); return q.map(([x, z], i) => { const d = Math.hypot(x - cx, z - cz) || 1, out = (t > 0 && t < 1 ? rnd(i, j) * 9 - 2 : rnd(i, j) * 3), y = A.y * (1 - t) + B.y * t + (t > 0 && t < 1 ? rnd(j, i) * 8 - 4 : 0); return [x + (x - cx) / d * out, y, z + (z - cz) / d * out]; }); });
  const P = [], C = [], U = [], G = [], tmp = {};
  const floored = (x, y, z) => { for (const p of L.pieces) { const o = L.at(p, x, z, tmp); if (o && y > o.h - 3 && y < o.h + Math.min(o.reg[1], 12) + 1) return true; } return false; };
  const lit = (x, y, z) => { let r = 0, g = 0, b = 0; for (let i = 0; i < far.length; i += 6) { const s = far[i], d2 = (s[0] - x) ** 2 + (s[1] - y) ** 2 + (s[2] - z) ** 2; if (d2 > 16900) continue; const k = (1 - d2 / 16900) ** 2 * (s[4] === 1 ? .0035 : .0016), c = new THREE.Color(s[3]); r += c.r * k; g += c.g * k; b += c.b * k; } return [Math.min(r, .014), Math.min(g, .012), Math.min(b, .009)]; };
  const mean = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
  // a triangle that runs into a room is cut into quarters, so only the part inside the room is left out
  const tri = (a, b, c, depth = 0, k = .7 + .5 * rnd(Math.round(a[0] + b[0]), Math.round(a[1] + c[1]))) => {
    const ab = mean(a, b), bc = mean(b, c), ca = mean(c, a), mid = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3, (a[2] + b[2] + c[2]) / 3], hits = [a, b, c, ab, bc, ca, mid].filter((q) => floored(q[0], q[1], q[2])).length;
    if (hits && depth < 3) { tri(a, ab, ca, depth + 1, k); tri(ab, b, bc, depth + 1, k); tri(ca, bc, c, depth + 1, k); tri(ab, bc, ca, depth + 1, k); return; }
    if (hits > 3) return;
    for (const q of [a, b, c]) { P.push(...q); C.push(.1 * k, .085 * k, .07 * k); U.push((q[0] + q[2]) * 8, q[1] * 8); G.push(...lit(...q).map((v) => v * (.4 + .9 * rnd(Math.round(q[0]), Math.round(q[1]))))); }
  };
  for (let j = 0; j + 1 < V.length; j++) for (let i = 0; i < n; i++) { const a = V[j][i], b = V[j][(i + 1) % n], c = V[j + 1][(i + 1) % n], d = V[j + 1][i]; tri(a, b, c); tri(a, c, d); }
  const top = V[0], apex = top.reduce((s, q) => [s[0] + q[0] / n, s[1], s[2] + q[2] / n], [0, rings[0].y + 8, 0]); for (let i = 0; i < n; i++) tri(top[(i + 1) % n], top[i], apex);
  const floor = V[V.length - 1], mid = floor.reduce((s, q) => [s[0] + q[0] / n, q[1], s[2] + q[2] / n], [0, 0, 0]), inward = (k) => floor.map((q, i) => [q[0] + (mid[0] - q[0]) * k, q[1] - rnd(i, Math.round(k * 8)) * 3, q[2] + (mid[2] - q[2]) * k]);
  for (let s = 0; s < 8; s++) { const A = inward(s / 8), B = inward((s + 1) / 8); for (let i = 0; i < n; i++) { tri(A[i], A[(i + 1) % n], B[(i + 1) % n]); if (s < 7) tri(A[i], B[(i + 1) % n], B[i]); } }
  const group = new THREE.Group(), geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); geo.computeVertexNormals();
  const rock = new THREE.Mesh(geo, surface('rock', { side: THREE.DoubleSide }, 'c')); group.add(rock);
  const g2 = new THREE.BufferGeometry(); g2.setAttribute('position', geo.getAttribute('position')); g2.setAttribute('color', new THREE.Float32BufferAttribute(G, 3)); const spill = new THREE.Mesh(g2, glowMat()); spill.frustumCulled = false; spill.renderOrder = 1; group.add(spill);
  const g3 = new THREE.BufferGeometry(), c = new THREE.Color(); g3.setAttribute('position', new THREE.Float32BufferAttribute(far.flatMap((s) => s.slice(0, 3)), 3)); g3.setAttribute('color', new THREE.Float32BufferAttribute(far.flatMap((s) => c.set(s[3]).toArray()), 3)); g3.setAttribute('size', new THREE.Float32BufferAttribute(far.map((s) => s[4]), 1));
  const pts = new THREE.Points(g3, pointMat()); pts.frustumCulled = false; pts.renderOrder = 5; pts.onBeforeRender = (r) => { pts.material.uniforms.uPx.value = r.getPixelRatio(); }; group.add(pts);
  // the two waterfalls and the lift ropes: only the lantern, or a light that is really there, shows them
  const strip = (path, width, strands, jitter) => { const Q = [], N = []; for (let w = 0; w < strands; w++) { const ox = (rnd(w, 3) - .5) * width, oz = (rnd(w, 7) - .5) * width, half = jitter ? .2 + rnd(w, 11) * .9 : .12; for (let a = 0; a + 1 < path.length; a++) { const A = path[a], B = path[a + 1], k = Math.max(1, Math.round(Math.abs(A[1] - B[1]) / 14)); for (let s = 0; s < k; s++) { const at = (t) => [A[0] + (B[0] - A[0]) * t + ox + jitter * (rnd(w, Math.round(A[1] - s * 14)) - .5), A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t + oz], p = at(s / k), q = at((s + 1) / k), dx = w % 2 ? half : 0, dz = w % 2 ? 0 : half; for (const v of [[p, -1], [p, 1], [q, 1], [p, -1], [q, 1], [q, -1]]) { Q.push(v[0][0] + v[1] * dx, v[0][1], v[0][2] + v[1] * dz); N.push(dz ? 1 : 0, 0, dx ? 1 : 0); } } } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); return g; };
  const water = lit_(new THREE.MeshLambertMaterial({ color: '#9fc4d4', transparent: true, opacity: .3, depthWrite: false, side: THREE.DoubleSide }), 'fall'), rope = lit_(new THREE.MeshLambertMaterial({ color: '#8a7a58', side: THREE.DoubleSide }), 'rope');
  for (const path of FALLS) group.add(new THREE.Mesh(strip(path, 9, 22, 2), water));
  for (const path of ROPES) group.add(new THREE.Mesh(strip(path, 3, 3, 0), rope));
  return group;
}
// from the river on Level 5 and the first fall on Level 6, both down into the lake on the floor
// places along both falls, for the sound of them
export const roarAt = () => FALLS.flatMap((path) => path.slice(1).flatMap((b, i) => { const a = path[i], n = Math.ceil(Math.abs(a[1] - b[1]) / 30); return Array.from({ length: n + 1 }, (_, s) => [0, 1, 2].map((k) => a[k] + (b[k] - a[k]) * s / n)); }));
const FALLS = [[[638.7, -598, 293.6], [628, -900, 281], [627, -1186, 265], [650, -1450, 262], [659, -1698, 262]], [[654, -1197, 345], [672, -1290, 336], [684, -1698, 322]]];
const ROPES = [[[690, -590, 264], [759, -1188, 202], [746, -1592, 224]], [[614.5, -1188, 307.5], [626.5, -1390, 320]]];
