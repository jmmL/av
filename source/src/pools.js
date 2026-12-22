// Instanced drawing: many objects, few draw calls. Only what is near the camera is listed, only what is in view is drawn,
// and far things use a plainer model. A model that is not built yet is stood in for by its other version, if there is one.
import * as THREE from 'three';
const frustum = new THREE.Frustum(), VP = new THREE.Matrix4(), ball = new THREE.Sphere();
export class Pools {
  constructor(scene, mats, builder, tag) { this.scene = scene; this.mats = mats; this.builder = builder; this.tag = tag; this.map = new Map(); this.fx = 0; this.fz = 0; }
  begin(x = 0, z = 0) { this.fx = x; this.fz = z; for (const e of this.map.values()) { e.n = 0; e.d = 1e9; } }
  add(key, job, m) {
    let e = this.map.get(key);
    if (!e) this.map.set(key, e = { key: this.tag + key, alt: this.tag + (key.endsWith('~') ? key.slice(0, -1) : key + '~'), job, n: 0, d: 1e9, all: new Float32Array(64), at: null, mesh: null });
    if ((e.n + 1) * 16 > e.all.length) { const a = new Float32Array(e.all.length * 2); a.set(e.all); e.all = a; }
    e.all.set(m.elements, e.n++ * 16); const d = Math.hypot(m.elements[12] - this.fx, m.elements[14] - this.fz); if (d < e.d) e.d = d;
  }
  end() { for (const e of this.map.values()) if (e.n) this.builder.want(e.key, e.job, e.d); }
  cull(cam) {
    frustum.setFromProjectionMatrix(VP.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    for (const e of this.map.values()) {
      const geo = e.n ? this.builder.get(e.key) || this.builder.get(e.alt) : null; if (!geo) { if (e.mesh) e.mesh.visible = false; continue; }
      let mesh = e.mesh;
      if (!mesh || mesh.geometry !== geo || mesh.instanceMatrix.count < e.n) { if (mesh) { this.scene.remove(mesh); mesh.dispose(); } mesh = e.mesh = new THREE.InstancedMesh(geo, geo.groups.length > 1 ? this.mats : this.mats[0], Math.max(4, e.all.length / 16)); mesh.frustumCulled = false; this.scene.add(mesh); }
      const S = geo.boundingSphere, out = mesh.instanceMatrix.array, A = e.all; let n = 0;
      for (let i = 0, o = 0; i < e.n; i++, o += 16) {
        const x = S.center.x, y = S.center.y, z = S.center.z; ball.center.set(A[o] * x + A[o + 4] * y + A[o + 8] * z + A[o + 12], A[o + 1] * x + A[o + 5] * y + A[o + 9] * z + A[o + 13], A[o + 2] * x + A[o + 6] * y + A[o + 10] * z + A[o + 14]);
        ball.radius = S.radius * Math.sqrt(Math.max(A[o] ** 2 + A[o + 1] ** 2 + A[o + 2] ** 2, A[o + 4] ** 2 + A[o + 5] ** 2 + A[o + 6] ** 2, A[o + 8] ** 2 + A[o + 9] ** 2 + A[o + 10] ** 2)) + .5;
        if (!frustum.intersectsSphere(ball)) continue; const t = n++ * 16; for (let k = 0; k < 16; k++) out[t + k] = A[o + k];
      }
      mesh.count = n; mesh.visible = n > 0; if (n) { mesh.instanceMatrix.clearUpdateRanges(); mesh.instanceMatrix.addUpdateRange(0, n * 16); mesh.instanceMatrix.needsUpdate = true; }
    }
  }
  clear() { for (const e of this.map.values()) if (e.mesh) { this.scene.remove(e.mesh); e.mesh.dispose(); } this.map.clear(); }
}
