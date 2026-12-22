// Instanced drawing: many objects, few draw calls. Only what is near the camera is sent, and far things use a plainer model.
import * as THREE from 'three';
export class Pools {
  constructor(scene, mats) { this.scene = scene; this.mats = mats; this.map = new Map(); }
  begin() { for (const e of this.map.values()) e.n = 0; }
  add(key, make, m) {
    let e = this.map.get(key);
    if (!e) { const geo = make(); this.map.set(key, e = { geo, n: 0, cap: 0, mesh: null, mat: geo.groups.length > 1 ? this.mats : this.mats[0] }); }
    if (e.n === e.cap) { const cap = Math.max(4, e.cap * 2), mesh = new THREE.InstancedMesh(e.geo, e.mat, cap); mesh.frustumCulled = false; if (e.mesh) { mesh.instanceMatrix.array.set(e.mesh.instanceMatrix.array); this.scene.remove(e.mesh); e.mesh.dispose(); } this.scene.add(mesh); e.mesh = mesh; e.cap = cap; }
    e.mesh.setMatrixAt(e.n++, m);
  }
  end() { for (const e of this.map.values()) if (e.mesh) { e.mesh.count = e.n; e.mesh.visible = e.n > 0; e.mesh.instanceMatrix.needsUpdate = true; } }
  clear() { for (const e of this.map.values()) { if (e.mesh) { this.scene.remove(e.mesh); e.mesh.dispose(); } e.geo.dispose(); } this.map.clear(); }
}
