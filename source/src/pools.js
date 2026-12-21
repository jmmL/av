// Instanced drawing: many objects, few draw calls. Only what is near the camera is sent.
import * as THREE from 'three';
export class Pools {
  constructor(scene, mat) { this.scene = scene; this.mat = mat; this.map = new Map(); }
  begin() { for (const e of this.map.values()) e.n = 0; }
  add(key, make, m) {
    let e = this.map.get(key);
    if (!e) this.map.set(key, e = { geo: make(), n: 0, cap: 0, mesh: null });
    if (e.n === e.cap) { const cap = Math.max(4, e.cap * 2), mesh = new THREE.InstancedMesh(e.geo, this.mat, cap); mesh.frustumCulled = false; if (e.mesh) { mesh.instanceMatrix.array.set(e.mesh.instanceMatrix.array); this.scene.remove(e.mesh); e.mesh.dispose(); } this.scene.add(mesh); e.mesh = mesh; e.cap = cap; }
    e.mesh.setMatrixAt(e.n++, m);
  }
  end() { for (const e of this.map.values()) if (e.mesh) { e.mesh.count = e.n; e.mesh.visible = e.n > 0; e.mesh.instanceMatrix.needsUpdate = true; } }
  clear() { for (const e of this.map.values()) { if (e.mesh) { this.scene.remove(e.mesh); e.mesh.dispose(); } e.geo.dispose(); } this.map.clear(); }
}
