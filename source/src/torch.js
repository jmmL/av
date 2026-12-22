// Torches thrown by hand. They fly, knock into things and lie where they land, lighting what is round them.
// Each time one hits something it has an even chance of going out. They set nothing alight.
import * as THREE from 'three';
import { U, lit } from './light.js';
import { shutOff } from './level.js';
import { inChasm } from './chasm.js';
const GRAV = 31, SPEED = 56, LIT = U.uTorch.value.length, DEAD = 8, POWER = 60;
export class Torches {
  constructor(scene, glow, sound) {
    this.list = []; this.group = new THREE.Group(); scene.add(this.group); this.sound = sound; this.wait = 0; this.clock = 0;
    this.roll = () => Math.random() < .5; // true: this knock puts it out
    const wood = lit(new THREE.MeshLambertMaterial({ color: '#7a5634' }), 'torch'), rag = lit(new THREE.MeshLambertMaterial({ color: '#2c2420' }), 'torch');
    this.make = () => {
      const o = new THREE.Group(), body = new THREE.Group(), a = new THREE.Mesh(new THREE.CylinderGeometry(.07, .055, 1.4, 8), wood), b = new THREE.Mesh(new THREE.CylinderGeometry(.14, .11, .36, 10), rag); b.position.y = .78; body.add(a, b); o.add(body);
      const sprite = (color, s) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: true })); m.scale.setScalar(s); o.add(m); return m; };
      return { o, body, flame: sprite('#ffcf80', 1.3), halo: sprite('#ff8a30', 4.5) };
    };
  }
  get burning() { return this.list.filter((t) => !t.out).length; }
  throw(L, me) {
    if (this.wait > 0) return false; this.wait = .55;
    const live = this.list.filter((t) => !t.out); if (live.length >= LIT) this.quench(live[0], true);
    const dead = this.list.filter((t) => t.out); if (dead.length >= DEAD) this.remove(dead[0]);
    const up = Math.min(1.35, me.pitch + .16), dx = -Math.sin(me.yaw), dz = -Math.cos(me.yaw), t = { ...this.make(), p: me.p, x: me.x, y: me.y + 4.6, z: me.z, vx: dx * Math.cos(up) * SPEED, vy: Math.sin(up) * SPEED, vz: dz * Math.cos(up) * SPEED, age: 0, hitAt: -1, out: false, rest: false, spin: 0, from: me.y, yaw: me.yaw };
    this.group.add(t.o); this.list.push(t); this.place(t); this.sound?.knock('throw', 0); return true;
  }
  quench(t, quiet) { if (t.out) return; t.out = true; t.flame.visible = t.halo.visible = false; if (!quiet) { this.sound?.knock('hiss', t.dist || 0); this.onOut?.(); } }
  remove(t) { this.group.remove(t.o); t.body.children.forEach((m) => m.geometry.dispose()); t.flame.material.dispose(); t.halo.material.dispose(); this.list.splice(this.list.indexOf(t), 1); }
  clear() { while (this.list.length) this.remove(this.list[0]); this.light(null, [], null); }
  place(t) { t.o.position.set(t.x, t.y + .12, t.z); if (t.rest) t.body.rotation.set(Math.PI / 2 - .16, t.yaw + t.spin, 0, 'YXZ'); else t.body.rotation.set(t.spin, t.yaw, 0, 'YXZ'); t.flame.position.set(t.rest ? -Math.sin(t.yaw + t.spin + Math.PI) * .7 : 0, .55, t.rest ? -Math.cos(t.yaw + t.spin + Math.PI) * .7 : 0); t.halo.position.copy(t.flame.position); }
  // something was struck: the flame may not survive it
  hit(t, speed) { if (speed < 4 || t.age - t.hitAt < .12) return; t.hitAt = t.age; this.sound?.knock('thud', t.dist || 0); if (!t.out && this.roll()) this.quench(t); }
  // block: solid things standing about, each [x, z, radius, floor, top, can a torch lie on it]
  move(t, dt, L, doors, block) {
    t.age += dt; const n = Math.max(1, Math.ceil(Math.hypot(t.vx, t.vy, t.vz) * dt / .35)), h = dt / n, o = {}, was = {};
    for (let i = 0; i < n && !t.rest; i++) {
      t.vy -= GRAV * h; let x = t.x + t.vx * h, y = t.y + t.vy * h, z = t.z + t.vz * h;
      const here = L.at(t.p, t.x, t.z, was), there = L.at(t.p, x, z, o), speed = Math.hypot(t.vx, t.vy, t.vz);
      // off a wall: turn back whichever way was blocked, and lose most of the push
      const back = (nx, nz) => { if (nx === undefined) { const a = !!L.at(t.p, t.x, z, {}), b = !!L.at(t.p, x, t.z, {}); if (!a || b) t.vz *= -1; if (!b || a) t.vx *= -1; } else { const d = t.vx * nx + t.vz * nz; if (d < 0) { t.vx -= 2 * d * nx; t.vz -= 2 * d * nz; } } t.vx *= .22; t.vz *= .22; t.vy *= .6; x = t.x; z = t.z; this.hit(t, speed); };
      if (!there) { if (!inChasm(L.J, x, y, z, 3)) back(); }
      else {
        let floor = there.h; const roof = there.h + there.reg[1];
        for (const [bx, bz, r, lo, top, rests] of block) { const d = Math.hypot(x - bx, z - bz); if (d >= r || y > top || y < lo - 1) continue; if (rests && t.y >= top - .25) floor = Math.max(floor, top); else if (d < Math.hypot(t.x - bx, t.z - bz)) { back((x - bx) / (d || 1), (z - bz) / (d || 1)); break; } }
        if (x !== t.x || z !== t.z) {
          if (y < floor && floor - t.y > 1.2) back(); // the face of a step or a ledge
          else if (y > roof + 1 && here && shutOff(here.h, here.reg[1], there)) back(); // a lintel
          else if (y > roof - .3 && t.vy > 0) { y = roof - .3; t.vy *= -.2; this.hit(t, speed); }
        }
        for (const d of doors) {
          const c = Math.cos(d.r), s = Math.sin(d.r), v0 = (t.x - d.x) * s + (t.z - d.z) * c, v1 = (x - d.x) * s + (z - d.z) * c; if (v0 * v1 > 0 || v0 === v1) continue;
          const u = (x - d.x) * c - (z - d.z) * s; if (Math.abs(u) > d.w / 2 + .3 || y < d.y - 1 || y > d.y + d.H) continue;
          if (d.k < .6 || d.t !== 3 && y > d.y + Math.min(d.t === 1 ? 10 : 7.6, d.H - .3)) { const side = Math.sign(v0) || 1; back(s * side, c * side); break; }
        }
        if (y <= floor && L.at(t.p, x, z, o)) {
          if (floor - y < 3) { y = floor; t.rest = true; this.hit(t, -t.vy + 1); if (o.f & 1 && Math.abs(floor - o.h) < .5) this.quench(t); }
          else { y = t.y; t.vy = Math.min(0, t.vy); }
        }
      }
      t.x = x; t.y = y; t.z = z;
    }
    t.spin += dt * (t.rest ? 0 : 9); if (t.age > 12) t.rest = true; if (t.rest) t.spin = t.spin % 6.283;
    this.place(t);
  }
  step(dt, L, me, doors, block) {
    this.wait = Math.max(0, this.wait - dt); this.clock += dt;
    for (const t of [...this.list]) { t.dist = Math.hypot(t.x - me.x, t.z - me.z); if (!t.rest) { if (dt) this.move(t, dt, L, doors, block(t)); if (t.y < t.from - 500) this.remove(t); } }
    this.light(L, doors, me);
  }
  // hand the burning ones to the shader, with the shut doors near them so that they stop the light
  light(L, doors, me) {
    const T = U.uTorch.value, S = U.uShut.value, live = me ? this.list.filter((t) => !t.out && t.p === me.p) : [], k = this.clock;
    T.forEach((v, i) => { const t = live[i]; if (!t) return v.set(0, 0, 0, 0); const f = .88 + .12 * Math.sin(k * 11 + i * 2) * Math.sin(k * 5.3 + i); v.set(t.x, t.y + 2, t.z, POWER * f); t.flame.scale.set(1.1 * f, 1.5 * f, 1); t.halo.material.opacity = .65 * f; });
    const shut = live.length ? doors.filter((d) => d.k < .5).map((d) => [Math.min(...live.map((t) => Math.hypot(t.x - d.x, t.z - d.z))), d]).filter((a) => a[0] < 45).sort((a, b) => a[0] - b[0]) : [];
    S.forEach((v, i) => { const d = shut[i]?.[1]; if (!d) return v.set(0, 0, 0, 0); const c = Math.cos(d.r) * (d.w / 2 + .6), s = -Math.sin(d.r) * (d.w / 2 + .6); v.set(d.x - c, d.z - s, d.x + c, d.z + s); });
  }
}
