// Where to stand after jumping to a room, and which way to face: the room's most arresting thing, framed, with as much
// of the room behind it as can be had. In a room with nothing to single out, the longest look across it.

// how much each thing draws the eye: [weight, height in feet]
const DRAW = { colossus: [60, 30], statue: [30, 0], bighead: [26, 12], facepillar: [26, 30], eyeoval: [20, 20], obsgate: [50, 20], lzig: [30, 14], waterfall: [30, 30], highshrine: [22, 14], bigorb: [18, 14], dais3: [20, 4], bigaltar: [24, 7], altar: [18, 5], altarbasin: [22, 5], throne: [22, 7], sarcophagus: [16, 4], bloodpillar: [22, 7], relics: [18, 4], lightshaft: [30, 24], lilypool: [16, 2], fountain: [18, 6], pool: [10, 1], obelisk: [22, 16], forge: [18, 7], zforge: [30, 9], gong: [14, 7], brazier: [8, 4], campfire: [7, 3], basin: [8, 3], carvedcol: [12, 12], mirror: [10, 7], machine: [12, 8], gmush: [8, 12], crystal: [8, 6], tombdoor: [14, 10], portcullis: [10, 10], well: [8, 3], fallen: [6, 3], stump: [5, 5], crag: [8, 12], specbox: [8, 5] };
const EYE = 5.1;

// can one point of a map piece be seen from another, at floor level?
const sees = (L, p, a, x, z, short = 3) => { const d = Math.hypot(x - a[0], z - a[1]), o = {}; for (let s = 2; s < d - short; s += 2) if (!L.at(p, a[0] + (x - a[0]) * s / d, a[1] + (z - a[1]) * s / d, o)) return false; return true; };

export function vantage(L, i, solid) {
  const r = L.rooms[i], p = L.pieces[r.p]; if (!p) return null;
  const R = Math.min(140, Math.sqrt(r.a) * 1.4 + 8), step = Math.max(2.5, Math.sqrt(r.a) / 14), cx = r.cx ?? r.x, cz = r.cz ?? r.z, cells = [], o = {};
  for (let x = cx - R; x <= cx + R; x += step) for (let z = cz - R; z <= cz + R; z += step) if (L.at(p, x, z, o) && o.room === i) cells.push([x, z, o.h]);
  if (!cells.length) return null;
  const open = (rad) => cells.filter(([x, z]) => L.clear(p, x, z, rad) && solid.every((q) => Math.hypot(q[0] - x, q[1] - z) > q[2] + 1.2));
  let free = open(3); if (free.length < 8) free = open(1.5); // stand well out from the walls where the room allows it
  if (!free.length) return null;
  const inRoom = (x, y, z) => { const q = L.at(p, x, z, o); return q && q.room === i && Math.abs(y - q.h) < Math.max(20, r.h + 4); };
  const marks = [];
  for (const q of L.J.props) { const d = DRAW[q.t]; if (d && inRoom(q.x, q.y, q.z)) { const h = q.t === 'statue' ? (q.h || 8) * (q.s || 1) : d[1] * (q.s || 1); marks.push({ x: q.x, z: q.z, y: q.y, h, w: d[0] + (q.t === 'statue' ? h : 0) }); } }
  for (const m of L.J.murals) if (m.room === i && m.w * m.h > 30 && !m.f) marks.push({ x: m.x, z: m.z, y: m.y, h: m.h, w: 6 + Math.min(18, m.w * m.h / 25), face: m.r });
  marks.sort((a, b) => b.w - a.w);
  // the share of the room that falls inside the view, and how far the view runs
  const taken = (at, yaw) => { let n = 0, far = 0; const fx = -Math.sin(yaw), fz = -Math.cos(yaw), every = Math.max(1, Math.round(cells.length / 90)); let of = 0; for (let k = 0; k < cells.length; k += every) { const [x, z] = cells[k], dx = x - at[0], dz = z - at[1], d = Math.hypot(dx, dz); of++; if (d < 1 || (dx * fx + dz * fz) / d < .86 || !sees(L, p, at, x, z, 0)) continue; n++; far = Math.max(far, d); } return [n / of, far]; };
  const every = Math.max(1, Math.round(free.length / 120)), spots = free.filter((_, k) => !(k % every));
  // how much is shoved up against the eye: things, people or wall just ahead
  const things = [...L.J.props.filter((q) => q.t !== 'block' && !q.t.startsWith('wall') && inRoom(q.x, q.y, q.z)).map((q) => [q.x, q.z]), ...L.J.npcs.filter((q) => q[7] === i).map((q) => [q[0], q[2]])];
  const crowd = (c, yaw) => { const fx = -Math.sin(yaw), fz = -Math.cos(yaw); let n = 0; for (const [x, z] of things) { const dx = x - c[0], dz = z - c[1], d = Math.hypot(dx, dz); if (d < 8 && (dx * fx + dz * fz) / (d || 1) > .7) n++; } for (const a of [-.4, 0, .4]) if (!L.at(p, c[0] - Math.sin(yaw + a) * 7, c[1] - Math.cos(yaw + a) * 7, o)) n++; return Math.min(3, n); };
  const lit = !!r.lit, reach = lit ? 90 : 52; // in an unlit room the lantern has to find it
  let best = null, score = -1e9;
  const focus = marks[0];
  if (focus) for (const c of spots) {
    const d = Math.hypot(c[0] - focus.x, c[1] - focus.z), ideal = Math.min(reach - 8, Math.max(11, focus.h * 1.35 + 6));
    if (d < 6 || d > reach) continue;
    if (focus.face !== undefined && ((c[0] - focus.x) * Math.sin(focus.face) + (c[1] - focus.z) * Math.cos(focus.face)) / d < .5) continue; // a picture is seen from its front
    if (!sees(L, p, c, focus.x, focus.z)) continue;
    const yaw = Math.atan2(c[0] - focus.x, c[1] - focus.z), [share] = taken(c, yaw), s = share * 2 - Math.abs(d - ideal) / ideal * 1.6 - crowd(c, yaw) * .6;
    if (s > score) { score = s; const mid = Math.max(0, focus.y - c[2]) + focus.h * .55; best = { x: c[0], y: c[2], z: c[1], p, yaw, pitch: Math.max(-.2, Math.min(.6, Math.atan2(mid - EYE, d) * .85)), focus: [focus.x, focus.z] }; }
  }
  if (best) return best;
  for (const c of spots) for (let k = 0; k < 16; k++) {
    const yaw = k * Math.PI / 8, [share, far] = taken(c, yaw), s = share * 2 + Math.min(far, reach) / reach - crowd(c, yaw) * .6;
    if (s > score) { score = s; best = { x: c[0], y: c[2], z: c[1], p, yaw, pitch: Math.max(0, Math.min(.35, Math.atan2(r.h * .45 - EYE, Math.max(12, far * .7)))) }; }
  }
  return best;
}
