// The lantern in the player's hand: its own small scene, drawn over the view so walls never cut into it.
import * as THREE from 'three';
import { Kit } from './kit.js';
import { solidMaterial } from './finish.js';
export class Lantern {
  constructor(glow, left) {
    this.side = left ? -1 : 1; // on a phone the right thumb needs the Jump button, so the lantern goes in the left hand
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(60, 1, .05, 10); this.arm = new THREE.Group(); this.swing = new THREE.Group(); this.arm.add(this.swing); this.scene.add(this.arm);
    const m = solidMaterial(), k = new Kit(), B = '#a87c36', D = '#6e4f22';
    // the lantern hangs from its ring at the origin
    k.t = 2; k.ring(B, .075, .011, 0, -.075, 0, 0, 0, 20); k.cyl(B, .012, .012, .05, 0, -.19, 0, 8); k.loft(B, [[0, -.36, 0, .15, .15], [0, -.34, 0, .155, .155], [0, -.3, 0, .1, .1], [0, -.25, 0, .055, .055], [0, -.215, 0, .05, .05], [0, -.185, 0, .012, .012]], 18);
    for (let i = 0; i < 6; i++) { const a = i * 1.047; k.limb(D, [Math.cos(a) * .125, -.36, Math.sin(a) * .125], [Math.cos(a) * .125, -.68, Math.sin(a) * .125], .008, .008, 6); }
    for (const y of [-.44, -.6]) k.ring(D, .127, .006, 0, y, 0, Math.PI / 2, 0, 24); k.loft(B, [[0, -.68, 0, .15, .15], [0, -.7, 0, .155, .155], [0, -.76, 0, .125, .125], [0, -.8, 0, .14, .14], [0, -.815, 0, .14, .14]], 18); k.cyl(D, .03, .025, .06, 0, -.68, 0, 10); this.swing.add(new THREE.Mesh(k.geo(), m));
    this.glass = new THREE.Mesh(new THREE.CylinderGeometry(.112, .112, .31, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#ffb45a', transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); this.glass.position.y = -.52; this.swing.add(this.glass);
    this.flame = new THREE.Mesh(new THREE.SphereGeometry(.026, 10, 10), new THREE.MeshBasicMaterial({ color: '#fff0c0' })); this.flame.position.y = -.555; this.flame.scale.y = 2.1; this.swing.add(this.flame);
    this.halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: '#ffb868', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.halo.position.y = -.54; this.halo.scale.setScalar(.62); this.swing.add(this.halo);
    // a gloved fist round the ring, and a sleeve running back out of view
    const h = new Kit(), G = '#5a3d26', S = '#4a4f3c'; h.t = 1; h.t = 3; h.ball(G, .062, .05, .06, .012, -.002, .035); for (let i = 0; i < 4; i++) { const x = -.036 + i * .026; h.limb(G, [x, .03, .01], [x, .012, -.034], .017, .016, 8); h.limb(G, [x, .012, -.034], [x, -.028, -.012], .016, .013, 8); } h.limb(G, [.045, .02, .035], [.03, -.034, -.006], .019, .015, 8);
    h.limb(G, [.014, -.004, .06], [.05, -.05, .19], .05, .058, 12); h.loft(S, [[.044, -.044, .165, .07, .07], [.05, -.05, .19, .078, .078], [.13, -.16, .5, .1, .1], [.2, -.27, .8, .115, .115]], 14, { fold: .05, n: 7 }); const fist = new THREE.Mesh(h.geo(), m); if (left) { fist.scale.x = -1; fist.material = m.clone(); fist.material.onBeforeCompile = m.onBeforeCompile; fist.material.customProgramCacheKey = m.customProgramCacheKey; } this.arm.add(fist);
    this.light = new THREE.PointLight('#ffbe78', 1.1, 4, 1.4); this.light.position.y = -.5; this.swing.add(this.light); this.fill = new THREE.HemisphereLight('#ffdcae', '#4a3420', 1.5); this.scene.add(this.fill, new THREE.AmbientLight('#ffb870', .5)); this.a = this.b = this.va = this.vb = 0; this.last = null; this.k = 0;
  }
  draw(renderer, aspect, dt, t, me, moving, bright) {
    const o = this.last, h = Math.min(.05, dt || 0), wrap = (v) => Math.atan2(Math.sin(v), Math.cos(v)); this.k += ((moving ? 1 : 0) - this.k) * Math.min(1, h * 6);
    if (o && h) { const turn = Math.max(-6, Math.min(6, wrap(me.yaw - o.yaw) / h)); this.va += (-this.a * 60 - this.va * 4 + turn * 3.2 + Math.sin(t * 9) * this.k * 5) * h; this.vb += (-this.b * 60 - this.vb * 4 + Math.cos(t * 4.5) * this.k * 5 + (me.air ? me.vy * -.5 : 0)) * h; this.a += this.va * h; this.b += this.vb * h; }
    this.last = { yaw: me.yaw }; this.cam.aspect = aspect; this.cam.updateProjectionMatrix(); const half = Math.tan(Math.PI / 6) * 1.18 * aspect, x = this.side * Math.min(.5, half * .62), size = Math.min(1, .44 + half * .72), bob = Math.sin(t * 9) * .014 * this.k;
    this.arm.scale.setScalar(size); this.arm.position.set(x + Math.sin(t * 4.5) * .012 * this.k, -.17 - (1 - size) * .3 + bob - (me.dip || 0) * .1 - Math.max(-.09, Math.min(.09, (me.vy || 0) * .006)), -1.18); this.swing.rotation.set(Math.max(-.5, Math.min(.5, this.b)), .4, Math.max(-.7, Math.min(.7, this.a)));
    const f = .94 + .06 * Math.sin(t * 11) * Math.sin(t * 4.1); this.flame.scale.set(1, 2.1 * f, 1); this.halo.material.opacity = .75 * f; this.light.intensity = 1.1 * f; const e = renderer.toneMappingExposure; renderer.autoClear = false; renderer.clearDepth(); renderer.render(this.scene, this.cam); renderer.autoClear = true; renderer.toneMappingExposure = e;
  }
}
