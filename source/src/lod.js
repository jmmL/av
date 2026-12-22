// Plainer copies of models for things seen from a distance: meshoptimizer collapses edges, keeping colour and shading.
import * as THREE from 'three';
import { MeshoptSimplifier as S } from 'meshoptimizer';
export const ready = S.ready;
export function thin(geo, want) {
  const P = geo.attributes.position, N = geo.attributes.normal, C = geo.attributes.color, A = geo.attributes.aux, n = P.count;
  if (!S.supported || n / 3 <= want * 1.15 || geo.groups.some((g) => g.materialIndex && g.count)) return geo; // leaf cards stay as they are
  const map = new Map(), first = [], idx = new Uint32Array(n);
  for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 500)},${Math.round(P.getY(i) * 500)},${Math.round(P.getZ(i) * 500)},${Math.round(C.getX(i) * 60)},${Math.round(C.getY(i) * 60)},${Math.round(C.getZ(i) * 60)},${A.getZ(i)}`; let list = map.get(k); if (!list) map.set(k, list = []); let v = list.find((q) => { const j = first[q]; return N.getX(i) * N.getX(j) + N.getY(i) * N.getY(j) + N.getZ(i) * N.getZ(j) > -.3; }); if (v === undefined) { list.push(v = first.length); first.push(i); } idx[i] = v; } // the two faces of a wing stay apart
  const m = first.length, pos = new Float32Array(m * 3), col = new Float32Array(m * 3), nrm = new Float32Array(m * 3);
  first.forEach((i, v) => { pos.set([P.getX(i), P.getY(i), P.getZ(i)], v * 3); col.set([C.getX(i), C.getY(i), C.getZ(i)], v * 3); });
  for (let i = 0; i < n; i++) { const v = idx[i] * 3; nrm[v] += N.getX(i); nrm[v + 1] += N.getY(i); nrm[v + 2] += N.getZ(i); }
  const attr = new Float32Array(m * 6); for (let v = 0; v < m; v++) { const l = Math.hypot(nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]) || 1; nrm[v * 3] /= l; nrm[v * 3 + 1] /= l; nrm[v * 3 + 2] /= l; attr.set([nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2], col[v * 3], col[v * 3 + 1], col[v * 3 + 2]], v * 6); }
  let [out] = S.simplifyWithAttributes(idx, pos, 3, attr, 6, [.02, .02, .02, .08, .08, .08], null, want * 3, .012, ['Prune', 'Permissive']);
  if (out.length > want * 4.5) [out] = S.simplifySloppy(out, pos, 3, null, want * 3, .03); // many small separate parts
  const g = new THREE.BufferGeometry(), L = out.length, gp = new Float32Array(L * 3), gn = new Float32Array(L * 3), gc = new Float32Array(L * 3), ga = new Float32Array(L * 3);
  for (let i = 0; i < L; i++) { const v = out[i], s = first[v]; for (let c = 0; c < 3; c++) { gp[i * 3 + c] = pos[v * 3 + c]; gn[i * 3 + c] = nrm[v * 3 + c]; gc[i * 3 + c] = col[v * 3 + c]; } ga[i * 3 + 2] = A.getZ(s); }
  g.setAttribute('position', new THREE.BufferAttribute(gp, 3)); g.setAttribute('normal', new THREE.BufferAttribute(gn, 3)); g.setAttribute('color', new THREE.BufferAttribute(gc, 3)); g.setAttribute('aux', new THREE.BufferAttribute(ga, 3)); g.addGroup(0, L, 0); geo.dispose(); return g;
}
