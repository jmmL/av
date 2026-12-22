// Wandering groups: pick a reachable spot, walk there, pause, repeat. They ignore the player.
import { rng } from './kit.js';
import { footprint, place, overlap } from './space.js';
const CELL = 2;
export class Wander {
  constructor(L, tables, key, standing = [], enc = null, night = false, at = null) {
    this.L = L; this.enc = enc; this.night = night; this.tick = 0; this.quiet = false; this.groups = []; this.standing = standing; this.blocked = new Map(); this.walkers = []; this.R = rng(Date.now() % 1e9); const R = this.R, no = (id) => { const m = id.match(/^(.*)-(\d+)/); return m ? [m[1], +m[2]] : ['', 0]; };
    const ids = L.rooms.map((r) => no(r.id)); let any = [];
    for (const t of tables) { const rs = L.rooms.filter((r, i) => t.e.some(([a, lo, hi]) => ids[i][0] === String(a) && ids[i][1] >= lo && ids[i][1] <= hi)); if (rs.length && t.g.length) any.push([t, rs]); }
    if (enc && at) this.roam(at[0], at[1], 70);
    for (const [t, rs] of any) { const n = Math.min(4, 1 + Math.round(rs.length / 14)); for (let i = 0; i < n && this.groups.length < 16; i++) this.spawn(t.g[Math.floor(R() * t.g.length)], rs); }
    for (let i = 0; i < 4; i++) this.settle(.25, 0, 0, 1e9);
  }
  spawn(units, rs, spot = null) {
    const R = this.R, L = this.L, mem = []; for (const u of units) for (let i = 0; i < Math.min(u.c, 6) && mem.length < 8; i++) mem.push({ u, s: ({ S: .72, M: 1, L: 1.5 })[u.s] * (.95 + R() * .1), seed: Math.floor(R() * 6), ox: 0, oz: 0 });
    for (const m of mem) m.f = footprint(m.u.a, m.u.n, m.s);
    if (!mem.length) return;
    for (let t = 0; t < 12; t++) { const r = spot ? null : rs[Math.floor(R() * rs.length)], q = spot || L.settle(r.cx ?? r.x, r.y, r.cz ?? r.z, 12); if (!q || !spot && mem.some((m) => m.u.w) !== !!(L.at(q.p, q.x, q.z).f & 1) && t < 11) continue; this.groups.push({ held: 0, p: q.p, x: q.x, z: q.z, y: q.y, yaw: R() * 6, trail: [[q.x, q.y, q.z]], path: null, wait: R() * 4, mem, name: units.map((u) => u.n.replace(/\\/g, '').trim()).join(', '), sp: mem.some((m) => /zomb|jelly|golem|plant/.test(m.u.a)) ? 2.6 : 4.6, fly: mem[0].u.f }); this.line(this.groups[this.groups.length - 1]); return; }
  }
  // Up top the book gives its own tables for day and night, east and west of the river. Groups turn up round whoever
  // is walking, on dry open ground, and are forgotten once far behind.
  roam(x, z, near = 140, range = 300) {
    const R = this.R, L = this.L, p = L.pieces[0], want = this.night ? 11 : 8;
    this.groups = this.groups.filter((g) => { const d = Math.hypot(g.x - x, g.z - z); return d < 430 && !(g.night !== this.night && d > 90); });
    for (let tries = 0, made = 0; this.groups.length < want && tries < 60 && made < want; tries++) {
      const a = R() * 6.283, d = near + R() * (range - near), X = x + Math.cos(a) * d, Z = z + Math.sin(a) * d, o = L.at(p, X, Z, {});
      if (!o || o.f & 5 || o.room >= 0 && L.rooms[o.room].id === 'AV-22' || !L.clear(p, X, Z, 3)) continue; // not in water, not on the pyramid, not indoors
      const table = this.enc[`${this.night ? 'night' : 'day'}_${X < 24 ? 'w' : 'e'}`]; let n = R() * 20, row = table[0]; for (row of table) if ((n -= row[0]) < 0) break;
      if (!row[1].length) continue; // only a noise
      const before = this.groups.length; this.spawn(row[1], [], { p, x: X, y: o.h, z: Z }); if (this.groups.length > before) { this.groups[before].night = this.night; made++; }
    }
  }
  // a new group starts strung out along a way it could walk, so that nobody is stood on anybody
  line(g) {
    const way = this.route(g); if (!way) return;
    for (const [x, z] of way.slice(0, 40)) { const o = this.L.at(g.p, x, z); if (o) g.trail.push([x, o.h, z]); }
    const t = g.trail[Math.min(2, g.trail.length - 1)]; if (t !== g.trail[0]) g.yaw = Math.atan2(g.x - t[0], g.z - t[2]);
  }
  route(g, avoid = true) { // breadth-first over 2 ft squares, then a random far end
    const { L } = this, p = g.p, W = Math.ceil(p.w * p.cell / CELL), H = Math.ceil(p.h * p.cell / CELL), id = (i, j) => j * W + i, X = (i) => p.x + (i + .5) * CELL, Z = (j) => p.z + (j + .5) * CELL, from = new Map(), hs = new Map(), swim = g.mem[0].u.w;
    const h = (i, j) => { const k = id(i, j); if (hs.has(k)) return hs.get(k); const o = L.at(p, X(i), Z(j)); let v = o ? o.h + (o.f & 4 ? 1e5 : 0) : null; if (v !== null && ((swim && !(o.f & 1)) || !L.clear(p, X(i), Z(j), 1.1) || (avoid && Math.hypot(X(i) - g.x, Z(j) - g.z) > 5 && this.taken(X(i), o.h, Z(j))))) v = null; hs.set(k, v); return v; };
    const si = Math.floor((g.x - p.x) / CELL), sj = Math.floor((g.z - p.z) / CELL), Q = [[si, sj]]; from.set(id(si, sj), -1); let k = 0; const lim = 2500 + this.R() * 5000;
    for (; k < Q.length && Q.length < lim; k++) { const [i, j] = Q[k], a = h(i, j); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + di, J = j + dj; if (I < 0 || J < 0 || I >= W || J >= H || from.has(id(I, J))) continue; const b = h(I, J); if (b === null) continue; const st = a > 5e4 || b > 5e4; if (a !== null && Math.abs((a > 5e4 ? a - 1e5 : a) - (b > 5e4 ? b - 1e5 : b)) > (st || g.fly ? 14 : 2.6)) continue; from.set(id(I, J), id(i, j)); Q.push([I, J]); } }
    if (Q.length < 6) return avoid ? this.route(g, false) : null; let e = Q[Math.floor(Q.length * (.55 + this.R() * .44))], c = id(...e); const path = []; while (c !== -1) { path.push([X(c % W), Z(Math.floor(c / W))]); c = from.get(c); } return path.reverse().slice(1);
  }
  // is this spot inside (or hard against) a standing creature?
  taken(x, y, z) {
    const key = `${Math.round(x / 2)},${Math.round(z / 2)},${Math.round(y / 8)}`; let v = this.blocked.get(key);
    if (v === undefined) { const c = { x, z, ax: x, az: z, bx: x, bz: z, r: .8, R: .8 }; v = this.standing.some((d) => Math.abs(d.y - y) < 6 && overlap(c, d) > 0); this.blocked.set(key, v); }
    return v;
  }
  // turn a group round where it stands: the one at the back leads, so that nobody walks through their own file
  turn(g) {
    const back = g.mem[g.mem.length - 1].back || 0; if (g.mem.length < 2 || !back) return false;
    let n = 0, d = 0; while (n < g.trail.length - 1 && d < back) { d += Math.hypot(g.trail[n + 1][0] - g.trail[n][0], g.trail[n + 1][2] - g.trail[n][2]); n++; }
    if (!n) return false;
    g.trail = g.trail.slice(0, n + 1).reverse(); [g.x, g.y, g.z] = g.trail[0]; g.mem.reverse(); g.yaw += Math.PI; return true;
  }
  step(dt, cx, cz) {
    if (this.enc && !this.quiet && (this.tick += dt) > 2) { this.tick = 0; this.roam(cx, cz, 120); }
    let budget = 1; for (const g of this.groups) {
      if (g.wait > 0) { g.wait -= dt; continue; }
      if (!g.path) {
        if (budget-- <= 0) continue; g.path = this.route(g); if (!g.path) { g.wait = 8; continue; }
        const t = g.trail[Math.min(3, g.trail.length - 1)], e = g.path[Math.min(2, g.path.length - 1)];
        if (e && (e[0] - g.x) * (t[0] - g.x) + (e[1] - g.z) * (t[2] - g.z) > 0 && this.turn(g)) g.path = this.route(g);
        if (!g.path) { g.wait = 8; continue; }
      }
      // held up by somebody: wait, and if it lasts, go another way
      if (Math.hypot(g.mem[0].ox, g.mem[0].oz) > 1.2) { g.move = false; g.held += dt; if (g.held > 2.5) { g.held = 0; g.path = null; g.wait = 1 + this.R() * 2; this.turn(g); for (const m of g.mem) m.ox = m.oz = 0; } continue; }
      g.held = 0;
      let d = g.sp * dt; g.move = true; while (d > 0 && g.path.length) { const [x, z] = g.path[0], dx = x - g.x, dz = z - g.z, l = Math.hypot(dx, dz); if (l > .01) { const a = Math.atan2(dx, dz); let t = a - g.yaw; t = Math.atan2(Math.sin(t), Math.cos(t)); g.yaw += t * Math.min(1, dt * 6); } if (l <= d) { g.x = x; g.z = z; d -= l; g.path.shift(); } else { g.x += dx / l * d; g.z += dz / l * d; d = 0; } }
      const o = this.L.at(g.p, g.x, g.z); if (o) g.y += (o.h - g.y) * Math.min(1, dt * 7);
      const t = g.trail[0]; if (Math.hypot(t[0] - g.x, t[2] - g.z) > 1) { g.trail.unshift([g.x, g.y, g.z]); if (g.trail.length > 90) g.trail.pop(); }
      if (!g.path.length) { g.path = null; g.wait = 2 + this.R() * 7; g.move = false; }
    }
    this.settle(dt, cx, cz, 160);
  }
  // where a follower belongs: so far back along the way the leader came
  along(g, back) {
    let a = [g.x, g.y, g.z], d = 0;
    for (const b of g.trail) { const l = Math.hypot(b[0] - a[0], b[2] - a[2]); if (d + l >= back && l > 0) { const t = (back - d) / l; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, Math.atan2(a[0] - b[0], a[2] - b[2])]; } d += l; a = b; }
    return [a[0], a[1], a[2], g.yaw];
  }
  // places every walker: two abreast where there is room, else in file; then pushes apart any that would overlap
  settle(dt, cx, cz, range) {
    const list = this.walkers; list.length = 0;
    for (const g of this.groups) {
      if (Math.abs(g.x - cx) > range || Math.abs(g.z - cz) > range) { for (const m of g.mem) { m.x = g.x; m.y = g.y; m.z = g.z; m.yaw = g.yaw; m.back = 0; } continue; }
      let back = 0, rear = 0;
      for (let i = 0; i < g.mem.length;) {
        const m = g.mem[i], n = i ? g.mem[i + 1] : null;
        if (i) back += rear + Math.max(m.f.h + m.f.c, n ? n.f.h + n.f.c : 0) + Math.max(m.f.r, n ? n.f.r : 0) + .3;
        const [x, y, z, yaw] = i ? this.along(g, back) : [g.x, g.y, g.z, g.yaw]; let pair = false;
        if (n) { const sx = Math.cos(yaw), sz = -Math.sin(yaw), l = m.f.r + .15, r = n.f.r + .15; pair = !!(this.L.at(g.p, x + sx * (l + m.f.r), z + sz * (l + m.f.r)) && this.L.at(g.p, x - sx * (r + n.f.r), z - sz * (r + n.f.r))); if (pair) { m.tx = x + sx * l; m.tz = z + sz * l; n.tx = x - sx * r; n.tz = z - sz * r; } }
        if (!pair) { m.tx = x; m.tz = z; }
        for (const w of pair ? [m, n] : [m]) { w.ty = y; w.tyaw = yaw; w.back = back; w.g = g; list.push(w); }
        rear = Math.max(m.f.h - m.f.c, pair ? n.f.h - n.f.c : 0) + Math.max(m.f.r, pair ? n.f.r : 0);
        i += pair ? 2 : 1;
      }
    }
    const ease = Math.max(0, 1 - dt * 1.5), N = { x: 0, z: 0 };
    for (const m of list) { m.ox *= ease; m.oz *= ease; m.cap = place(m.cap || {}, m.f, m.tx + m.ox, m.tz + m.oz, m.tyaw); }
    const push = (m, depth) => {
      const L = this.L, p = m.g.p, x = m.tx + m.ox, z = m.tz + m.oz, dx = N.x * depth, dz = N.z * depth;
      if (L.clear(p, x + dx, z + dz, .6)) { m.ox += dx; m.oz += dz; } else if (L.clear(p, x + dx, z, .6)) m.ox += dx; else if (L.clear(p, x, z + dz, .6)) m.oz += dz; else return;
      place(m.cap, m.f, m.tx + m.ox, m.tz + m.oz, m.tyaw);
    };
    for (let pass = 0; pass < 3; pass++) for (let i = 0; i < list.length; i++) {
      const m = list[i];
      for (let j = i + 1; j < list.length; j++) { const q = list[j]; if (Math.abs(q.ty - m.ty) > 6) continue; const d = overlap(m.cap, q.cap, N); if (d > .02) { push(m, d / 2); N.x = -N.x; N.z = -N.z; push(q, d / 2); } }
      for (const s of this.standing) { if (Math.abs(s.y - m.ty) > 6) continue; const d = overlap(m.cap, s, N); if (d > .02) push(m, d); }
    }
    for (const m of list) { if (Math.abs(m.ox) + Math.abs(m.oz) > 12) m.ox = m.oz = 0; m.x = m.tx + m.ox; m.z = m.tz + m.oz; m.y = m.ty; m.yaw = m.tyaw; }
  }
  *each() { for (const g of this.groups) for (let i = 0; i < g.mem.length; i++) { const m = g.mem[i]; yield [m.x, m.y, m.z, m.yaw, m, g, i]; } }
}
