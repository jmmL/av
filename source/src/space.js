// Room for every creature: a footprint for each model, standing creatures moved apart when a level opens, and the
// geometry the wandering groups use to keep off them and off each other. A footprint is a capsule along the way it faces.
// Table: half width, back end, front end, in feet at size 1. Measured from the models by site/feet.mjs.
const FEET = {"wolf:wolf":"0.5 -2.5 2.7","wolf:bear":"1.1 -1.7 3.5","wolf:big cat":"0.7 -1.7 2.7","baboon":"0.8 -2.2 2.7","rat":"0.9 -2.3 1.4","lizard":"1.7 -3.5 3.5","spider":"2.5 -2.3 2.2","insect:wasp":"1.6 -2.5 1.4","centipede":"1.3 -3.2 3.1","snake":"1.6 -1.4 1.6","cephalopod":"1.4 -1 1.3","jelly":"2.2 -1.6 2","jelly:cube":"2 -1.5 2.5","troll":"1.8 -0.6 1.2","goatman":"1.3 -0.3 1.2","frogman":"1.3 -0.2 1.2","person":"0.9 -0.3 0.4","halfling":"0.5 -0.2 0.5","dwarf":"1 -0.4 0.7","zombie":"0.7 -0.1 2.2","fishman":"1.2 -0.3 0.9","golem":"2.7 -0.7 1","skeleton":"1.1 -0.2 1","c_guard":"1.3 -0.3 0.9","c_boar":"2 -0.7 1.4","c_ibis":"2 -0.6 1.3","c_lion":"0.9 -2.3 3.8","priscian":"1.2 -0.3 1.3","varlet":"0.9 -0.3 0.8","oathbound":"1.2 -0.3 1.3","caveman":"1.2 -0.2 0.9","guildsman":"1 -0.3 0.8","slave":"0.8 -0.1 1","wrangler":"1.2 -0.3 0.9","official":"0.8 -0.3 1.1","merchant":"0.9 -0.3 1.2","wiskin":"1.3 -0.4 1.4","thorcin":"0.9 -0.3 0.7","derro":"0.9 -0.2 0.6","miner":"1 -0.3 0.7","stoneguard":"1.8 -0.7 1.2","mephit":"1.2 -0.7 0.6","spriggan":"0.8 -0.1 0.7","varumani":"1.9 -0.5 1.4","bestial":"2.4 -0.6 2.5","ogre":"1.9 -0.3 1.3","heqeti":"1.2 -0.3 1.1","hopper":"1.2 -0.5 2.3","hopdead":"1.6 -0.3 1.5","frog":"1.6 -1.3 1.8","goblin":"0.7 -0.1 0.5","beastman":"1.3 -0.3 1.2","minotaur":"1.7 -0.5 1.4","lizardman":"1.3 -1.1 1.4","varuda":"1.4 -1.1 1.6","setguard":"1.1 -0.3 1.2","setpriest":"1.1 -0.4 1","cultist":"1 -0.3 0.9","ibisguard":"1.3 -0.2 1","forester":"1.4 -0.2 0.6","rudishva":"1.2 -0.4 0.5","kaliyani":"1.2 -0.9 1.5","ghoul":"1 -0.3 2.2","mummy":"0.8 -0.1 2.1","wight":"1.2 -0.2 1","shadow":"1.1 -1.5 1.5","wraith":"1.1 -1.2 1.5","giantbones":"1.8 -0.5 1.6","xorn":"2.2 -2.5 1.4","achaierai":"2.1 -1.7 2.1","quickling":"0.8 -0.1 0.6","baindara":"1 -0.3 0.2","monk":"0.6 -0.1 1.5","disciplined":"1 -0.3 1.2","knight":"1.3 -0.8 1.1","demon":"1.8 -1.4 1.1","setbeast":"0.5 -2.6 2.4","dragon":"2.8 -5.6 4.8","salamander":"1.5 -1.1 2.2","dragonfly":"0.5 -2 1.2","spiderbot":"2.5 -2.5 2.5","vorantes":"1.4 -0.1 0.9","keqemander":"1.6 -0.3 0.7","selenite":"2.2 -2 2.1","elemental":"2.3 -1.3 1.3","plant":"1.5 -1.3 1.1","plant:fungus":"1.2 -1.1 1","eye":"1.5 -1.2 1.7","robot":"1.5 -1 1.1","ghost":"0.9 -0.4 1.3","squid":"3.3 -0.1 3.9","fish":"0.3 -1.2 1","bat":"1.1 -0.8 0.9","human":"0.9 -0.3 0.4"};
const PETS = [[/bear/, 'wolf:bear'], [/cat|lion|leopard|panther|tiger/, 'wolf:big cat']];
export function footprint(a, name, s) {
  const n = (name || '').toLowerCase(), k = a === 'wolf' ? PETS.find(([r]) => r.test(n))?.[1] || 'wolf:wolf' : a === 'insect' ? 'insect:wasp' : a === 'jelly' && /cube/.test(n) ? 'jelly:cube' : a === 'plant' && /fung|mushroom|shriek|mold|myc/.test(n) ? 'plant:fungus' : a;
  const [w, z0, z1] = (FEET[k] || FEET.person).split(' ').map(Number), len = (z1 - z0) / 2, big = a === 'cephalopod' && /large/.test(n) ? 1.45 : 1;
  // a capsule of radius r from c - h to c + h ahead of the model's own spot
  const r = Math.min(w * .85, Math.max(len, w * .6)) * s * big;
  return { r, h: Math.max(0, len * s * big - r), c: (z0 + z1) / 2 * s * big };
}
// the two ends of a capsule, written into o
export function place(o, f, x, z, yaw) {
  const s = Math.sin(yaw), c = Math.cos(yaw);
  o.ax = x + s * (f.c - f.h); o.az = z + c * (f.c - f.h); o.bx = x + s * (f.c + f.h); o.bz = z + c * (f.c + f.h); o.r = f.r; o.x = (o.ax + o.bx) / 2; o.z = (o.az + o.bz) / 2; o.R = f.r + f.h;
  return o;
}
const clamp = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
// how far two capsules reach into each other (0 if apart); n receives the direction that would part a from b
export function overlap(a, b, n) {
  const gx = a.x - b.x, gz = a.z - b.z, reach = a.R + b.R; if (gx * gx + gz * gz >= reach * reach) return 0;
  const ux = a.bx - a.ax, uz = a.bz - a.az, vx = b.bx - b.ax, vz = b.bz - b.az, wx = a.ax - b.ax, wz = a.az - b.az;
  const A = ux * ux + uz * uz, E = vx * vx + vz * vz, F = vx * wx + vz * wz; let s = 0, t = 0;
  if (A <= 1e-8) t = E > 1e-8 ? clamp(F / E) : 0;
  else { const C = ux * wx + uz * wz; if (E <= 1e-8) s = clamp(-C / A); else { const B = ux * vx + uz * vz, D = A * E - B * B; s = D > 1e-8 ? clamp((B * F - C * E) / D) : 0; t = (B * s + F) / E; if (t < 0) { t = 0; s = clamp(-C / A); } else if (t > 1) { t = 1; s = clamp((B - C) / A); } } }
  let dx = a.ax + ux * s - b.ax - vx * t, dz = a.az + uz * s - b.az - vz * t, d = Math.hypot(dx, dz);
  const depth = a.r + b.r - d; if (depth <= 0) return 0;
  if (n) { if (d < 1e-3) { dx = gx || .01; dz = gz; d = Math.hypot(dx, dz); } n.x = dx / d; n.z = dz / d; }
  return depth;
}
// the piece of map whose floor the point stands on
export function pieceAt(L, x, y, z, o = {}) { for (const p of L.pieces) { const q = L.at(p, x, z, o); if (q && Math.abs(q.h - y) < 3) return p; } return null; }

/* Move standing creatures (L.J.npcs rows: x, y, z, yaw, model, size, name, room) so that none stands inside another.
   The biggest are placed first and each later one takes the nearest free spot in its own room. solid: [x, z, radius]. */
export function settleStanding(L, solid = []) {
  const all = L.J.npcs.map((p, i) => { const name = p[6] || nameOf(L.J.npcs, i); return { p, f: footprint(p[4], name, p[5]), still: /petrif/i.test(name) }; }).sort((a, b) => b.still - a.still || (b.f.r + b.f.h) - (a.f.r + a.f.h));
  const done = [], cap = {}, o = {}; let moved = 0, stuck = 0;
  for (const q of all) {
    const { p, f } = q, [x0, y0, z0, yaw0] = p, piece = pieceAt(L, x0, y0, z0);
    const near = done.filter((d) => Math.abs(d.y - y0) < 7 && Math.abs(d.x - x0) < 40 && Math.abs(d.z - z0) < 40);
    const cost = (c) => { let sum = 0; for (const d of near) sum += overlap(c, d); return sum; };
    let best = null, bad = cost(place(cap, f, x0, z0, yaw0));
    if (bad > .05 && piece && !q.still) {
      const room = L.at(piece, x0, z0, o).room;
      search: for (let r = 0; r <= 24; r += r < 8 ? .7 : 1.4) {
        const n = r ? Math.min(40, Math.ceil(r * 3)) : 1;
        for (const turn of f.h > .5 ? [0, Math.PI / 2, -Math.PI / 2, Math.PI] : [0]) for (let i = 0; i < n; i++) {
          const a = i / n * Math.PI * 2 + r, x = x0 + Math.sin(a) * r, z = z0 + Math.cos(a) * r, at = L.at(piece, x, z, o); if (!at || at.room !== room || Math.abs(at.h - y0) > 3) continue;
          const h = at.h; if (!L.clear(piece, x, z, Math.min(1.4, f.r * .8)) || solid.some(([sx, sz, sr]) => Math.hypot(sx - x, sz - z) < sr + f.r * .7)) continue;
          const v = cost(place(cap, f, x, z, yaw0 + turn)); if (v < bad - .02) { bad = v; best = [x, h, z, yaw0 + turn]; if (v <= .05) break search; }
        }
      }
    }
    if (best) { p[0] = best[0]; p[1] = best[1]; p[2] = best[2]; p[3] = best[3]; moved++; }
    if (bad > .3) stuck++;
    const d = place({}, f, p[0], p[2], p[3]); d.y = p[1]; done.push(d);
  }
  return { caps: done, moved, stuck };
}
const nameOf = (npcs, i) => { for (let j = i; j >= 0; j--) if (npcs[j][7] === npcs[i][7] && npcs[j][4] === npcs[i][4] && npcs[j][6]) return npcs[j][6]; return ''; };
