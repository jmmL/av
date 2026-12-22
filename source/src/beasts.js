// The beasts and oozes met most often: wolves, bears, great cats, baboons, rats, lizards, spiders, wasps,
// centipedes, snakes, the floating chasm cephalopods and slimes. Units are feet, +z is the front.
import { mix } from './kit.js';
import { sweep, sheet } from './creatures.js';
const PI = Math.PI, TAU = PI * 2;
const set = (k, t, f) => { const q = k.t; k.t = t; f(); k.t = q; };
const both = (f) => { for (const x of [-1, 1]) f(x); };
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const spike = (k, col, p, d, r) => k.limb(col, p, add(p, d), r, .004, 5);
// a glinting eye with a slit or round pupil, set under a brow
function eye(k, x, y, z, r, iris, slit = false) {
  if (k.lo) return set(k, 6, () => k.ball(iris, r, r, r, x, y, z));
  set(k, 7, () => { k.ball(iris, r, r, r * .8, x, y, z); k.ball('#0a0604', r * (slit ? .22 : .5), r * (slit ? .8 : .5), r * .35, x * 1.02, y, z + r * .65); });
}
// a row of teeth from a to b, pointing by dy
function teeth(k, a, b, n, dy, r) { if (k.lo) return; set(k, 0, () => { for (let i = 0; i < n; i++) { const p = lerp(a, b, i / (n - 1)); spike(k, '#e8e0c4', p, [0, dy * (i === 0 || i === n - 1 ? 1.5 : 1), 0], r); } }); }
function paw(k, col, x, z, w, claw = '#241c16') {
  k.loft(col, [[x, w * .8, z - w * .8, w * .7, w * .6], [x, w * .75, z + w * .1, w * 1.1, w * .75], [x, w * .5, z + w * .9, w * 1.05, w * .5], [x, w * .35, z + w * 1.25, w * .5, w * .25]], 10, { axis: 'z' });
  if (!k.lo) for (let i = -1.5; i <= 1.5; i++) { const t = [x + i * w * .55, w * .34, z + w * 1.15]; k.ball(col, w * .32, w * .3, w * .42, ...t); set(k, 0, () => spike(k, claw, [t[0], w * .3, t[2] + w * .35], [0, -w * .22, w * .35], w * .11)); }
}
// four-legged body. Rings: [z, y, half width, half height]; legs given as joint paths with radii
function quadruped(k, o) {
  const c = o.c, rings = o.rings.map(([z, y, rx, ry]) => [0, y, z, rx, ry]);
  k.loft(c, rings, 18, { axis: 'z' });
  if (o.belly) k.loft(o.belly, rings.slice(1, -1).map(([x, y, z, rx, ry]) => [0, y - ry * .42, z, rx * .72, ry * .62]), 12, { axis: 'z' });
  both((x) => { for (const [path, r] of [o.fore, o.hind]) { const P = path.map((p) => [x * p[0], p[1], p[2]]); sweep(k, c, P, r); const e = P[P.length - 1]; paw(k, o.pawC || c, e[0], e[2], o.paw); } });
}
// fur standing along a ridge or ruff: n tufts between a and b, flung out by d
function tufts(k, col, a, b, n, d, r, jit = .1) { if (k.lo) return; for (let i = 0; i < n; i++) { const p = lerp(a, b, i / (n - 1 || 1)), j = Math.sin(i * 7.3) * jit; spike(k, col, [p[0] + j, p[1], p[2]], [d[0] + j, d[1] + Math.cos(i * 5.1) * jit * .5, d[2]], r); } }
// a soft collar of hanging fur: a ragged shell swept back from radius R at (y, z)
function ruff(k, col, y, z, R, len, n = 13, squash = 1) { k.loft(col, [[0, y, z + len * .5, R * .7, R * .7 * squash, .03], [0, y, z + len * .1, R, R * squash, .1], [0, y - len * .08, z - len * .45, R * 1.04, R * 1.04 * squash, .14], [0, y - len * .1, z - len * .8, R * .72, R * .72 * squash, .2]], 30, { axis: 'z', n }); }
function ear(k, col, inner, at, h, w, lean) { k.push(at[0], at[1], at[2], 0, 1, -.15, lean); k.loft(col, [[0, 0, 0, w, w * .55], [0, h * .55, 0, w * .66, w * .3], [0, h, 0, .012, .012]], 8); if (!k.lo) k.loft(inner, [[0, h * .12, w * .32, w * .55, w * .2], [0, h * .5, w * .22, w * .36, w * .12], [0, h * .8, w * .08, .01, .01]], 6); k.pop(); }
// a long hunting muzzle: skull, upper and lower jaw held a little open
function muzzle(k, c, o) {
  const { L = 1, W = 1, gape = .12, nose = '#14100e', iris = '#e0a018' } = o;
  set(k, 8, () => {
    k.loft(c, [[0, .02, -.42, .24 * W, .26], [0, .08, -.16, .36 * W, .34], [0, .08, .1, .33 * W, .29], [0, .02, .26, .2 * W, .19], [0, -.01, .28 + .34 * L, .15 * W, .14], [0, -.03, .28 + .62 * L, .1 * W, .095], [0, -.03, .3 + .66 * L, .04, .04]], 14, { axis: 'z' });
    k.loft(mix(c, '#000', .18), [[0, -.2, -.05, .2 * W, .1], [0, -.19 - gape * .4, .3, .13 * W, .065], [0, -.17 - gape, .26 + .55 * L, .075 * W, .045], [0, -.16 - gape, .28 + .6 * L, .02, .02]], 10, { axis: 'z' });
  });
  set(k, 9, () => k.ball(nose, .085 * W, .065, .065, 0, .015, .3 + .66 * L));
  if (!k.lo) { k.loft('#4a1210', [[0, -.13, .05, .14 * W, .06], [0, -.14 - gape * .5, .25 + .3 * L, .085 * W, .04], [0, -.14 - gape * .8, .25 + .52 * L, .03, .015]], 8, { axis: 'z' }); k.limb('#a8463e', [0, -.17 - gape * .55, .2], [.03, -.17 - gape, .26 + .52 * L], .05, .03); }
  both((x) => { teeth(k, [x * .13 * W, -.09, .3], [x * .065 * W, -.1, .26 + .6 * L], 5, -.085, .024); teeth(k, [x * .1 * W, -.17 - gape * .4, .34], [x * .05 * W, -.14 - gape, .24 + .55 * L], 4, .07, .02);
    eye(k, x * .2 * W, .18, .24, .055, iris); if (!k.lo) set(k, 8, () => k.limb(mix(c, '#000', .28), [x * .07, .27, .32], [x * .3 * W, .28, .12], .055, .03)); });
}
function wolf(k, c) {
  const col = c.col(c.pick(['#8a8074', '#94826a', '#6e6a66'])), pale = mix(col, '#d8ccb0', .5), dark = mix(col, '#000', .35);
  set(k, 8, () => {
    quadruped(k, { c: col, belly: pale, paw: .17,
      rings: [[-1.55, 2.05, .14, .16], [-1.3, 2.05, .4, .44], [-.75, 2.02, .42, .46], [-.15, 2.1, .36, .4], [.45, 1.96, .46, .62], [.95, 2.02, .5, .66], [1.3, 2.18, .36, .5], [1.5, 2.3, .14, .2]],
      fore: [[[.26, 2.3, .95], [.4, 1.85, .86], [.42, 1.35, .7], [.4, .8, .86], [.4, .2, .94]], [.25, .25, .17, .11, .1]],
      hind: [[[.24, 2.2, -1.02], [.42, 1.75, -.9], [.43, 1.2, -.72], [.4, .72, -1.38], [.4, .2, -1.22]], [.27, .3, .17, .1, .09]] });
    sweep(k, col, [[0, 2.15, 1.05], [0, 2.55, 1.45], [0, 2.9, 1.75]], [.46, .36, .27]);
    ruff(k, mix(col, dark, .3), 2.5, 1.42, .5, .55); 
    sweep(k, col, [[0, 2.2, -1.45], [.02, 1.85, -1.95], [.08, 1.35, -2.3], [.14, .98, -2.55], [.2, .8, -2.9]], [.16, .24, .27, .18, .02]);
    tufts(k, pale, [.05, 1.6, -2.1], [.15, .85, -2.65], 6, [0, -.14, -.16], .07);
  });
  k.push(0, 3.02, 1.95, 0, 1, .12); muzzle(k, col, { L: 1, iris: '#e8b020' }); both((x) => set(k, 8, () => ear(k, col, '#5a3a34', [x * .22, .32, -.2], .46, .15, -x * .2))); k.pop();
}
function bear(k, c) {
  const col = c.col(c.pick(['#3e2a1c', '#4a3626', '#2e2018'])), dark = mix(col, '#000', .3), snout = mix(col, '#c8a070', .45);
  set(k, 8, () => {
    quadruped(k, { c: col, paw: .34, pawC: dark,
      rings: [[-1.95, 2.5, .25, .3], [-1.65, 2.5, .8, .86], [-.9, 2.35, .92, .92], [0, 2.3, .94, .96], [.75, 2.7, 1.04, 1.16], [1.35, 2.65, .84, .96], [1.75, 2.65, .4, .5]],
      fore: [[[.6, 3, 1.05], [.78, 2.1, 1], [.8, 1.45, .9], [.76, .85, 1.1], [.76, .36, 1.18]], [.5, .48, .34, .27, .24]],
      hind: [[[.55, 2.6, -1.3], [.82, 1.85, -1.15], [.82, 1.25, -.95], [.78, .7, -1.5], [.78, .34, -1.3]], [.56, .58, .36, .25, .23]] });
    sweep(k, col, [[0, 2.8, 1.4], [0, 3, 2], [0, 3.08, 2.45]], [.8, .58, .44]);
    ruff(k, col, 3, 1.85, .76, .6, 15);
    k.ball(col, .24, .24, .3, 0, 2.6, -1.95);
  });
  k.push(0, 3.15, 2.62, 0, 1.35, .14); muzzle(k, col, { L: .62, W: 1.22, gape: .15, iris: '#3a2008' }); set(k, 8, () => k.loft(snout, [[0, 0, .3, .2, .17], [0, -.03, .6, .155, .125], [0, -.03, .71, .09, .08]], 10, { axis: 'z' })); set(k, 7, () => k.ball('#14100e', .1, .075, .075, 0, .03, .72));
  both((x) => set(k, 8, () => { k.ball(col, .17, .18, .09, x * .3, .4, -.2); if (!k.lo) k.ball(dark, .1, .11, .05, x * .3, .4, -.13); })); k.pop();
}
function bigcat(k, c, lion) {
  const col = c.col(c.pick(['#b8894a', '#a87a40', '#c09458'])), pale = mix(col, '#f0e4c8', .65), dark = mix(col, '#1a0c04', .65);
  set(k, 8, () => {
    quadruped(k, { c: col, belly: pale, paw: .24,
      rings: [[-1.75, 1.95, .16, .18], [-1.45, 1.95, .46, .5], [-.8, 1.85, .46, .48], [-.1, 1.8, .42, .44], [.6, 1.85, .54, .66], [1.15, 1.95, .54, .64], [1.55, 2.1, .3, .4]],
      fore: [[[.3, 2.2, 1.05], [.46, 1.6, .98], [.48, 1.1, .86], [.46, .65, 1.08], [.46, .26, 1.2]], [.32, .32, .2, .15, .15]],
      hind: [[[.28, 2.05, -1.2], [.48, 1.6, -1.02], [.48, 1.1, -.8], [.46, .68, -1.5], [.46, .26, -1.28]], [.34, .38, .2, .13, .13]] });
    sweep(k, col, [[0, 2.05, 1.25], [0, 2.4, 1.65], [0, 2.6, 1.95]], [.48, .36, .3]);
    sweep(k, col, [[0, 2.1, -1.65], [0, 1.45, -2.25], [.05, .85, -2.75], [.2, .7, -3.3], [.42, 1.05, -3.6]], [.17, .14, .12, .11, .1]);
    k.ball(dark, .14, .16, .16, .45, 1.1, -3.62);
  });
  k.push(0, 2.75, 2.15, 0, 1.12, .06); muzzle(k, col, { L: .38, W: 1.3, gape: .12, nose: '#5a2a22', iris: '#c8d030' });
  set(k, 8, () => { both((x) => { k.ball(pale, .13, .1, .12, x * .09, -.06, .46); k.ball(col, .13, .14, .07, x * .3, .4, -.18); if (!k.lo) { k.ball('#4a2a22', .07, .08, .04, x * .3, .39, -.12); for (let i = 0; i < 3; i++) k.limb('#e8e0d0', [x * .14, -.03 - i * .035, .52], [x * .6, .02 - i * .11, .42], .007, .003); } }); });
  k.pop();
}
function baboon(k, c) {
  const fur = c.col(c.pick(['#7a6a4a', '#6a5a40'])), albino = /albino|white/.test(c.n), skin = albino ? '#d8a090' : '#4a3632', face = albino ? '#d89488' : '#3a2a28', mane = mix(fur, '#fff', albino ? .25 : .12), shade = mix(fur, '#000', .22);
  set(k, 8, () => {
    // high shoulders under a shaggy cape, lean low hips
    k.loft(fur, [[0, 1.95, -1.3, .14, .16], [0, 2, -1.05, .38, .42], [0, 2.05, -.55, .34, .38], [0, 2.2, -.05, .44, .5], [0, 2.55, .45, .72, .78], [0, 2.75, .9, .66, .72], [0, 2.9, 1.2, .32, .4]], 18, { axis: 'z' });
    k.loft(mane, [[0, 2.45, -.05, .3, .32], [0, 2.75, .4, .82, .8], [0, 2.95, .85, .78, .76], [0, 3.1, 1.2, .48, .52]], 20, { axis: 'z', fold: .08, n: 11 });
    ruff(k, mane, 2.98, 1.12, .78, .75, 17); ruff(k, mix(mane, fur, .5), 2.8, .6, .84, .8, 15);
    both((x) => {
      sweep(k, fur, [[x * .42, 2.75, .85], [x * .72, 2.1, .78], [x * .74, 1.55, .7], [x * .7, .9, 1.05], [x * .68, .24, 1.2]], [.34, .3, .19, .17, .11]);
      sweep(k, fur, [[x * .26, 2.05, -.9], [x * .5, 1.6, -.6], [x * .52, 1.15, -.45], [x * .46, .65, -1.05], [x * .46, .22, -.85]], [.27, .29, .17, .11, .09]);
      for (const [px, pz, s] of [[.68, 1.22, 1], [.46, -.83, .9]]) set(k, 4, () => { k.ball(skin, .15 * s, .1 * s, .2 * s, x * px, .12, pz + .04); for (let i = -1.5; i <= 1.5; i++) { const a = [x * px + i * .07 * s, .13, pz + .16], b = [x * px + i * .1 * s, .07, pz + .36 * s], t = [b[0], .02, pz + .45 * s]; k.limb(skin, a, b, .045 * s, .038 * s, 5); if (!k.lo) k.limb('#3a2a24', b, t, .034 * s, .008, 5); } });
    });
    sweep(k, shade, [[0, 2.15, -1.2], [0, 2.6, -1.6], [.05, 2.45, -2.05], [.1, 1.8, -2.25], [.14, 1.15, -2.3]], [.16, .12, .1, .09, .12]);
    k.ball(mane, .16, .24, .16, .14, 1.05, -2.3);
    k.ball(skin, .3, .26, .12, 0, 1.92, -1.3);
    sweep(k, fur, [[0, 2.8, .95], [0, 3.05, 1.35], [0, 3.2, 1.6]], [.5, .42, .32]);
  });
  k.push(0, 3.3, 1.82, 0, 1.1, .1);
  set(k, 8, () => { k.loft(fur, [[0, .02, -.4, .3, .32], [0, .1, -.12, .42, .4], [0, .12, .1, .36, .3], [0, .08, .18, .2, .18]], 14, { axis: 'z' }); ruff(k, mane, .04, -.14, .48, .46, 15); });
  set(k, 4, () => {
    k.loft(face, [[0, .08, .04, .25, .23], [0, .03, .32, .17, .17], [0, -.05, .62, .145, .15], [0, -.09, .8, .14, .13], [0, -.1, .87, .08, .08]], 14, { axis: 'z' });
    both((x) => { k.limb(mix(face, albino ? '#8a4a8a' : '#6a7a9a', .3), [x * .09, .17, .28], [x * .085, .06, .76], .07, .045); if (!k.lo) k.ball('#1a0806', .035, .025, .025, x * .055, -.05, .9); });
    k.loft(mix(face, '#000', .15), [[0, -.22, .02, .19, .1], [0, -.3, .35, .11, .07], [0, -.34, .72, .09, .05], [0, -.34, .78, .03, .02]], 10, { axis: 'z' });
    both((x) => k.limb(mix(face, '#000', .2), [x * .03, .25, .24], [x * .24, .27, .15], .06, .045));
  });
  if (!k.lo) k.loft('#4a0e0c', [[0, -.19, .1, .15, .07], [0, -.23, .5, .09, .06], [0, -.23, .74, .05, .03]], 8, { axis: 'z' });
  both((x) => { teeth(k, [x * .1, -.14, .5], [x * .07, -.17, .82], 3, -.07, .025); set(k, 0, () => { spike(k, '#efe6c8', [x * .1, -.14, .76], [x * .01, -.24, .03], .042); spike(k, '#efe6c8', [x * .07, -.31, .73], [0, .15, 0], .03); });
    eye(k, x * .13, .18, .26, .055, albino ? '#e02418' : '#d09020'); set(k, 8, () => ear(k, fur, skin, [x * .38, .22, -.14], .24, .11, -x * .9)); });
  k.pop();
}
function rat(k, c) {
  const col = c.col(c.pick(['#5a4e44', '#4a3e36', '#6a5848'])), pink = '#b8837a', dark = mix(col, '#000', .35), belly = mix(col, '#d8c0a8', .45);
  set(k, 8, () => {
    k.loft(col, [[0, .55, -1.05, .14, .16], [0, .72, -.85, .48, .5], [0, .82, -.45, .58, .62], [0, .72, .05, .46, .48], [0, .62, .42, .36, .38], [0, .68, .72, .28, .3], [0, .68, .9, .14, .16]], 18, { axis: 'z' });
    k.loft(belly, [[0, .5, -.8, .28, .24], [0, .45, -.4, .38, .28], [0, .45, .3, .25, .2]], 10, { axis: 'z' });
    tufts(k, dark, [0, 1.12, .5], [0, 1.2, -.9], 18, [0, .16, -.2], .045, .09);
    both((x) => tufts(k, col, [x * .48, .9, .1], [x * .45, .8, -.9], 7, [x * .14, .04, -.22], .045, .06));
    both((x) => { sweep(k, col, [[x * .28, .65, .42], [x * .44, .42, .36], [x * .42, .12, .64]], [.19, .11, .065]); sweep(k, col, [[x * .36, .8, -.65], [x * .66, .48, -.35], [x * .5, .14, -.72]], [.28, .17, .075]); });
  });
  set(k, 4, () => {
    both((x) => { for (const [px, y, pz] of [[.42, .1, .68], [.5, .1, -.68]]) for (let i = -1.5; i <= 1.5; i++) { const t = [x * (px + i * .075), .03, pz + .2 - Math.abs(i) * .03]; k.limb(pink, [x * px, y, pz], t, .034, .022, 5); if (!k.lo) set(k, 0, () => spike(k, '#d8ccb8', t, [0, -.02, .09], .018)); } });
    const P = [[0, .55, -1], [.05, .28, -1.5], [.28, .12, -2], [.62, .09, -2.35], [.95, .08, -2.3], [1.12, .08, -1.95], [1.08, .09, -1.6]];
    sweep(k, pink, P, [.13, .1, .082, .067, .052, .036, .015]);
    if (!k.lo) for (let i = 1; i < 5; i++) for (const t of [0, .5]) { const p = lerp(P[i], P[i + 1], t), r = .1 - (i + t) * .012; k.ball(mix(pink, '#4a2a24', .4), r * 1.08, r * 1.08, r * 1.08, ...p, 0); }
  });
  k.push(0, .72, .95, 0, 1, .18);
  set(k, 8, () => { k.loft(col, [[0, 0, -.2, .24, .26], [0, .06, .06, .28, .27], [0, -.01, .32, .17, .17], [0, -.06, .56, .09, .09], [0, -.07, .63, .045, .045]], 14, { axis: 'z' }); k.loft(dark, [[0, -.19, 0, .14, .07], [0, -.22, .25, .09, .05], [0, -.2, .45, .035, .025]], 8, { axis: 'z' }); });
  set(k, 4, () => { k.ball(pink, .055, .05, .05, 0, -.055, .65); both((x) => { k.ball(mix(pink, col, .25), .17, .19, .035, x * .28, .32, -.06, 1, 0, x * .5); if (!k.lo) k.ball(mix(pink, '#7a3a3a', .3), .1, .12, .025, x * .285, .31, -.025, 1, 0, x * .5); }); });
  both((x) => { eye(k, x * .17, .12, .22, .055, '#8a1408'); set(k, 0, () => spike(k, '#e0c878', [x * .032, -.13, .52], [0, -.14, -.02], .03)); if (!k.lo) for (let i = 0; i < 4; i++) k.limb('#d8d0c0', [x * .08, -.06 - i * .015, .5], [x * (.55 + i * .03), .08 - i * .11, .42], .006, .003); });
  k.pop();
}
function lizard(k, c) {
  const col = c.col(c.pick(['#5e6e3e', '#6a6240', '#4e6248'])), belly = mix(col, '#efe0b0', .55), band = mix(col, '#140c04', .5), crest = mix(col, /fire/.test(c.n) ? '#ffc030' : '#c87830', .55);
  const spine = [[0, .2, -5.2, .02, .02], [.5, .24, -4.45, .09, .09], [.55, .38, -3.5, .2, .19], [.22, .65, -2.5, .36, .34], [0, .9, -1.6, .58, .5], [0, 1.05, -.7, .86, .68], [0, 1.05, .3, .9, .7], [0, 1.1, 1.15, .72, .62], [0, 1.24, 1.8, .42, .4], [0, 1.34, 2.2, .34, .32]];
  set(k, 4, () => {
    k.loft(col, spine, 20, { axis: 'z' });
    k.loft(belly, spine.slice(2, -1).map(([x, y, z, rx, ry]) => [x, y - ry * .45, z, rx * .74, ry * .62]), 14, { axis: 'z' });
    if (!k.lo) for (let i = 1; i < spine.length - 3; i++) { const p = lerp(spine[i], spine[i + 1], .5), rx = (spine[i][3] + spine[i + 1][3]) / 2, ry = (spine[i][4] + spine[i + 1][4]) / 2; k.loft(band, [[p[0], p[1] + ry * .06, p[2] - .12, rx * .99, ry * .99], [p[0], p[1] + ry * .06, p[2] + .12, rx * .99, ry * .99]], 16, { axis: 'z', open: 1 }); }
    both((x) => { for (const z of [-.95, 1.1]) { const f = z > 0 ? 1 : -1, el = [x * 1.45, .95, z - f * .25], ft = [x * 1.55, .18, z + .2];
      sweep(k, col, [[x * .5, 1, z], [x * 1.05, 1.05, z - f * .15], el, [x * 1.56, .55, z - f * .02], ft], [.4, .3, .2, .16, .13]);
      for (let i = -2; i <= 2; i++) { const a = i * .38 + x * .25, t = [ft[0] + Math.sin(a) * .5, .07, ft[2] + Math.cos(a) * .5]; k.limb(col, ft, t, .075, .045, 5); set(k, 0, () => spike(k, '#2a2014', t, [Math.sin(a) * .2, -.06, Math.cos(a) * .2], .045)); } } });
  });
  set(k, 0, () => { for (let i = 0; i < (k.lo ? 7 : 22); i++) { const t = (k.lo ? i * 3.2 : i) / 22 * 7 + .7, j = Math.floor(t), a = spine[Math.min(j, spine.length - 2)], b = spine[Math.min(j + 1, spine.length - 1)], p = lerp(a, b, t - j), ry = a[4] + (b[4] - a[4]) * (t - j); spike(k, crest, [p[0], p[1] + ry * .9, p[2]], [0, .12 + ry * .42, -.14], .04 + ry * .09); } });
  if (!k.lo) set(k, 4, () => { for (let i = 0; i < 40; i++) { const a = ((i * .618) % 1 - .5) * 2.6, z = -1.4 + (i % 14) * .2; k.ball(mix(col, '#e8d890', .25), .08, .045, .1, Math.sin(a) * .86, 1.05 + Math.cos(a) * .68, z, 0, 0, 0, -a); } });
  k.push(0, 1.42, 2.55, 0, 1, .02);
  set(k, 4, () => {
    k.loft(col, [[0, 0, -.45, .34, .32], [0, .08, -.1, .48, .34], [0, .09, .2, .4, .27], [0, .04, .6, .27, .18], [0, .02, 1, .19, .13], [0, .02, 1.15, .08, .07]], 16, { axis: 'z' });
    k.loft(belly, [[0, -.3, -.35, .3, .18], [0, -.33, .1, .33, .14], [0, -.36, .6, .2, .075], [0, -.37, 1, .12, .045], [0, -.37, 1.08, .04, .02]], 14, { axis: 'z' });
    k.loft(belly, [[0, -.55, -.7, .06, .1], [0, -.6, -.15, .1, .3], [0, -.46, .35, .05, .1]], 10, { axis: 'z' });
  });
  if (!k.lo) { k.loft('#5a120c', [[0, -.17, 0, .33, .07], [0, -.19, .55, .2, .09], [0, -.18, 1, .1, .05]], 10, { axis: 'z' }); const tg = [0, -.24, 1.2]; k.limb('#b02a4a', [0, -.22, .6], tg, .04, .03); both((x) => spike(k, '#b02a4a', tg, [x * .16, -.03, .34], .028)); }
  both((x) => { teeth(k, [x * .33, -.11, .15], [x * .1, -.09, 1.05], 8, -.12, .032); teeth(k, [x * .26, -.27, .2], [x * .09, -.32, .98], 7, .1, .028);
    set(k, 4, () => k.ball(col, .16, .13, .2, x * .3, .3, .02)); eye(k, x * .38, .32, .12, .09, '#e8b820', true); if (!k.lo) { k.ball('#140c06', .035, .025, .045, x * .1, .11, 1.07); set(k, 0, () => { for (let i = 0; i < 4; i++) spike(k, crest, [x * (.42 - i * .015), -.12 - i * .06, -.2 - i * .12], [x * .2, -.04, -.14], .05); }); } });
  k.pop();
}
function spider(k, c) {
  const col = c.col(c.pick(['#352a26', '#2a2428', '#3e2e22'])), dark = mix(col, '#000', .4), mark = c.pick(['#c04a24', '#c89a30', '#b8b0a0']), hair = mix(col, '#c0a080', .3);
  set(k, 8, () => {
    k.loft(col, [[0, 1.55, -2.65, .1, .1], [0, 1.75, -2.4, .68, .62], [0, 1.95, -1.7, 1.08, .98], [0, 1.85, -1, .86, .8], [0, 1.55, -.55, .42, .38], [0, 1.35, -.3, .16, .16]], 22, { axis: 'z', fold: .015, n: 14 });
    k.loft(col, [[0, 1.28, -.38, .2, .18], [0, 1.34, -.1, .5, .36], [0, 1.36, .35, .6, .45], [0, 1.33, .72, .4, .34], [0, 1.3, .9, .18, .18]], 18, { axis: 'z' });
    if (!k.lo) for (let i = 0; i < 44; i++) { const a = ((i * .618) % 1 - .5) * 3.6, z = -2.3 + (i % 11) * .15, w = 1.08 - Math.abs(z + 1.7) * .36, p = [Math.sin(a) * w * .94, 1.9 + Math.cos(a) * w * .88, z]; spike(k, hair, p, [Math.sin(a) * .22, Math.cos(a) * .22, -.14], .025); }
  });
  set(k, 4, () => { for (let i = 0; i < 4; i++) { const z = -2.2 + i * .42, w = 1.08 - Math.abs(z + 1.7) * .36; k.ball(mark, .26 - i * .035, .07, .13, 0, 1.93 + w * .93, z, 1, (-1.7 - z) * .35); if (!k.lo) both((x) => k.ball(mark, .09, .05, .16, x * w * .55, 1.93 + w * .76, z - .1, 1, 0, x * .4, -x * .6)); } });
  both((x) => {
    for (let i = 0; i < 4; i++) {
      const z0 = .62 - i * .27, zz = [2.75, 1.2, -.7, -2.35][i], reach = [2.3, 2.85, 2.85, 2.35][i], h = [2.55, 2.75, 2.7, 2.6][i];
      const hip = [x * .46, 1.3, z0], knee = [x * (reach * .55), h, z0 + (zz - z0) * .4], shin = [x * (reach * .84), h * .55, z0 + (zz - z0) * .72], tip = [x * reach, .06, zz];
      set(k, 8, () => { sweep(k, col, [hip, lerp(hip, knee, .5), knee], [.19, .17, .12]); sweep(k, mix(col, mark, .18), [knee, lerp(knee, shin, .5), shin], [.14, .125, .09]); sweep(k, col, [shin, lerp(shin, tip, .5), tip], [.1, .07, .02]); });
      set(k, 4, () => { k.ball(dark, .14, .14, .14, ...knee); k.ball(dark, .105, .105, .105, ...shin); });
      if (!k.lo) set(k, 8, () => { for (let j = 1; j < 5; j++) { spike(k, hair, lerp(hip, knee, j / 5), [x * .03, .24, -.05], .022); spike(k, hair, lerp(knee, shin, j / 5), [x * .14, .17, .04], .02); spike(k, hair, lerp(shin, tip, j / 6), [x * .15, .06, -.05], .018); } });
    }
    set(k, 8, () => { sweep(k, col, [[x * .3, 1.2, .75], [x * .55, 1.3, 1.3], [x * .5, .62, 1.55]], [.13, .11, .075]); k.ball(dark, .1, .12, .1, x * .5, .6, 1.56); sweep(k, col, [[x * .18, 1.3, .8], [x * .22, 1.08, 1.15], [x * .2, .8, 1.14]], [.19, .17, .12]); });
    set(k, 0, () => sweep(k, '#160e0c', [[x * .2, .8, 1.14], [x * .2, .52, 1.14], [x * .07, .38, 1]], [.1, .065, .008]));
  });
  set(k, 7, () => { for (const [x, y, z, r] of [[.11, 1.62, .78, .1], [.3, 1.6, .68, .065], [.13, 1.79, .66, .055], [.34, 1.74, .52, .06]]) both((s) => k.ball('#a81e14', r, r, r, s * x, y, z)); });
}
function wasp(k, c) {
  const winged = /bee|wasp|fly/.test(c.n), base = c.col(winged ? '#d89c14' : '#5a4426'), black = '#17110c', leg = mix(base, '#000', .35), H = 1.5;
  set(k, 10, () => {
    // banded abdomen curling down to the sting
    const A = [[0, H - .12, -.42, .09, .09], [0, H - .08, -.66, .34, .32], [0, H - .1, -.98, .52, .48], [0, H - .18, -1.34, .56, .52], [0, H - .3, -1.7, .5, .46], [0, H - .46, -2.04, .38, .35], [0, H - .66, -2.34, .24, .22], [0, H - .86, -2.54, .07, .07]];
    for (let i = 0; i < A.length - 1; i++) { const m = lerp(A[i], A[i + 1], .55), rx = A[i][3] + (A[i + 1][3] - A[i][3]) * .55, ry = A[i][4] + (A[i + 1][4] - A[i][4]) * .55; k.loft(base, [A[i], [...m, rx * 1.04, ry * 1.04]], 16, { axis: 'z', open: 1 }); k.loft(black, [[...m, rx * 1.04, ry * 1.04], A[i + 1]], 16, { axis: 'z', open: i < A.length - 2 ? 1 : 0 }); }
    k.limb(black, [0, H, -.15], [0, H - .1, -.5], .1, .08);
    k.loft(black, [[0, H - .02, -.22, .16, .18], [0, H + .06, .08, .42, .42], [0, H + .05, .42, .4, .4], [0, H, .68, .18, .2]], 16, { axis: 'z' });
    k.loft(black, [[0, H - .02, .66, .2, .2], [0, H - .03, .86, .4, .34], [0, H - .1, 1.1, .3, .28], [0, H - .24, 1.24, .13, .13]], 16, { axis: 'z' });
    k.loft(base, [[0, H - .04, 1.02, .17, .2], [0, H - .2, 1.24, .12, .13], [0, H - .3, 1.3, .05, .05]], 10, { axis: 'z' });
  });
  set(k, 0, () => spike(k, '#2a0c04', [0, H - .86, -2.54], [0, -.3, -.22], .065));
  set(k, 8, () => ruff(k, mix(base, '#3a2000', .45), H + .05, .38, .46, .34, 19, .96));
  both((x) => {
    set(k, 10, () => k.ball(mix('#8a1c08', base, .15), .17, .28, .2, x * .3, H + .02, .98, 2, 0, x * .5, -x * .22));
    k.limb(black, [x * .12, H + .18, 1.14], [x * .38, H + .66, 1.45], .035, .028, 5); k.limb(black, [x * .38, H + .66, 1.45], [x * .56, H + .5, 1.95], .028, .016, 5);
    set(k, 0, () => sweep(k, '#4a1c0a', [[x * .17, H - .24, 1.18], [x * .25, H - .4, 1.42], [x * .04, H - .46, 1.52]], [.08, .055, .008]));
    for (let i = 0; i < 3; i++) { const z = .48 - i * .3, a = [x * .28, H - .25, z], b = [x * (.95 + i * .08), H - .12 - i * .06, z + (1 - i) * .45], d = [x * (1.1 + i * .1), .55, z + (1 - i) * .72], e = [x * (1.35 + i * .1), .03, z + (1 - i) * .95]; sweep(k, leg, [a, b, d], [.11, .085, .055]); k.limb(black, d, e, .045, .016, 5); if (!k.lo) spike(k, black, e, [x * .08, -.02, .12], .022); }
    if (winged) for (const [z, len, lift, back, w] of [[.3, 3.1, 1.25, -1.5, .5], [.02, 2.2, .7, -1.7, .36]]) set(k, 10, () => {
      const root = [x * .22, H + .36, z], tip = [x * len * .72, H + .36 + lift, z + back], on = (t, s) => add(lerp(root, tip, t), [0, -Math.sin(PI * t) * .06, s]), F = [.0, .22, .5, .78, 1];
      for (let i = 0; i < 4; i++) { const a = F[i], b = F[i + 1], wa = Math.sin(PI * Math.min(.92, a)) * w, wb = Math.sin(PI * Math.min(.92, b)) * w; sheet(k, '#e0dcc8', on(a, wa * .55), on(b, wb * .55), on(b, -wb * .55)); sheet(k, '#e0dcc8', on(a, wa * .55), on(b, -wb * .55), on(a, -wa * .55)); k.limb('#3a2c1c', on(a, wa * .55), on(b, wb * .55), .02, .016, 5); }
      if (!k.lo) { k.limb('#4a3a28', root, tip, .016, .008, 5); for (const t of [.3, .55, .75]) k.limb('#4a3a28', on(t - .12, 0), on(t + .1, -w * .4), .01, .006, 5); }
    });
  });
}
function centipede(k, c) {
  const col = c.col(c.pick(['#7a3a20', '#6a2a1c', '#7a4a22'])), dark = mix(col, '#000', .3), legc = '#c08a34', N = 15;
  const X = (i) => Math.sin(i * .58) * .5, Y = (i) => .46 + Math.max(0, 3 - i) ** 2 * .085, Z = (i) => 2.5 - i * .4;
  for (let i = 0; i < N; i++) {
    const x = X(i), y = Y(i), z = Z(i), w = .4 - Math.max(0, i - 9) * .035;
    set(k, 10, () => {
      k.loft(i % 2 ? col : dark, [[X(i + .55), Y(i + .55), Z(i + .55), w * .7, .16], [X(i + .2), Y(i + .2) + .03, Z(i + .2), w, .23], [X(i - .3), Y(i - .3) + .02, Z(i - .3), w * .92, .21], [X(i - .5), Y(i - .5), Z(i - .5), w * .6, .13]], 10, { axis: 'z' });
      if (!k.lo) k.ball(mix(col, '#e0b060', .3), w * .45, .05, .12, x, y + .24, z, 0);
    });
    set(k, 10, () => both((s) => { const f = (1 - i / (N - 1)) * .2 - .1, ph = Math.sin(i * 1.3 + s) * .12, a = [x + s * w * .7, y - .08, z], b = [x + s * (w + .42), y + .2, z + f + ph], e = [x + s * (w + .72), .02, z + f * 2 + ph]; k.limb(legc, a, b, .07, .05, 6); k.limb(legc, b, e, .05, .012, 5); if (!k.lo) k.ball(dark, .058, .058, .058, ...b, 0); }));
  }
  const hy = Y(-.6) + .02;
  set(k, 10, () => { k.loft(dark, [[X(-.3), Y(-.3), Z(-.3), .24, .18], [X(-.8), hy, Z(-.8), .4, .25], [X(-1.35), hy - .03, Z(-1.35), .32, .19], [X(-1.55), hy - .06, Z(-1.55), .1, .07]], 14, { axis: 'z' }); });
  const hx = X(-1), hz = Z(-1.2);
  both((s) => {
    set(k, 10, () => { sweep(k, col, [[hx + s * .2, hy - .1, hz - .1], [hx + s * .55, hy - .2, hz + .25], [hx + s * .42, hy - .32, hz + .62]], [.13, .1, .065]); });
    set(k, 0, () => spike(k, '#140806', [hx + s * .42, hy - .32, hz + .62], [-s * .32, -.04, .14], .06));
    set(k, 10, () => { k.ball('#0c0806', .075, .065, .075, hx + s * .24, hy + .14, hz + .08); sweep(k, legc, [[hx + s * .14, hy + .14, hz + .2], [hx + s * .55, hy + .55, hz + .8], [hx + s * 1.05, hy + .5, hz + 1.2]], [.045, .03, .008]); });
    set(k, 10, () => sweep(k, legc, [[X(N - .5) + s * .1, Y(N), Z(N - .5)], [X(N) + s * .34, .5, Z(N) - .45], [X(N) + s * .5, .08, Z(N) - 1.05]], [.075, .05, .008]));
  });
}
function snake(k, c) {
  const col = c.col(c.pick(['#6e6a30', '#7a5a2c', '#4e5a34'])), dark = mix(col, '#100800', .58), pale = mix(col, '#f0dca0', .62), P = [], R = [], n = k.lo ? 20 : 54;
  for (let i = 0; i <= n; i++) { const t = i / n, a = t * 12.6 - 1.4, r = 1.85 - t * .95; P.push([Math.cos(a) * r, .2 + Math.max(0, t - .12) * .75, Math.sin(a) * r]); R.push(.04 + Math.min(.34, t * 1.5)); }
  const e = P[n], neck = [[e[0] * .55, 1.3, e[2] * .6], [0, 1.85, .1], [0, 2.5, -.1], [0, 3, .12], [0, 3.14, .52]];
  set(k, 4, () => {
    sweep(k, col, [...P, ...neck], [...R, .34, .3, .27, .23, .2]);
    // diamond saddles along the back and pale plates down the raised throat
    for (let i = 4; i < n - 1; i += k.lo ? 3 : 2) { const p = P[i], r = R[i], yaw = i / n * 12.6 - 1.4; k.ball(dark, r * .72, r * .34, r * 1.05, p[0], p[1] + r * .8, p[2], 1, 0, -yaw); }
    const throat = [[0, 1.7, .38], [0, 2.1, .26], [0, 2.5, .15], [0, 2.82, .24], [0, 2.95, .46]]; sweep(k, pale, throat, [.14, .17, .17, .13, .09]);
    if (!k.lo) for (let i = 0; i < 9; i++) { const t = i / 8 * 3.999, j = Math.floor(t), p = lerp(throat[j], throat[j + 1], t - j); k.ball(mix(pale, '#8a7040', .4), .14, .018, .06, p[0], p[1], p[2] + .14, 0); }
  });
  k.push(0, 3.18, .62, 0, 1.15, .1);
  set(k, 4, () => {
    k.loft(col, [[0, 0, -.3, .2, .18], [0, .05, -.02, .36, .2], [0, .05, .25, .3, .17], [0, .02, .55, .16, .11], [0, 0, .7, .07, .06]], 16, { axis: 'z' });
    k.loft(pale, [[0, -.19, -.22, .2, .09], [0, -.28, .05, .25, .075], [0, -.37, .38, .15, .05], [0, -.4, .56, .06, .025]], 12, { axis: 'z' });
    k.loft(dark, [[0, .2, -.2, .06, .03], [0, .24, .1, .14, .04], [0, .15, .45, .04, .02]], 8, { axis: 'z' });
  });
  if (!k.lo) { k.loft('#6a140e', [[0, -.13, -.05, .25, .07], [0, -.19, .3, .17, .1], [0, -.2, .52, .08, .08]], 10, { axis: 'z' }); const t = [.02, -.27, .88]; k.limb('#a81e3a', [0, -.26, .3], t, .022, .016); both((x) => spike(k, '#a81e3a', t, [x * .08, -.02, .2], .016)); }
  both((x) => { set(k, 0, () => sweep(k, '#efe6cc', [[x * .11, -.09, .52], [x * .115, -.24, .57], [x * .11, -.34, .5]], [.035, .022, .004])); eye(k, x * .27, .1, .2, .075, '#e8c820', true); set(k, 4, () => { k.limb(dark, [x * .12, .21, .38], [x * .34, .17, .02], .045, .035); k.limb(dark, [x * .34, .06, .08], [x * .24, -.04, -.26], .04, .02); }); });
  k.pop();
}
/* Chasm cephalopods: a floating gelatinous cylinder, three eyes about a beak, four long stinging arms */
function cephalopod(k, c) {
  const col = c.col('#6a9cc4'), sz = /large/.test(c.n) ? 1.45 : /small/.test(c.n) ? .7 : 1, pale = mix(col, '#e8f4ff', .6), deep = mix(col, '#2a3a6a', .4), y = 3.3;
  k.push(0, 0, 0, 0, sz); set(k, 9, () => {
    const body = [[0, y - .72, 0, .36, .36], [0, y - .35, 0, .66, .66], [0, y + .15, 0, .54, .54], [0, y + .7, 0, .68, .68], [0, y + 1.35, 0, .92, .92], [0, y + 1.95, 0, .74, .74], [0, y + 2.35, 0, .36, .36], [0, y + 2.48, 0, .04, .04]];
    k.loft(col, body, 24, { fold: .075, n: 8, twist: .12 });
    // pale ribs running up the bell, and the organs that show through
    for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2, q = [[-.3, .7], [.15, .59], [.7, .73], [1.35, .97], [1.95, .78], [2.33, .39]]; sweep(k, pale, q.map(([h, r]) => [Math.sin(a + h * .12) * r, y + h, Math.cos(a + h * .12) * r]), [.02, .028, .035, .04, .032, .012]); }
    if (!k.lo) for (let i = 0; i < 10; i++) { const a = i * 2.4 + .5, h = .7 + (i % 5) * .3, r = [.77, .9, .99, .92, .76][i % 5]; set(k, 6, () => k.ball(i % 2 ? '#8ae0e8' : '#c8b0f0', .06, .1, .06, Math.sin(a) * r, y + h, Math.cos(a) * r, 0)); }
    for (let i = 0; i < 3; i++) { const a = i * TAU / 3, s = Math.sin(a), co = Math.cos(a), at = (r, h) => [s * r, y + h, co * r];
      k.ball(deep, .26, .25, .17, ...at(.57, -.12), 1, 0, a); k.ball('#e8ecd8', .19, .18, .13, ...at(.65, -.12), 1, 0, a); set(k, 6, () => k.ball('#c8f050', .105, .12, .07, ...at(.75, -.12), 1, 0, a)); k.ball('#060608', .032, .1, .03, ...at(.82, -.12), 1, 0, a);
      if (!k.lo) sweep(k, col, [at(.62, .06), [s * .74 + co * .02, y + .13, co * .74 - s * .02], at(.62, .2)], [.05, .08, .05]); }
    both((x) => set(k, 0, () => sweep(k, '#2a1c14', [[x * .17, y - .7, .08], [x * .2, y - 1.02, .12], [x * .02, y - 1.22, .1]], [.14, .09, .006])));
    for (let i = 0; i < 4; i++) {
      const a = i * PI / 2 + PI / 4, s = Math.sin(a), co = Math.cos(a), P = [], R = [], N = k.lo ? 6 : 10;
      for (let j = 0; j <= N; j++) { const t = j / N, sw = Math.sin(t * 5.5 + i * 1.8) * .55 * t, out = .34 + Math.sin(t * PI * .8) * .95 + t * t * .7; P.push([s * out + co * sw, y - .55 - t * 2.9 + Math.max(0, t - .72) ** 2 * 9, co * out - s * sw]); R.push(.21 * (1 - t * .86) + .012); }
      sweep(k, col, P, R);
      if (!k.lo) for (let j = 1; j < N; j++) { const p = P[j], r = R[j]; k.ball(pale, r * .55, r * .4, r * .55, p[0] - s * r * .82, p[1], p[2] - co * r * .82, 0); if (j % 3 === 1) set(k, 6, () => k.ball('#b8e8f0', r * .28, r * .28, r * .28, p[0] + s * r, p[1], p[2] + co * r, 0)); }
    }
  }); k.pop();
}
/* Slimes: coloured by name, with what they have not finished dissolving */
const SLIME = [[/black|pudding/, '#141018'], [/ochre/, '#b08a2a'], [/ooze|grey|gray/, '#6e7274'], [/red/, '#9a2a1e'], [/blue/, '#2a6a9a'], [/lavender/, '#9a82c0'], [/purple/, '#5a2a72'], [/yellow/, '#c8b428'], [/orange/, '#c86a1a'], [/white/, '#d8dcd0'], [/stone/, '#86827a'], [/green/, '#4e8a34'], [/./, '#6a9060']];
function relic(k, kind, at, yaw, tilt) {
  k.push(at[0], at[1], at[2], yaw, 1, tilt);
  if (kind === 0) set(k, 0, () => { k.ball('#d8ccaa', .24, .22, .27, 0, .06, 0, 2); k.box('#d8ccaa', .24, .14, .2, 0, -.18, .12); both((x) => k.ball('#14100a', .07, .075, .05, x * .095, .05, .25)); k.ball('#14100a', .03, .045, .02, 0, -.06, .27); });
  else if (kind === 1) set(k, 2, () => { k.loft('#8a8e92', [[0, 0, 0, .07, .02], [0, 1, 0, .06, .018], [0, 1.2, 0, .005, .005]], 6); k.box('#8a6a30', .42, .07, .1, 0, -.05, 0); k.cyl('#4a3020', .04, .04, .32, 0, -.37, 0, 6); });
  else set(k, 0, () => { k.limb('#d8ccaa', [-.35, 0, 0], [.35, .05, 0], .055, .05); both((x) => { k.ball('#d8ccaa', .085, .075, .075, x * .37, .05 * (x > 0 ? 1 : 0), .04); k.ball('#d8ccaa', .085, .075, .075, x * .37, .05 * (x > 0 ? 1 : 0), -.04); }); });
  k.pop();
}
function jelly(k, c) {
  const col = SLIME.find(([r]) => r.test(c.n))[1], lit = mix(col, '#ffffff', .1), deep = mix(col, '#000000', .28), s = c.seed % 3;
  if (/cube/.test(c.n)) {
    const q = mix('#9ac0b0', col, .25);
    set(k, 9, () => { k.loft(q, [[0, 0, 0, 2.55, 2.55], [0, .35, 0, 2.32, 2.32], [0, 4.3, 0, 2.3, 2.3], [0, 4.62, 0, 2.05, 2.05]], 28, { sq: .22, rough: .008 }); for (let i = 0; i < 9; i++) k.ball(mix(q, '#fff', .45), .13, .13, .06, Math.sin(i * 4.1) * 1.8, .7 + i * .4, 2.3, 1); });
    relic(k, 0, [-1, 1.7, 2.3], .2, .4); relic(k, 1, [.9, 1.5, 2.34], 0, -.7); relic(k, 2, [-.2, 3.1, 2.34], 0, 0); set(k, 2, () => { for (let i = 0; i < 6; i++) k.ball('#d8ac3e', .11, .11, .03, .4 + Math.sin(i * 2.4) * .7, .9 + Math.cos(i * 1.7) * .4, 2.33); }); return;
  }
  set(k, 9, () => {
    // a heaped body over a spreading skirt, with reaching lobes
    k.loft(col, [[0, .02, 0, 2.15, 1.95, .2], [0, .18, 0, 2, 1.82, .16], [.05, .48, -.05, 1.55, 1.42, .09], [.15, .95, -.1, 1.22, 1.12, .07], [.22, 1.38, -.12, .82, .76, .05], [.26, 1.62, -.12, .34, .32, .02], [.27, 1.68, -.12, .03, .03, 0]], 34, { n: 5, ph: s * 2, twist: .3 });
    for (let i = 0; i < 4; i++) { const a = i * 1.7 + s + .4, r = 1.7 + (i % 2) * .5, m = [Math.sin(a) * r, .2, Math.cos(a) * r], e = [Math.sin(a + .25) * (r + .85), .09, Math.cos(a + .25) * (r + .85)]; sweep(k, col, [[Math.sin(a) * .8, .45, Math.cos(a) * .8], m, e], [.5, .24, .1]); k.ball(col, .3, .09, .3, ...e); }
    const up = [[1, .8, .7], [1.45, 1.55, 1.05], [1.55, 1.75, 1.6]]; sweep(k, col, up, [.34, .17, .1]); k.ball(col, .18, .2, .18, ...up[2]); k.limb(col, up[2], [1.56, 1.25, 1.66], .05, .02, 5); k.ball(col, .07, .09, .07, 1.56, 1.2, 1.66);
    for (let i = 0; i < 9; i++) { const a = i * 2.4 + s, r = .35 + (i % 4) * .28, h = 1.62 - r * r * .72; k.ball(i % 3 ? mix(col, '#fff', .08) : lit, .32 - (i % 3) * .06, .2, .3 - (i % 3) * .05, Math.sin(a) * r, h, Math.cos(a) * r - .1); }
    if (!k.lo) { for (let i = 0; i < 16; i++) { const a = i * 2.4, r = .25 + (i % 7) * .25; k.ball(mix(col, '#ffffff', .25), .04 + (i % 3) * .015, .035, .04 + (i % 3) * .015, Math.sin(a) * r, 1.78 - r * r * .42 - r * .12, Math.cos(a) * r - .1); } for (let i = 0; i < 6; i++) { const a = i * 1.15 + .5; k.ball(deep, .34, .08, .24, Math.sin(a) * 1.45, .55, Math.cos(a) * 1.35, 1, 0, a); } }
  });
  if (!/pudding/.test(c.n)) { relic(k, s, [-.75, s === 1 ? .75 : 1.05, .95], .5, s === 1 ? -.55 : -.35); relic(k, (s + 2) % 3, [1.25, .68, -.55], 2.2, .25); }
}
export const BEASTS = { wolf: (k, c) => /bear/.test(c.n) ? bear(k, c) : /cat|lion|leopard|panther|tiger/.test(c.n) ? bigcat(k, c) : wolf(k, c), baboon, rat, lizard, spider, insect: wasp, centipede, snake, cephalopod, jelly };
