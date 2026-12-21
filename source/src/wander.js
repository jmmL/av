// Wandering groups: pick a reachable spot, walk there, pause, repeat. They ignore the player.
import { rng } from './kit.js';
const CELL = 2;
export class Wander {
  constructor(L, tables, key) {
    this.L = L; this.groups = []; this.R = rng(Date.now() % 1e9); const R = this.R, no = (id) => { const m = id.match(/^(.*)-(\d+)/); return m ? [m[1], +m[2]] : ['', 0]; };
    const ids = L.rooms.map((r) => no(r.id)); let any = [];
    for (const t of tables) { const rs = L.rooms.filter((r, i) => t.e.some(([a, lo, hi]) => ids[i][0] === String(a) && ids[i][1] >= lo && ids[i][1] <= hi)); if (rs.length && t.g.length) any.push([t, rs]); }
    for (const [t, rs] of any) { const n = Math.min(4, 1 + Math.round(rs.length / 14)); for (let i = 0; i < n && this.groups.length < 16; i++) this.spawn(t.g[Math.floor(R() * t.g.length)], rs); }
  }
  spawn(units, rs) {
    const R = this.R, L = this.L, mem = []; for (const u of units) for (let i = 0; i < Math.min(u.c, 6) && mem.length < 8; i++) mem.push({ u, s: ({ S: .72, M: 1, L: 1.5 })[u.s] * (.95 + R() * .1), seed: Math.floor(R() * 4) });
    if (!mem.length) return;
    for (let t = 0; t < 12; t++) { const r = rs[Math.floor(R() * rs.length)], q = L.settle(r.cx ?? r.x, r.y, r.cz ?? r.z, 12); if (!q || mem.some((m) => m.u.w) !== !!(L.at(q.p, q.x, q.z).f & 1) && t < 11) continue; this.groups.push({ p: q.p, x: q.x, z: q.z, y: q.y, yaw: R() * 6, trail: [[q.x, q.y, q.z]], path: null, wait: R() * 4, mem, name: units.map((u) => u.n.replace(/\\/g, '').trim()).join(', '), sp: mem.some((m) => /zomb|jelly|golem|plant/.test(m.u.a)) ? 2.6 : 4.6, fly: mem[0].u.f }); return; }
  }
  route(g) { // breadth-first over 2 ft squares, then a random far end
    const { L } = this, p = g.p, W = Math.ceil(p.w * p.cell / CELL), H = Math.ceil(p.h * p.cell / CELL), id = (i, j) => j * W + i, X = (i) => p.x + (i + .5) * CELL, Z = (j) => p.z + (j + .5) * CELL, from = new Map(), hs = new Map(), swim = g.mem[0].u.w;
    const h = (i, j) => { const k = id(i, j); if (hs.has(k)) return hs.get(k); const o = L.at(p, X(i), Z(j)); let v = o ? o.h + (o.f & 4 ? 1e5 : 0) : null; if (v !== null && ((swim && !(o.f & 1)) || !L.clear(p, X(i), Z(j), 1.1))) v = null; hs.set(k, v); return v; };
    const si = Math.floor((g.x - p.x) / CELL), sj = Math.floor((g.z - p.z) / CELL), Q = [[si, sj]]; from.set(id(si, sj), -1); let k = 0; const lim = 2500 + this.R() * 5000;
    for (; k < Q.length && Q.length < lim; k++) { const [i, j] = Q[k], a = h(i, j); for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const I = i + di, J = j + dj; if (I < 0 || J < 0 || I >= W || J >= H || from.has(id(I, J))) continue; const b = h(I, J); if (b === null) continue; const st = a > 5e4 || b > 5e4; if (a !== null && Math.abs((a > 5e4 ? a - 1e5 : a) - (b > 5e4 ? b - 1e5 : b)) > (st || g.fly ? 14 : 2.6)) continue; from.set(id(I, J), id(i, j)); Q.push([I, J]); } }
    if (Q.length < 6) return null; let e = Q[Math.floor(Q.length * (.55 + this.R() * .44))], c = id(...e); const path = []; while (c !== -1) { path.push([X(c % W), Z(Math.floor(c / W))]); c = from.get(c); } return path.reverse().slice(1);
  }
  step(dt, cx, cz) {
    let budget = 1; for (const g of this.groups) {
      if (g.wait > 0) { g.wait -= dt; continue; }
      if (!g.path) { if (budget-- <= 0) continue; g.path = this.route(g); if (!g.path) { g.wait = 8; continue; } }
      let d = g.sp * dt; g.move = true; while (d > 0 && g.path.length) { const [x, z] = g.path[0], dx = x - g.x, dz = z - g.z, l = Math.hypot(dx, dz); if (l > .01) { const a = Math.atan2(dx, dz); let t = a - g.yaw; t = Math.atan2(Math.sin(t), Math.cos(t)); g.yaw += t * Math.min(1, dt * 6); } if (l <= d) { g.x = x; g.z = z; d -= l; g.path.shift(); } else { g.x += dx / l * d; g.z += dz / l * d; d = 0; } }
      const o = this.L.at(g.p, g.x, g.z); if (o) g.y += (o.h - g.y) * Math.min(1, dt * 7);
      const t = g.trail[0]; if (Math.hypot(t[0] - g.x, t[2] - g.z) > 1) { g.trail.unshift([g.x, g.y, g.z]); if (g.trail.length > 40) g.trail.pop(); }
      if (!g.path.length) { g.path = null; g.wait = 2 + this.R() * 7; g.move = false; }
    }
  }
  *each() { for (const g of this.groups) for (let i = 0; i < g.mem.length; i++) { const m = g.mem[i], row = Math.floor(i / 2), side = i % 2 ? 1 : -1; let x = g.x, y = g.y, z = g.z, yaw = g.yaw; if (i) { const t = g.trail[Math.min(g.trail.length - 1, Math.max(0, Math.round((row + .6) * 4.2 * m.s) - 1))], n = g.trail[Math.min(g.trail.length - 1, Math.max(0, Math.round((row + .6) * 4.2 * m.s) - 3))]; x = t[0]; y = t[1]; z = t[2]; if (n !== t) yaw = Math.atan2(n[0] - x, n[2] - z); const ox = Math.cos(yaw) * side * 1.3, oz = -Math.sin(yaw) * side * 1.3; if (this.L.at(g.p, x + ox * 1.5, z + oz * 1.5)) { x += ox; z += oz; } } yield [x, y, z, yaw, m, g, i]; } }
}
