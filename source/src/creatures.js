// Creatures and peoples drawn from how they are described. A posed body (muscled limbs, a spine that can
// stoop or crouch, hands that hold things) is dressed for each kind. Units are feet, +z is the front.
import { mix } from './kit.js';
const PI = Math.PI, TAU = PI * 2;
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const len = (a) => Math.hypot(...a) || 1e-6, unit = (a) => mul(a, 1 / len(a)), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], lerp = (a, b, t) => add(a, mul(sub(b, a), t));
const set = (k, t, f) => { const q = k.t; k.t = t; f(); k.t = q; };
// a fleshed limb: radii are spread evenly from a to b, with rounded ends
function flesh(k, col, a, b, radii, sq = 1) {
  if (k.lo) radii = [radii[0], Math.max(...radii), radii[radii.length - 1]];
  const d = sub(b, a), u = unit(d), n = radii.length - 1, R = [], at = (t, r) => [...add(a, mul(u, t)), r, r * sq];
  R.push(at(-radii[0] * .7, radii[0] * .15)); R.push(at(-radii[0] * .45, radii[0] * .75));
  radii.forEach((r, i) => R.push(at(len(d) * i / n, r)));
  R.push(at(len(d) + radii[n] * .45, radii[n] * .75)); R.push(at(len(d) + radii[n] * .7, radii[n] * .15));
  k.tube(col, R, k.lo ? 5 : Math.max(...radii) > .16 ? 10 : 7, {}, u);
}
// one unbroken skin along a bent path (shoulder, elbow, wrist), so joints do not show as beads
export function sweep(k, col, pts, radii) {
  if (k.lo) { radii = radii.filter((_, i) => i % 2 === 0); pts = pts.filter((_, i) => i % 2 === 0); }
  const seg = k.lo ? 5 : Math.max(...radii) > .16 ? 11 : 8, n = pts.length, q = k.tint(col), P = [], N = [], m = k.m.elements, sc = Math.hypot(m[0], m[1], m[2]);
  const path = [sub(pts[0], mul(unit(sub(pts[1], pts[0])), radii[0] * .6)), ...pts, add(pts[n - 1], mul(unit(sub(pts[n - 1], pts[n - 2])), radii[n - 1] * .7))], R = [radii[0] * .15, ...radii, radii[n - 1] * .15];
  let e1 = null;
  for (let i = 0; i < path.length; i++) {
    const t = unit(sub(path[Math.min(path.length - 1, i + 1)], path[Math.max(0, i - 1)]));
    let a = e1 || (Math.abs(t[0]) < .9 ? [1, 0, 0] : [0, 0, 1]); e1 = unit(sub(a, mul(t, dot(a, t))));
    const e2 = [t[1] * e1[2] - t[2] * e1[1], t[2] * e1[0] - t[0] * e1[2], t[0] * e1[1] - t[1] * e1[0]];
    for (let j = 0; j < seg; j++) { const g = j / seg * TAU, d = add(mul(e1, Math.cos(g)), mul(e2, Math.sin(g))), v = add(path[i], mul(d, R[i])); P.push([m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]]); N.push([(m[0] * d[0] + m[4] * d[1] + m[8] * d[2]) / sc, (m[1] * d[0] + m[5] * d[1] + m[9] * d[2]) / sc, (m[2] * d[0] + m[6] * d[1] + m[10] * d[2]) / sc]); }
  }
  for (let i = 0; i < path.length - 1; i++) for (let j = 0; j < seg; j++) { const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg; for (const v of [a, b, d, a, d, c]) { k.p.push(...P[v]); k.n.push(...N[v]); k.c.push(q[0], q[1], q[2]); k.a.push(0, 0, q[3]); } }
}
// a two-part limb with muscle: radii at root, belly, joint, belly, end
function limb(k, col, a, j, b, r) { sweep(k, col, [a, lerp(a, j, .3), lerp(a, j, .72), j, lerp(j, b, .3), lerp(j, b, .72), b], [r[0], r[1], (r[1] + r[2]) / 2, r[2], r[3], (r[3] + r[4]) / 2, r[4]]); }
// the middle joint of a two-part limb of lengths l1, l2, bent towards the pole
function bend(a, b, l1, l2, pole) {
  let d = sub(b, a), D = len(d); const u = unit(d); D = Math.min(D, (l1 + l2) * .999);
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), p = unit(sub(pole, mul(u, dot(pole, u))));
  return [add(add(a, mul(u, x)), mul(p, h)), add(a, mul(u, D))];
}
function hand(k, col, at, dir, s, claw, grip) {
  if (k.lo) return k.ball(col, s * .13, s * .15, s * .13, ...at);
  const f = unit(dir), side = Math.abs(f[1]) > .97 ? [1, 0, 0] : unit([-f[2], 0, f[0]]); let down = unit([side[1] * f[2] - side[2] * f[1], side[2] * f[0] - side[0] * f[2], side[0] * f[1] - side[1] * f[0]]); if (down[1] > 0) down = mul(down, -1);
  k.ball(col, .09 * s, .11 * s, .09 * s, ...add(at, mul(f, .05 * s)));
  for (let i = 0; i < 4; i++) { const base = add(add(at, mul(f, .09 * s)), mul(side, (i - 1.5) * .055 * s)), mid = add(base, add(mul(f, .1 * s), mul(down, (grip ? .07 : .02) * s))), tip = add(mid, add(mul(f, (grip ? -.02 : .08) * s), mul(down, (grip ? .09 : .03) * s))); k.limb(col, base, mid, .032 * s, .028 * s, 5); k.limb(claw ? claw : col, mid, tip, .028 * s, (claw ? .006 : .022) * s, 5); }
  const t0 = add(at, mul(side, -.09 * s)); k.limb(col, t0, add(t0, add(mul(f, .13 * s), mul(down, .1 * s))), .04 * s, .028 * s, 5);
}
function foot(k, o, an, x) {
  const { feet = 'boot', B, F } = o, s = F.fs, z = an[2], X = an[0];
  if (feet === 'boot') set(k, 1, () => { k.loft(o.boot || '#3f2c1c', [[X, .15 * s, z - .2 * s, .13 * s, .15 * s], [X, .19 * s, z + .02, .17 * s, .19 * s], [X, .12 * s, z + .34 * s, .18 * s, .12 * s], [X, .08 * s, z + .56 * s, .13 * s, .08 * s], [X, .06 * s, z + .62 * s, .03, .02]], 10, { axis: 'z' }); flesh(k, o.boot || '#3f2c1c', an, [X, an[1] + .42 * s, z], [.15 * B * s, .19 * B * s]); });
  else if (feet === 'hoof') set(k, 0, () => k.loft('#2a221c', [[X, 0, z + .08, .19 * s, .23 * s], [X, .14 * s, z + .06, .16 * s, .19 * s], [X, .3 * s, z, .1 * s, .11 * s]], 9));
  else { k.loft(o.skin, [[X, .11 * s, z - .14 * s, .1 * s, .1 * s], [X, .13 * s, z + .06, .15 * s, .13 * s], [X, .08 * s, z + .3 * s, .17 * s, .08 * s]], 10, { axis: 'z' }); const web = feet === 'web'; for (let i = -1; i <= 1; i++) { const tip = [X + (i * (web ? .24 : .12) + x * (web ? .05 : 0)) * s, .04, z + (.62 - Math.abs(i) * .08) * s]; k.limb(o.skin, [X + i * .08 * s, .08 * s, z + .24 * s], tip, .07 * s, .035 * s, 5); if (!k.lo && !web) set(k, 0, () => k.limb('#2c261e', tip, [tip[0] + i * .03, .01, tip[2] + .12 * s], .03 * s, .004, 5)); if (web) k.ball(o.skin, .06 * s, .035, .08 * s, ...tip); } if (web && !k.lo) for (const i of [-1, 1]) sheet(k, mix(o.skin, '#d8a070', .25), [X, .09, z + .2 * s], [X + x * .05 + i * .24 * s, .05, z + .54 * s], [X, .06, z + .62 * s]); }
}
// a thin sheet seen from both sides
export function sheet(k, col, a, b, c) { const q = k.tint(col), n = unit([(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])]), m = k.m.elements, P = (v) => [m[0] * v[0] + m[4] * v[1] + m[8] * v[2] + m[12], m[1] * v[0] + m[5] * v[1] + m[9] * v[2] + m[13], m[2] * v[0] + m[6] * v[1] + m[10] * v[2] + m[14]], s = Math.hypot(m[0], m[1], m[2]), D = (v) => [(m[0] * v[0] + m[4] * v[1] + m[8] * v[2]) / s, (m[1] * v[0] + m[5] * v[1] + m[9] * v[2]) / s, (m[2] * v[0] + m[6] * v[1] + m[10] * v[2]) / s]; for (const [o, f] of [[[a, b, c], 1], [[a, c, b], -1]]) for (const v of o) { k.p.push(...P(v)); k.n.push(...D(mul(n, f))); k.c.push(q[0], q[1], q[2]); k.a.push(0, 0, q[3]); } }

/* The posed body. H height standing straight; B bulk; lean how far the chest is carried forward; squat how far the
   hips drop (knees bend); legs, arms: length as a share of normal; hands: [right, left] targets as fractions of H,
   or a function of the joints. Returns the joints, for clothes and things held. */
export function body(k, o) {
  const H = o.H, u = H / 6, B = o.B ?? 1, lean = o.lean || 0, squat = o.squat || 0, legs = o.legs || 1, arms = o.arms || 1, skin = o.skin, st = o.skinT ?? 4;
  const hipY = 3.05 * u * legs * (1 - squat * .42), torso = (o.torso || 1) * 1.85 * u, chestY = hipY + torso * Math.cos(Math.min(1.3, lean)), chestZ = torso * Math.sin(Math.min(1.3, lean)) - lean * .45 * u;
  const hip = [0, hipY, -lean * .45 * u], chest = [0, chestY, chestZ], neck = [0, chestY + .3 * u * Math.cos(lean * .7), chestZ + .3 * u * Math.sin(lean * .7) + .02 * u];
  const sh = (o.sh ?? .7) * u * (.55 + B * .45), head = add(neck, [0, .14 * u, (o.jut || 0) * u + .02 * u]), F = { fs: u * (o.footS || 1) };
  const J = { H, u, B, hip, chest, neck, head, sh, hipY, lean, shoulder: [], elbow: [], hand: [], knee: [], ankle: [], F };
  // spine: hips, waist, ribs, shoulders, neck
  const sp = (t, rx, rz, dz = 0) => { const p = lerp(hip, chest, t); return [p[0], p[1], p[2] + dz * u + Math.sin(PI * Math.min(1, t)) * (o.hump || 0) * -.2 * u, rx * u * B, rz * u * B]; };
  J.rings = [sp(-.12, .26, .22), sp(0, .45, .33), sp(.22, .4 * (o.waist || 1), .29 * (o.waist || 1)), sp(.45, .47, .34, .02), sp(.7, .6 * (o.ribs || 1), .4, .03), sp(.9, .66, .39), sp(1.02, .57, .31, -.02), [...lerp(chest, neck, .6), .22 * u * (o.neckR || 1), .22 * u * (o.neckR || 1)], [...lerp(neck, head, .9), .18 * u * (o.neckR || 1), .18 * u * (o.neckR || 1)]];
  if (!o.hidden) set(k, o.torsoT ?? (o.torsoC ? 3 : st), () => k.loft(o.torsoC || skin, J.rings, 18, { sq: .9 }));
  if (!o.torsoC && o.muscle && !k.lo) set(k, st, () => { for (const x of [-1, 1]) k.ball(skin, .26 * u * B, .2 * u * B, .2 * u * B, x * sh * .6, chest[1] + .02, chest[2] - .08 * u); const p = lerp(hip, chest, .8); k.limb(mix(skin, '#000', .12), [0, p[1] + .25 * u, p[2] + .39 * u * B], [0, p[1] - .6 * u, p[2] + .33 * u * B], .014 * u, .01 * u); });
  for (const x of [-1, 1]) {
    const i = x > 0 ? 0 : 1, hp = add(hip, [x * .26 * u * B, -.05 * u, 0]), stance = o.stance || .36, an = o.feetAt ? mul(o.feetAt[i], H) : [x * stance * u * (.6 + B * .4), .3 * u, .02 * u];
    const L1 = 1.45 * u * legs, L2 = 1.45 * u * legs; let kn, a2;
    if (o.hidden) { const Ls = (3.05 * u * legs - .3 * u) * .505; [kn, a2] = bend(hp, an, Ls, Ls, [x * (o.splay || .18), 0, 1]); J.knee[i] = kn; J.ankle[i] = a2; }
    else if (o.hock) { // beast leg: knee forward, hock back
      const hk = add(an, [0, .6 * u * legs, -.32 * u]);[kn] = bend(hp, hk, L1 * .92, L2 * .78, [x * .25, 0, 1]); J.knee[i] = kn; J.ankle[i] = an;
      set(k, o.legT ?? (o.legC ? 3 : st), () => limb(k, o.legC || skin, hp, kn, hk, [.3 * u * B, .3 * u * B, .18 * u * B, .17 * u * B, .12 * u * B])); set(k, st, () => flesh(k, o.shinC || skin, hk, an, [.13 * u * B, .1 * u * B]));
    } else {
      const Ls = (3.05 * u * legs - .3 * u) * .505;[kn, a2] = bend(hp, an, Ls, Ls, [x * (o.splay || .18), 0, 1]); J.knee[i] = kn; J.ankle[i] = a2;
      set(k, o.legT ?? (o.legC ? 3 : st), () => limb(k, o.legC || skin, hp, kn, a2, [.29 * u * B, .29 * u * B, .17 * u * B, .2 * u * B, .11 * u * B]));
      if (o.shinC) set(k, 3, () => flesh(k, o.shinC, lerp(kn, a2, .12), a2, [.18 * u * B, .2 * u * B, .14 * u * B, .11 * u * B]));
    }
    if (!o.hidden) foot(k, { ...o, B, F }, J.ankle[i], x);
  }
  for (const x of [-1, 1]) {
    const i = x > 0 ? 0 : 1, s = add(chest, [x * sh, -.04 * u, -.02 * u]), want = typeof o.hands?.[i] === 'function' ? o.hands[i](J) : o.hands?.[i] ? mul(o.hands[i], H) : [s[0] + x * .22 * u, s[1] - 1.95 * u * arms, s[2] + .18 * u];
    const [el, hd] = bend(s, want, 1.08 * u * arms, 1.05 * u * arms, o.elbow ? o.elbow[i] : [x * .6, -.2, -1]), aB = B * (o.armB || 1);
    J.shoulder[i] = s; J.elbow[i] = el; J.hand[i] = hd;
    const root = add(s, [-x * .2 * u * aB, -.06 * u, 0]), rad = [.19 * u * aB, .23 * u * aB, .135 * u * aB, .16 * u * aB, .08 * u * aB];
    if (o.hidden) continue;
    if (o.sleeve && !o.long) { set(k, o.sleeveT ?? 3, () => limb(k, o.sleeve, root, lerp(root, el, .5), el, [rad[0], rad[1] * 1.08, rad[1] * 1.02, rad[1] * .9, rad[2] * 1.1])); set(k, st, () => flesh(k, skin, el, hd, [rad[2], rad[3], rad[4] * 1.3, rad[4]])); }
    else set(k, o.sleeve ? o.sleeveT ?? 3 : st, () => limb(k, o.sleeve || skin, root, el, hd, rad));
    if (!o.noHands) set(k, st, () => hand(k, o.handC || skin, hd, o.grips?.[i] ? [0, -.3, 1] : unit(sub(hd, el)), u * (o.handS || 1) * (.7 + B * .3), o.claw, o.grips?.[i]));
  }
  return J;
}
// draw a head with its neck at the origin, about 1 ft tall before scaling
function headAt(k, J, s, f, t = 4, tilt = 0) { k.push(J.head[0], J.head[1] - .1 * J.u, J.head[2], 0, s * J.u, tilt); set(k, t, f); k.pop(); }
const eyeball = (k, x, y, z, r, iris, white, slit) => { if (k.lo) { if (iris) set(k, 6, () => k.ball(iris, r * .8, r * .8, r * .5, x, y, z + r * .3)); return; } set(k, 7, () => k.ball(white || iris, r, r, r * .8, x, y, z)); if (white) set(k, 7, () => k.ball(iris, r * (slit ? .25 : .55), r * (slit ? .8 : .55), r * .4, x * 1.03, y, z + r * .6)); };
const both = (f) => { for (const x of [-1, 1]) f(x); };
const spike = (k, col, p, d, r) => k.limb(col, p, add(p, d), r, .004, 5);
const fangs = (k, y, z, w, l, n, up, col = '#e8e0c4') => { if (k.lo) return; set(k, 0, () => { for (let i = 0; i < n; i++) { const q = i / (n - 1) - .5; k.cyl(col, up ? l * .28 : 0, up ? 0 : l * .28, l, q * w, y, z - Math.abs(q) * w * .5, 5); } }); };
// plain human-like skull and face: a base for the people-like
function skull(k, c, o = {}) {
  const w = o.w || 1, j = o.jaw || 1;
  k.loft(c, [[0, -.02, 0, .15 * w * j, .16], [0, .06, .07, .19 * w * j, .2], [0, .16, .06, .25 * w * j, .25], [0, .3, .03, .29 * w, .3], [0, .46, .01, .31 * w, .32], [0, .62, -.02, .32 * w, .34], [0, .76, -.05, .28 * w, .31], [0, .87, -.06, .17 * w, .2], [0, .92, -.06, .03, .04]], 16);
  if (k.lo || o.noNose) return; k.limb(c, [0, .5, .3], [0, .34, .38 + (o.nose || 0)], .03, .055);
}
const ears = (k, c, y, len, drop, r = .09) => both((x) => k.loft(c, [[x * .28, y - .04, 0, .03, r], [x * (.28 + len * .45), y + drop * .4, -.04, .025, r * 1.15], [x * (.28 + len), y + drop, -.1, .006, .012]], 8));

/* weapons and gear, placed at a hand */
const WOOD = '#6a4a2a', IRON = '#9aa0a4';
function spear(k, at, h, head = IRON) { set(k, 1, () => k.cyl(WOOD, .05, .045, h, at[0], Math.max(.05, at[1] - h * .55), at[2] + .04, 7)); const y = Math.max(.05, at[1] - h * .55) + h; set(k, 2, () => k.loft(head, [[at[0], y - .1, at[2] + .04, .06, .06], [at[0], y + .12, at[2] + .04, .14, .03], [at[0], y + .35, at[2] + .04, .1, .025], [at[0], y + .75, at[2] + .04, .004, .004]], 7)); }
function blade(k, at, L, curve = 0, tilt = .5, roll = 0) { k.push(at[0], at[1], at[2] + .05, 0, 1, tilt, roll); set(k, 2, () => k.loft('#b8bcc2', [[0, .18, 0, .09, .02], [0, L * .4, curve * .1, .08 + curve * .03, .018], [0, L * .75, curve * .28, .07 + curve * .08, .015], [0, L, curve * .55, .004, .004]], 6, { sq: 1.3 })); set(k, 2, () => k.box('#8a6a30', .4, .07, .1, 0, .12, 0)); set(k, 1, () => k.cyl('#3a2a1c', .045, .045, .32, 0, -.18, 0, 7)); k.pop(); }
function mace(k, at) { k.push(at[0], at[1], at[2] + .05, 0, 1, .7); set(k, 1, () => k.cyl(WOOD, .045, .05, 1.9, 0, -.4, 0, 7)); set(k, 2, () => { k.ball('#5a5c60', .17, .2, .17, 0, 1.55, 0); for (let i = 0; i < 6; i++) k.box('#5a5c60', .05, .32, .38, 0, 1.4, 0, 0, i * PI / 6); }); k.pop(); }
function club(k, at, L = 3, col = '#5e4228') { set(k, 1, () => flesh(k, col, add(at, [0, -.35, 0]), add(at, [.2, L * .72, L * .25]), [.08, .1, .17, .28, .24])); }
// a curved-necked, fork-footed rod of office
function wasStick(k, at) { set(k, 1, () => { k.cyl('#4a3424', .045, .045, 4.2, at[0], .25, at[2] + .05, 7); both((x) => k.limb('#4a3424', [at[0], .3, at[2] + .05], [at[0] + x * .17, .02, at[2] + .05], .04, .025)); k.limb('#4a3424', [at[0], 4.4, at[2] + .05], [at[0], 4.75, at[2] + .2], .06, .07); k.limb('#4a3424', [at[0], 4.75, at[2] + .2], [at[0], 4.58, at[2] + .62], .07, .035); both((x) => k.box('#4a3424', .06, .22, .06, at[0] + x * .07, 4.76, at[2] + .13)); }); }
function shield(k, at, r, col = '#7a4b2a', boss = IRON, turn = -.2) { k.push(at[0] - .06, at[1] + .12, at[2] + .2, turn, 1); set(k, 1, () => k.loft(col, [[0, 0, -.03, r * .98, r * .98], [0, 0, .04, r, r], [0, 0, .1, r * .72, r * .72], [0, 0, .15, r * .3, r * .3]], 18, { axis: 'z' })); set(k, 2, () => { k.ring('#8a6a30', r * .96, .05, 0, 0, .04, 0, 0, 18); k.ball(boss, r * .22, r * .22, .14, 0, 0, .15); }); k.pop(); }
const staff = (k, at, h, top) => { set(k, 1, () => k.cyl(WOOD, .055, .045, h, at[0], .05, at[2] + .04, 7)); top && top(at[0], h + .1, at[2] + .04); };
/* clothes */
const around = (J, t) => { const R = J.rings, p = lerp(J.hip, J.chest, t); let q = 1; while (q < R.length - 2 && (R[q][1] < p[1])) q++; return { p, rx: R[q][3], rz: R[q][4] }; };
function belt(k, J, t, col = '#4a3424', grow = 1.1, h = .17) { const a = around(J, t); set(k, 1, () => k.loft(col, [[a.p[0], a.p[1] - h / 2, a.p[2], a.rx * grow, a.rz * grow], [a.p[0], a.p[1] + h / 2, a.p[2], a.rx * grow, a.rz * grow]], 16, { open: 1 })); return a; }
function skirt(k, J, col, hem, flare = 1.25, top = .18, t = 3, folds = .07) { const a = around(J, top); set(k, t, () => k.loft(col, [[0, hem, a.p[2] * .5, a.rx * flare * 1.18, a.rz * flare * 1.2, folds], [0, (hem + a.p[1]) / 2, a.p[2] * .8, a.rx * (1 + flare) * .57, a.rz * (1 + flare) * .6, folds * .7], [0, a.p[1], a.p[2], a.rx * 1.08, a.rz * 1.08, .01]], 22, { n: 9, open: 1 })); }
function tunic(k, J, col, hem, t = 3, grow = 1.09) { set(k, t, () => k.loft(col, J.rings.slice(1, 7).map((r) => [r[0], r[1], r[2], r[3] * grow, r[4] * grow]), 18, { sq: .9, open: 1 })); skirt(k, J, col, hem, 1.22, .15, t); }
function plate(k, J, col, t = 2, grow = 1.12) { set(k, t, () => k.loft(col, J.rings.slice(2, 7).map((r) => [r[0], r[1], r[2], r[3] * grow, r[4] * grow]), 18, { sq: .88, open: 1 })); }
function scales(k, J, col, from = .12, to = .98, rows = 8, n = 18) { if (k.lo) return; set(k, 2, () => { for (let i = 0; i < rows; i++) { const a = around(J, from + (to - from) * i / (rows - 1)); for (let j = 0; j < n; j++) { const q = (j + (i % 2) / 2) / n * TAU, s = Math.sin(q), c = Math.cos(q); const w = a.rx * TAU / n * .72; k.box(j % 3 ? col : mix(col, '#e0a060', .18), w, w, .05, a.p[0] + s * a.rx * 1.15, a.p[1] - w / 2, a.p[2] + c * a.rz * 1.15, 0, q, PI / 4); } } }); }
function strips(k, J, col, hem, n = 14) { const a = around(J, .06), L = a.p[1] - hem; set(k, 1, () => { for (let i = 0; i < n; i++) { const q = i / n * TAU; k.box(col, a.rx * .34, L, .05, a.p[0] + Math.sin(q) * a.rx * 1.2, hem, a.p[2] + Math.cos(q) * a.rz * 1.25, -.1, q); } }); }
function cloak(k, J, col, hem = .5) { const c = J.chest, B = J.B, u = J.u; set(k, 3, () => k.loft(col, [[0, hem, c[2] - .75 * u * B, .8 * u * B, .14, .13], [0, (hem + c[1]) * .52, c[2] - .66 * u * B, .72 * u * B, .11, .09], [0, c[1] - .3 * u, c[2] - .5 * u * B, .72 * u * B, .1, .03], [0, c[1] + .2 * u, c[2] - .24 * u, .55 * u * B, .14, 0]], 18, { n: 8 })); }
function harness(k, J, col, gear = 1) { const c = around(J, .85), h = around(J, .12); set(k, 1, () => { both((x) => { k.limb(col, [x * c.rx * .72, c.p[1] + .1, c.p[2] + c.rz * .9], [0, around(J, .5).p[1], around(J, .5).p[2] + around(J, .5).rz * 1.04], .06, .06); k.limb(col, [0, around(J, .5).p[1], around(J, .5).p[2] + around(J, .5).rz * 1.04], [-x * h.rx * .8, h.p[1], h.p[2] + h.rz * .8], .06, .06); }); }); belt(k, J, .12, col, 1.12, .2); if (!k.lo) for (let i = 0; i < 3 * gear; i++) { const q = -1.1 + i * 1.1; set(k, 1, () => k.box(mix(col, '#c0a070', .3), .2, .26, .14, Math.sin(q) * h.rx * 1.25, h.p[1] - .34, h.p[2] + Math.cos(q) * h.rz * 1.25, 0, q)); } }
function robe(k, J, col, trim, hem = .03) { const c = J.chest, u = J.u, B = J.B; set(k, 3, () => { k.loft(col, [[0, hem, 0, .9 * u * B, .76 * u * B, .1], [0, J.hipY * .3, 0, .72 * u * B, .6 * u * B, .08], [0, J.hipY * .72, J.hip[2], .57 * u * B, .44 * u * B, .045], ...J.rings.slice(1, 7).map((r, i) => [r[0], r[1], r[2], r[3] * 1.14, r[4] * 1.18, i < 2 ? .02 : 0])], 26, { n: 9 }); if (trim) { const w = around(J, .2); k.loft(trim, [[0, w.p[1] - .1, w.p[2], w.rx * 1.2, w.rz * 1.24], [0, w.p[1] + .1, w.p[2], w.rx * 1.2, w.rz * 1.24]], 18, { open: 1 }); if (!k.lo) k.limb(trim, [0, w.p[1], w.p[2] + w.rz * 1.24], [0, .1, .8 * u * B], .08, .1); } }); }
function spots(k, J, col, n, size, seed = 1, front = false) { if (k.lo) n = n / 3 | 0; let s = seed * 9301; const R = () => (s = (s * 9301 + 49297) % 233280) / 233280; set(k, 4, () => { for (let i = 0; i < n; i++) { const t = .05 + R() * .9, a = around(J, t), q = front ? (R() - .5) * 1.6 : R() * TAU, r = size * (.5 + R()); k.ball(col, r, r * 1.2, r * .5, a.p[0] + Math.sin(q) * a.rx * .93, a.p[1], a.p[2] + Math.cos(q) * a.rz * .93, 0, 0, q); } }); }
function limbSpots(k, J, col, n, size) { if (k.lo) return; set(k, 4, () => { const segs = [[J.shoulder[0], J.elbow[0]], [J.shoulder[1], J.elbow[1]], [J.elbow[0], J.hand[0]], [J.elbow[1], J.hand[1]], [J.hip, J.knee[0]], [J.hip, J.knee[1]]]; segs.forEach(([a, b], s) => { for (let i = 0; i < n; i++) { const p = lerp(a, b, .25 + i * .6 / n), q = (s * 2.1 + i * 2.4); k.ball(col, size, size * 1.3, size, p[0] + Math.sin(q) * size * 2.4, p[1], p[2] + Math.cos(q) * size * 2.4); } }); }); }
function tail(k, col, from, pts, radii) { let a = from; pts.forEach((p, i) => { const b = add(from, p); flesh(k, col, a, b, [radii[i], radii[i + 1]]); a = b; }); }

/* ---- the kinds ---- */
const SKIN = ['#b98a62', '#a5754e', '#8f6242', '#c49a74'], HAIR = ['#181210', '#2a1c12', '#3a2416'], CLOTH = ['#6b4a2e', '#4a5560', '#7a3b2e', '#50603a', '#8a7a58', '#3f3a4c'];
// Tall, hairless, rust-brown, with eyes that are wholly black. True varumani stand straight, wear ring mail and carry
// well-forged weapons; lesser ones are stooped and long-armed, mostly unarmoured, with clubs, mattocks and maces
function varumani(k, c) {
  const skin = c.col(c.pick(['#64341f', '#572c1c', '#6e3a20', '#4e2a1c'])), role = c.role, tun = c.pick(['#c8b48a', '#8a3a2a', '#3f4a5c', '#6a5a3a', '#d8ccb0']), robed = role === 'robe';
  const lesser = !robed && !c.lead && role !== 'war' && c.R() < .45, armed = robed ? null : lesser ? c.pick(['club', 'mattock', 'mace', null]) : c.pick(['sword', 'halberd', 'trident', 'staff', null]);
  const J = body(k, { H: lesser ? 9.1 : 9, B: lesser ? 1.45 : 1.34, skin, muscle: true, stance: .5, lean: lesser ? .28 : 0, squat: lesser ? .12 : 0, arms: lesser ? 1.2 : 1, jut: lesser ? .16 : 0, legC: robed ? tun : undefined, sleeve: robed ? tun : undefined, long: robed, feet: 'bare', hands: [armed || robed ? [.2, lesser ? .36 : robed ? .5 : .45, .12] : null, null], grips: [!!armed || robed, false] });
  if (robed) { robe(k, J, tun, '#d0a850', .1); staff(k, J.hand[0], 9.4, (x, y, z) => set(k, 2, () => k.ring('#c9a040', .3, .06, x, y + .2, z, 0))); }
  else if (lesser) { skirt(k, J, c.pick(['#4a3424', '#5a4632', '#6a5a3a']), J.hipY * .62, 1.15, .1, 3, .16); belt(k, J, .12, '#2e2016', 1.18, .3); if (c.R() < .35) shield(k, J.hand[1], 1.7, '#5a3a22'); }
  else {
    const mail = role === 'war' || c.lead || c.R() < .55;
    if (mail) { plate(k, J, '#6a6c72', 2, 1.1); scales(k, J, '#8a8e94', .2, .95, 8, 20); skirt(k, J, '#5a5c62', J.hipY * .68, 1.2, .1, 2); strips(k, J, '#4a3424', J.hipY * .66, 14); if (c.lead || c.R() < .5) both((x) => set(k, 2, () => { k.ball('#8a6a34', .42, .28, .46, x * (J.sh + .06), J.chest[1], J.chest[2]); k.ball('#8a6a34', .33, .2, .37, x * (J.sh + .24), J.chest[1] - .24, J.chest[2], 1, 0, 0, -x * .4); })); }
    else { c.R() < .5 ? tunic(k, J, tun, J.hipY * .66) : skirt(k, J, tun, J.hipY * .62, 1.25, .16); harness(k, J, '#4a3424', 1); }
    belt(k, J, .12, '#2e2016', 1.2, .28); set(k, 2, () => k.box('#c9a040', .46, .36, .08, 0, around(J, .12).p[1] - .18, around(J, .12).p[2] + around(J, .12).rz * 1.2));
    both((x) => { const i = x > 0 ? 0 : 1; set(k, 2, () => flesh(k, '#8a6a34', lerp(J.elbow[i], J.hand[i], .35), lerp(J.elbow[i], J.hand[i], .82), [.3, .22])); });
  }
  if (c.lead) cloak(k, J, '#6a1f1a', .8);
  const h = J.hand[0];
  if (armed === 'sword') blade(k, h, 5, .15);
  if (armed === 'staff') { set(k, 1, () => k.cyl(WOOD, .09, .09, 9, h[0], .1, h[2] + .05, 8)); set(k, 2, () => { for (const y of [.1, 8.7]) k.cyl('#5a5c60', .14, .14, .5, h[0], y, h[2] + .05, 8); }); }
  if (armed === 'halberd' || armed === 'trident') { set(k, 1, () => k.cyl(WOOD, .09, .08, 9.4, h[0], .1, h[2] + .05, 8)); set(k, 2, () => { if (armed === 'trident') { k.box(IRON, 1, .12, .1, h[0], 9.4, h[2] + .05); for (const x of [-.45, 0, .45]) k.limb(IRON, [h[0] + x, 9.45, h[2] + .05], [h[0] + x, 10.4 + (x ? 0 : .25), h[2] + .05], .07, .006); } else { k.limb(IRON, [h[0], 9.4, h[2] + .05], [h[0], 10.7, h[2] + .05], .1, .006); k.loft(IRON, [[h[0], 8.6, h[2] + .1, .05, .08], [h[0], 8.9, h[2] + .55, .03, .55], [h[0], 9.5, h[2] + .5, .02, .45], [h[0], 9.7, h[2] + .15, .03, .08]], 8); k.limb(IRON, [h[0], 9.1, h[2]], [h[0], 9.25, h[2] - .55], .1, .008); } }); }
  if (armed === 'club') club(k, h, 3.8);
  if (armed === 'mace') { k.push(h[0], h[1], h[2] + .05, 0, 1.5, .6); set(k, 1, () => k.cyl(WOOD, .07, .08, 1.9, 0, -.4, 0, 7)); set(k, 2, () => k.ball('#5a5c60', .26, .3, .26, 0, 1.6, 0)); k.pop(); }
  if (armed === 'mattock') { set(k, 1, () => k.cyl(WOOD, .09, .09, 5, h[0], h[1] - 2.2, h[2] + .05, 8)); set(k, 2, () => both((x) => k.limb('#5a5c60', [h[0], h[1] + 2.7, h[2] + .05], [h[0] + x * 1.1, h[1] + (x > 0 ? 2.3 : 2.5), h[2] + .05], .17, x > 0 ? .02 : .12))); }
  headAt(k, J, .97, () => { skull(k, skin, { w: 1.02, jaw: lesser ? 1.45 : 1.22, nose: .02 }); k.box(mix(skin, '#000', .15), lesser ? .6 : .52, lesser ? .15 : .09, lesser ? .2 : .14, 0, lesser ? .49 : .5, .24); both((x) => { eyeball(k, x * .12, .45, .29, .06, '#050404'); }); ears(k, skin, .44, .16, .08); if (!k.lo) { k.box(mix(skin, '#000', .45), .24, .035, .05, 0, .2, .3); if (c.lead) set(k, 2, () => k.ring('#c9a040', .34, .03, 0, .68, -.02)); } });
}
// their brutish cousins: stooped like great apes, knuckles near the ground, nothing in their hands
function bestial(k, c) {
  const skin = c.col(c.pick(['#6e4430', '#5e3a2a', '#7a5038'])), J = body(k, { H: 9, B: 1.5, skin, muscle: true, lean: .72, squat: .5, legs: .86, arms: 1.45, stance: .58, splay: .45, hump: 1.4, jut: .3, sh: .86, armB: 1.2, handS: 1.6, feet: 'bare', claw: '#2a1c14', hands: [(j) => [j.sh + .7, 1.1, j.chest[2] + .5], (j) => [-j.sh - .7, 1.1, j.chest[2] + .5]], elbow: [[1, 0, -.4], [-1, 0, -.4]] });
  set(k, 3, () => skirt(k, J, '#3f3226', J.hipY * .55, 1.1, .05, 3, .14));
  if (!k.lo) set(k, 8, () => { for (let i = 0; i < 16; i++) { const a = around(J, .5 + (i % 4) * .15), q = PI + (i / 16 - .5) * 2.4, p = [Math.sin(q) * a.rx, a.p[1] + (i % 3) * .1, a.p[2] + Math.cos(q) * a.rz]; k.limb(mix(skin, '#000', .5), p, add(p, [Math.sin(q) * .2, -.45, Math.cos(q) * .35]), .08, .008); } });
  headAt(k, J, .9, () => { skull(k, skin, { w: 1.08, jaw: 1.5, noNose: true }); k.ball(skin, .2, .13, .14, 0, .28, .32); k.box(mix(skin, '#000', .2), .6, .13, .2, 0, .47, .24); both((x) => { eyeball(k, x * .11, .42, .31, .045, '#0a0504'); if (!k.lo) k.ball('#120804', .03, .025, .03, x * .06, .29, .45); }); ears(k, skin, .42, .22, .1); k.box('#2a0e08', .34, .07, .06, 0, .13, .3); fangs(k, .11, .33, .3, .11, 4, 1); }, 4, -.1);
}
function ogre(k, c) {
  const giant = /giant/.test(c.n), skin = c.col(giant && /frost/.test(c.n) ? '#a8bcd0' : c.pick(['#9a8460', '#8a7452', '#a88a68'])), H = giant ? 12 : 9;
  const J = body(k, { H, B: 1.55, skin, muscle: true, waist: 1.35, lean: .12, stance: .55, feet: 'bare', hands: [[.2, .42, .12], null], grips: [true, false] });
  skirt(k, J, '#5a4228', J.hipY * .55, 1.25, .2, 3, .14); belt(k, J, .2, '#2e2016', 1.18, .3); harness(k, J, '#3f2c1c', 0); if (/frost/.test(c.n)) cloak(k, J, '#d8d4c8', 1);
  club(k, J.hand[0], H * .4);
  headAt(k, J, .86, () => { skull(k, skin, { w: 1.1, jaw: 1.4, nose: .03 }); k.box(mix(skin, '#000', .15), .55, .1, .15, 0, .5, .25); both((x) => eyeball(k, x * .12, .45, .3, .05, '#3a2008', '#d8c890')); ears(k, skin, .42, .22, .1); fangs(k, .14, .3, .26, .15, 2, 1); if (giant) set(k, 8, () => k.loft('#d8d8d0', [[0, -.3, .2, .08, .06], [0, -.02, .24, .24, .14], [0, .16, .18, .3, .2]], 10, { fold: .08, n: 9 })); });
}
// bipedal salamanders: coal-black, pebbled and wet, flecked orange or yellow
function salamanderHead(k, skin, fleck, eye, seed) {
  set(k, 9, () => { k.loft(skin, [[0, .2, -.28, .24, .2], [0, .25, -.02, .42, .24], [0, .24, .3, .43, .2], [0, .21, .62, .33, .15], [0, .2, .84, .19, .1], [0, .2, .9, .06, .04]], 14, { axis: 'z' }); k.loft(mix(skin, fleck, .12), [[0, .05, -.1, .32, .11], [0, .06, .3, .37, .09], [0, .09, .66, .26, .06], [0, .11, .84, .1, .03]], 12, { axis: 'z' }); });
  if (!k.lo) k.loft('#5a1a12', [[-.4, .13, .28, .012, .02], [-.3, .13, .62, .014, .025], [0, .14, .88, .016, .03], [.3, .13, .62, .014, .025], [.4, .13, .28, .012, .02]], 5);
  both((x) => { set(k, 6, () => k.ball(eye, .07, .075, .07, x * .3, .4, .36)); if (!k.lo) { k.ball('#08060a', .018, .07, .045, x * .355, .4, .385); k.box('#08060a', .03, .09, .02, x * .41, .25, -.02); } }); fangs(k, .075, .82, .34, .07, 6);
  if (!k.lo) set(k, 4, () => { for (let i = 0; i < 9; i++) { const q = i * 2.4 + seed; k.ball(fleck, .045, .025, .065, Math.sin(q) * .25, .43 - Math.abs(Math.sin(q)) * .09, -.15 + i * .1); } });
}
const slick = (c) => ({ skin: c.col(c.pick(['#16151a', '#1c1a1e', '#14161a'])), fleck: c.pick(['#e8701a', '#f0b020', '#d85a14']) });
function heqeti(k, c) {
  const { skin, fleck } = slick(c), builder = /builder/.test(c.n), chosen = /chosen/.test(c.n), role = c.role === 'robe' || /weaver|old|tongue/.test(c.n) ? 'robe' : c.pick(['spear', 'spear', null]);
  const J = body(k, { H: builder ? 6 : 6.3, B: builder ? 1.05 : .92, skin, skinT: 9, torso: 1.2, legs: builder ? .9 : .72, arms: 1.14, squat: builder ? .1 : .4, lean: builder ? .1 : .22, splay: builder ? .2 : .6, stance: builder ? .4 : .6, feet: 'web', sh: .58, neckR: 1.5, handS: 1.25, hands: [role ? [.2, .42, .14] : null, null], grips: [!!role, false] });
  if (chosen || !builder) set(k, 9, () => k.loft(chosen ? '#e8e2d0' : mix(skin, '#c8a878', .35), J.rings.slice(1, 8).map((r) => [0, r[1], r[2] + r[4] * .3, r[3] * .78, r[4] * .8]), 14));
  tail(k, skin, J.hip, [[0, -.6, -.75], [.15, -1.1, -1.3]], [.26, .15, .03]);
  spots(k, J, fleck, 34, .075, c.seed + 2); limbSpots(k, J, fleck, 3, .055);
  if (role === 'robe') { skirt(k, J, c.pick(['#5a1a14', '#3a2a4a', '#8a5a18']), J.hipY * .3, 1.3, .12); harness(k, J, '#7a6a48', 0); staff(k, J.hand[0], 6.4, (x, y, z) => set(k, 0, () => k.ball('#8a9a78', .26, .26, .26, x, y + .1, z))); }
  else {
    const kit = c.pick(['spear', 'spear', 'javelins', 'club']); harness(k, J, '#5a4a30', 1);
    if (builder) { plate(k, J, '#6a4a2a', 1, 1.14); strips(k, J, '#4a3020', J.hipY * .55, 10); }
    if (role) kit === 'club' ? club(k, J.hand[0], 2.4, '#6a5a40') : spear(k, J.hand[0], 7, kit === 'spear' ? '#8a8478' : '#b8bcc2');
    if (role && kit === 'club' && !k.lo) set(k, 0, () => { for (let i = 0; i < 9; i++) { const a = i * 2.3, y = J.hand[0][1] + .6 + i * .1; k.cyl('#2a2628', .07, .004, .24, J.hand[0][0] + .1 + Math.cos(a) * .2, y, J.hand[0][2] + .3 + Math.sin(a) * .2, 4, Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4); } });
    if (kit === 'javelins') for (let i = -1; i < 2; i++) { const a = [i * .2 - .5, J.hip[1] + .2, J.chest[2] - .75], b = [i * .3 + .5, J.chest[1] + 1.6, J.chest[2] - .9]; set(k, 1, () => k.limb(WOOD, a, b, .035, .03, 5)); set(k, 2, () => k.limb('#8a8e94', b, add(b, mul(unit(sub(b, a)), .5)), .08, .004, 5)); }
  }
  if (!k.lo) set(k, 9, () => { both((x) => { const i = x > 0 ? 0 : 1, h = J.hand[i], f = unit(sub(h, J.elbow[i])); for (let j = -1.5; j <= 1.5; j++) k.ball(mix(skin, '#c8a878', .45), .055, .055, .055, h[0] + j * .08, h[1] + f[1] * .3, h[2] + f[2] * .3); }); k.ball(mix(skin, '#c8a878', .45), .3, .22, .24, 0, J.head[1] - .18, J.head[2] + .2); });
  headAt(k, J, 1.05, () => salamanderHead(k, skin, fleck, c.pick(['#e8c020', '#ff8a18', '#e8e040']), c.seed));
}
// the most salamander-like: bowed legs, barely upright, a huge toothed maw
function hopper(k, c) {
  const { skin, fleck } = slick(c), arm = c.pick(['spear', null, null]);
  const J = body(k, { H: 6.2, B: 1.14, skin, skinT: 9, torso: 1.18, legs: .86, arms: 1.25, squat: .92, lean: .95, splay: 1.1, stance: .82, feet: 'web', sh: .66, neckR: 1.9, handS: 1.45, hands: [arm ? (j) => [j.sh + .55, 2.2, j.chest[2] + .7] : (j) => [j.sh + .2, .35, j.chest[2] + .6], (j) => [-j.sh - .2, .35, j.chest[2] + .6]], grips: [!!arm, false] });
  set(k, 9, () => k.loft(mix(skin, '#d0a870', .4), J.rings.slice(1, 8).map((r) => [0, r[1] - r[4] * .25, r[2] + r[4] * .28, r[3] * .8, r[4] * .72]), 14));
  tail(k, skin, J.hip, [[0, -.5, -.85], [.3, -.75, -1.6]], [.32, .18, .04]); spots(k, J, fleck, 46, .09, c.seed + 5); limbSpots(k, J, fleck, 4, .07); harness(k, J, '#5a4a30', 0); if (arm) spear(k, J.hand[0], 5.8, '#8a8478');
  headAt(k, J, 1.28, () => salamanderHead(k, skin, fleck, '#f0a818', c.seed), 4, .05);
}
// its dead: an amphibian skeleton, thigh bones huge, a coloured light in the sockets
function hopdead(k, c) {
  const bone = c.col('#cfc4a4'), eye = c.pick(['#3a8aff', '#ff3a20', '#38d868', '#b048f0']), J = body(k, { H: 5.8, B: .34, skin: bone, skinT: 0, torso: 1.1, legs: .95, arms: 1.2, squat: .78, lean: .7, splay: 1, stance: .7, feet: 'web', sh: 1.1, noHands: false, handS: 2.2, torsoC: '#1a1612', torsoT: 0, hands: [[.26, .34, .2], [-.26, .34, .2]], muscle: false });
  set(k, 0, () => { for (let i = 0; i < (k.lo ? 3 : 6); i++) { const a = around(J, .25 + i * (k.lo ? .27 : .13)); k.ring(bone, .4 - i * .012, .045, 0, a.p[1], a.p[2], PI / 2, 0, 14); } if (!k.lo) for (let i = 0; i < 9; i++) { const a = around(J, i / 8); k.ball(bone, .09, .09, .09, 0, a.p[1], a.p[2] - .2); } [J.knee, J.elbow].flat().forEach((p) => k.ball(bone, .14, .14, .14, ...p)); });
  headAt(k, J, 1.15, () => { k.loft(bone, [[0, .2, -.25, .22, .18], [0, .27, .05, .4, .2], [0, .25, .4, .36, .13], [0, .22, .75, .2, .07], [0, .22, .86, .05, .03]], 12, { axis: 'z' }); k.loft(bone, [[-.34, .02, .15, .03, .03], [-.22, -.04, .55, .035, .035], [0, -.05, .76, .04, .04], [.22, -.04, .55, .035, .035], [.34, .02, .15, .03, .03]], 6); both((x) => { k.ball('#0a0806', .12, .09, .12, x * .2, .39, .22); set(k, 6, () => k.ball(eye, .065, .065, .065, x * .22, .42, .29)); }); fangs(k, .1, .7, .36, .12, 7); }, 0);
}
function frog(k, c) { // a giant frog, squatting
  const col = c.col(c.pick(['#4f6a32', '#6a6a30', '#3f5a40'])), pale = mix(col, '#e8d8a0', .55);
  set(k, 9, () => { k.loft(col, [[0, .55, -1.5, .25, .2], [0, .85, -1.1, .75, .55], [0, 1.2, -.3, .95, .72], [0, 1.45, .45, .85, .6], [0, 1.55, 1, .72, .42], [0, 1.5, 1.5, .48, .24], [0, 1.45, 1.72, .1, .06]], 18, { axis: 'z' }); k.loft(pale, [[0, .45, -.9, .5, .25], [0, .62, 0, .78, .4], [0, 1, .8, .68, .34], [0, 1.22, 1.4, .42, .15]], 12, { axis: 'z' });
    both((x) => { flesh(k, col, [x * .6, 1, -.9], [x * 1.55, .95, -.1], [.3, .42, .2]); flesh(k, col, [x * 1.55, .95, -.1], [x * 1.25, .25, -1.25], [.2, .18, .11]); flesh(k, col, [x * .62, 1.05, .75], [x * 1.05, .7, .9], [.22, .17]); flesh(k, col, [x * 1.05, .7, .9], [x * .98, .1, 1.35], [.17, .09]); for (const [bx, bz, s] of [[.98, 1.35, 1], [1.25, -1.25, 1.5]]) for (let i = -1; i < 2; i++) { const tip = [x * (bx + i * .28 * s), .05, bz + .45 * s]; k.limb(col, [x * bx, .12, bz], tip, .07, .035); k.ball(col, .07, .05, .07, ...tip); } k.ball(col, .26, .26, .26, x * .46, 1.98, .95); set(k, 7, () => k.ball('#e0c838', .2, .2, .15, x * .5, 2.02, 1.09)); k.ball('#100c08', .15, .05, .06, x * .52, 2.02, 1.23); }); });
  if (!k.lo) { k.loft('#3a140e', [[-.66, 1.38, 1.05, .02, .02], [-.4, 1.36, 1.55, .025, .025], [0, 1.37, 1.74, .025, .025], [.4, 1.36, 1.55, .025, .025], [.66, 1.38, 1.05, .02, .02]], 6); for (let i = 0; i < 14; i++) { const q = i * 2.4; k.ball(mix(col, '#101008', .5), .12, .06, .14, Math.sin(q) * .62, 1.85 - Math.abs(Math.sin(q)) * .28, -.7 + i * .12); } }
}
// yellowish, long-armed, bandy-legged, black-haired; bright waistcoats, baggy breeches, good boots
function goblin(k, c) {
  const big = /bugbear|hobgoblin/.test(c.n), skin = c.col(c.pick(['#b4983c', '#a89038', '#c0a44a', '#9a8a34'])), vest = c.pick(['#9a2a22', '#2a5a8a', '#6a2a6a', '#2a6a42', '#c8781c']), pants = c.pick(['#5a4a34', '#3a3a44', '#6a5a3a']), hair = '#141010', chef = /chef|cook/.test(c.n), slave = /slave|prisoner/.test(c.n), war = c.role === 'war', arm = slave ? null : chef ? 'cleaver' : war ? 'spear' : c.pick(['sword', 'club', null, null]);
  const J = body(k, { H: big ? 6 : 4.1, B: 1.02, skin, legs: .8, torso: 1.1, arms: 1.24, squat: .24, lean: .16, splay: .9, stance: .48, sh: .66, neckR: 1.1, handS: 1.2, legC: pants, shinC: undefined, feet: slave ? 'bare' : 'boot', boot: '#4a2e1a', hands: [arm ? [.22, .46, .14] : null, null], grips: [!!arm, false] });
  if (!slave) { both((x) => set(k, 3, () => { const i = x > 0 ? 0 : 1; flesh(k, pants, J.knee[i], add(J.hip, [x * .24, -.12, 0]), [.14, .27, .26]); })); }
  else both((x) => set(k, 4, () => flesh(k, skin, J.knee[x > 0 ? 0 : 1], J.ankle[x > 0 ? 0 : 1], [.11, .1])));
  if (war) { plate(k, J, '#6e6a58', 2, 1.1); strips(k, J, '#4a3424', J.hipY * .7, 10); }
  else if (slave) skirt(k, J, '#6a5a44', J.hipY * .66, 1.2, .1, 3, .12);
  else { plate(k, J, vest, 3, 1.1); if (!k.lo) { const a = around(J, .65); k.limb(mix(vest, '#f0d060', .7), [0, around(J, .9).p[1], around(J, .9).p[2] + around(J, .9).rz * 1.12], [0, around(J, .3).p[1], around(J, .3).p[2] + around(J, .3).rz * 1.14], .025, .025); } if (chef) skirt(k, J, '#d8d2c0', J.hipY * .5, 1.15, .2); }
  belt(k, J, .14, '#2e2016', 1.16, .14);
  if (!k.lo) { const a = around(J, .1); set(k, 1, () => { k.ball('#6a4a2a', .17, .2, .11, -a.rx * 1.05, a.p[1] - .22, a.p[2] + a.rz * .8, 1); k.ball('#4a3020', .18, .06, .12, -a.rx * 1.05, a.p[1] - .08, a.p[2] + a.rz * .8, 1); k.limb('#2e2016', [a.rx * .9, around(J, .95).p[1], around(J, .95).p[2] + around(J, .95).rz], [-a.rx * .8, a.p[1], a.p[2] + a.rz * 1.15], .04, .04); }); set(k, 2, () => k.box('#b08a3c', .14, .14, .05, 0, a.p[1] - .02, a.p[2] + a.rz * 1.2)); both((x) => { const i = x > 0 ? 0 : 1; set(k, 1, () => k.limb('#3a2414', lerp(J.elbow[i], J.hand[i], .6), lerp(J.elbow[i], J.hand[i], .86), .1, .09)); }); }
  if (arm === 'spear') { spear(k, J.hand[0], 5.2); shield(k, J.hand[1], .8); } if (arm === 'sword') blade(k, J.hand[0], 1.7, .5); if (arm === 'club') club(k, J.hand[0], 1.6); if (arm === 'cleaver') set(k, 2, () => k.box('#a8acb2', .05, .55, .8, J.hand[0][0], J.hand[0][1], J.hand[0][2] + .3));
  headAt(k, J, big ? 1.1 : 1.28, () => { skull(k, skin, { w: 1.08, jaw: .92, nose: .08 }); both((x) => { eyeball(k, x * .125, .46, .29, .075, '#181004', '#ffd83a'); if (!k.lo) k.box(mix(skin, '#000', .35), .2, .045, .07, x * .13, .55, .3, 0, 0, x * .3); }); ears(k, skin, .46, big ? .35 : .55, .2); if (!k.lo) { for (let i = 0; i < 6; i++) { const a = i * 2.4 + c.seed; k.ball(mix(skin, '#5a3a10', .4), .022, .022, .022, Math.sin(a) * .2, .2 + (i % 4) * .13, .28 + Math.cos(a) * .03); } set(k, 8, () => both((x) => k.limb(hair, [x * .26, .42, .12], [x * .36, .1, .16], .055, .012))); } k.box('#3a1c10', .26, .035, .05, 0, .2, .3); fangs(k, .2, .31, .18, .05, 4);
    const cap = !war && !slave && !chef && c.R() < .45; set(k, 8, () => k.loft(hair, [[0, .3, -.2, .28, .14], [0, .56, -.14, .36, .27], [0, .76, -.08, .33, .32], [0, .92, -.06, .2, .22], [0, .97, -.06, .03, .04]], 14, { fold: .05, n: 11 }));
    if (cap) set(k, 3, () => { const col = c.pick(['#9a2a22', '#2a5a8a', '#2a6a42', '#c8a03a']); k.cyl(col, .34, .05, .8, 0, .74, -.07, 14, -.18); k.ring('#d8b040', .33, .035, 0, .77, -.07, PI / 2 - .18, 0, 14); });
    if (chef) set(k, 3, () => k.loft('#e8e2d0', [[0, .74, -.05, .3, .3], [0, 1.1, -.06, .38, .36], [0, 1.26, -.06, .26, .25], [0, 1.3, -.06, .03, .03]], 14, { fold: .08, n: 9 }));
    if (war) set(k, 2, () => k.loft('#6e6a58', [[0, .62, -.04, .37, .39], [0, .82, -.05, .35, .37], [0, 1, -.06, .2, .22], [0, 1.14, -.06, .02, .02]], 14)); });
}
/* The beastmen: human bodies, animal heads (goat, boar or dog), drilled soldiers in ring mail */
function beastHead(k, kind, fur, c) {
  const snout = mix(fur, '#c89a88', .35);
  set(k, 8, () => {
    k.loft(fur, [[0, .1, -.12, .2, .22], [0, .38, -.06, .3, .32], [0, .6, -.06, .3, .32], [0, .8, -.1, .2, .22], [0, .86, -.1, .03, .04]], 14);
    if (kind === 'goat' || kind === 'bull') { const b = kind === 'bull'; k.loft(fur, [[0, .42, .1, .25, .25], [0, .3, .4, b ? .2 : .15, b ? .2 : .16], [0, .2, .62, b ? .2 : .12, b ? .16 : .12], [0, .18, .7, .07, .06]], 12, { axis: 'z' }); }
    else if (kind === 'boar') k.loft(fur, [[0, .42, .1, .27, .27], [0, .32, .38, .19, .18], [0, .3, .62, .14, .13], [0, .3, .68, .14, .14]], 12, { axis: 'z' });
    else k.loft(fur, [[0, .46, .1, .24, .22], [0, .36, .4, .14, .14], [0, .33, .68, .1, .1], [0, .33, .74, .05, .05]], 12, { axis: 'z' });
  });
  both((x) => {
    eyeball(k, x * .17, .5, .24, .055, '#120a04', kind === 'goat' ? '#d8b040' : '#8a5a20');
    if (kind === 'goat') { set(k, 0, () => { const P = [[.13, .72, .04], [.27, 1.02, -.1], [.45, 1.12, -.3], [.55, .98, -.48], [.54, .76, -.48]]; for (let i = 0; i < 4; i++) k.limb('#bcae88', [P[i][0] * x, P[i][1], P[i][2]], [P[i + 1][0] * x, P[i + 1][1], P[i + 1][2]], .1 - i * .022, .08 - i * .022, 7); }); set(k, 8, () => k.limb(fur, [x * .27, .52, -.08], [x * .55, .42, -.1], .08, .025)); }
    else if (kind === 'bull') { set(k, 0, () => { k.limb('#cabc96', [x * .24, .72, -.04], [x * .62, .78, -.04], .12, .08, 8); k.limb('#cabc96', [x * .62, .78, -.04], [x * .7, 1.16, .08], .08, .01, 8); }); set(k, 8, () => k.limb(fur, [x * .28, .56, -.1], [x * .52, .48, -.12], .09, .03)); }
    else set(k, 8, () => { k.push(x * .2, .66, -.08, 0, 1, -.1, -x * .35); k.loft(fur, [[0, 0, 0, .12, .07], [0, .2, 0, .1, .04], [0, kind === 'dog' ? .42 : .34, 0, .01, .015]], 8); k.pop(); });
    if (kind === 'boar') set(k, 0, () => { k.limb('#e8e0c4', [x * .13, .2, .5], [x * .24, .27, .62], .045, .03); k.limb('#e8e0c4', [x * .24, .27, .62], [x * .24, .44, .62], .03, .006); });
    if (!k.lo) k.ball('#140a08', .032, .028, .03, x * .06, kind === 'dog' ? .35 : .27, kind === 'dog' ? .75 : .69);
  });
  if (kind === 'boar') set(k, 4, () => k.ball(snout, .14, .12, .04, 0, .3, .69));
  if (kind === 'dog') set(k, 7, () => k.ball('#140e0c', .065, .05, .05, 0, .38, .74));
  if (kind === 'goat') set(k, 8, () => k.cyl(mix(fur, '#000', .3), .015, .09, .34, 0, -.16, .5, 6));
  if (kind === 'bull') set(k, 2, () => k.ring('#c9a040', .09, .022, 0, .2, .74, 0, 0, 10));
  if (kind === 'boar') set(k, 8, () => { for (let i = 0; i < 6; i++) k.limb(mix(fur, '#000', .4), [0, .82 - i * .02, .06 - i * .07], [0, 1 - i * .03, -.02 - i * .09], .05, .008); });
}
function beastman(k, c) {
  const kind = /goat|ram\b/.test(c.n) ? 'goat' : /pig|boar|swine/.test(c.n) ? 'boar' : /dog|hound/.test(c.n) ? 'dog' : ['goat', 'boar', 'dog'][c.seed % 3];
  const fur = c.col(kind === 'goat' ? c.pick(['#6a5038', '#8a7456', '#3f342c']) : kind === 'boar' ? c.pick(['#5a4034', '#6a4a3a']) : c.pick(['#7a5a38', '#4a3a2c', '#9a7a4a'])), skin = mix(fur, '#c08a68', .18);
  const slave = /slave|prisoner|cook|smith/.test(c.n), female = /female/.test(c.n), young = /young/.test(c.n), elite = c.lead || /sergeant|count|chief/.test(c.n), civil = slave || female || young || c.role === 'robe';
  const J = body(k, { H: elite ? 6.2 : 5.4, B: female || young ? .95 : 1.15, skin, skinT: 8, muscle: !female, hock: true, feet: kind === 'goat' ? 'hoof' : 'bare', stance: .46, legC: c.role === 'robe' ? '#5a3a26' : skin, sleeve: civil ? undefined : '#5a5c62', sleeveT: 2, hands: [civil ? null : [.21, .46, .12], civil ? null : [-.21, .52, .16]], grips: [!civil, !civil] });
  if (!k.lo) set(k, 8, () => both((x) => { const i = x > 0 ? 0 : 1; for (let j = 0; j < 7; j++) { const p = j < 4 ? lerp(J.knee[i], J.ankle[i], .15 + j * .2) : lerp(J.elbow[i], J.hand[i], .1 + (j - 4) * .22); spike(k, mix(fur, '#000', j % 2 ? .3 : 0), add(p, [x * .08, 0, -.08]), [x * .08, -.24, -.14], .075); } }));
  if (civil) { if (c.role === 'robe') { robe(k, J, '#5a3a26', '#c8a860', .5); staff(k, J.hand[0], 5.8, (x, y, z) => set(k, 0, () => k.ball('#e8e0c4', .2, .22, .2, x, y + .05, z))); } else { tunic(k, J, c.pick(['#8a7a58', '#6b5a3e', '#5a4632']), J.hipY * .62); belt(k, J, .12); } }
  else {
    plate(k, J, '#55575e', 2, 1.1); if (!k.lo) set(k, 2, () => { for (let i = 0; i < 9; i++) { const a = around(J, .1 + i * .11); k.loft('#8a8e94', [[a.p[0], a.p[1] - .025, a.p[2], a.rx * 1.14, a.rz * 1.15], [a.p[0], a.p[1] + .025, a.p[2], a.rx * 1.14, a.rz * 1.15]], 14, { open: 1 }); } });
    skirt(k, J, '#55575e', J.hipY * .72, 1.18, .1, 2); strips(k, J, '#5a3a24', J.hipY * .66, 12); belt(k, J, .14, '#3a2414', 1.2, .18);
    spear(k, J.hand[0], 7.2); shield(k, J.hand[1], 1.25, c.pick(['#6a2a20', '#7a4b2a', '#4a3a5a']), '#b08a3c'); set(k, 1, () => k.box('#3a2414', .14, 1.3, .1, -J.sh * .8, around(J, .1).p[1] - 1.2, .15, -.25));
    if (elite) { cloak(k, J, '#7a2a1c', .9); both((x) => set(k, 2, () => k.ball('#b08a3c', .3, .2, .32, x * (J.sh + .05), J.chest[1] - .02, J.chest[2]))); }
  }
  headAt(k, J, 1.02, () => beastHead(k, kind, fur, c), 8);
}
function minotaur(k, c) {
  const fur = c.col(c.pick(['#4a3224', '#2e241e', '#6a442a'])), skin = mix(fur, '#c08a68', .35), J = body(k, { H: 8, B: 1.42, skin, muscle: true, hock: true, feet: 'hoof', lean: .14, stance: .56, hands: [[.22, .42, .14], null], grips: [true, false] });
  skirt(k, J, '#5a3a24', J.hipY * .66, 1.2, .14); strips(k, J, '#3a2414', J.hipY * .6, 10); harness(k, J, '#3a2414', 0);
  const h = J.hand[0]; set(k, 1, () => k.cyl(WOOD, .09, .08, 5.6, h[0], h[1] - 2.4, h[2] + .05, 8)); set(k, 2, () => both((x) => { k.push(h[0], h[1] + 2.6, h[2] + .05); k.loft(IRON, [[x * .08, 0, 0, .06, .24], [x * .5, 0, 0, .04, .5], [x * .85, 0, 0, .006, .78]], 8); k.pop(); }));
  headAt(k, J, 1.05, () => beastHead(k, 'bull', fur, c), 8, .1);
}
function lizardman(k, c, spiked) {
  const skin = c.col(c.pick(['#4a6a3a', '#3f6050', '#6a6a34', '#556e44'])), belly = mix(skin, '#e8d898', .5), female = /female/.test(c.n), baby = /hatchling/.test(c.n), elite = /elite|chief|sgraal|nisslok/.test(c.n), arm = baby ? null : c.pick(['spear', 'spear', 'club', 'sword']);
  const J = body(k, { H: spiked ? 7 : 6.3, B: 1.12, skin, muscle: true, lean: .24, squat: .24, hock: true, feet: 'bare', stance: .48, jut: .22, neckR: 1.45, claw: '#2a2418', handS: 1.15, hands: [arm ? [.21, .46, .14] : null, arm && elite ? [-.21, .52, .16] : null], grips: [!!arm, elite] });
  set(k, 4, () => k.loft(belly, J.rings.slice(0, 8).map((r) => [0, r[1], r[2] + r[4] * .32, r[3] * .72, r[4] * .78, .03]), 14, { n: 2 }));
  if (!k.lo) { const dk = mix(skin, '#000', .3); set(k, 7, () => { for (let i = 0; i < 6; i++) { const a = around(J, .08 + i * .11); k.loft(mix(belly, '#000', .18), [[0, a.p[1] - .018, a.p[2] + a.rz * .36, a.rx * .7, a.rz * .76], [0, a.p[1] + .018, a.p[2] + a.rz * .36, a.rx * .7, a.rz * .76]], 14, { open: 1 }); } for (let i = 0; i < 30; i++) { const a = around(J, .15 + (i % 8) * .11), q = PI + ((i * .618) % 1 - .5) * 2.6; k.ball(dk, .085, .06, .035, a.p[0] + Math.sin(q) * a.rx * .98, a.p[1], a.p[2] + Math.cos(q) * a.rz * .98, 0, 0, q); } }); set(k, 0, () => both((x) => { const i = x > 0 ? 0 : 1; spike(k, '#d8ceac', J.elbow[i], [x * .12, .1, -.34], .075); spike(k, '#d8ceac', J.knee[i], [x * .06, .16, .28], .07); })); }
  tail(k, skin, add(J.hip, [0, -.1, -.2]), [[0, -.9, -.9], [.15, -1.9, -1.75], [.55, -2.35, -2.7], [1.1, -2.4, -3.3]].map((p) => [p[0], Math.max(p[1], .1 - J.hip[1]), p[2]]), [.36, .28, .18, .1, .02]);
  set(k, 0, () => { for (let i = 0; i < (k.lo ? 4 : 11); i++) { const t = 1.02 - i * (k.lo ? .24 : .09), a = around(J, t); k.cyl(mix(skin, '#000', .35), .11, .004, spiked ? .55 : .3, 0, a.p[1], a.p[2] - a.rz * .95, 5, -1.2); } });
  if (!baby) { skirt(k, J, c.pick(['#7a5a34', '#5a3a24', '#8a7a4a']), J.hipY * .64, 1.15, .06, 3, .12); harness(k, J, '#4a3420', 0); if (!k.lo) set(k, 0, () => { for (let i = 0; i < 9; i++) { const a = around(J, .96), q = -1.1 + i * .27; k.cyl('#e0d6b8', .03, .004, .2, Math.sin(q) * a.rx * 1.02, a.p[1] - .12 - Math.cos(q) * .1, a.p[2] + Math.cos(q) * a.rz * 1.1, 4, PI); } }); }
  if (arm === 'spear') spear(k, J.hand[0], 7.2, '#8a8478'); if (arm === 'club') club(k, J.hand[0], 2.8); if (arm === 'sword') blade(k, J.hand[0], 2.4, .7); if (arm && elite) { shield(k, J.hand[1], 1.1, '#3a4a30', '#e0d6b8'); both((x) => set(k, 1, () => k.ball('#5a4028', .32, .22, .34, x * (J.sh + .06), J.chest[1] - .02, J.chest[2]))); }
  headAt(k, J, 1.08, () => {
    k.loft(skin, [[0, .2, -.2, .24, .22], [0, .34, .06, .33, .27], [0, .3, .34, .27, .2], [0, .25, .66, .18, .13], [0, .24, .94, .14, .11], [0, .23, 1.02, .07, .05]], 14, { axis: 'z' });
    k.loft(belly, [[0, .09, -.1, .22, .1], [0, .09, .3, .2, .08], [0, .11, .66, .13, .06], [0, .13, .94, .09, .035]], 10, { axis: 'z' });
    both((x) => { eyeball(k, x * .22, .5, .22, .07, '#0c0804', '#e0b028', 1); k.box(mix(skin, '#000', .25), .13, .07, .24, x * .2, .55, .22, 0, 0, x * .25); if (!k.lo) k.ball('#100a06', .022, .02, .03, x * .06, .31, 1); });
    fangs(k, .1, .9, .22, .09, 5); fangs(k, .1, .66, .34, .08, 4);
    set(k, 0, () => { for (let i = 0; i < 4; i++) k.cyl(mix(skin, female ? '#d86a3a' : '#000', female ? .6 : .35), .08, .004, spiked || elite ? .48 - i * .05 : .24 - i * .02, 0, .56 - i * .03, .05 - i * .12, 5, -.6); });
  });
}
/* Set's people: blood-red scale, copper greaves and arm guards, a copper helmet in the shape of the fork-tailed hound */
const COPPER = '#9a4c22', BLOOD = '#6e1414';
function setHelm(k, col) {
  const dk = mix(col, '#200400', .45);
  set(k, 2, () => {
    k.loft(col, [[0, .56, -.07, .37, .39], [0, .72, -.04, .39, .41], [0, .9, -.06, .3, .32], [0, 1.03, -.07, .1, .12]], 16);
    k.ring(dk, .39, .045, 0, .62, -.04, PI / 2, 0, 16);
    k.limb(col, [0, .84, .24], [0, .84, .62], .17, .12, 8); k.limb(col, [0, .84, .62], [0, .66, .84], .12, .075, 8); k.limb(dk, [0, .66, .84], [0, .5, .86], .07, .05, 8);
    both((x) => { k.push(x * .24, .88, -.06, 0, 1, -.08, -x * .22); k.box(col, .17, .6, .08, 0, 0, 0); k.box(dk, .19, .07, .1, 0, .6, 0); k.pop(); k.box(col, .07, .42, .2, x * .34, .14, .1, 0, 0, -x * .05); k.ball('#140604', .05, .035, .03, x * .2, .76, .34); });
    k.box(col, .5, .42, .07, 0, .18, -.36, .2);
  });
}
function legion(k, J, rank) {
  plate(k, J, BLOOD, 2, 1.1); scales(k, J, '#8e1c18', .14, .96, 8, 19); strips(k, J, '#5a1410', J.hipY * .64, 13); belt(k, J, .14, '#3a1a12', 1.2, .18);
  both((x) => { const i = x > 0 ? 0 : 1; set(k, 2, () => { flesh(k, COPPER, lerp(J.knee[i], J.ankle[i], .08), lerp(J.knee[i], J.ankle[i], .86), [.19, .22, .17, .13]); flesh(k, COPPER, lerp(J.elbow[i], J.hand[i], .2), lerp(J.elbow[i], J.hand[i], .82), [.18, .13]); k.ball(rank > 1 ? '#d8b040' : COPPER, .28, .2, .3, x * (J.sh + .04), J.chest[1] - .02, J.chest[2]); }); });
}
function human(k, c, J, o = {}) { // an olive-skinned face with dark hair
  headAt(k, J, o.s || .93, () => { c.head(o.kind || 'man', o.skin, o.hair || c.pick(HAIR)); });
}
function setguard(k, c) {
  const skin = c.col(c.pick(SKIN)), elite = /elite|sergeant/.test(c.n), J = body(k, { H: 5.6 + (elite ? .25 : 0), B: 1.04, skin, legC: '#3a1a16', shinC: '#3a1a16', sleeve: BLOOD, boot: '#3a2416', hands: [[.19, .48, .13], [-.19, .54, .17]], grips: [true, true] });
  plate(k, J, '#7a1a16', 2, 1.1); scales(k, J, '#97241c', .16, .95, 7, 18); skirt(k, J, '#6e1a16', J.hipY * .66, 1.15, .1); strips(k, J, '#3a1c12', J.hipY * .72, 12); belt(k, J, .14, '#2e1a10', 1.2, .16);
  if (elite) plate(k, J, '#9a7438', 2, 1.16);
  both((x) => set(k, 2, () => { for (let i = 0; i < 3; i++) k.ball(i ? '#8a2018' : '#b0683a', .3 - i * .025, .13, .32 - i * .02, x * (J.sh + .03 + i * .07), J.chest[1] + .04 - i * .17, J.chest[2], 2, 0, 0, -x * .35); }));
  spear(k, J.hand[0], 7); shield(k, J.hand[1], 1.2, '#6a3020', '#b0683a');
  headAt(k, J, .93, () => { c.head('man', skin, c.pick(HAIR)); set(k, 2, () => { k.loft('#8a5a34', [[0, .55, -.08, .37, .36], [0, .75, -.05, .38, .39], [0, .94, -.06, .24, .25], [0, 1.04, -.06, .03, .03]], 14); k.ring('#6e1a16', .37, .045, 0, .6, -.06, PI / 2, 0, 14); k.box('#8a5a34', .06, .34, .05, 0, .3, .36); both((x) => k.box('#8a5a34', .06, .34, .22, x * .34, .14, .12, 0, 0, -x * .08)); }); set(k, 8, () => { for (let i = 0; i < (k.lo ? 4 : 11); i++) { const t = i / (k.lo ? 3 : 10); spike(k, '#a82018', [0, .98 + Math.sin(PI * t) * .08, .22 - t * .58], [0, (elite ? .42 : .26) * (.6 + Math.sin(PI * t) * .5), -.12], .06); } }); });
}
function setpriest(k, c) {
  const skin = c.col(c.pick(SKIN)), rank = /pontif/.test(c.n) ? 3 : /deacon/.test(c.n) ? 2 : 1, mage = /junienos/.test(c.n);
  const J = body(k, { H: 5.7, B: 1.02, skin, legC: '#5a1410', shinC: mage ? undefined : '#5a1410', sleeve: mage ? '#8a1a14' : BLOOD, long: mage, boot: '#3a2416', hands: [[.2, .5, .15], null], grips: [true, false] });
  if (mage) { robe(k, J, '#8a1a14', '#d8b040'); set(k, 2, () => flesh(k, '#8a1a14', J.elbow[0], J.hand[0], [.2, .16])); }
  else { legion(k, J, rank); if (rank > 1) cloak(k, J, rank > 2 ? '#2a0c0a' : '#8a1a14', .6); }
  if (!mage) set(k, 2, () => { const a = around(J, .97), m = around(J, .66), col = rank > 2 ? '#d8b040' : COPPER; k.loft(col, [[0, a.p[1] - .3, a.p[2] + .05, a.rx * 1.16, a.rz * 1.3], [0, a.p[1], a.p[2], a.rx * .92, a.rz * 1.14], [0, a.p[1] + .12, a.p[2], a.rx * .46, a.rz * .8]], 18, { open: 1 }); if (rank > 1) { const z = m.p[2] + m.rz * 1.24; k.ball(col, .2, .24, .05, 0, m.p[1], z); k.ball(BLOOD, .09, .11, .05, 0, m.p[1], z + .03); both((x) => k.limb(col, [x * .05, m.p[1] - .2, z], [x * .2, m.p[1] - .46, z + .02], .04, .012)); } });
  else both((x) => { const i = x > 0 ? 0 : 1; set(k, 2, () => flesh(k, '#b8201a', lerp(J.elbow[i], J.hand[i], .3), lerp(J.elbow[i], J.hand[i], .85), [.21, .15])); });
  rank > 2 ? wasStick2(k, J.hand[0], '#1a1210') : wasStick2(k, J.hand[0], rank > 1 ? '#7a4a2a' : '#c8b488');
  if (!mage) mace(k, add(J.hand[1], [0, -.25, -.1]));
  headAt(k, J, .93, () => { c.head('bald', skin, c.pick(HAIR)); if (mage) set(k, 3, () => { k.loft('#8a1a14', [[0, .5, -.14, .36, .34], [0, .8, -.06, .39, .4], [0, 1.02, -.07, .2, .22], [0, 1.08, -.07, .03, .03]], 14); k.limb('#8a1a14', [0, .82, .24], [0, .66, .7], .14, .05); both((x) => k.box('#8a1a14', .14, .36, .06, x * .2, .96, -.1)); }); else setHelm(k, rank > 2 ? '#c8843c' : COPPER); });
}
function wasStick2(k, at, col) { const x = at[0], z = at[2] + .05; set(k, 1, () => { k.cyl(col, .045, .045, 3.3, x, .35, z, 7); both((s) => k.limb(col, [x, .4, z], [x + s * .17, .04, z], .04, .025)); k.limb(col, [x, 3.6, z], [x, 3.94, z + .14], .055, .07); k.limb(col, [x, 3.94, z + .14], [x, 3.76, z + .55], .075, .035); both((s) => k.box(col, .055, .2, .055, x + s * .07, 3.95, z + .07)); }); }
// Set's lay followers are of any people: mostly human, with some goblins, lizard folk and small folk; robes or padded coats
function cultist(k, c) {
  const r = c.R(), race = r < .68 ? 'human' : r < .8 ? 'goblin' : r < .9 ? 'lizard' : 'small';
  const skin = c.col(race === 'goblin' ? c.pick(['#b4983c', '#a89038']) : race === 'lizard' ? c.pick(['#4a6a3a', '#556e44']) : c.pick(SKIN)), col = c.pick(['#6e1c18', '#561414', '#7a2a1c', '#4a1a1c']), hood = c.R() < .45, padded = c.R() < .35, arm = c.pick(['dagger', 'dagger', 'staff', 'flail', null]);
  const H = race === 'goblin' ? 4.1 : race === 'small' ? c.pick([3.4, 4.3]) : c.pick([5.4, 5.6, 5.75]);
  const J = body(k, { H, B: c.pick([.9, 1, 1.05]), skin, torsoC: padded ? '#8a7450' : '#7a6a52', legC: padded ? '#3a2420' : col, sleeve: padded ? '#7a1a16' : col, long: true, boot: '#3a2416', hands: [arm ? [.19, .48, .14] : [.04, .52, .2], arm ? null : [-.04, .52, .2]], grips: [!!arm, false] });
  const trim = c.pick(['#c8a050', '#1a1210', '#b0683a']);
  if (padded) { tunic(k, J, '#8a7450', J.hipY * .6, 3, 1.12); skirt(k, J, col, J.hipY * .4, 1.2, .05, 3, .1); belt(k, J, .14, '#2e1a10', 1.22, .16); if (!k.lo) set(k, 1, () => { for (let i = -2; i <= 2; i++) { const a = around(J, .35), b = around(J, .85); k.limb('#6a5636', [i * a.rx * .34, a.p[1], a.p[2] + a.rz * 1.14 - Math.abs(i) * .05], [i * b.rx * .34, b.p[1], b.p[2] + b.rz * 1.12 - Math.abs(i) * .05], .02, .02); } }); }
  else robe(k, J, col, trim);
  set(k, 2, () => { const m = around(J, .72), z = m.p[2] + m.rz * 1.24, u = J.u; both((x) => { k.limb('#c8843c', [0, m.p[1] - .1 * u, z], [x * .14 * u, m.p[1] + .16 * u, z - .02], .035 * u, .016 * u); }); k.limb('#c8843c', [0, m.p[1] - .32 * u, z], [0, m.p[1] - .1 * u, z], .03 * u, .035 * u); });
  if (arm === 'dagger') blade(k, J.hand[0], 1.1, .2, 1.3); if (arm === 'staff') wasStick2(k, J.hand[0], '#4a3424');
  if (arm === 'flail') { const h = J.hand[0]; set(k, 1, () => k.cyl(WOOD, .05, .05, 1.3, h[0], h[1] - .25, h[2] + .08, 7)); set(k, 2, () => { k.limb('#5a5c60', [h[0], h[1] + 1.05, h[2] + .08], [h[0] + .35, h[1] + .5, h[2] + .2], .025, .025); k.ball('#5a5c60', .15, .15, .15, h[0] + .38, h[1] + .4, h[2] + .2); for (let i = 0; i < 6; i++) k.box('#5a5c60', .4, .04, .04, h[0] + .38, h[1] + .38, h[2] + .2, 0, i, i * .9); }); }
  const cowl = () => set(k, 3, () => k.loft(col, [[0, -.02, -.2, .4, .24], [0, .4, -.2, .43, .34], [0, .76, -.14, .42, .38], [0, 1.02, -.12, .26, .3], [0, 1.1, -.14, .03, .05]], 16, { fold: .03, n: 9 }));
  if (race === 'goblin') headAt(k, J, 1.25, () => { skull(k, skin, { w: 1.08, jaw: .92, nose: .08 }); both((x) => eyeball(k, x * .125, .46, .29, .075, '#181004', '#ffd83a')); ears(k, skin, .46, .55, .2); fangs(k, .2, .31, .18, .05, 4); if (hood) cowl(); });
  else if (race === 'lizard') headAt(k, J, 1.05, () => { k.loft(skin, [[0, .2, -.2, .24, .22], [0, .34, .06, .33, .27], [0, .3, .34, .27, .2], [0, .25, .66, .18, .13], [0, .24, .9, .13, .1], [0, .23, .98, .05, .04]], 14, { axis: 'z' }); k.loft(mix(skin, '#e8d898', .5), [[0, .09, -.1, .22, .1], [0, .09, .3, .2, .08], [0, .11, .66, .13, .06], [0, .13, .9, .08, .03]], 10, { axis: 'z' }); both((x) => eyeball(k, x * .22, .5, .22, .07, '#0c0804', '#e0b028', 1)); fangs(k, .1, .86, .22, .09, 5); if (hood) cowl(); });
  else headAt(k, J, race === 'small' ? 1.2 : .93, () => { const hair = c.pick(HAIR); c.head(c.R() < .35 ? 'woman' : 'man', skin, hair); if (!hood && c.R() < .5) set(k, 4, () => both((x) => k.box('#8a1410', .03, .2, .02, x * .17, .3, .3, 0, x * .3))); if (hood) cowl(); });
}
/* Priests of the old knowledge and their guardians: spindly, ibis- or baboon-headed */
function ibisguard(k, c) {
  const great = /greater/.test(c.n), skin = c.col(great ? '#5a4634' : '#6a5a4a'), cloth = '#e4dcc4';
  const J = body(k, { H: great ? 8 : 6.6, B: .72, skin, torso: 1.05, legs: 1.08, arms: 1.15, sh: .75, feet: 'bare', hands: [[.2, .47, .13], [-.2, .47, .13]], grips: [true, true] });
  skirt(k, J, cloth, J.hipY * .6, 1.3, .08, 3, .1); belt(k, J, .1, '#c9a040', 1.2, .22);
  set(k, 2, () => { const a = around(J, .97); k.loft('#c9a040', [[0, a.p[1] - .42, a.p[2] + .05, a.rx * 1.05, a.rz * 1.2], [0, a.p[1], a.p[2], a.rx * .8, a.rz * 1.05], [0, a.p[1] + .16, a.p[2], a.rx * .36, a.rz * .7]], 18, { open: 1 }); k.loft('#2a5a8a', [[0, a.p[1] - .24, a.p[2] + .05, a.rx * .99, a.rz * 1.22], [0, a.p[1] - .14, a.p[2] + .05, a.rx * .94, a.rz * 1.2]], 18, { open: 1 }); });
  if (great) { both((x) => { const s = add(J.chest, [x * J.sh * .8, -.55, -.15]), el = add(s, [x * 1.25, .25, -.1]), hd = add(el, [x * .1, 1.05, .9]); set(k, 4, () => { flesh(k, skin, s, el, [.16, .14, .1]); flesh(k, skin, el, hd, [.1, .11, .06]); hand(k, skin, hd, [0, .3, 1], 1.2, '#1a1410', true); }); blade(k, hd, 2.5, .9, .2, -x * .3); }); }
  both((x) => blade(k, J.hand[x > 0 ? 0 : 1], 2.5, .9, .7));
  if (!great) { headAt(k, J, 1.02, () => { set(k, 3, () => k.loft('#2a5a8a', [[0, -.35, -.12, .44, .2], [0, .1, -.18, .42, .22], [0, .5, -.14, .34, .25], [0, .72, -.05, .2, .22], [0, .78, -.04, .03, .05]], 16, { fold: .04, n: 14 })); const w = '#e8e4d8'; k.loft(w, [[0, -.05, -.04, .15, .15], [0, .2, 0, .18, .2], [0, .46, .04, .24, .28], [0, .64, .02, .16, .2], [0, .7, .02, .03, .04]], 14); set(k, 0, () => { k.limb('#2a2420', [0, .42, .24], [0, .34, .62], .095, .07); k.limb('#2a2420', [0, .34, .62], [0, .14, .92], .07, .045); k.limb('#2a2420', [0, .14, .92], [0, -.14, 1.06], .045, .015); }); both((x) => eyeball(k, x * .2, .46, .2, .055, '#ffb828')); }, 8); }
  else headAt(k, J, .95, () => c.head('baboon', mix(skin, '#888', .3), '#8a7a5a'), 8);
}
const CAPS = { spotted: ['#e8e2d2', 4.2, .62], red: ['#c01c14', 3.3, .66], blue: ['#8ab4e0', 5, .66], yellow: ['#e8d468', 5.1, .66], black: ['#1c181c', 7, .82] };
function forester(k, c) { // pale, thin, rubber-limbed, with a mushroom cap for a head; the cap's colour is their trade
  const kind = Object.keys(CAPS).find((t) => c.n.includes(t)) || c.pick(['spotted', 'red', 'blue', 'blue', 'yellow', 'yellow']), [capC, H, B] = CAPS[kind], cap = c.col(capC), skin = '#cdc4a8', elder = kind === 'black';
  const J = body(k, { H, B, skin, skinT: 5, torso: 1.1, arms: 1.25, legs: .96, neckR: 1.7, sh: .7, feet: 'bare', splay: .34, elbow: [[1, -.6, -.2], [-1, -.6, -.2]], hands: [[.28, .42, .1], [-.3, .5, .12]], grips: [elder, false] });
  const h = J.head, u = J.u, tall = kind === 'red' ? 1.18 : 1, wide = kind === 'red' ? .92 : elder ? 1.12 : 1, Y = (v) => h[1] + (.34 + (v - .34) * tall) * u;
  set(k, 5, () => { k.loft('#d8ccb0', [[h[0], h[1] - .1, h[2], .22 * u, .22 * u], [h[0], h[1] + .42 * u, h[2], .26 * u, .26 * u]], 12); k.loft('#c8b898', [[h[0], h[1] + .42 * u, h[2], .24 * u, .24 * u], [h[0], h[1] + .34 * u, h[2], .86 * u * wide, .86 * u * wide, .03]], 26, { n: 26, open: 1 }); k.loft(cap, [[h[0], Y(.34), h[2], .88 * u * wide, .88 * u * wide], [h[0], Y(.56), h[2], .82 * u * wide, .82 * u * wide], [h[0], Y(.98), h[2], .5 * u * wide, .5 * u * wide], [h[0], Y(1.28), h[2], .18 * u, .18 * u], [h[0], Y(1.34), h[2], .02, .02]], 20, { rough: .04 }); if (!k.lo && kind === 'spotted') for (let i = 0; i < 14; i++) { const a = i * 2.4, r = (.16 + i * .045) * u; k.ball('#7a5030', .1 * u, .055 * u, .1 * u, h[0] + Math.cos(a) * r, h[1] + (1.27 - (r / u) ** 2 * 1.05) * u, h[2] + Math.sin(a) * r); } });
  both((x) => set(k, 7, () => k.ball('#1a1410', .07 * u, .09 * u, .05 * u, h[0] + x * .1 * u, h[1] + .16 * u, h[2] + .22 * u)));
  set(k, 5, () => { k.ball('#2a1a14', .07 * u, .035 * u, .03 * u, h[0], h[1] - .02 * u, h[2] + .23 * u); both((x) => { const i = x > 0 ? 0 : 1; k.ball(skin, .17 * u * B, .24 * u * B, .17 * u * B, ...J.hand[i]); }); if (elder) for (let i = 0; i < 9; i++) { const a = i * .7 - 2.8; k.limb('#b8ac90', [h[0] + Math.sin(a) * .7 * u, h[1] + .36 * u, h[2] + Math.cos(a) * .7 * u], [h[0] + Math.sin(a) * .74 * u, h[1] - (.3 + (i % 3) * .2) * u, h[2] + Math.cos(a) * .74 * u], .03 * u, .008); } if (!k.lo) for (let i = 0; i < 7; i++) { const a = around(J, .2 + i * .11), q = i * 2.4; k.ball(mix(cap, skin, .55), .08, .05, .08, Math.sin(q) * a.rx, a.p[1], a.p[2] + Math.cos(q) * a.rz); } });
  if (elder) staff(k, J.hand[0], H + .4, (x, y, z) => set(k, 5, () => k.ball(cap, .42, .2, .42, x, y, z)));
  else if (c.R() < .45) harness(k, J, '#6a5a40', 1);
}
// tall, spindly-limbed, large hairless head with two small curved horns; three fingers and a thumb; the crew's orange jumpsuits
function thinHand(k, col, at, dir, s) {
  if (k.lo) return k.ball(col, s * .12, s * .16, s * .12, ...at);
  const f = unit(dir), side = Math.abs(f[1]) > .97 ? [1, 0, 0] : unit([-f[2], 0, f[0]]);
  set(k, 4, () => { k.ball(col, .08 * s, .11 * s, .07 * s, ...add(at, mul(f, .06 * s))); for (let i = -1; i < 2; i++) { const a = add(add(at, mul(f, .12 * s)), mul(side, i * .065 * s)), m = add(a, add(mul(f, .2 * s), mul(side, i * .03 * s))), t = add(m, add(mul(f, .17 * s), [0, 0, .04 * s])); k.limb(col, a, m, .034 * s, .027 * s, 5); k.limb(col, m, t, .027 * s, .018 * s, 5); } const t0 = add(at, mul(side, -.08 * s)); k.limb(col, t0, add(t0, add(mul(f, .2 * s), [0, 0, .12 * s])), .04 * s, .022 * s, 5); });
}
function rudishva(k, c) {
  const skin = c.col(c.pick(['#a5784e', '#7a4a30', '#8e603c'])), bot = /robot|tactical|security/.test(c.n), suit = /malachite/.test(c.n) ? '#2a7a58' : c.pick(['#c8641c', '#c8641c', '#b85a1c']), trim = mix(suit, '#200800', .42), web = '#5a5c64';
  const J = body(k, { H: 7.6, B: .74, skin, torso: 1, legs: 1.1, arms: 1.2, sh: .74, torsoC: suit, legC: suit, sleeve: suit, boot: '#4a4c52', noHands: true, hands: [null, null] });
  both((x) => { const i = x > 0 ? 0 : 1; thinHand(k, skin, J.hand[i], unit(sub(J.hand[i], J.elbow[i])), J.u * .9); set(k, 2, () => k.limb('#8a8e94', lerp(J.elbow[i], J.hand[i], .82), lerp(J.elbow[i], J.hand[i], .96), .12, .11)); set(k, 1, () => k.limb(web, lerp(J.knee[i], J.ankle[i], .7), lerp(J.knee[i], J.ankle[i], .8), .15, .15)); });
  harness(k, J, web, 1); belt(k, J, .34, web, 1.14, .12);
  set(k, 3, () => { const n = around(J, 1.0); k.loft(trim, [[0, J.neck[1] - .1, J.neck[2], .25, .25], [0, J.neck[1] + .14, J.neck[2] + .03, .22, .22]], 12, { open: 1 }); if (!k.lo) k.limb(trim, [0, n.p[1], n.p[2] + n.rz * 1.12], [0, around(J, .4).p[1], around(J, .4).p[2] + around(J, .4).rz * 1.14], .03, .03); });
  set(k, 6, () => k.ball('#6ae8ff', .07, .07, .05, 0, around(J, .12).p[1], around(J, .12).p[2] + around(J, .12).rz * 1.22));
  if (!k.lo) { const w = around(J, .12); for (const [q, col] of [[-.9, '#3a3c44'], [1.2, '#6a6c74']]) set(k, 2, () => k.box(col, .26, .34, .16, Math.sin(q) * w.rx * 1.24, w.p[1] - .36, w.p[2] + Math.cos(q) * w.rz * 1.26, 0, q)); if (c.R() < .4) set(k, 2, () => k.limb('#9aa0a8', J.hand[0], add(J.hand[0], [0, .05, 1.1]), .09, .06)); }
  headAt(k, J, 1, () => { k.loft(skin, [[0, -.03, 0, .12, .13], [0, .14, .07, .18, .2], [0, .34, .05, .28, .3], [0, .58, -.02, .42, .44], [0, .84, -.07, .44, .47], [0, 1.04, -.1, .28, .32], [0, 1.1, -.1, .04, .05]], 18); both((x) => { eyeball(k, x * .14, .44, .28, .075, '#140c08', bot ? '#202428' : '#e8c068'); set(k, 0, () => { k.limb('#d8c8a0', [x * .26, .9, .1], [x * .42, 1.16, .06], .075, .045); k.limb('#d8c8a0', [x * .42, 1.16, .06], [x * .4, 1.38, -.1], .045, .006); }); }); if (!k.lo) { k.box('#3a1c10', .18, .025, .04, 0, .19, .26); for (let i = 0; i < 1 + c.seed % 4; i++) set(k, 2, () => k.ball(['#3ac8e8', '#e85a3a', '#58d868', '#e8d040'][i], .045, .045, .045, .41, .66 - i * .1, -.02 - i * .09)); } if (bot) fangs(k, .17, .28, .14, .07, 4); });
}
// four yellow eyes on a spade head, six limbs, a long body carried upright on the hind pair
function kaliyani(k, c) {
  const skin = c.col(c.pick(['#a8843c', '#9a7a34', '#b0924a'])), dark = mix(skin, '#000', .35), P = [[0, .55, -3], [0, .75, -2.2], [0, 1.3, -1.3], [0, 2.2, -.55], [0, 3.2, -.2], [0, 4.3, -.05], [0, 5.1, .05], [0, 5.6, .2]], R = [.05, .2, .38, .46, .42, .45, .24, .2];
  set(k, 9, () => { k.tube(skin, P.map((p, i) => [...p, R[i] * 1.05, R[i]]), k.lo ? 8 : 14, {}, [0, 1, 0]); if (!k.lo) for (let i = 1; i < 6; i++) k.ball(dark, .1, .16, .1, 0, P[i][1], P[i][2] - R[i] * .95); });
  const limbs = [[[.35, 2.1, -.7], [.95, 1.5, -.1], [.72, .1, -.35], .2], [[.38, 3.55, -.1], [1.05, 3.1, .45], [.55, 3.35, 1.25], .11], [[.4, 4.6, -.05], [1.15, 4.1, .2], [1.05, 4.2, 1.15], .18]];
  both((x) => limbs.forEach(([a, b, d, r], i) => set(k, 9, () => { const m = (p) => [x * p[0], p[1], p[2]]; flesh(k, skin, m(a), m(b), [r, r * 1.1, r * .7]); flesh(k, skin, m(b), m(d), [r * .7, r * .75, r * .42]); hand(k, skin, m(d), i ? [0, -.2, 1] : [0, -.3, 1], i === 1 ? 1.2 : 1.7, dark, i === 2 && x > 0); })));
  const armed = c.pick(['sword', 'spear', 'daggers']);
  if (armed === 'sword') blade(k, [1.05, 4.2, 1.2], 2.8, 1.2);
  if (armed === 'spear') { spear(k, [1.05, 4.2, 1.2], 6.5); if (!k.lo) set(k, 2, () => { for (let i = 0; i < 3; i++) both((x) => k.limb(IRON, [1.05, 6.95 - i * .2, 1.24], [1.05 + x * .17, 6.72 - i * .2, 1.24], .035, .004, 4)); }); }
  if (armed === 'daggers') both((x) => blade(k, [x * 1.05, 4.2, 1.2], 1.3, 1.3, 1.1));
  if (!k.lo) for (let i = 0; i < 14; i++) { const q = i * TAU / 14 + .2, y = i % 2 ? 4.25 : 3.0, r = .53, p = [Math.sin(q) * r, y, -.15 + Math.cos(q) * r], L = .25 + (i * 7 % 5) * .08, e = [p[0] * 1.05, y - L, p[2] * 1.05]; set(k, 1, () => k.limb('#5a3a24', p, e, .014, .012, 4)); const kind = i % 4; if (kind === 0) set(k, 2, () => k.ball('#d8b040', .07, .09, .04, ...e)); else if (kind === 1) set(k, 8, () => { for (let j = -1; j < 2; j++) k.limb(['#2a1c14', '#c8a060', '#d8d0c0'][i % 3], e, [e[0] + j * .06, e[1] - .28, e[2]], .03, .004, 4); }); else if (kind === 2) set(k, 0, () => k.cyl('#e0d6b8', .05, .004, .22, e[0], e[1], e[2], 5, PI)); else set(k, 3, () => k.box(['#8a2a2a', '#2a5a6a'][i % 2], .12, .2, .04, e[0], e[1] - .2, e[2], 0, q)); }
  set(k, 1, () => { k.ring('#4a3020', .48, .07, 0, 3.0, -.2); k.ring('#4a3020', .5, .07, 0, 4.25, -.05); k.limb('#4a3020', [-.42, 4.6, .3], [.4, 3.0, .3], .06, .06); k.limb('#4a3020', [.42, 4.6, .3], [-.4, 3.0, .3], .06, .06); if (!k.lo) for (let i = 0; i < 7; i++) { const q = -1.5 + i * .5; k.box(c.pick(['#6a4a30', '#8a6a3a']), .16, .26, .13, Math.sin(q) * .5, 2.68, -.2 + Math.cos(q) * .5, 0, q); if (i % 2) set(k, 9, () => k.ball(c.pick(['#38b8a0', '#d8b040', '#b04060']), .07, .08, .07, Math.sin(q) * .52, 3.04, -.2 + Math.cos(q) * .52)); } });
  k.push(0, 5.5, .22, 0, 1, .12);
  set(k, 9, () => { k.loft(skin, [[0, .1, -.2, .2, .15], [0, .22, .05, .42, .2], [0, .24, .38, .56, .16], [0, .22, .66, .3, .1], [0, .2, .92, .09, .05]], 14, { axis: 'z' }); both((x) => { flesh(k, mix(skin, '#c84a3a', .4), [x * .15, .02, -.1], [x * .48, -.08, -.2], [.1, .06]); for (const [ex, ez, r] of [[.42, .42, .075], [.23, .62, .06]]) set(k, 6, () => k.ball('#f0c830', r, r, r, x * ex, .34, ez)); }); });
  if (!k.lo) { k.box('#2a1008', .28, .03, .08, 0, .12, .76); k.box(dark, .03, .03, .2, 0, .3, .78); } fangs(k, .0, .8, .2, .16, 2); fangs(k, .07, .72, .3, .07, 6); k.pop();
}
/* The restless dead */
function ghoul(k, c) {
  const ghast = /ghast|lord|zhoul/.test(c.n), frost = /frost/.test(c.n), skin = c.col(frost ? '#a8c0cc' : ghast ? '#5a6248' : c.pick(['#8a8e72', '#7a8068', '#989682']));
  const J = body(k, { H: /lord/.test(c.n) ? 6.8 : 5.8, B: .78, skin, lean: .62, squat: .42, arms: 1.3, hump: 1, jut: .24, stance: .5, splay: .6, feet: 'bare', claw: '#1c1a12', handS: 1.5, ribs: 1.1, waist: .7, hands: [(j) => [j.sh + .35, j.hipY * .7, j.chest[2] + .9], (j) => [-j.sh - .2, j.chest[1] - .7, j.chest[2] + 1.25]] });
  skirt(k, J, c.pick(['#3f3a30', '#4a3c30', '#33342c']), J.hipY * .52, 1.1, .02, 3, .22);
  set(k, 0, () => { for (let i = 0; i < (k.lo ? 4 : 10); i++) { const a = around(J, .2 + i * (k.lo ? .25 : .095)); spike(k, mix(skin, '#d8d0b0', .4), [0, a.p[1], a.p[2] - a.rz * .9], [0, .08, -.2], .075); } if (!k.lo) both((x) => { const h = J.hand[x > 0 ? 0 : 1]; for (let i = -1.5; i <= 1.5; i++) spike(k, '#2a2416', [h[0] + i * .08, h[1] - .12, h[2] + .2], [i * .03, -.2, .2], .025); }); });
  if (!k.lo) set(k, 4, () => { for (let i = 0; i < 4; i++) { const a = around(J, .5 + i * .1); both((x) => k.limb(mix(skin, '#000', .22), [x * .08, a.p[1], a.p[2] + a.rz * .98], [x * a.rx * .92, a.p[1] + .1, a.p[2] + a.rz * .45], .03, .022)); } });
  headAt(k, J, .95, () => { skull(k, skin, { w: .92, jaw: .9, noNose: true }); both((x) => { k.ball('#100c08', .085, .075, .06, x * .13, .46, .26); set(k, 6, () => k.ball(frost ? '#8ae0ff' : '#e8d850', .03, .03, .03, x * .13, .46, .31)); if (!k.lo) k.ball('#100c08', .025, .04, .02, x * .04, .34, .33); }); k.ball('#1a0806', .16, .09, .08, 0, .17, .24); fangs(k, .2, .31, .2, .08, 5); if (!k.lo) set(k, 4, () => k.limb('#7a3a3a', [0, .15, .3], [.05, -.22, .42], .06, .02)); ears(k, skin, .44, .2, .14, .07); if (!k.lo) set(k, 8, () => { for (let i = 0; i < 9; i++) k.limb('#1a1812', [(i - 4) * .06, .86 - Math.abs(i - 4) * .03, -.1], [(i - 4) * .12, .2 + (i % 3) * .15, -.45], .022, .006); }); }, 4, -.25);
}
function mummy(k, c) {
  const wrap = c.col(c.pick(['#b8a880', '#a89870', '#c4b690'])), band = mix(wrap, '#2a2010', .3), big = /greater|fungal/.test(c.n);
  const J = body(k, { H: big ? 6.4 : 5.7, B: 1.02, skin: wrap, skinT: 3, lean: .1, stance: .34, feet: 'bare', hands: [(j) => [j.sh * .9, j.chest[1] - .35, j.chest[2] + 1.9], (j) => [-j.sh, j.hipY + .2, j.chest[2] + .5]] });
  set(k, 3, () => { for (let i = 0; i < (k.lo ? 5 : 12); i++) { const a = around(J, i / (k.lo ? 4.5 : 11)), tilt = (i % 2 ? 1 : -1) * .06; k.loft(i % 3 ? band : mix(wrap, '#fff8e0', .3), [[a.p[0], a.p[1] - .045 + tilt, a.p[2], a.rx * 1.04, a.rz * 1.06], [a.p[0], a.p[1] + .045 - tilt, a.p[2], a.rx * 1.04, a.rz * 1.06]], 14, { open: 1 }); }
    if (!k.lo) for (const [a, b] of [[J.shoulder[0], J.elbow[0]], [J.elbow[0], J.hand[0]], [J.shoulder[1], J.elbow[1]], [J.elbow[1], J.hand[1]], [J.hip, J.knee[0]], [J.knee[0], J.ankle[0]], [J.hip, J.knee[1]], [J.knee[1], J.ankle[1]]]) for (const t of [.3, .66]) k.limb(band, lerp(a, b, t), lerp(a, b, t + .05), .17 - t * .06, .17 - t * .06);
    k.limb(band, J.hand[0], add(J.hand[0], [.1, -1.3, -.2]), .05, .02); });
  if (big) { skirt(k, J, '#4a3a5a', J.hipY * .35, 1.15, .1, 3, .2); set(k, 2, () => k.ball('#d8b040', .14, .14, .06, 0, around(J, .8).p[1], around(J, .8).p[2] + around(J, .8).rz * 1.18)); }
  headAt(k, J, .95, () => { skull(k, wrap, { noNose: true }); for (let i = 0; i < 4; i++) k.ring(i % 2 ? band : wrap, .31 - Math.abs(i - 1.5) * .02, .026, 0, .15 + i * .2, 0, PI / 2 + (i % 2 ? .14 : -.14), 0, 14); k.box('#140e08', .34, .09, .05, 0, .42, .31); both((x) => set(k, 6, () => k.ball('#f0a020', .03, .025, .02, x * .1, .465, .33))); }, 3, .08);
}
// a dead warrior still in its war gear, cold lights for eyes
function wight(k, c) {
  const bone = c.col('#a8a48c'), J = body(k, { H: 6, B: .82, skin: bone, torsoC: '#2a2c30', legC: '#2e2a26', shinC: '#3a3a3e', sleeve: '#2e2a28', boot: '#2a2420', lean: .1, hands: [[.2, .46, .15], null], grips: [true, false] });
  plate(k, J, '#4a4c52', 2, 1.1); skirt(k, J, '#2c2624', J.hipY * .5, 1.15, .1, 3, .2); belt(k, J, .14, '#2a1c14', 1.18, .14); cloak(k, J, '#1c1a22', .25); both((x) => set(k, 2, () => k.ball('#5a5c60', .26, .2, .3, x * (J.sh + .04), J.chest[1] - .02, J.chest[2])));
  blade(k, J.hand[0], 3, 0, .9);
  headAt(k, J, .95, () => { c.head('skull', bone); both((x) => set(k, 6, () => k.ball('#7ae8ff', .055, .05, .04, x * .145, .45, .34))); set(k, 2, () => { k.loft('#4a4a42', [[0, .5, -.06, .4, .42], [0, .78, -.05, .38, .4], [0, .98, -.06, .2, .22], [0, 1.04, -.06, .03, .03]], 16); for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; k.cyl('#8a7a3a', .05, .004, .26, Math.sin(a) * .37, .72, Math.cos(a) * .39 - .05, 5); } }); }, 0);
}
function phantom(k, c, col, dark, eye) { // a drifting shape: no legs, trailing rags
  set(k, dark ? 3 : 7, () => { k.loft(col, [[.3, .5, -.8, .05, .04, .3], [.16, 1.2, -.45, .42, .26, .3], [.04, 2.3, -.1, .6, .4, .18], [0, 3.4, 0, .48, .34, .07], [0, 4.3, .05, .74, .4, .03], [0, 4.7, .08, .48, .3, 0], [0, 4.95, .1, .2, .18, 0]], 22, { n: 7, twist: .25 });
    both((x) => { flesh(k, col, [x * .66, 4.45, .05], [x * 1.05, 3.8, .55], [.22, .14]); flesh(k, col, [x * 1.05, 3.8, .55], [x * .72, 3.95, 1.45], [.14, .05]); for (let i = -1; i < 2; i++) k.limb(col, [x * .72, 3.95, 1.45], [x * (.72 + i * .13), 3.78 - Math.abs(i) * .03, 1.95], .045, .008); });
    for (let i = 0; i < (k.lo ? 3 : 8); i++) { const a = i * 2.4; k.limb(col, [Math.sin(a) * .42, 2.2 + (i % 3) * .5, Math.cos(a) * .3 - .2], [Math.sin(a) * .95, .8 + (i % 4) * .35, -.9 - (i % 3) * .3], .1, .006); } });
}
function shadow(k, c) { const col = c.col('#0c0a12'); phantom(k, c, col, true); set(k, 3, () => k.loft(col, [[0, 4.85, .1, .2, .2], [0, 5.25, .14, .34, .34], [0, 5.65, .14, .28, .3], [0, 5.85, .12, .04, .05]], 14)); both((x) => set(k, 6, () => k.ball('#b8a8ff', .045, .03, .02, x * .11, 5.35, .47))); }
function wraith(k, c) { const col = c.col('#22202a'); phantom(k, c, col, true); set(k, 3, () => k.loft(col, [[0, 4.7, -.15, .55, .35], [0, 5.3, -.15, .52, .46], [0, 5.8, -.05, .34, .4], [0, 6.05, -.14, .05, .08]], 16, { fold: .05, n: 9 })); k.ball('#050406', .3, .38, .18, 0, 5.33, .2); both((x) => set(k, 6, () => k.ball('#ff3018', .055, .045, .03, x * .11, 5.4, .38))); }
function giantbones(k, c) {
  const bone = c.col('#c8bc98'); c.bones(bone, 9);
  set(k, 0, () => both((x) => { k.limb('#e0d4ac', [x * .34, 8.6, .12], [x * .72, 9.15, .04], .11, .07); k.limb('#e0d4ac', [x * .72, 9.15, .04], [x * .68, 9.6, -.18], .07, .01); }));
}
/* Others */
function xorn(k, c) { // a barrel of living stone: mouth on top, three eyes, three clawed arms, three legs
  const col = c.col('#7a6a58'); set(k, 0, () => { k.loft(col, [[0, 1, 0, .8, .8], [0, 1.6, 0, 1.25, 1.25], [0, 2.8, 0, 1.3, 1.3], [0, 3.6, 0, .95, .95], [0, 4, 0, .45, .45]], 20, { rough: .07 }); for (let i = 0; i < 3; i++) { const a = i * TAU / 3 + PI, s = Math.sin(a), co = Math.cos(a); flesh(k, col, [s * .7, 1.3, co * .7], [s * 1.35, .1, co * 1.35], [.4, .3, .34]); const b = i * TAU / 3 + PI / 3; flesh(k, col, [Math.sin(b) * 1.15, 2.7, Math.cos(b) * 1.15], [Math.sin(b) * 2.05, 2.1, Math.cos(b) * 2.05], [.28, .22]); flesh(k, col, [Math.sin(b) * 2.05, 2.1, Math.cos(b) * 2.05], [Math.sin(b) * 2.4, 3, Math.cos(b) * 2.4], [.2, .14]); for (let j = -1; j < 2; j++) k.limb('#3a3028', [Math.sin(b) * 2.4, 3, Math.cos(b) * 2.4], [Math.sin(b + j * .1) * 2.75, 3.3, Math.cos(b + j * .1) * 2.75], .09, .008); const e = i * TAU / 3; k.ball('#1a1410', .3, .26, .16, Math.sin(e) * 1.26, 2.6, Math.cos(e) * 1.26, 1, 0, e); set(k, 6, () => k.ball('#f0c030', .14, .12, .08, Math.sin(e) * 1.37, 2.6, Math.cos(e) * 1.37, 1, 0, e)); } k.ball('#200c08', .55, .12, .55, 0, 3.98, 0); }); for (let i = 0; i < 12; i++) set(k, 0, () => { const a = i / 12 * TAU; k.cyl('#e0d4b8', .09, .004, .42, Math.sin(a) * .5, 3.95, Math.cos(a) * .5, 5, -Math.cos(a) * .5, 0, Math.sin(a) * .5); });
}
function achaierai(k, c) { // a huge round bird on four long legs
  const col = c.col('#8a2a20'), beak = '#3a3230'; set(k, 8, () => { k.ball(col, 1.7, 1.9, 1.7, 0, 7, 0, 2); k.ball(mix(col, '#f0a040', .4), 1.3, 1.2, 1.2, 0, 6.4, .7); for (let i = 0; i < 14; i++) { const q = i / 14 * TAU; k.limb(mix(col, '#000', .3), [Math.sin(q) * 1.4, 6.3, Math.cos(q) * 1.4], [Math.sin(q) * 1.9, 5.2, Math.cos(q) * 1.9], .2, .01); } for (let i = -2; i < 3; i++) k.limb(mix(col, '#f0a040', .3), [i * .3, 8.6, -.2], [i * .7, 10 - Math.abs(i) * .3, -.8], .16, .01); });
  set(k, 0, () => { k.limb(beak, [0, 7.5, 1.55], [0, 7.1, 2.6], .55, .1, 10); k.limb(beak, [0, 6.8, 1.5], [0, 6.75, 2.25], .3, .06, 8); }); both((x) => { set(k, 7, () => { k.ball('#f0e0a0', .26, .26, .2, x * .75, 7.85, 1.35); k.ball('#100804', .12, .14, .1, x * .78, 7.85, 1.53); });
    for (const f of [-1, 1]) set(k, 4, () => { const hip = [x * .9, 5.9, f * .7], kn = [x * 2, 4.6, f * 1.6], an = [x * 1.7, .3, f * 1.4]; flesh(k, '#c8a050', hip, kn, [.32, .2]); flesh(k, '#c8a050', kn, an, [.18, .12]); for (let j = -1; j < 2; j++) k.limb('#c8a050', an, [an[0] + j * .5, .06, an[2] + .7 * (j ? .7 : 1)], .1, .03); }); });
}
function quickling(k, c) {
  const skin = c.col('#c8d0d8'), J = body(k, { H: 3, B: .66, skin, lean: .3, squat: .3, legs: 1.1, arms: 1.1, torsoC: c.pick(['#2a5a7a', '#5a2a6a']), legC: '#2a2a3a', boot: '#1a1a24', hands: [[.25, .5, .18], null], grips: [true, false] });
  blade(k, J.hand[0], .9, .3, 1.1);
  headAt(k, J, 1.25, () => { skull(k, skin, { w: .9, jaw: .7, nose: .05 }); both((x) => eyeball(k, x * .12, .46, .29, .065, '#1a2a5a', '#e8f0ff')); ears(k, skin, .48, .42, .35, .08); set(k, 8, () => { for (let i = 0; i < 8; i++) k.limb('#f0f0ff', [(i % 3 - 1) * .12, .84, -.05 - (i % 2) * .1], [(i % 3 - 1) * .3, 1.1 - (i % 4) * .1, -.5 - (i % 3) * .12], .07, .006); }); });
}
function baindara(k, c) { // two feet of grey fur, blue about the eyes, horned, with gliding flaps
  const fur = c.col('#86868a'), J = body(k, { H: 2.2, B: 1.1, skin: fur, skinT: 8, legs: .75, arms: 1.2, squat: .4, feet: 'bare', claw: '#2a2420', hands: [[.42, .5, .06], [-.42, .5, .06]] });
  both((x) => { const i = x > 0 ? 0 : 1; set(k, 4, () => { sheet(k, mix(fur, '#a86a6a', .4), J.shoulder[i], J.elbow[i], around(J, .1).p); sheet(k, mix(fur, '#a86a6a', .4), J.elbow[i], J.hand[i], around(J, .1).p); }); });
  tail(k, fur, J.hip, [[0, -.2, -.4], [.15, -.3, -.75]], [.09, .06, .02]);
  headAt(k, J, 1.6, () => { skull(k, fur, { w: 1.05, jaw: .9, noNose: true }); both((x) => { k.ball('#3a6ac8', .14, .12, .08, x * .13, .46, .26); eyeball(k, x * .13, .46, .32, .065, '#10101a', '#e8c040'); set(k, 0, () => k.limb('#d8ccaa', [x * .18, .8, 0], [x * .3, 1.12, -.08], .065, .008)); }); ears(k, fur, .5, .3, .2); k.ball('#1a1214', .07, .05, .05, 0, .3, .33); fangs(k, .1, .31, .18, .13, 2); }, 8);
}
function monk(k, c, disciplined) {
  const skin = c.col(disciplined ? c.pick(SKIN) : '#d8cbb8'), J = body(k, { H: disciplined ? 5.9 : 5.6, B: disciplined ? 1.14 : .9, skin, muscle: true, lean: disciplined ? 0 : .3, squat: disciplined ? 0 : .25, feet: disciplined ? 'boot' : 'bare', claw: disciplined ? undefined : '#2a2018', hands: [(j) => [j.sh * .8, j.chest[1] - .2, j.chest[2] + 1.1], (j) => [-j.sh, j.chest[1] - .8, j.chest[2] + .8]] });
  skirt(k, J, disciplined ? '#d8ccb0' : '#4a4034', J.hipY * (disciplined ? .72 : .5), 1.1, .08, 3, disciplined ? .08 : .2); belt(k, J, .08);
  if (disciplined) both((x) => { const i = x > 0 ? 0 : 1; set(k, 1, () => flesh(k, '#4a3020', lerp(J.elbow[i], J.hand[i], .3), lerp(J.elbow[i], J.hand[i], .85), [.17, .12])); });
  headAt(k, J, .93, () => { c.head('bald', skin, '#181210'); if (disciplined) set(k, 2, () => k.ball('#b0683a', .2, .22, .06, 0, .6, -.36)); else set(k, 8, () => { for (let i = 0; i < 14; i++) { const a = PI * .45 + i / 13 * PI * 1.1; k.limb('#c8c0a8', [Math.sin(a) * .3, .7, Math.cos(a) * .3 - .04], [Math.sin(a) * .42, -.05 - (i % 3) * .12, Math.cos(a) * .38 - .1], .035, .008); } }); });
}
// the Sun-Scarred: black gothic plate chased with gold or silver, winged shoulders, a sun on the breast, a short sun lance
function sunBadge(k, J, col, t = .72, r = .2) { const a = around(J, t), z = a.p[2] + a.rz * 1.2; set(k, 2, () => { k.ball(col, r, r, .045, 0, a.p[1], z); if (!k.lo) for (let i = 0; i < 9; i++) { const q = -PI / 2 + i * PI / 8; k.limb(col, [Math.sin(q) * r * 1.15, a.p[1] + Math.cos(q) * r * 1.15, z], [Math.sin(q) * r * 2, a.p[1] + Math.cos(q) * r * 2, z - .02], .028, .004, 4); } k.box(col, r * 3.4, .04, .04, 0, a.p[1] - r * .5, z); }); }
function knight(k, c) {
  const steel = c.col(c.pick(['#26262c', '#1e2026', '#2a2830'])), trim = c.pick(['#d8ac3e', '#d8ac3e', '#c4c8d0']), edge = mix(steel, '#fff', .1);
  const J = body(k, { H: c.pick([5.8, 6, 6.2]), B: 1.12, skin: steel, skinT: 2, waist: .85, torsoC: steel, torsoT: 2, legC: steel, legT: 2, sleeve: steel, sleeveT: 2, boot: steel, handC: '#34343a', hands: [[.19, .48, .15], [-.2, .53, .17]], grips: [true, false] });
  plate(k, J, steel, 2, 1.1); sunBadge(k, J, trim);
  set(k, 2, () => { for (let i = 0; i < 4; i++) { const a = around(J, .1 - i * .11); k.loft(i % 2 ? steel : edge, [[0, a.p[1] - .1 - i * .06, a.p[2], a.rx * (1.2 + i * .09), a.rz * (1.2 + i * .1)], [0, a.p[1] + .1 - i * .06, a.p[2], a.rx * (1.12 + i * .08), a.rz * (1.12 + i * .09)]], 16, { open: 1 }); }
    both((x) => { const i = x > 0 ? 0 : 1; k.ball(steel, .42, .27, .44, x * (J.sh + .08), J.chest[1] - .02, J.chest[2]); k.ring(trim, .36, .03, x * (J.sh + .1), J.chest[1] + .02, J.chest[2], PI / 2, 0, 14); k.ball(steel, .17, .17, .17, ...J.knee[i]); k.ball(steel, .15, .15, .15, ...J.elbow[i]); k.cyl(trim, .09, .004, .3, J.elbow[i][0] + x * .12, J.elbow[i][1], J.elbow[i][2], 6, 0, 0, -x * PI / 2);
      for (const [a, b] of [[J.elbow[i], J.hand[i]], [J.knee[i], J.ankle[i]]]) k.limb(trim, add(lerp(a, b, .15), [0, 0, .15]), add(lerp(a, b, .8), [0, 0, .13]), .022, .016, 5);
      // tall swept extrusions from the shoulders, like wings
      const root = [x * J.sh * .75, J.chest[1], J.chest[2] - .42]; for (let j = 0; j < (k.lo ? 2 : 5); j++) { const q = j * (k.lo ? 2.6 : 1), tip = [x * (J.sh * .75 + .3 + q * .16), J.chest[1] + 2.1 - q * .34, J.chest[2] - .7 - q * .07]; k.limb(steel, root, tip, .075, .012, 5); if (!k.lo) k.limb(trim, lerp(root, tip, .55), tip, .028, .006, 4); } }); });
  cloak(k, J, '#141218', .45);
  const h = J.hand[0]; set(k, 1, () => k.cyl('#d8d0b8', .06, .06, 3.2, h[0], h[1] - 1.5, h[2] + .06, 8)); set(k, 2, () => { k.cyl('#141418', .1, .07, 1, h[0], h[1] + 1.7, h[2] + .06, 8); k.limb('#141418', [h[0], h[1] + 2.7, h[2] + .06], [h[0], h[1] + 3.15, h[2] + .06], .1, .006); k.ring(trim, .1, .028, h[0], h[1] + 1.8, h[2] + .06, PI / 2, 0, 10); });
  set(k, 6, () => k.ball('#ffd860', .05, .08, .05, h[0], h[1] + 2.35, h[2] + .15));
  both((x) => { const i = x > 0 ? 0 : 1; set(k, 2, () => k.ring('#c8743c', .12, .03, ...lerp(J.elbow[i], J.hand[i], .9), PI / 2, 0, 10)); });
  blade(k, J.hand[1], 1.4, 0, 2.9);
  headAt(k, J, 1, () => set(k, 2, () => { k.loft(steel, [[0, -.02, .02, .24, .26], [0, .2, .06, .34, .4], [0, .42, .04, .36, .42], [0, .66, -.02, .36, .4], [0, .9, -.08, .22, .26], [0, 1, -.14, .03, .05]], 16); set(k, 6, () => k.box('#ffb840', .42, .028, .03, 0, .48, .42)); k.box('#050506', .5, .075, .07, 0, .455, .405); k.loft(steel, [[0, .2, .4, .02, .05], [0, .36, .5, .03, .06], [0, .44, .42, .02, .03]], 8); k.box(trim, .045, .4, .045, 0, .62, .36, -.5); both((x) => { for (let j = 0; j < 3; j++) k.limb(j ? steel : trim, [x * .32, .62 - j * .09, -.08], [x * (.62 - j * .05), 1.3 - j * .24, -.34 - j * .1], .045, .006, 5); }); k.loft(steel, [[0, .2, -.34, .3, .1], [0, .12, -.56, .2, .04], [0, .1, -.68, .02, .02]], 8); }), 2);
}
function mephit(k, c) { // a small winged imp of fire or smoke
  const smoke = /smoke/.test(c.n), skin = c.col(smoke ? '#5a5a62' : '#c84a18'), J = body(k, { H: 3.4, B: .8, skin, lean: .3, squat: .35, arms: 1.15, claw: '#1a1008', feet: 'bare', hands: [[.3, .52, .16], [-.3, .52, .16]] });
  both((x) => { const S = [x * .15, J.chest[1], J.chest[2] - .2], E = [x * 1.2, J.chest[1] + .8, -.6], T = [[x * 2.1, J.chest[1] + .4, -.8], [x * 1.7, J.chest[1] - .5, -.8], [x * .9, J.chest[1] - .7, -.6]]; set(k, 4, () => { k.limb(skin, S, E, .07, .05); T.forEach((t) => k.limb(skin, E, t, .035, .01)); sheet(k, mix(skin, '#200808', .4), E, T[0], T[1]); sheet(k, mix(skin, '#200808', .4), E, T[1], T[2]); sheet(k, mix(skin, '#200808', .4), E, T[2], S); }); });
  tail(k, skin, J.hip, [[0, -.6, -.6], [.2, -.8, -1.3]], [.1, .06, .01]);
  headAt(k, J, 1.15, () => { skull(k, skin, { w: .95, jaw: .85, nose: .09 }); both((x) => { set(k, 6, () => k.ball('#ffe060', .055, .045, .04, x * .12, .47, .29)); k.limb('#241008', [x * .18, .82, .02], [x * .32, 1.1, -.12], .07, .006); }); ears(k, skin, .46, .34, .2); fangs(k, .2, .3, .2, .08, 4); });
}
function spriggan(k, c) { // three feet tall, with long nose, ears, fingers and sharp teeth
  const skin = c.col('#a89a6a'), J = body(k, { H: 3, B: .72, skin, lean: .25, squat: .28, arms: 1.25, handS: 1.7, claw: '#2a2014', torsoC: c.pick(['#4a5a2a', '#6a4a22', '#5a2a1a']), legC: '#3a3020', boot: '#4a2e1a', hands: [[.26, .5, .2], null] });
  skirt(k, J, '#4a3a22', J.hipY * .6, 1.2, .1, 3, .16); belt(k, J, .12);
  headAt(k, J, 1.35, () => { skull(k, skin, { w: .9, jaw: .85, noNose: true }); k.limb(skin, [0, .46, .3], [0, .3, .72], .06, .012); both((x) => eyeball(k, x * .12, .48, .29, .06, '#100804', '#d8e060')); ears(k, skin, .46, .55, .4, .1); fangs(k, .2, .3, .22, .08, 5); set(k, 3, () => { k.cyl('#7a2a1a', .36, .02, .8, 0, .72, -.1, 12, -.45); }); });
}
/* Ordinary folk. Archonteans stand 5'4" to 5'7", olive-skinned and dark-haired; others are taller or fairer */
function person(k, c) {
  if (/giant|ogre/.test(c.n)) return ogre(k, c);
  const R = c.R, fair = /thorcin|wiskin|halfbest|sir /.test(c.n), female = /woman|female|witch|priestess|queen|lady|girl|harpy/.test(c.n) || R() < .28, child = /child|boys?\b/.test(c.n), king = /king|lord|prince|emperor/.test(c.n), poor = c.role === 'poor' || /slave|cook/.test(c.n), thief = /bandit|brigand|thief|assassin/.test(c.n), war = c.role === 'war' || thief, robed = c.role === 'robe' || king || female && !war && R() < .65;
  const skin = c.col(c.pick(fair ? ['#d8ac88', '#c99a72', '#e0b896'] : SKIN)), hair = c.pick(fair ? ['#8a6a3a', '#a0602a', '#5a3a1e', '#777777'] : HAIR), col = c.col(c.pick(CLOTH)), H = child ? 3.6 : female ? 5.2 + R() * .35 : 5.4 + R() * (fair ? .7 : .35);
  const gown = king ? c.pick(['#5a1a4a', '#7a1a1a', '#1a3a6a']) : col, hold = poor ? null : c.role === 'robe' ? c.pick(['staff', 'book', null]) : war ? c.pick(thief ? ['dagger', 'dagger', null] : ['spear', 'sword', 'shield']) : king ? 'staff' : null, armoured = war && !thief && R() < .7, legs = c.pick(['#3a2a20', '#2e2e36', '#4a3a28']);
  const rest = R() < .5 ? [.03, .5, .19] : null, hands = [hold === 'book' ? [.08, .6, .17] : hold ? [.19, .48, .13] : robed ? rest : null, hold === 'book' ? [-.08, .6, .17] : hold === 'shield' || hold === 'spear' ? [-.19, .54, .17] : robed && rest ? [-rest[0], rest[1], rest[2]] : null];
  const J = body(k, { H, B: female ? .86 : /smith|arena|wrangler|sergeant/.test(c.n) ? 1.18 : .96 + R() * .12, sh: female ? .62 : .7, waist: female ? .84 : 1, skin, torsoC: poor ? '#8a7a60' : gown, legC: robed ? gown : poor ? skin : legs, sleeve: poor ? undefined : gown, long: robed || R() < .5, feet: poor ? 'bare' : 'boot', hands, grips: [!!hold, hold === 'shield' || hold === 'spear' || hold === 'book'] });
  const trim = c.pick(['#c8a050', '#8a3a2a', '#2a4a6a', '#d8ccb0']);
  if (robed) robe(k, J, gown, king ? '#d8b040' : trim);
  else if (poor) { skirt(k, J, '#7a6a50', J.hipY * .62, 1.2, .1, 3, .14); belt(k, J, .12, '#6a5a3a'); }
  else { tunic(k, J, col, J.hipY * (female ? .55 : .66)); belt(k, J, .14); }
  if (armoured) { plate(k, J, '#7a7e84', 2, 1.12); scales(k, J, '#8a8e94', .2, .92, 6, 16); strips(k, J, '#4a3424', J.hipY * .68, 11); }
  if (/cook/.test(c.n)) skirt(k, J, '#d8d2c0', J.hipY * .5, 1.12, .2);
  if (c.lead || king || !poor && !armoured && R() < .28) cloak(k, J, c.pick(['#6a1f1a', '#2a3a5a', '#3a4a2a', '#4a2a4a']), .55);
  if (hold === 'spear') { spear(k, J.hand[0], H + 1.4); shield(k, J.hand[1], 1.1); } if (hold === 'sword') blade(k, J.hand[0], 2.3); if (hold === 'dagger') blade(k, J.hand[0], 1.1, .1, 1.2); if (hold === 'shield') { blade(k, J.hand[0], 2.2); shield(k, J.hand[1], 1.2); } if (hold === 'staff') staff(k, J.hand[0], H + .6, (x, y, z) => set(k, 2, () => k.ball('#c9a040', .14, .18, .14, x, y, z)));
  if (hold === 'book') { const m = lerp(J.hand[0], J.hand[1], .5); set(k, 1, () => k.box('#7a3b2e', .9, .08, .6, m[0], m[1] - .08, m[2] + .1, .5)); set(k, 3, () => k.box('#e6dcc0', .8, .06, .52, m[0], m[1] + .0, m[2] + .1, .5)); }
  headAt(k, J, child ? 1.15 : .93, () => c.head(armoured ? 'soldier' : king ? 'king' : female ? 'woman' : poor && R() < .4 ? 'bald' : 'man', skin, hair));
}
/* Hair and beards over a bare head (neck at 0, crown about .95, face towards +z) */
function hairdo(k, style, col, seed = 0) {
  if (style === 'bald') return;
  const cap = (lift = 0) => k.loft(col, [[0, .42, -.17, .33, .22], [0, .6, -.11, .358, .32], [0, .76 + lift * .5, -.06, .345, .37], [0, .91 + lift, -.05, .26, .29], [0, 1 + lift, -.05, .05, .06]], 16, { fold: .03, n: 13 });
  set(k, 8, () => {
    if (style === 'tonsure') return k.loft(col, [[0, .36, -.16, .34, .22], [0, .55, -.11, .355, .31], [0, .68, -.08, .34, .34]], 16, { open: 1 });
    cap(style === 'curls' || style === 'mop' ? .04 : 0);
    if (style === 'curls') { for (let i = 0; i < (k.lo ? 7 : 24); i++) { const a = i * 2.4 + seed, h = .6 + (i % 5) * .085, r = .33 - Math.max(0, h - .76) * .7, z = Math.cos(a) * r - .07; if (z > .16 && h < .78) continue; k.ball(col, .1, .095, .1, Math.sin(a) * r, h, z); } }
    if (style === 'mop') for (let i = -3; i <= 3; i++) k.limb(col, [i * .075, .88, .14], [i * .1 + .03, .66 - (i & 1) * .05, .29], .075, .012);
    if (style === 'long' || style === 'shaggy') k.loft(col, [[0, style === 'long' ? -.45 : -.1, -.22, .28, .1], [0, .02, -.22, .37, .16], [0, .4, -.18, .38, .24], [0, .7, -.1, .34, .3]], 14, { fold: style === 'long' ? .05 : .12, n: 10 });
    if (style === 'braids') both((x) => { let p = [x * .31, .5, -.05]; for (let i = 0; i < (k.lo ? 2 : 6); i++) { const q = [x * (.34 + i * (k.lo ? .03 : .008)), p[1] - (k.lo ? .45 : .14), .02 + i * .025]; k.ball(col, .085, .1, .085, ...lerp(p, q, .5)); p = q; } k.ball('#a83a2a', .05, .04, .05, ...p); });
    if (style === 'bun') { k.ball(col, .2, .19, .19, 0, .84, -.34); k.ring('#a83a2a', .13, .025, 0, .8, -.27, PI / 2 - .8, 0, 10); }
    if (style === 'tail') { k.limb(col, [0, .66, -.36], [0, .34, -.52], .14, .09); k.limb(col, [0, .34, -.52], [0, -.08, -.46], .09, .02); k.ring('#4a2a1a', .1, .025, 0, .52, -.44, PI / 2 - .5, 0, 10); }
  });
}
function beard(k, style, col) {
  if (!style) return;
  set(k, 8, () => {
    if (style === 'full' || style === 'braided' || style === 'long') { const L = style === 'full' ? -.2 : -.55; k.loft(col, [[0, L, .26, .04, .035], [0, L * .45, .24, .17, .09], [0, .0, .22, .25, .15], [0, .16, .14, .29, .19], [0, .32, .04, .31, .23]], 14, { fold: .08, n: 9 }); if (style === 'braided') both((x) => { k.limb(col, [x * .09, -.3, .3], [x * .13, -.72, .32], .055, .02); k.ring('#c9a040', .045, .016, x * .115, -.56, .31, PI / 2, 0, 8); }); }
    if (style === 'chin') k.loft(col, [[0, -.12, .26, .03, .03], [0, .02, .26, .1, .06], [0, .15, .24, .13, .07]], 10);
    if (style !== 'sideburns' && style !== 'chin') both((x) => k.limb(col, [x * .02, .3, .36], [x * .17, .2, .31], .04, .012, 5));
    if (style === 'sideburns') both((x) => k.loft(col, [[x * .24, .12, .14, .06, .07], [x * .3, .32, .08, .07, .11], [x * .31, .55, .02, .05, .09]], 8));
  });
}
const headwear = {
  cap: (k, col, seed) => set(k, 3, () => { k.loft(col, [[0, .72, -.05, .38, .4], [0, .92, -.07, .34, .36], [0, 1.06, -.12, .2, .24], [0, 1.1, -.14, .03, .04]], 14); k.limb(['#c8402a', '#d8d0b0', '#3a7a4a'][seed % 3], [.3, .86, -.05], [.52, 1.28, -.34], .055, .006); }),
  brim: (k, col) => set(k, 3, () => { k.cyl(col, .56, .54, .06, 0, .74, -.04, 18); k.loft(col, [[0, .76, -.04, .36, .37], [0, 1.02, -.05, .3, .31], [0, 1.08, -.05, .06, .06]], 14); k.ring('#c8a050', .35, .03, 0, .82, -.04, PI / 2, 0, 14); }),
  scarf: (k, col) => set(k, 3, () => { k.loft(col, [[0, .46, -.2, .34, .24], [0, .68, -.1, .375, .37], [0, .9, -.07, .28, .31], [0, 1.01, -.07, .04, .05]], 16, { fold: .02, n: 9 }); k.ball(col, .11, .08, .09, 0, .48, -.42); k.limb(col, [0, .46, -.42], [.1, .14, -.44], .07, .012); }),
  hood: (k, col) => set(k, 3, () => k.loft(col, [[0, -.05, -.2, .38, .24], [0, .4, -.2, .42, .34], [0, .76, -.14, .41, .38], [0, 1.02, -.12, .25, .29], [0, 1.1, -.14, .03, .05]], 16, { fold: .03, n: 9 })),
  helm: (k, col) => set(k, 2, () => { k.loft(col, [[0, .62, -.05, .39, .41], [0, .84, -.05, .37, .39], [0, 1.01, -.06, .2, .22], [0, 1.08, -.06, .03, .03]], 16); k.ring(mix(col, '#000', .3), .39, .035, 0, .65, -.05, PI / 2, 0, 16); }),
};
// a row of studs round the body, for studded leather
function studs(k, J, col, rows = 3) { if (k.lo) return; set(k, 2, () => { for (let i = 0; i < rows; i++) { const a = around(J, .25 + i * .7 / rows); for (let j = 0; j < 11; j++) { const q = (j + (i % 2) / 2) / 11 * TAU; k.ball(col, .022, .022, .022, a.p[0] + Math.sin(q) * a.rx * 1.14, a.p[1], a.p[2] + Math.cos(q) * a.rz * 1.14); } } }); }
function apron(k, J, col, from = .34) { const a = around(J, from), u = J.u; set(k, 3, () => { const z = a.p[2] + a.rz * 1.36; k.loft(col, [[0, J.hipY * .36, z + .12 * u, a.rx * .82, .03], [0, J.hipY * .75, z + .07 * u, a.rx * .72, .03], [0, a.p[1], z, a.rx * .56, .025]], 12, { fold: .03, n: 7 }); }); }
function sling(k, J, x) { const a = around(J, .1); if (k.lo) return; set(k, 1, () => { k.limb('#6a4a2a', [x * a.rx * 1.12, a.p[1], a.p[2] + .05], [x * a.rx * 1.2, a.p[1] - .42, a.p[2] + .18], .018, .018, 5); k.ball('#4a3020', .07, .09, .06, x * a.rx * 1.2, a.p[1] - .45, a.p[2] + .18); }); }
/* Small folk: about three feet tall, curly-headed, with large bare feet. Men and women; working folk, fighters in studded
   leather, hooded thieves and their leaders */
function halfling(k, c) {
  const R = c.R, n = c.n, auto = /automaton/.test(n), chief = /phlebotomas|plumthorn|chief/.test(n), second = /roskelly|carloman|lieutenant/.test(n), thief = /thie(f|ves)/.test(n), fighter = !thief && /fighter|guard/.test(n);
  const female = /female|kerrie|phoebe/.test(n) || !chief && !/\bmale|big jacoby|milo|corbel/.test(n) && R() < (fighter || thief || second ? .3 : .45);
  if (auto) k.mono = '#b08a4a';
  const skin = c.col(c.pick(['#d8ac88', '#c99a72', '#b98a62', '#e0b896'])), hair = c.pick(['#5a3a20', '#8a5a28', '#2a1c12', '#a0602a', '#c89a58']), shirt = c.pick(['#d8ccb0', '#c8b890', '#b8c0b8', '#d0a888']);
  const coat = c.pick(['#6a7a3a', '#8a4a2a', '#3a5a6a', '#7a3a4a', '#b0842a', '#4a6a4a', '#7a5a8a']), legs = c.pick(['#5a4028', '#3a3a44', '#6a5a3a']), B = chief ? 1.3 : female ? 1.02 : c.pick([1, 1.12, 1.24]);
  const arm = chief ? 'axe' : second ? 'sword' : thief ? 'dagger' : fighter ? c.pick(['spear', 'spear', 'club']) : null;
  const J = body(k, { H: c.pick([3.05, 3.2, 3.35]) + (chief ? .15 : 0), B, legs: .86, sh: female ? .64 : .7, waist: female ? .86 : 1.08, skin, torsoC: chief ? '#70747a' : shirt, torsoT: chief ? 2 : 3, legC: female && !fighter && !thief ? shirt : legs, sleeve: chief ? '#70747a' : thief ? '#2e2a2c' : shirt, sleeveT: chief ? 2 : 3, long: chief || thief || R() < .4, feet: 'bare', footS: 1.6, hands: [arm ? [.22, .47, .14] : null, fighter || chief ? [-.2, .5, .17] : null], grips: [!!arm, fighter || chief] });
  if (!k.lo) set(k, 8, () => both((x) => { const an = J.ankle[x > 0 ? 0 : 1], u = J.u * 1.6; for (let i = 0; i < 5; i++) k.ball(mix(hair, '#000', .15), .03 * u, .025 * u, .035 * u, an[0] + (i % 3 - 1) * .045 * u, an[1] - .14 * u, an[2] + (.12 + i * .045) * u); }));
  if (chief) { scales(k, J, '#8a8e94', .1, .98, 8, 16); skirt(k, J, '#5a5e66', J.hipY * .6, 1.18, .12, 2); belt(k, J, .14, '#3a2414', 1.18, .14); cloak(k, J, '#7a1a2a', .45); set(k, 8, () => k.ring('#d8c8a8', .34, .1, 0, J.chest[1] + .1, J.chest[2] - .05, PI / 2 - .25, 0, 14)); shield(k, J.hand[1], .72, '#5a2a20', '#b08a3c'); }
  else if (fighter) { plate(k, J, '#6a4424', 1, 1.12); studs(k, J, '#b8b4a8'); strips(k, J, '#4a2e18', J.hipY * .66, 10); belt(k, J, .14, '#2e1c10', 1.2, .14); shield(k, J.hand[1], .72, c.pick(['#7a4b2a', '#5a3a1a', '#6a5a2a'])); sling(k, J, 1); }
  else if (thief) { plate(k, J, '#3a2c22', 1, 1.11); skirt(k, J, '#2e2420', J.hipY * .7, 1.14, .12, 1); belt(k, J, .14, '#1a1210', 1.18, .12); harness(k, J, '#2a1c14', 1); sling(k, J, -1); }
  else if (second) { tunic(k, J, coat, J.hipY * .42, 3, 1.14); belt(k, J, .14, '#2e2016', 1.24, .14); if (!k.lo) set(k, 2, () => { for (let i = 0; i < 4; i++) { const a = around(J, .34 + i * .18); k.ball('#d8b040', .035, .035, .025, 0, a.p[1], a.p[2] + a.rz * 1.18); } }); }
  else if (female) { plate(k, J, coat, 3, 1.1); skirt(k, J, c.pick(['#6a4a5a', '#4a6a5a', '#8a5a3a', '#5a5a7a', '#9a7a3a']), J.hipY * .22, 1.4, .24, 3, .1); if (R() < .6) apron(k, J, c.pick(['#e8e2d0', '#d8c8a0', '#c8d0c0'])); belt(k, J, .24, '#4a3020', 1.14, .1); }
  else { plate(k, J, coat, 3, 1.12); belt(k, J, .14, '#3a2414', 1.16, .12); skirt(k, J, coat, J.hipY * .8, 1.1, .12); if (!k.lo) set(k, 2, () => { for (let i = 0; i < 3; i++) { const a = around(J, .3 + i * .2); k.ball('#d8b040', .03, .03, .02, .05, a.p[1], a.p[2] + a.rz * 1.16); } }); if (R() < .35) apron(k, J, '#7a5a3a', .2); }
  const h = J.hand[0];
  if (arm === 'spear') spear(k, h, 4.3); if (arm === 'club') club(k, h, 1.5); if (arm === 'sword') blade(k, h, 1.5, .2); if (arm === 'dagger') { blade(k, h, .9, .1, 1.1); if (R() < .5) blade(k, J.hand[1], .8, .1, 1.3); }
  if (arm === 'axe') { set(k, 1, () => k.cyl(WOOD, .045, .045, 2.6, h[0], h[1] - .8, h[2] + .08, 7)); set(k, 2, () => both((x) => { k.push(h[0], h[1] + 1.6, h[2] + .08, 0, .8); k.loft(IRON, [[x * .06, 0, 0, .04, .18], [x * .34, 0, 0, .03, .34], [x * .56, 0, 0, .004, .5]], 8); k.pop(); })); set(k, 1, () => { k.limb('#8a5a2a', [-.55, J.hipY * .7, J.chest[2] - .55], [.45, J.chest[1] + .75, J.chest[2] - .62], .035, .035, 5); k.limb('#d8d0c0', [-.55, J.hipY * .7, J.chest[2] - .55], [.45, J.chest[1] + .75, J.chest[2] - .62], .006, .006, 4); }); }
  const style = female ? c.pick(['braids', 'bun', 'long', 'curls', 'tail']) : c.pick(['curls', 'curls', 'curls', 'mop', 'shaggy']), hat = fighter ? (R() < .45 ? 'helm' : null) : thief ? (R() < .65 ? 'hood' : null) : second ? 'brim' : chief || auto ? null : female ? (R() < .3 ? 'scarf' : null) : R() < .2 ? 'cap' : R() < .12 ? 'brim' : null;
  headAt(k, J, 1.32, () => {
    c.head('bald', skin, hair); hairdo(k, hat === 'hood' ? 'mop' : style, hair, c.seed);
    set(k, 4, () => { if (!k.lo) { k.ball(mix(skin, '#c85a4a', .3), .07, .062, .07, 0, .35, .38); both((x) => k.ball(mix(skin, '#c85a4a', .22), .085, .07, .05, x * .17, .34, .24)); } });
    if (!female) beard(k, chief ? 'sideburns' : R() < .4 ? c.pick(['sideburns', 'sideburns', 'chin']) : null, hair);
    if (chief) beard(k, 'chin', hair);
    if (hat) headwear[hat](k, hat === 'helm' ? '#8a8e94' : hat === 'hood' ? '#2a2826' : hat === 'brim' ? mix(coat, '#000', .3) : coat, c.seed);
  });
  k.mono = null;
}
function dwarf(k, c) {
  const skin = c.col(c.pick(['#c99a72', '#a87a5a', '#8a7a74'])), hair = c.pick(['#7a4a24', '#3a2a1a', '#9a9a9a', '#a04a20']), J = body(k, { H: 4.3, B: 1.5, legs: .82, arms: 1.08, skin, torsoC: '#5a4030', legC: '#3a2a20', sleeve: '#5a4030', long: true, stance: .46, hands: [[.24, .46, .15], null], grips: [true, false] });
  plate(k, J, '#6a6e74', 2, 1.1); scales(k, J, '#7a7e84', .2, .92, 5, 16); skirt(k, J, '#4a3424', J.hipY * .6, 1.2, .1, 1); belt(k, J, .14, '#2e2016', 1.2, .2);
  const h = J.hand[0]; set(k, 1, () => k.cyl(WOOD, .06, .055, 3.2, h[0], .5, h[2] + .05, 8)); set(k, 2, () => { k.push(h[0], 3.3, h[2] + .05); k.loft(IRON, [[0, 0, -.12, .09, .13], [0, 0, .1, .08, .14], [0, -.02, .4, .05, .3], [0, -.05, .62, .012, .48]], 10, { axis: 'z' }); k.pop(); });
  headAt(k, J, 1.22, () => { c.head('man', skin, hair); set(k, 8, () => k.loft(hair, [[0, -.7, .34, .05, .04], [0, -.4, .34, .2, .1], [0, -.08, .32, .3, .17], [0, .2, .2, .32, .2], [0, .32, .08, .3, .22]], 14, { fold: .08, n: 9 })); });
}
function zombie(k, c) {
  const skin = c.col(c.pick(['#7f8466', '#8a8a72', '#6e7460'])), cloth = c.pick(['#4c443a', '#5a5348', '#3f4440']), J = body(k, { H: 5.6, B: .96, skin, lean: .28, squat: .14, stance: .4, torsoC: cloth, legC: cloth, shinC: undefined, feet: 'bare', hands: [(j) => [j.sh * .9, j.chest[1] - .3 - c.R() * .5, j.chest[2] + 1.8], (j) => [-j.sh * 1.1, j.chest[1] - .9 - c.R() * .8, j.chest[2] + 1.3]] });
  skirt(k, J, cloth, J.hipY * .6, 1.2, .14, 3, .25); spots(k, J, '#4a2a22', 9, .08, c.seed + 3, true);
  if (!k.lo) { const side = c.seed % 2 ? 1 : -1; set(k, 4, () => { const a = around(J, .62); k.ball('#3a120e', a.rx * .42, .34, .12, side * a.rx * .5, a.p[1], a.p[2] + a.rz * .86, 2); }); set(k, 0, () => { for (let i = 0; i < 4; i++) { const a = around(J, .5 + i * .075); k.limb('#c8bc98', [side * a.rx * .12, a.p[1], a.p[2] + a.rz * 1.1], [side * a.rx * .84, a.p[1] + .06, a.p[2] + a.rz * .74], .03, .022, 5); } }); set(k, 3, () => { for (let i = 0; i < 12; i++) { const q = i * 2.4 + c.seed, a = around(J, i < 7 ? .06 : .86), p = [Math.sin(q) * a.rx * 1.16, a.p[1], a.p[2] + Math.cos(q) * a.rz * 1.2], l = .5 + (i % 4) * .22; sheet(k, mix(cloth, '#000', (i % 3) * .14), add(p, [-.11, 0, 0]), add(p, [.11, 0, 0]), add(p, [(i % 2 ? .08 : -.08), -l, .05])); } }); }
  headAt(k, J, .95, () => { skull(k, skin, { w: .95, jaw: .95, noNose: true }); both((x) => { k.ball('#1a1410', .075, .06, .05, x * .12, .46, .28); set(k, 7, () => k.ball('#c8c8a0', .035, .035, .03, x * .12, .46, .31)); }); k.box('#1a0a06', .2, .09, .05, 0, .16, .29, 0, 0, .15); set(k, 8, () => { for (let i = 0; i < 9; i++) k.limb('#2a2620', [(i - 4) * .06, .86 - Math.abs(i - 4) * .025, -.08], [(i - 4) * .1, .3 + (i % 3) * .15, -.4 + (i % 2) * .1], .03, .006); }); }, 4, .18);
}
/* ---- people with a side of their own ---- */
const FAIR = ['#d8ac88', '#c99a72', '#e0b896'], FAIRHAIR = ['#c89a58', '#a0602a', '#b84a1a', '#8a6a3a'];
const isFemale = (c, share = .35) => /female|woman/.test(c.n) || !/\bmale\b/.test(c.n) && c.R() < share;
const isChild = (c) => /child|boys\b/.test(c.n);
// the usual human figure: returns the body for dressing
function folk(k, c, o) {
  const female = o.female, child = isChild(c), H = o.H ?? (child ? 3.6 : female ? 5.25 + c.R() * .3 : 5.45 + c.R() * .35);
  return body(k, { H, B: (o.B ?? (female ? .88 : 1)), sh: female ? .62 : .7, waist: female ? .84 : 1, ...o });
}
function face2(k, c, J, o) { headAt(k, J, o.s ?? (isChild(c) ? 1.15 : .93), () => { c.head('bald', o.skin, o.hair); hairdo(k, o.style, o.hair, c.seed); beard(k, o.beard, o.hair); o.hat && headwear[o.hat](k, o.hatC, c.seed); o.extra && o.extra(); }); }
// the Eighth Collegium: deep blue and silver. War mages robed with a crystal-headed staff, the converts in mail and tabard
function priscian(k, c) {
  const female = isFemale(c, .4), mage = /war mage|wizard/.test(c.n), skin = c.col(c.pick([...SKIN, ...FAIR])), hair = c.pick([...HAIR, ...FAIRHAIR]), blue = c.pick(['#1e3470', '#24407e', '#1a2a5a']), silver = '#c8ccd8';
  const J = folk(k, c, { female, skin, torsoC: mage ? blue : '#70747c', torsoT: mage ? 3 : 2, legC: '#22263a', sleeve: mage ? blue : '#70747c', sleeveT: mage ? 3 : 2, long: true, boot: '#2a2026', hands: [[.19, .49, .14], mage ? null : [-.2, .53, .17]], grips: [true, !mage] });
  if (mage) { robe(k, J, blue, silver); plate(k, J, '#4a2a6a', 3, 1.2); belt(k, J, .3, silver, 1.26, .1); cloak(k, J, '#101830', .4); staff(k, J.hand[0], J.H + .7, (x, y, z) => { set(k, 2, () => k.ring(silver, .17, .03, x, y + .12, z, 0, 0, 12)); set(k, 6, () => k.ball('#8ab8ff', .09, .15, .09, x, y + .12, z)); }); }
  else { scales(k, J, '#8a8e94', .2, .95, 6, 16); tunic(k, J, blue, J.hipY * .55, 3, 1.14); belt(k, J, .14, '#1a1418', 1.26, .14); blade(k, J.hand[0], 2.3); shield(k, J.hand[1], 1, blue, silver); }
  if (!k.lo) { const a = around(J, .72), z = a.p[2] + a.rz * (mage ? 1.3 : 1.22); set(k, 2, () => { for (let i = 0; i < 8; i++) k.box(silver, .025, .34, .025, 0, a.p[1] - .17, z, 0, 0, i * PI / 8); }); const w = around(J, .12); set(k, 1, () => k.box('#4a2a1a', .34, .4, .18, w.rx * 1.3, w.p[1] - .46, w.p[2] + .1, 0, .9)); }
  face2(k, c, J, { skin, hair, style: female ? c.pick(['bun', 'tail', 'long']) : c.pick(['curls', 'shaggy', 'tail', 'tonsure']), beard: !female && c.R() < .3 ? c.pick(['chin', 'full']) : null, hat: mage && c.R() < .35 ? 'hood' : !mage && c.R() < .5 ? 'helm' : null, hatC: mage ? blue : '#9aa0aa' });
}
// a knight's junior: dark quilted coat, a tabard with the rising sun, a pack
function varlet(k, c) {
  const female = isFemale(c, .5), skin = c.col(c.pick([...SKIN, ...FAIR])), hair = c.pick(HAIR);
  const J = folk(k, c, { female, H: female ? 5 : 5.3, B: .9, skin, torsoC: '#2a2830', legC: '#24222a', sleeve: '#2a2830', long: true, boot: '#1c1a1e', hands: [[.19, .48, .14], null], grips: [true, false] });
  tunic(k, J, '#1c1a22', J.hipY * .62, 3, 1.14); belt(k, J, .14, '#4a3420', 1.24, .14); sunBadge(k, J, '#d8ac3e', .7, .16); harness(k, J, '#4a3420', 1);
  set(k, 1, () => k.box('#6a5232', .9 * J.u, 1 * J.u, .45 * J.u, 0, J.chest[1] - 1.1 * J.u, J.chest[2] - .75 * J.u));
  blade(k, J.hand[0], 2);
  face2(k, c, J, { skin, hair, style: female ? c.pick(['tail', 'bun']) : c.pick(['shaggy', 'curls', 'mop']) });
}
// the oathbound: ancient, long white hair, mail under a faded and tattered yellow surcoat
function oathbound(k, c) {
  const skin = c.col(c.pick(['#c8a890', '#b89880', '#d0b4a0'])), hair = '#e4e2da', yellow = '#c0a84a', lord = /publius|commander/.test(c.n);
  const J = folk(k, c, { female: false, H: 5.6, B: .94, skin, torsoC: '#6a6e74', torsoT: 2, legC: '#5a5e64', legT: 2, sleeve: '#6a6e74', sleeveT: 2, long: true, lean: .14, boot: '#3a2a1c', hands: [[.19, .47, .14], [-.2, .53, .17]], grips: [true, true] });
  scales(k, J, '#8a8e94', .2, .95, 7, 16); tunic(k, J, yellow, J.hipY * .55, 3, 1.14); belt(k, J, .14, '#3a2414', 1.24, .14);
  if (!k.lo) { const a = around(J, .68), z = a.p[2] + a.rz * 1.22, ink = '#4a1a1a', y = a.p[1] - .16; set(k, 3, () => { for (const [x0, y0, x1, y1] of [[-.24, 0, -.24, .32], [-.24, .32, -.15, .14], [-.15, .14, -.06, .32], [-.06, .32, -.06, 0], [.1, 0, .1, .32], [.03, 0, .17, 0], [.03, .32, .17, .32]]) k.limb(ink, [x0, y + y0, z], [x1, y + y1, z], .025, .025, 4); for (let i = 0; i < 9; i++) { const b = around(J, .02), q = i * .7; sheet(k, mix(yellow, '#3a2a10', .3), [Math.sin(q) * b.rx * 1.2, J.hipY * .57, Math.cos(q) * b.rz * 1.3], [Math.sin(q + .25) * b.rx * 1.2, J.hipY * .57, Math.cos(q + .25) * b.rz * 1.3], [Math.sin(q + .12) * b.rx * 1.3, J.hipY * (.36 + (i % 3) * .05), Math.cos(q + .12) * b.rz * 1.4]); } }); }
  if (lord) cloak(k, J, '#8a7430', .5); blade(k, J.hand[0], 3, 0, .5); shield(k, J.hand[1], 1.05, '#8a7a3a', '#6a6050');
  face2(k, c, J, { skin, hair, style: 'long', beard: c.pick(['full', 'long', 'chin']), extra: () => { if (!k.lo) set(k, 4, () => both((x) => { for (let i = 0; i < 3; i++) k.limb(mix(skin, '#000', .28), [x * .06, .62 + i * .055, .325], [x * .2, .63 + i * .05, .3], .008, .006, 4); k.limb(mix(skin, '#000', .25), [x * .09, .36, .36], [x * .17, .2, .31], .009, .006, 4); })); } });
}
// wild folk of the cliff foot: matted hair, heavy brows, hides
function caveman(k, c) {
  const female = isFemale(c), child = isChild(c), lead = c.lead || /sub-chief/.test(c.n), skin = c.col(c.pick(['#a8724a', '#97653f', '#b98a62'])), hair = c.pick(['#181210', '#3a2416', '#5a3a1e']), hide = c.pick(['#7a5a34', '#5a3e26', '#8a7050', '#4a3a2a']);
  const J = folk(k, c, { female, H: child ? 3.4 : female ? 5 : 5.6, B: female ? 1 : 1.22, skin, muscle: !female, lean: .26, squat: .16, arms: 1.12, jut: .14, stance: .46, feet: 'bare', hands: [child ? null : [.21, .45, .15], null], grips: [!child, false] });
  skirt(k, J, hide, J.hipY * .46, 1.6, .2, 8, .14); if (female) plate(k, J, hide, 8, 1.1); else set(k, 8, () => { const a = around(J, .96), b = around(J, .15); k.limb(hide, [-J.sh * .7, a.p[1] + .1, a.p[2] + a.rz * .5], [b.rx * .7, b.p[1], b.p[2] + b.rz * .9], .16, .2); k.limb(hide, [-J.sh * .7, a.p[1] + .1, a.p[2] + a.rz * .3], [b.rx * .5, b.p[1], b.p[2] - b.rz], .16, .2); });
  belt(k, J, .1, '#3a2a1a', 1.2, .1);
  if (lead) { cloak(k, J, '#4a3420', .9); set(k, 0, () => { for (let i = 0; i < 9; i++) { const a = around(J, .94), q = -1 + i * .25; k.cyl('#e0d6b8', .035, .004, .24, Math.sin(q) * a.rx * 1.05, a.p[1] - .2 - Math.cos(q) * .14, a.p[2] + Math.cos(q) * a.rz * 1.2, 4, PI); } }); }
  if (!child) { c.R() < .5 ? club(k, J.hand[0], 2.3) : (spear(k, J.hand[0], 5.6, '#6a6660')); }
  face2(k, c, J, { skin, hair, style: c.pick(['shaggy', 'long', 'shaggy']), beard: !female && !child ? c.pick(['full', 'long', 'full']) : null, extra: () => set(k, 4, () => k.box(mix(skin, '#000', .12), .5, .1, .14, 0, .54, .25)) });
}
// the Guild of Service: mustard and brown livery, keys at the belt; officers carry a mace and wear a chain
function guildsman(k, c) {
  const boss = /master|sergeant|overseer/.test(c.n), female = isFemale(c, .2), skin = c.col(c.pick(SKIN)), hair = c.pick(HAIR), mustard = boss ? '#8a6a1a' : '#b08a2a', brown = '#4a2e1c';
  const J = folk(k, c, { female, B: boss ? 1.14 : undefined, skin, torsoC: brown, legC: brown, sleeve: brown, long: true, boot: '#2e1e12', hands: [[.19, .48, .14], null], grips: [true, false] });
  tunic(k, J, mustard, J.hipY * .6); belt(k, J, .14, '#2e1e12', 1.2, .18);
  if (!k.lo) { const a = around(J, .1); set(k, 2, () => { k.ring('#b8b0a0', .11, .022, -a.rx * .9, a.p[1] - .16, a.p[2] + a.rz * 1.05, 0, 0, 10); for (let i = 0; i < 3; i++) k.box('#8a8a80', .04, .3, .03, -a.rx * .9 + (i - 1) * .08, a.p[1] - .54, a.p[2] + a.rz * 1.08, 0, 0, (i - 1) * .18); }); }
  if (boss) { cloak(k, J, '#3a2416', .55); set(k, 2, () => { const a = around(J, .8); k.ring('#d8b040', a.rx * .7, .035, 0, a.p[1] + .16, a.p[2] + a.rz * .55, PI / 2 - .7, 0, 18); }); mace(k, J.hand[0]); }
  else c.R() < .5 ? club(k, J.hand[0], 1.6) : staff(k, J.hand[0], J.H + .2, null);
  face2(k, c, J, { skin, hair, style: female ? c.pick(['bun', 'tail']) : c.pick(['curls', 'shaggy', 'tonsure', 'bald']), beard: !female && c.R() < .35 ? c.pick(['chin', 'full', 'sideburns']) : null, hat: c.R() < .35 ? 'brim' : null, hatC: brown });
}
// people held as slaves: a sack tunic, bare feet, an iron collar, head bowed
function slave(k, c) {
  const female = isFemale(c, .45), skin = c.col(c.pick([...SKIN, ...FAIR])), hair = c.pick([...HAIR, ...FAIRHAIR]), sack = c.pick(['#8a7a5a', '#7a6a50', '#968870']);
  const J = folk(k, c, { female, B: female ? .8 : .88, skin, lean: .28, squat: .1, feet: 'bare', hands: c.R() < .4 ? [[.04, .5, .2], [-.04, .5, .2]] : [null, null] });
  plate(k, J, sack, 3, 1.1); skirt(k, J, sack, J.hipY * (female ? .36 : .5), 1.55, .2, 3, .1); belt(k, J, .14, '#5a4a30', 1.16, .07);
  set(k, 2, () => k.ring('#5a5c60', .22 * J.u, .045 * J.u, 0, J.neck[1] + .02, J.neck[2], PI / 2 + .2, 0, 14));
  face2(k, c, J, { skin, hair, style: female ? c.pick(['long', 'shaggy']) : c.pick(['shaggy', 'mop', 'bald']), beard: !female && c.R() < .35 ? 'full' : null });
}
// arena hands: bare arms, a leather apron and cross-straps, a whip and net or a fork
function wrangler(k, c) {
  const female = isFemale(c, .2), skin = c.col(c.pick([...SKIN, ...FAIR])), hair = c.pick(HAIR), tool = c.pick(['whip', 'fork', 'whip']);
  const J = folk(k, c, { female, B: female ? 1 : 1.24, skin, muscle: !female, legC: '#3a2a20', torsoC: female ? '#5a4030' : undefined, boot: '#2e1e12', stance: .46, hands: [[.22, .46, .14], null], grips: [true, false] });
  skirt(k, J, '#5a3a22', J.hipY * .6, 1.16, .2, 1); harness(k, J, '#3a2414', 1); belt(k, J, .14, '#2e1a10', 1.2, .22);
  both((x) => { const i = x > 0 ? 0 : 1; set(k, 1, () => flesh(k, '#4a3020', lerp(J.elbow[i], J.hand[i], .35), lerp(J.elbow[i], J.hand[i], .86), [.17, .12])); });
  set(k, 1, () => k.ball('#4a3020', .34, .22, .36, J.sh + .05, J.chest[1], J.chest[2]));
  const h = J.hand[0];
  if (tool === 'whip') set(k, 1, () => { k.limb('#2a1a10', add(h, [0, -.2, 0]), add(h, [0, .35, .2]), .06, .045); let p = add(h, [0, .35, .2]); for (let i = 1; i <= 12; i++) { const t = i / 12, q = [h[0] + Math.sin(t * 9) * .5 * t + t * .4, Math.max(.06, h[1] + .35 - t * (h[1] + .5)), h[2] + .2 + Math.sin(t * PI) * .7]; k.limb('#2a1a10', p, q, .04 * (1 - t * .7), .04 * (1 - t * .75), 5); p = q; } });
  else { spear(k, h, 6.4); set(k, 2, () => both((x) => { k.limb(IRON, [h[0], h[1] + 2.9, h[2] + .04], [h[0] + x * .28, h[1] + 3.1, h[2] + .04], .04, .04); k.limb(IRON, [h[0] + x * .28, h[1] + 3.1, h[2] + .04], [h[0] + x * .28, h[1] + 3.65, h[2] + .04], .04, .006); })); }
  face2(k, c, J, { skin, hair, style: female ? 'tail' : c.pick(['bald', 'bald', 'shaggy', 'tail']), beard: !female && c.R() < .6 ? c.pick(['full', 'chin', 'sideburns']) : null });
}
// Archontean officials and scholars: olive-skinned and dark, a white gown with a coloured stripe, scroll in hand
function official(k, c) {
  const female = isFemale(c, .3), skin = c.col(c.pick(SKIN)), hair = c.pick([...HAIR, '#8a8a8a']), stripe = c.pick(['#7a1a3a', '#6a2a7a', '#1a3a6a']), white = '#e4dcc8';
  const J = folk(k, c, { female, skin, torsoC: white, legC: white, sleeve: white, long: true, boot: '#6a4a2a', hands: [[.08, .58, .18], null], grips: [true, false] });
  robe(k, J, white, stripe); set(k, 3, () => { const a = around(J, .98), m = around(J, .5), b = around(J, .08); k.limb(mix(white, '#000', .08), [J.sh * .85, a.p[1] + .1, a.p[2]], [0, m.p[1], m.p[2] + m.rz * 1.2], .2, .17); k.limb(mix(white, '#000', .08), [0, m.p[1], m.p[2] + m.rz * 1.2], [-b.rx * 1.05, b.p[1], b.p[2] + b.rz * .8], .17, .15); k.limb(stripe, [J.sh * .85, a.p[1] + .16, a.p[2] + .1], [-b.rx * .9, b.p[1] + .12, b.p[2] + b.rz * 1.3], .05, .05); });
  const h = J.hand[0]; set(k, 3, () => k.limb('#e8ddba', add(h, [-.3, -.1, .1]), add(h, [.2, .12, .1]), .08, .08)); set(k, 1, () => { k.ball(WOOD, .1, .1, .1, h[0] - .32, h[1] - .11, h[2] + .1); k.ball(WOOD, .1, .1, .1, h[0] + .22, h[1] + .13, h[2] + .1); });
  face2(k, c, J, { skin, hair, style: female ? c.pick(['bun', 'bun', 'braids']) : c.pick(['tonsure', 'curls', 'bald']), beard: !female && c.R() < .3 ? 'chin' : null });
}
// merchants: a long rich coat, a soft hat, purse and satchel
function merchant(k, c) {
  const female = isFemale(c, .3), fair = /wiskin|thorcin/.test(c.n), skin = c.col(c.pick(fair ? FAIR : SKIN)), hair = c.pick(fair ? FAIRHAIR : HAIR), coat = c.pick(['#6a1f4a', '#1f5a4a', '#8a3a1a', '#2a3a7a']), under = c.pick(['#c8a860', '#d8ccb0']);
  const J = folk(k, c, { female, B: female ? .98 : 1.18, skin, torsoC: under, legC: '#3a2a20', sleeve: coat, long: true, boot: '#4a2e1a', hands: [[.14, .52, .2], null], grips: [true, false] });
  robe(k, J, coat, '#d8b040', J.hipY * .28); belt(k, J, .2, '#4a2e1a', 1.3, .16);
  set(k, 8, () => k.ring(c.pick(['#d8ccb0', '#5a3a24']), .27 * J.u, .085 * J.u, 0, J.neck[1] - .04, J.neck[2] - .02, PI / 2 + .15, 0, 14));
  const a = around(J, .1); set(k, 1, () => { k.ball('#6a4a2a', .19, .22, .14, a.rx * 1.12, a.p[1] - .25, a.p[2] + a.rz * .9); k.box('#5a3a20', .4, .46, .2, -a.rx * 1.2, a.p[1] - .5, a.p[2] + .2, 0, -.8); });
  const h = J.hand[0]; set(k, 1, () => k.ball('#8a6a3a', .2, .24, .2, ...h)); set(k, 2, () => k.ball('#d8b040', .07, .03, .07, h[0], h[1] + .24, h[2]));
  face2(k, c, J, { skin, hair, style: female ? c.pick(['bun', 'long', 'braids']) : c.pick(['curls', 'tonsure', 'bald']), beard: !female && c.R() < .6 ? c.pick(['full', 'chin', 'sideburns']) : null, hat: female ? (c.R() < .5 ? 'scarf' : null) : c.pick(['brim', 'cap', null]), hatC: mix(coat, '#000', .15) });
}
// Wiskinga: tall, fair, red or blond, braided, in fur and mail with axe and round shield
function wiskin(k, c) {
  const female = isFemale(c), child = isChild(c), skin = c.col(c.pick(FAIR)), hair = c.pick(['#c89a58', '#d8b468', '#b84a1a', '#a0602a']), tun = c.pick(['#2a4a6a', '#6a2a22', '#3a5a3a', '#7a6a4a']);
  const J = folk(k, c, { female, H: child ? 3.8 : female ? 5.65 : 6.2, B: female ? .96 : 1.14, skin, torsoC: tun, legC: '#4a3a2c', sleeve: tun, long: c.R() < .5, boot: '#4a3020', hands: [child ? null : [.21, .46, .14], child ? null : [-.2, .53, .17]], grips: [!child, !child] });
  tunic(k, J, tun, J.hipY * (female ? .4 : .62)); belt(k, J, .14, '#3a2414', 1.2, .16); if (!child && c.R() < .55) { plate(k, J, '#6a6e74', 2, 1.14); scales(k, J, '#8a8e94', .25, .92, 5, 16); }
  set(k, 8, () => { k.ring('#8a7a68', .34 * J.u, .13 * J.u, 0, J.chest[1] + .08, J.chest[2] - .08, PI / 2 - .2, 0, 16); }); if (!child) { cloak(k, J, c.pick(['#5a4a3a', '#3a2e24', '#6a6660']), .6); shield(k, J.hand[1], 1.3, c.pick(['#7a2a1a', '#2a4a6a', '#8a7a3a'])); const h = J.hand[0]; set(k, 1, () => k.cyl(WOOD, .055, .05, 3.2, h[0], h[1] - 1.1, h[2] + .06, 8)); set(k, 2, () => { k.push(h[0], h[1] + 1.95, h[2] + .06); k.loft(IRON, [[0, 0, -.1, .08, .12], [0, 0, .1, .07, .13], [0, -.03, .38, .04, .28], [0, -.08, .6, .01, .46]], 10, { axis: 'z' }); k.pop(); }); }
  face2(k, c, J, { skin, hair, style: female ? 'braids' : c.pick(['long', 'long', 'braids', 'tail']), beard: !female && !child ? c.pick(['braided', 'full', 'braided']) : null, hat: !child && c.R() < .35 ? 'helm' : null, hatC: '#8a8e94' });
}
// Thorcinga: fair country folk, checked and earth colours, cross-gartered legs, moustaches and plaits
function thorcin(k, c) {
  const female = isFemale(c), child = isChild(c), skin = c.col(c.pick(FAIR)), hair = c.pick(FAIRHAIR), tun = c.pick(['#5a6a2a', '#8a5a1a', '#5a3a2a', '#3a5a5a']), check = mix(tun, '#f0e0b0', .4);
  const J = folk(k, c, { female, skin, torsoC: tun, legC: female ? tun : '#8a7a5a', sleeve: tun, long: true, boot: '#5a3a20', hands: [child || female ? null : [.19, .48, .14], null], grips: [!child && !female, false] });
  tunic(k, J, tun, J.hipY * (female ? .24 : .62)); belt(k, J, .14, '#4a2e1a', 1.18, .13);
  if (!k.lo) set(k, 3, () => { const a = around(J, .06), low = J.hipY * (female ? .3 : .66); for (let i = 0; i < 16; i++) { const q = i / 16 * TAU; k.limb(check, [Math.sin(q) * a.rx * 1.14, a.p[1], a.p[2] + Math.cos(q) * a.rz * 1.18], [Math.sin(q) * a.rx * 1.46, low, Math.cos(q) * a.rz * 1.52], .018, .018, 4); } for (const t of [.35, .7]) { const s = 1.14 + t * .3; k.loft(check, [[0, a.p[1] + (low - a.p[1]) * t - .018, a.p[2] * .7, a.rx * (s + .012), a.rz * (s + .05)], [0, a.p[1] + (low - a.p[1]) * t + .018, a.p[2] * .7, a.rx * (s + .012), a.rz * (s + .05)]], 18, { open: 1 }); }
    if (!female) both((x) => { const i = x > 0 ? 0 : 1; for (let j = 0; j < 4; j++) { const p = lerp(J.knee[i], J.ankle[i], .12 + j * .2); k.ring('#4a3020', .16 * J.u - j * .012, .018, ...p, PI / 2 + (j % 2 ? .35 : -.35), 0, 10); } }); });
  if (female) apron(k, J, '#d8ccb0'); if (!child && !female) { spear(k, J.hand[0], J.H + 1.2); set(k, 1, () => k.box('#4a2e1a', .11, 1.1, .08, -around(J, .1).rx * 1.2, around(J, .1).p[1] - 1.05, .12, -.3)); }
  face2(k, c, J, { skin, hair, style: female ? c.pick(['braids', 'bun', 'long']) : c.pick(['shaggy', 'curls', 'mop']), beard: !female && !child ? c.pick(['sideburns', 'full', 'sideburns']) : null, hat: female && c.R() < .45 ? 'scarf' : null, hatC: '#d8ccb0', extra: () => { if (!female && !child) set(k, 8, () => both((x) => k.limb(hair, [x * .02, .3, .37], [x * .2, .08, .33], .045, .008, 5))); } });
}
// the deep dwarves: small, gaunt, grey-blue, with huge pale eyes and wild white hair
function derro(k, c) {
  const skin = c.col(c.pick(['#8a96a4', '#7a8490', '#9a9cae'])), hair = c.pick(['#e8e4d8', '#c8c0a0']), lead = /leader|lieutenant/.test(c.n);
  const J = body(k, { H: 4, B: 1.02, skin, legs: .84, arms: 1.15, lean: .2, squat: .14, torsoC: '#3a2e34', legC: '#2e2a30', sleeve: '#3a2e34', long: false, boot: '#24201e', hands: [[.23, .47, .15], null], grips: [true, false] });
  plate(k, J, '#4a3a30', 1, 1.1); studs(k, J, '#8a8478'); skirt(k, J, '#2e2428', J.hipY * .66, 1.18, .1, 3, .16); belt(k, J, .14, '#1a1414', 1.18, .14); if (lead) cloak(k, J, '#4a1a3a', .4);
  c.R() < .5 ? spear(k, J.hand[0], 5.2, '#8a7a90') : blade(k, J.hand[0], 1.5, 1.4);
  headAt(k, J, 1.3, () => { skull(k, skin, { w: 1, jaw: .8, nose: .05 }); both((x) => { set(k, 7, () => k.ball('#e8f0ff', .09, .09, .06, x * .13, .47, .28)); if (!k.lo) k.ball('#6a7890', .028, .028, .02, x * .13, .47, .34); }); ears(k, skin, .44, .22, .14); k.box('#20141c', .2, .03, .05, 0, .2, .3); set(k, 8, () => { for (let i = 0; i < (k.lo ? 7 : 18); i++) { const a = i * 2.4, h = .7 + (i % 3) * .09; if (Math.cos(a) > .55) continue; k.limb(hair, [Math.sin(a) * .24, h, Math.cos(a) * .25 - .06], [Math.sin(a) * .55, h + .16 - (i % 4) * .14, Math.cos(a) * .52 - .1], .06, .006, 5); } }); beard(k, lead ? 'long' : 'chin', hair); });
}
// stone dwarves made to dig: carved all through, the faces too alike, the eyes empty, a pick in hand
function miner(k, c) {
  const stone = c.col('#8a857c'); k.mono = stone; k.monoT = 0;
  const J = body(k, { H: 4.3, B: 1.5, legs: .82, arms: 1.08, skin: stone, torsoC: stone, legC: stone, sleeve: stone, long: true, stance: .46, hands: [[.24, .46, .15], null], grips: [true, false] });
  plate(k, J, stone, 0, 1.1); skirt(k, J, stone, J.hipY * .6, 1.2, .1, 0); belt(k, J, .14, stone, 1.2, .2);
  const h = J.hand[0]; set(k, 0, () => { k.cyl(stone, .07, .065, 3, h[0], .5, h[2] + .05, 8); both((x) => k.limb(stone, [h[0], 3.3, h[2] + .05], [h[0], 3.05 - (x > 0 ? 0 : .15), h[2] + .05 + x * .9], .12, x > 0 ? .012 : .08)); });
  headAt(k, J, 1.22, () => { c.head('bald', stone, stone); hairdo(k, 'shaggy', stone); beard(k, 'full', stone); both((x) => k.ball('#14100c', .06, .045, .03, x * .118, .5, .34)); headwear.cap(k, stone, 0); });
  k.mono = null;
}
// man-sized, scaled green and dripping, webbed hands and feet, a horned and gilled fish's head
function fishman(k, c) {
  const skin = c.col(c.pick(['#3f7a5a', '#4a8468', '#356a52'])), J = body(k, { H: 5.9, B: 1.06, skin, skinT: 9, muscle: true, lean: .14, squat: .18, stance: .46, feet: 'web', neckR: 1.7, claw: '#1c2a20', handS: 1.4, hands: [[.21, .45, .14], null], grips: [true, false] });
  set(k, 9, () => k.loft('#b8d0a0', J.rings.slice(1, 7).map((r) => [0, r[1], r[2] + r[4] * .3, r[3] * .72, r[4] * .8]), 14));
  spots(k, J, mix(skin, '#000', .3), 40, .07, c.seed + 1); limbSpots(k, J, '#38d890', 3, .03); skirt(k, J, '#3a4a30', J.hipY * .68, 1.15, .06, 5, .2);
  c.R() < .5 ? spear(k, J.hand[0], 6.8, '#d8ccb0') : club(k, J.hand[0], 2.4, '#c8bc9c');
  headAt(k, J, 1.05, () => { c.head('fish', skin); set(k, 0, () => both((x) => k.limb('#d8ccaa', [x * .24, .62, .12], [x * .46, 1, -.02], .07, .006))); }, 9);
}
/* Enchanted statues and golems: carved figures, stone or metal all through, with a light in the eyes */
function statueFigure(k, c, o) {
  const stone = c.col(o.col || '#8a857c'); k.mono = stone; k.monoT = /iron|bronze|gold|metal/.test(c.n) ? 2 : /crystal|glass/.test(c.n) ? 7 : 0;
  const J = body(k, { H: o.H, B: o.B, skin: stone, muscle: true, stance: .42, feet: 'bare', hands: o.hands || [null, null], grips: o.grips });
  o.dress && o.dress(J, stone);
  headAt(k, J, o.hs || .93, () => { o.head ? o.head() : c.head('bald', stone); }, 0);
  k.mono = null;
  if (o.eyes) { const s = o.hs || .93; k.push(J.head[0], J.head[1] - .1 * J.u, J.head[2], 0, s * J.u); set(k, 6, () => both((x) => k.ball(o.eyes, .05, .04, .03, x * (o.ex || .12), o.ey || .46, o.ez || .31))); k.pop(); }
  return J;
}
const legionDress = (k, col, cl) => (J) => { plate(k, J, col, 0, 1.12); skirt(k, J, col, J.hipY * .64, 1.2, .1); strips(k, J, col, J.hipY * .72, 12); belt(k, J, .14, col, 1.2); if (cl) cloak(k, J, col, .6); };
// golems: blocks of dressed stone, riveted iron plate or thumbed clay, a light where the face should be
function golem(k, c) {
  const iron = /iron|steel|bronze|metal/.test(c.n), clay = /clay/.test(c.n), flesh_ = /flesh/.test(c.n), col = c.col(iron ? '#5a5e66' : clay ? '#9a5e3c' : flesh_ ? '#a87868' : '#8a8478'), dk = mix(col, '#000', .3), lt = mix(col, '#fff', .12), glow = iron ? '#ff5a18' : '#ffb840';
  const t = iron ? 2 : clay || flesh_ ? 4 : 0, H = 8.4;
  const mass = (a, b, r1, r2) => set(k, t, () => { if (clay || flesh_) flesh(k, col, a, b, [r1, r1 * 1.18, r2]); else k.limb(col, a, b, r1, r2, iron ? 10 : 6); });
  const block = (w, h, d, x, y, z, ry = 0, tone = col) => set(k, t, () => { if (clay || flesh_) k.ball(tone, w / 2, h / 2, d / 2, x, y + h / 2, z, 2, 0, ry); else k.box(tone, w, h, d, x, y, z, 0, ry); });
  both((x) => {
    mass([x * .72, 4, 0], [x * .9, 2.35, .12], .5, .42); mass([x * .9, 2.25, .12], [x * .95, .55, 0], .46, .5);
    block(1.15, .62, 1.55, x * .98, 0, .2, x * .06, dk); block(.95, .7, .95, x * .9, 1.92, .2, x * .1, lt);
    // long heavy arms ending in fists like anvils
    mass([x * 1.7, 6.05, 0], [x * 2.3, 4.35, -.05], .46, .38); mass([x * 2.3, 4.25, -.05], [x * 2.38, 2.6, .35], .42, .56);
    block(.85, .7, .85, x * 2.3, 3.95, -.05, x * .2, dk); block(1.15, 1.15, 1.2, x * 2.4, 1.45, .45, x * .1, lt);
    for (let i = 0; i < 4; i++) block(.22, .5, .26, x * (2.0 + i * .26), 1.05, .95 - Math.abs(i - 1.5) * .06, 0, col);
    set(k, t, () => clay || flesh_ ? k.ball(col, .95, .78, .9, x * 1.62, 6.15, -.05, 2) : iron ? k.loft(lt, [[x * 1.62, 5.55, -.05, .92, .9], [x * 1.62, 6.3, -.05, .86, .84], [x * 1.62, 6.75, -.05, .5, .5], [x * 1.62, 6.85, -.05, .08, .08]], 16) : k.rock(lt, .98, .82, .92, x * 1.65, 6.2, -.05, c.seed + x + 2, .12));
  });
  block(1.75, .9, 1.25, 0, 3.55, 0, 0, dk);
  set(k, t, () => { k.loft(col, [[0, 4.3, 0, .72, .55], [0, 4.9, .05, .95, .72], [0, 5.7, .1, 1.62, 1.02], [0, 6.45, 0, 1.55, .92], [0, 6.85, -.05, .72, .6]], clay || flesh_ ? 20 : iron ? 14 : 8, { rough: clay ? .07 : flesh_ ? .04 : 0, sq: clay || flesh_ ? 1 : .72 }); });
  // head sunk between the shoulders: a heavy brow over two lit slots
  block(1.05, .95, .95, 0, 6.65, .3, 0, lt); block(1.2, .24, .3, 0, 7.3, .72, 0, dk);
  set(k, 6, () => both((x) => k.box(glow, .24, .1, .06, x * .22, 7.12, .78)));
  block(.62, .2, .16, 0, 6.78, .76, 0, dk);
  if (iron) set(k, 2, () => { for (const [y, rx, rz] of [[4.55, .8, .62], [5.55, 1.55, 1], [6.35, 1.58, .95]]) { k.loft('#8a6a34', [[0, y - .06, .06, rx, rz], [0, y + .06, .06, rx, rz]], 14, { sq: .72, open: 1 }); if (!k.lo) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, sn = Math.sin(a), co = Math.cos(a); k.ball('#b8bcc2', .07, .07, .07, Math.sign(sn) * Math.abs(sn) ** .72 * rx, y, .06 + Math.sign(co) * Math.abs(co) ** .72 * rz, 0); } } k.ring('#8a6a34', .34, .07, 0, 5.55, 1.1, 0); set(k, 6, () => k.ball(glow, .22, .22, .08, 0, 5.55, 1.08)); });
  else if (!k.lo) {
    const crack = (P) => { for (let i = 0; i < P.length - 1; i++) k.limb(clay ? mix(col, '#200800', .5) : '#2e2a24', P[i], P[i + 1], .035, .025, 5); };
    crack([[-.5, 6.3, .98], [-.2, 5.85, 1.1], [-.45, 5.45, .98], [-.15, 5, .76]]); crack([[.9, 6.4, .86], [.65, 6.05, 1.02], [.8, 5.7, .9]]); crack([[-.95, 1.7, .5], [-.8, 1.25, .52], [-1, .8, .46]]);
    set(k, 6, () => { for (const [a, b] of [[[0, 6.2, 1.06], [0, 5.35, 1.04]], [[-.34, 5.95, 1.07], [.34, 5.95, 1.07]], [[-.24, 5.55, 1.03], [.24, 5.75, 1.05]]]) k.limb(glow, a, b, .03, .03, 5); });
    if (flesh_) for (let i = 0; i < 9; i++) k.limb('#2a1210', [-.55 + i * .13, 5.1 + i * .11 - .07, 1.04], [-.45 + i * .13, 5.1 + i * .11 + .07, 1.04], .02, .02, 5);
  }
}
/* bare bones, still armed: ribs that curve, a jaw that hangs, rusted iron */
function skeleton(k, c) {
  const bone = c.col('#d2c8ac'), dk = mix(bone, '#3a2a10', .4), rust = '#7a5a44', arm = c.pick(['sword', 'spear', 'axe', 'sword']), shielded = arm !== 'spear' && c.R() < .5, crouch = c.R() * .18;
  const J = body(k, { H: 5.8, B: .5, skin: bone, skinT: 0, torsoC: '#14100c', torsoT: 0, lean: .08 + crouch * .5, squat: crouch * .5, stance: .38, noHands: true, legT: 9, feet: 'none', hidden: true, hands: [[.19, .47, .15], shielded ? [-.17, .55, .17] : null] });
  set(k, 0, () => {
    const spine = (t) => { const a = around(J, t); return [0, a.p[1], a.p[2] - .14]; };
    for (let i = 0; i < (k.lo ? 4 : 13); i++) { const p = spine(i / (k.lo ? 3 : 12)); k.ball(bone, .11, .075, .11, ...p, 1); if (!k.lo) spike(k, dk, [0, p[1], p[2] - .08], [0, -.05, -.13], .045); }
    for (let i = 0; i < (k.lo ? 3 : 6); i++) { const t = .48 + i * (k.lo ? .18 : .085), p = spine(t), w = .34 + Math.sin((i + .8) * (k.lo ? .9 : .5)) * .14, d = .25 + Math.sin((i + 1) * (k.lo ? .8 : .45)) * .1;
      both((x) => sweep(k, bone, [[x * .06, p[1] + .08, p[2]], [x * w * .8, p[1] + .04, p[2] + .05], [x * w, p[1] - .06, p[2] + d], [x * w * .72, p[1] - .13, p[2] + d * 1.75], [x * .08, p[1] - .15, p[2] + d * 1.95]], [.045, .042, .038, .034, .03])); }
    const s0 = around(J, .95), s1 = around(J, .62); k.limb(bone, [0, s0.p[1], s0.p[2] + .36], [0, s1.p[1], s1.p[2] + .4], .065, .045);
    both((x) => { const i = x > 0 ? 0 : 1; k.limb(bone, [0, s0.p[1] + .02, s0.p[2] + .34], J.shoulder[i], .045, .05); k.ball(bone, .2, .26, .06, x * .32, s0.p[1] - .22, s0.p[2] - .28, 1, 0, x * .3);
      // pelvis
      k.loft(bone, [[x * .1, J.hip[1] - .18, J.hip[2] + .02, .08, .08], [x * .28, J.hip[1] + .05, J.hip[2] - .04, .2, .09], [x * .34, J.hip[1] + .34, J.hip[2] - .1, .15, .05]], 8);
      const S = J.shoulder[i], E = J.elbow[i], h = J.hand[i], hp = [x * .2, J.hip[1], J.hip[2]], K = J.knee[i], A = J.ankle[i];
      for (const [a, b, r] of [[S, E, .065], [E, h, .042], [hp, K, .085], [K, A, .062]]) { k.limb(bone, a, b, r, r * .82, 6); k.ball(bone, r * 1.55, r * 1.3, r * 1.55, ...a, 1); k.ball(bone, r * 1.3, r * 1.2, r * 1.3, ...b, 1); }
      if (!k.lo) { k.limb(dk, add(E, [x * .07, 0, 0]), add(h, [x * .05, 0, 0]), .025, .022); k.limb(dk, add(K, [x * .09, -.05, -.02]), add(A, [x * .06, 0, -.03]), .028, .024); }
      for (let j = -1.5; j <= 1.5; j++) { const tip = [A[0] + j * .085 + x * .02, .04, A[2] + .48 - Math.abs(j) * .05]; k.limb(bone, [A[0], .16, A[2] + .02], tip, .045, .028, 5); if (!k.lo) { const f = [h[0] + j * .05, h[1] - .17, h[2] + .08]; k.limb(bone, h, f, .028, .022, 5); k.limb(bone, f, [f[0], f[1] - .1, f[2] + .05], .022, .012, 5); } }
      k.ball(bone, .09, .08, .12, A[0], .14, A[2] - .06);
    });
    const n = around(J, 1.08); k.limb(bone, spine(.98), J.head, .075, .065); void n;
  });
  if (!k.lo) set(k, 3, () => skirt(k, J, c.pick(['#4a3a2a', '#3a3028', '#4a2a22']), J.hipY * .66, 1.35, .04, 3, .26));
  set(k, 1, () => k.loft('#3a2a1c', [[0, J.hip[1] + .1, J.hip[2], .42, .3], [0, J.hip[1] + .28, J.hip[2], .42, .3]], 12, { open: 1 }));
  if (arm === 'sword') blade(k, J.hand[0], 2.5, .2, .75); if (arm === 'spear') spear(k, J.hand[0], 7, rust); if (arm === 'axe') { const h = J.hand[0]; set(k, 1, () => k.cyl(WOOD, .055, .05, 2.8, h[0], h[1] - .9, h[2] + .05, 7)); set(k, 2, () => { k.push(h[0], h[1] + 1.55, h[2] + .05); k.loft(rust, [[0, 0, -.1, .08, .12], [0, 0, .1, .07, .12], [0, -.02, .36, .045, .26], [0, -.04, .56, .01, .44]], 10, { axis: 'z' }); k.pop(); }); }
  if (shielded) shield(k, J.hand[1], .9, '#4a3a26', rust);
  headAt(k, J, .92, () => { c.head('skull', bone); both((x) => set(k, 6, () => k.ball(c.pick(['#ff5020', '#60c8ff', '#80ff60']), .025, .025, .02, x * .145, .45, .345))); }, 0, .05);
}
function c_guard(k, c) {
  const orator = /orator/.test(c.n), chess = /chess/.test(c.n), H = chess ? 4 : orator ? 8 : 6.4;
  const J = statueFigure(k, c, { H, B: orator ? 1 : 1.12, eyes: '#40d0a0', hands: [chess || !orator ? [.2, .48, .13] : [.1, .6, .17], null], grips: [true, false], dress: (J, s) => orator || chess ? robe(k, J, s, s) : legionDress(k, s)(J) });
  k.mono = c.col('#8a857c'); if (orator) set(k, 0, () => k.cyl('#e8e2d4', .14, .14, 1.2, J.hand[0][0] - .5, J.hand[0][1], J.hand[0][2] + .1, 8, 0, 0, PI / 2)); else if (chess) staff(k, J.hand[0], 4.4); else spear(k, J.hand[0], 8); k.mono = null;
}
function animalStatue(k, c, kind) { // twelve feet of granite under an alabaster head with jewels for eyes
  const white = '#e8e2d4';
  statueFigure(k, c, { H: 11.2, B: 1.3, eyes: '#30e0a0', hs: 1.05, ex: kind === 'ibis' ? .2 : .17, ey: kind === 'ibis' ? .46 : .5, ez: kind === 'ibis' ? .24 : .27, dress: legionDress(k, '#8a857c'), head: () => { k.mono = white; if (kind === 'ibis') c.head('ibis', white, white); else beastHead(k, 'boar', white, c); } });
}
function stoneguard(k, c) {
  const small = /huldug/.test(c.n), J = statueFigure(k, c, { H: small ? 6 : 9, B: 1.4, col: '#8f887a', eyes: '#ff9030', hands: [[.2, .42, .12], null], grips: [true, false], dress: (J, s) => legionDress(k, s, true)(J), head: () => c.head('soldier', '#8f887a') });
  k.mono = c.col('#8f887a'); club(k, J.hand[0], small ? 2.6 : 3.8); k.mono = null;
}
export const KINDS = { troll: varumani, goatman: beastman, frogman: heqeti, human: person, halfling, dwarf, priscian, varlet, oathbound, caveman, guildsman, slave, wrangler, official, merchant, wiskin, thorcin, derro, miner, zombie, fishman, golem, skeleton, c_guard, c_boar: (k, c) => animalStatue(k, c, 'boar'), c_ibis: (k, c) => animalStatue(k, c, 'ibis'), stoneguard, mephit, spriggan, varumani, bestial, ogre, heqeti, hopper, hopdead, frog, goblin, beastman, minotaur, lizardman, varuda: (k, c) => lizardman(k, c, true), setguard, setpriest, cultist, ibisguard, forester, rudishva, kaliyani, ghoul, mummy, wight, shadow, wraith, giantbones, xorn, achaierai, quickling, baindara, monk, disciplined: (k, c) => monk(k, c, true), knight };
