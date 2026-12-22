// Ladders, wells, shafts, stairs and sloping ways between levels, climbed by hand. A level is loaded one at a time,
// so the way between two of them is its own small scene: a stretch of shaft or stair that repeats for as far as the
// real drop is, with the lantern's 60 ft of light, and an end to arrive at. Heights are the true ones.
import * as THREE from 'three';
import { texture } from './level.js';
import { sky as skyDome, HORIZON } from './vista.js';

// which ways are what, by the room at the far end (from the book's own links); anything else goes by its kind
const NAMED = { spiral: '1-21 3-27 2-46 3-47 3-135 SL3-9 SL6-31 SL6-89 5-75 6-57 7-119 SL7-31 AV-39 4-122A AV-27 6-152', well: '2-1 SL1-1 AV-14 2-54 AV-10 3-117 5-104 3-15C 5-2', lift: '5-55 6-3 6-1 8-1 6-5 7-1 6-95A SL2-3 7-146 9-91', ropes: '7-34 8-24' };
const BY = {}; for (const [s, ids] of Object.entries(NAMED)) for (const id of ids.split(' ')) BY[id] = s;
const WORD = { ladder: 'ladder', shaft: 'shaft', well: 'well', lift: 'lift shaft', ropes: 'ropes', spiral: 'spiral stair', stair: 'stair', tunnel: 'sloping passage', cliff: 'the Long Stair' };
// how a way is travelled, or null for a level one that needs no climbing
export function wayKind(link, from) {
  const dy = link.q[1] - link.p[1]; if (link.n === 'the Long Stair' && Math.abs(dy) > 100 || from === 'EX' && Math.abs(dy) > 100) return 'cliff';
  if (link.k === 'ladder') return 'ladder'; if (Math.abs(dy) < 8) return null;
  const n = String(link.n).split(' ')[0]; if (BY[n] && (link.k !== 'tunnel' || BY[n] === 'spiral')) return BY[n];
  return link.k === 'shaft' ? 'shaft' : link.k === 'stair' ? 'stair' : 'tunnel';
}

const mats = {};
const mat = (n, color = '#8c8070', side = THREE.FrontSide) => mats[`${n}${color}${side}`] ||= new THREE.MeshLambertMaterial({ map: texture(n), color, side });
const flat = (color) => mats[color] ||= new THREE.MeshLambertMaterial({ color });
// textures are laid by feet, from whichever way a face looks
function lay(g) { const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { const x = Math.abs(N.getX(i)), y = Math.abs(N.getY(i)), z = Math.abs(N.getZ(i)); U.setXY(i, (x > y && x > z ? P.getZ(i) : P.getX(i)) * 8, (y > x && y > z ? P.getZ(i) : P.getY(i)) * 8); } return g; }
const box = (g, m, w, h, d, x, y, z) => { const b = new THREE.BoxGeometry(w, h, d); b.translate(x, y, z); const q = new THREE.Mesh(lay(b), m); g.add(q); return q; };
function tube(g, m, r, h, seg = 24, rough = 0) { // a round shaft seen from inside
  const c = new THREE.CylinderGeometry(r, r, h, seg, 10, true); c.translate(0, h / 2, 0); const P = c.attributes.position, U = c.attributes.uv;
  for (let i = 0; i < P.count; i++) { const a = Math.atan2(P.getZ(i), P.getX(i)), y = P.getY(i), k = 1 + rough * (Math.sin(a * 5 + y * 1.3) * .6 + Math.sin(a * 11 - y * 2.1) * .4) * Math.sin(Math.PI * y / h); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k); U.setXY(i, U.getX(i) * 6.283 * r * 8, y * 8); }
  c.computeVertexNormals(); const q = new THREE.Mesh(c, m); g.add(q); return q;
}
function wedge(g, m, a0, a1, r0, r1, y0, y1) { // one step of a spiral stair
  const s = new THREE.Shape(), at = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  s.moveTo(...at(a0, r0)); s.lineTo(...at(a0, r1)); s.lineTo(...at((a0 + a1) / 2, r1)); s.lineTo(...at(a1, r1)); s.lineTo(...at(a1, r0));
  const e = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false }); e.rotateX(Math.PI / 2); e.translate(0, y1, 0); g.add(new THREE.Mesh(lay(e), m));
}

// one period of each kind: P feet of height, D the move to the next one, and where the climber's eye is at a fraction f of it
function period(kind) {
  const g = new THREE.Group(), iron = flat('#4a4440'), wood = flat('#6e4a2a'), rope = flat('#8a744e');
  if (kind === 'stair' || kind === 'cliff' || kind === 'tunnel') {
    const P = 6, run = kind === 'tunnel' ? 20 : 10, W = kind === 'cliff' ? 9 : 8, k = P / run, rock = mat('rock', '#8c8070', THREE.DoubleSide), wall = kind === 'stair' ? mat('ashlar') : rock;
    if (kind === 'tunnel') { // a rough, sloping way: a bored-out length of rock over a dirt floor
      for (let i = 0; i < 20; i++) { const z = -i - .5; box(g, mat('dirt'), W, 2, 1.02, 0, -z * k - 1, z); }
      const q = tube(g, mat('rock', '#8c8070', THREE.BackSide), 5.6, Math.hypot(run, P), 18, .16); q.geometry.rotateX(Math.atan(k) - Math.PI / 2); q.geometry.translate(0, 3.2, 0);
    } else {
      const n = 8; for (let i = 0; i < n; i++) { const z = -(i + .5) * run / n, top = (i + 1) * P / n; box(g, mat('flag'), W, 1.6, run / n + .02, 0, top - .8, z); }
      const slab = (w, h, x, y, m) => { const q = box(g, m, w, h, Math.hypot(run, P) + .3, x, P / 2 + y, -run / 2); q.rotation.x = Math.atan(k); q.geometry.translate(-0, 0, 0); q.geometry.translate(-x, -(P / 2 + y), run / 2); q.position.set(x, P / 2 + y, -run / 2); return q; };
      if (kind === 'stair') { for (const s of [-1, 1]) slab(1, 15, s * (W / 2 + .5), 4.5, wall); slab(W + 2, 1, 0, 11, wall); }
      else { slab(3, 40, -W / 2 - 1.5, 8, rock); slab(W + 1, 26, -.5, -14.5, rock); slab(1, 1.4, W / 2 - .5, .6, mat('ashlar', '#c8bfae')); } // the cliff on the left, the drop on the right
    }
    return { g, P, D: new THREE.Vector3(0, P, -run), eye: (f, v) => v.set(0, f * P + 5.6, -f * run), yaw: () => 0, pitch: Math.atan(k) * .8, reach: 7, bob: kind === 'tunnel' ? 2.4 : .75 };
  }
  if (kind === 'spiral') {
    const P = 12, n = 16, m = mat('flag'), r = 6.6; for (let i = 0; i < n; i++) wedge(g, m, i / n * 6.283, (i + 1.03) / n * 6.283, 1.3, r, (i - 1.4) * P / n, (i + 1) * P / n);
    tube(g, mat('ashlar', '#8c8070', THREE.BackSide), r, P); const c = new THREE.CylinderGeometry(1.45, 1.45, P, 16, 1, true); c.translate(0, P / 2, 0); g.add(new THREE.Mesh(lay(c), mat('ashlar')));
    return { g, P, D: new THREE.Vector3(0, P, 0), eye: (f, v) => v.set(Math.cos(f * 6.283) * 4.2, f * P + 5.8, Math.sin(f * 6.283) * 4.2), yaw: (f) => Math.PI - f * 6.283 + .12, pitch: -.12, down: .78, reach: 4, bob: .75 };
  }
  // straight up and down
  const P = 10, round = kind === 'well' || kind === 'ropes', half = kind === 'lift' ? 5 : 3.2;
  if (round) tube(g, mat(kind === 'well' ? 'cobble' : 'rock', '#8c8070', THREE.BackSide), half, P, 28, kind === 'ropes' ? .14 : 0);
  else for (const [x, z, w, d] of [[0, -half - .5, half * 2 + 2, 1], [0, half + .5, half * 2 + 2, 1], [-half - .5, 0, 1, half * 2], [half + .5, 0, 1, half * 2]]) box(g, mat('ashlar'), w, P, d, x, P / 2, z);
  if (kind === 'ladder') { for (const x of [-1, 1]) box(g, wood, .22, P, .22, x, P / 2, -half + .5); for (let y = .5; y < P; y++) box(g, wood, 2, .16, .16, 0, y, -half + .5); }
  else if (kind === 'ropes') { const c = new THREE.CylinderGeometry(.14, .14, P, 8); c.translate(0, P / 2, -2.4); g.add(new THREE.Mesh(c, rope)); for (let y = 1; y < P; y += 2.5) box(g, rope, .45, .3, .45, 0, y, -2.4); }
  else if (kind === 'lift') for (const [x, z] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.2, 4.2]]) { const c = new THREE.CylinderGeometry(.13, .13, P, 6); c.translate(x, P / 2, z); g.add(new THREE.Mesh(c, rope)); }
  else for (let y = .6; y < P; y += 1.25) { const z = round ? -half + .45 : -half + .4; box(g, iron, 1.5, .14, .14, 0, y, z); for (const x of [-.75, .75]) box(g, iron, .14, .14, .6, x, y, z - .25); }
  return { g, P, D: new THREE.Vector3(0, P, 0), eye: (f, v) => v.set(0, f * P + 5.1, kind === 'lift' ? 1.5 : .4), yaw: () => 0, pitch: kind === 'lift' ? .15 : .7, reach: 7, bob: kind === 'lift' ? 0 : 1.25, vertical: true };
}

export class Climb {
  // link: the way; from: the level's key; sky: {from, to} whether each end is out of doors; day: 0 to 1
  constructor(link, from, kind, { toSky, day }) {
    const dy = link.q[1] - link.p[1]; this.link = link; this.kind = kind; this.up = dy > 0; this.H = Math.max(10, Math.abs(dy)); this.s = 0; this.done = null;
    this.time = Math.min(13, Math.max(3.5, this.H / 28)); this.v = this.H / this.time; this.word = WORD[kind];
    const S = this.scene = new THREE.Scene(), T = this.T = period(kind); this.cam = new THREE.PerspectiveCamera(78, 1, .2, 700); this.cam.rotation.order = 'YXZ'; this.tmp = new THREE.Vector3();
    const out = kind === 'cliff'; S.background = out ? HORIZON.clone() : new THREE.Color('#050403'); S.fog = new THREE.FogExp2(S.background.clone(), out ? .0016 : .022);
    this.lamp = new THREE.PointLight('#ffcf98', (out ? 60 * (1 - day) : 34), 60, 1.05); S.add(this.lamp, new THREE.HemisphereLight(out ? '#b9c4d6' : '#4a4440', out ? '#5a4632' : '#1a140e', out ? .3 + 1.8 * day : .25));
    if (out) { const sun = new THREE.DirectionalLight('#fff1d8', .2 + 2.4 * day); sun.position.set(.55, .64, .53); S.add(sun); const d = skyDome(); this.dome = d; this.home = d.parent; S.add(d); d.visible = true; }
    const n = Math.ceil(this.H / T.P); this.count = n; this.copies = [];
    for (let i = -T.reach; i <= T.reach; i++) { const c = i ? T.g.clone() : T.g; this.copies.push([i, c]); S.add(c); }
    this.caps = this.ends(T, toSky ? day : 0); for (const c of this.caps) S.add(c.o);
  }
  // the floor you set off from and the opening you come to
  ends(T, light) {
    const bottom = new THREE.Group(), top = new THREE.Group(), flag = mat('flag'), black = mats.black ||= new THREE.MeshBasicMaterial({ color: '#000000', fog: false }), day = mats.day ||= new THREE.MeshBasicMaterial({ fog: false }); day.color.setRGB(.75 * light, .82 * light, .9 * light);
    const upper = this.up ? light : 0; // daylight shows at the top only if the surface is up there
    if (T.vertical) {
      box(bottom, flag, 14, 1, 14, 0, -.5, 0); box(top, mat('ashlar'), 14, 1, 14, 0, 5.6, 0);
      const hole = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), upper > .05 ? day : black); hole.rotation.x = Math.PI / 2; hole.position.y = 5.05; top.add(hole);
      if (this.kind === 'lift') { this.deck = new THREE.Group(); box(this.deck, flat('#6e4a2a'), 9.6, .5, 9.6, 0, -.25, 0); for (let x = -4; x <= 4; x += 2) box(this.deck, flat('#4e3420'), .1, .06, 9.6, x, .03, 0); this.scene.add(this.deck); }
    } else {
      const wall = this.kind === 'stair' || this.kind === 'spiral' ? mat('ashlar') : mat('rock', '#8c8070', THREE.DoubleSide);
      if (this.kind === 'spiral') { box(bottom, flag, 15, 1, 15, 0, -.6, 0); box(top, wall, 15, 1, 15, 0, 12, 0); }
      else {
        box(bottom, flag, 10, 1, 9, 0, -.5, 4.5); box(top, flag, 10, 1, 9, 0, -.5, -4.5);
        if (this.kind !== 'cliff') { box(bottom, wall, 11, 14, 1, 0, 6, 8); box(top, wall, 11, 14, 1, 0, 6, -8); box(top, upper > .05 ? day : black, 4.2, 8, .2, 0, 4, -7.4); box(bottom, black, 4.2, 8, .2, 0, 4, 7.4); }
      }
    }
    // where each belongs, as a height along the way
    return [{ o: bottom, u: 0 }, { o: top, u: this.H }];
  }
  get feet() { return Math.round(this.up ? this.s : this.H - this.s); }
  // push: 1 to go on, -1 to go back. Returns 'arrived', 'back' or null.
  step(dt, push, look) {
    const { T } = this; this.s += push * this.v * dt; let done = null;
    if (this.s >= this.H) { this.s = this.H; done = 'arrived'; } else if (this.s < -this.v * .35) done = 'back';
    const s = Math.max(0, this.s), u = this.up ? s : this.H - s, n = Math.floor(u / T.P), f = u / T.P - n;
    for (const [i, c] of this.copies) { c.position.copy(T.D).multiplyScalar(i); c.visible = n + i >= 0 && n + i < this.count; }
    for (const c of this.caps) { c.o.position.copy(T.D).multiplyScalar(c.u / T.P - n); c.o.visible = Math.abs(c.u - u) < T.P * (T.reach + 1); }
    T.eye(f, this.tmp); const bob = T.bob ? Math.abs(Math.sin(u / T.bob * Math.PI)) * .12 : 0;
    this.cam.position.set(this.tmp.x, this.tmp.y + bob, this.tmp.z); this.deck?.position.set(0, this.tmp.y - 5.1, 0);
    // face the way you are going; dragging looks round from there
    const back = !this.up && !T.vertical ? Math.PI : 0; this.cam.rotation.set(Math.max(-1.45, Math.min(1.45, (this.up ? T.pitch : -(T.down ?? T.pitch)) + look.pitch)), T.yaw(f) + back + look.yaw, 0);
    this.lamp.position.copy(this.cam.position).y -= .2; if (this.dome) this.dome.visible = true;
    return done;
  }
  draw(renderer, aspect) { if (this.cam.aspect !== aspect) { this.cam.aspect = aspect; this.cam.updateProjectionMatrix(); } renderer.render(this.scene, this.cam); }
  dispose() { if (this.dome) { this.dome.removeFromParent(); this.home?.add(this.dome); } this.scene.traverse((m) => m.geometry && m !== this.dome && m.geometry.dispose()); }
}
