// Soft shadows under creatures, stretched away from the nearest lamp. One instanced draw for all of them.
import * as THREE from 'three';
export class Shadows {
  constructor(scene, max = 256) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.55, '#bbb'); r.addColorStop(1, '#000'); g.fillStyle = r; g.fillRect(0, 0, 64, 64);
    const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2);
    this.mesh = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ color: '#000', alphaMap: new THREE.CanvasTexture(c), transparent: true, opacity: .72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }), max);
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; this.max = max; this.n = 0; this.m = new THREE.Matrix4(); this.q = new THREE.Quaternion(); this.p = new THREE.Vector3(); this.s = new THREE.Vector3(); this.up = new THREE.Vector3(0, 1, 0); scene.add(this.mesh);
  }
  begin() { this.n = 0; }
  // r: half width of whatever casts it; away: [x, z] unit way from the light, k: how far it stretches
  add(x, y, z, r, away, k = 0) {
    if (this.n >= this.max) return; const a = away ? Math.atan2(away[0], away[1]) : 0, len = r * (1 + k * .5);
    this.m.compose(this.p.set(x + (away ? away[0] * r * k * .45 : 0), y + .06, z + (away ? away[1] * r * k * .45 : 0)), this.q.setFromAxisAngle(this.up, a), this.s.set(r, 1, len)); this.mesh.setMatrixAt(this.n++, this.m);
  }
  end() { this.mesh.count = this.n; this.mesh.visible = this.n > 0; this.mesh.instanceMatrix.needsUpdate = true; }
}
// which way a shadow falls at a spot, from the nearest lamp of a level
export function castFrom(lights, x, y, z) {
  let best = null, bd = 45 ** 2; for (const l of lights) { if (Math.abs(l[1] - y) > 30) continue; const d = (l[0] - x) ** 2 + (l[2] - z) ** 2; if (d < bd) { bd = d; best = l; } }
  if (!best) return { away: null, k: 0 }; const d = Math.sqrt(bd) || .01, h = Math.max(2, best[1] - y); return { away: [(x - best[0]) / d, (z - best[2]) / d], k: Math.min(.9, d / h * .3) };
}
