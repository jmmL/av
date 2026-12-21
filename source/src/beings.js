// Low-poly people and creatures, built from an archetype plus words in the name. Statues reuse the same figures in stone.
import { Kit, mix, rng, hash } from './kit.js';
const SKIN = ['#c99a72', '#a97850', '#8a5c3c', '#d8b08c', '#6e4a32'];
const CLOTH = ['#6b4a2e', '#4a5560', '#7a3b2e', '#50603a', '#8a7a58', '#3f3a4c', '#94602e', '#2f5560'];
const has = (n, r) => r.test(n);
export function head(k, kind, y, s, c, dark = '#2a2320', hair = '#3a2a1c') {
  const b = (...a) => k.ball(...a);
  k.push(0, y, 0, 0, s);
  switch (kind) {
    case 'ibis': b(c, .3, .36, .36, 0, .35, .05); k.limb(dark, [0, .35, .3], [0, .2, .8], .1, .07); k.limb(dark, [0, .2, .8], [0, -.12, 1.05], .07, .03); k.box(hair, .75, .75, .3, 0, -.15, -.2); break;
    case 'baboon': b(c, .48, .5, .45, 0, .35, 0); k.box(mix(c, '#aa5544', .35), .36, .34, .55, 0, .06, .45); b(hair, .62, .55, .4, 0, .35, -.2); break;
    case 'jackal': case 'set': case 'wolf': b(c, .36, .4, .42, 0, .35, 0); k.limb(c, [0, .3, .3], [0, .16, .95], .2, .1); for (const x of [-.2, .2]) k.cyl(c, .13, kind === 'set' ? .1 : .01, .55, x, .6, -.05, 4); break;
    case 'lion': b(hair, .62, .65, .42, 0, .35, -.1); b(c, .42, .45, .42, 0, .35, .15); k.box(c, .34, .28, .3, 0, .08, .5); break;
    case 'frog': b(c, .55, .36, .55, 0, .3, .08); for (const x of [-.3, .3]) { b(c, .18, .18, .18, x, .62, .15); b('#d8c840', .1, .1, .1, x, .65, .28); } k.box(dark, .8, .05, .2, 0, .15, .5); break;
    case 'snake': b(c, .42, .26, .55, 0, .35, .2); b(c, .75, .6, .16, 0, .1, -.1); for (const x of [-.2, .2]) b('#d8c840', .06, .06, .06, x, .45, .58); break;
    case 'falcon': case 'eagle': b(c, .4, .42, .4, 0, .35, 0); k.limb('#d0a040', [0, .32, .32], [0, .1, .68], .15, .03); break;
    case 'goat': case 'horned': b(c, .36, .42, .4, 0, .35, 0); k.limb(c, [0, .3, .2], [0, .05, .65], .24, .15); for (const x of [-1, 1]) { k.limb('#d5c9a8', [x * .2, .65, 0], [x * .5, 1.05, -.2], .11, .07); k.limb('#d5c9a8', [x * .5, 1.05, -.2], [x * .55, 1.35, .05], .07, .02); } if (kind === 'goat') k.cyl(hair, .02, .12, .35, 0, -.4, .5, 4); break;
    case 'horse': b(c, .3, .4, .4, 0, .4, 0); k.limb(c, [0, .45, .1], [0, .05, .85], .25, .17); k.box(hair, .1, .7, .3, 0, .1, -.3); break;
    case 'croc': case 'dragon': case 'lizard': b(c, .4, .34, .45, 0, .35, 0); k.box(c, .4, .2, 1, 0, .2, .7); k.box(mix(c, '#fff', .3), .34, .12, .85, 0, .08, .62); if (kind === 'dragon') for (const x of [-.22, .22]) k.limb('#d5c9a8', [x, .6, -.1], [x * 1.6, 1.05, -.45], .1, .02); break;
    case 'rat': b(c, .32, .34, .4, 0, .3, 0); k.limb(c, [0, .25, .25], [0, .12, .75], .2, .06); for (const x of [-.25, .25]) b(mix(c, '#d99', .4), .16, .2, .05, x, .6, -.05); break;
    case 'fish': b(c, .4, .5, .55, 0, .35, 0); k.box(c, .06, .6, .5, 0, .5, -.2); for (const x of [-.36, .36]) b('#e8e4d0', .12, .14, .14, x, .45, .2); k.box(dark, .4, .06, .2, 0, .12, .45); break;
    case 'skull': b(c, .36, .42, .42, 0, .38, 0); k.box(c, .34, .24, .3, 0, -.02, .16); for (const x of [-.15, .15]) b(dark, .1, .11, .08, x, .38, .37); break;
    case 'troll': b(c, .42, .5, .45, 0, .35, 0); k.limb(c, [0, .35, .35], [0, .1, .85], .13, .07); k.box(hair, .6, .3, .5, 0, .65, -.1); for (const x of [-.4, .4]) k.cyl(c, .13, .02, .5, x, .25, -.05, 4, 0, 0, -x * 2.2); break;
    case 'goblin': b(c, .42, .42, .42, 0, .32, 0); k.limb(c, [0, .3, .35], [0, .2, .65], .1, .04); for (const x of [-1, 1]) k.limb(c, [x * .35, .35, 0], [x * .85, .6, -.1], .15, .02, 4); for (const x of [-.17, .17]) b('#ffcf4a', .07, .07, .06, x, .4, .37); break;
    default: b(c, .36, .45, .4, 0, .38, 0); k.box(mix(c, '#000', .12), .1, .16, .14, 0, .28, .36); if (kind !== 'bald') b(hair, .4, .34, .4, 0, .58, -.08); if (kind === 'woman') k.box(hair, .7, .85, .25, 0, -.25, -.24); if (kind === 'king') { k.cyl('#d8b040', .4, .48, .35, 0, .7, 0, 8); k.box(hair, .3, .4, .15, 0, -.18, .32); } if (kind === 'soldier') { b('#a8813c', .46, .42, .46, 0, .55, -.02); k.box('#8c2f26', .1, .35, .8, 0, .85, -.05); } if (kind === 'priest') k.cyl('#e4dcc4', .34, .2, .7, 0, .65, -.05, 6);
  }
  k.pop();
}
export function humanoid(k, o) {
  const { skin = SKIN[0], cloth = CLOTH[0], kind = 'man', bulk = 1, robe = false, hold = null, h = 5.8, hair, pose = 0, tail, legs = mix(cloth, '#000', .35), armour, wings, bone } = o, s = h / 5.8;
  k.push(0, 0, 0, 0, s);
  const B = bulk, sh = .78 * B;
  if (robe) { k.cyl(cloth, .85 * B, .48 * B, 3.1, 0, 0, 0, 8); }
  else for (const x of [-1, 1]) { k.limb(legs, [x * .3 * B, 2.75, 0], [x * .36 * B, 1.4, .06], .27 * B, .2 * B); k.limb(bone ? skin : mix(skin, legs, .3), [x * .36 * B, 1.4, .06], [x * .38 * B, .15, -.03], .19 * B, .13 * B); k.box(mix(legs, '#000', .2), .32 * B, .22, .72, x * .38 * B, 0, .14); }
  if (bone) { k.limb(skin, [0, 2.7, 0], [0, 4.7, 0], .1, .1); for (let i = 0; i < 4; i++) k.ring(skin, .42 - i * .03, .06, 0, 3.6 + i * .28, .05); k.box(skin, .8, .22, .4, 0, 2.6, 0); }
  else { k.cyl(armour || cloth, .5 * B, .66 * B, 1.95, 0, 2.7, 0, 7); k.ball(armour || cloth, .72 * B, .32, .42 * B, 0, 4.55, 0); if (!robe) k.cyl(mix(cloth, '#000', .25), .62 * B, .5 * B, .9, 0, 2.1, 0, 7); k.ring('#5b3f22', .53 * B, .09, 0, 2.95, 0); }
  const arm = (x, up) => { const e = [x * (sh + .12), 3.55, up ? .25 : -.02], hd = up ? [x * (sh + .05), 3.35, .95] : [x * (sh + .1), 2.55, .22]; k.limb(robe || armour ? cloth : skin, [x * sh, 4.5, 0], e, .19 * B, .16 * B); k.limb(skin, e, hd, .15 * B, .11 * B); k.ball(skin, .15 * B, .15 * B, .15 * B, ...hd); return hd; };
  const R = arm(1, !!hold || pose), L = arm(-1, hold === 'shield' || hold === 'book' || pose > 1);
  const wd = '#6a4a2a', me = '#9aa0a4';
  if (hold === 'spear' || hold === 'staff') { k.cyl(wd, .06, .06, 7, R[0], .1, R[2], 5); hold === 'spear' ? k.cyl(me, .14, .01, .8, R[0], 7, R[2], 4) : k.ball('#c9a040', .22, .3, .22, R[0], 7.1, R[2], 0); }
  if (hold === 'sword' || hold === 'shield') { k.box(me, .12, 2.5, .05, R[0], R[1] + .1, R[2]); k.box('#8a6a30', .5, .1, .14, R[0], R[1] + .05, R[2]); }
  if (hold === 'shield') k.cyl('#7a4b2a', 1, 1, .14, L[0], L[1] - .05, L[2] + .15, 10, Math.PI / 2);
  if (hold === 'club') k.limb(wd, R, [R[0] + .25, R[1] + 1.9, R[2] + .2], .1, .3);
  if (hold === 'axe') { k.cyl(wd, .07, .07, 3.4, R[0], R[1] - 1, R[2], 5); k.box(me, .1, .8, .9, R[0], R[1] + 1.5, R[2] + .3); }
  if (hold === 'book') k.box('#7a3b2e', .9, .1, .7, 0, 3.35, 1, .3);
  if (tail) k.limb(skin, [0, 2.6, -.4], [0, .5, -1.8], .28 * B, .05);
  if (wings) for (const x of [-1, 1]) { k.limb(mix(skin, '#000', .3), [x * .3, 4.4, -.4], [x * 2.6, 5.9, -1], .12, .05); k.box(mix(skin, '#000', .45), 2.2, 2.4, .06, x * 1.5, 3.1, -.7, 0, x * -.35, x * .3); }
  head(k, kind, 4.85, bulk > 1.35 ? 1.15 : .95, skin, undefined, hair);
  k.pop();
}
function beast(k, { c, L = 3, H = 2.4, r = .6, kind = 'wolf', tail = 1.4, legw = .16, hair, belly }) {
  const y = H - r * .4;
  k.ball(c, r, r * .95, L / 2, 0, y, 0); k.ball(belly || c, r * 1.08, r * 1.05, L * .26, 0, y + .05, L * .24);
  for (const x of [-1, 1]) for (const z of [-1, 1]) { k.limb(c, [x * r * .6, y - .1, z * L * .33], [x * r * .68, H * .42, z * L * .33 - .1], legw * 1.4, legw); k.limb(c, [x * r * .68, H * .42, z * L * .33 - .1], [x * r * .68, .05, z * L * .33 + .08], legw, legw * .8); }
  k.limb(c, [0, y + .1, L * .42], [0, y + r * .9, L * .62], r * .55, r * .4); k.push(0, 0, L * .62); head(k, kind, y + r * .7, r * 1.35, c, undefined, hair); k.pop();
  if (tail) k.limb(c, [0, y + .1, -L * .45], [0, y - .5, -L * .45 - tail], .16 * r * 2, .04);
}
const shiftHead = (k, z, f) => { k.push(0, 0, z); f(); k.pop(); };
export function being(arch, name, seed) {
  const k = new Kit(), R = rng(seed + hash(name || arch)), pick = (a) => a[Math.floor(R() * a.length)], n = (name || '').toLowerCase(), S = '#8f8a80';
  const col = (d) => { for (const [w, c] of [['black', '#25242a'], ['white', '#e4e0d4'], ['albino', '#e9e2d8'], ['red', '#a03a2a'], ['green', '#4f7a3a'], ['blue', '#3f5f94'], ['brown', '#6a4a30'], ['grey', '#86868a'], ['gray', '#86868a'], ['yellow', '#c8a83a'], ['gold', '#c89a3a'], ['violet', '#6a4a8a'], ['bronze', '#8a6a34'], ['iron', '#5a5c60'], ['stone', '#8f8a80'], ['crystal', '#a8c8d8'], ['fire', '#c8521e'], ['clay', '#9a6a4a'], ['obsidian', '#1d1b22']]) if (n.includes(w)) return c; return d; };
  const petr = /petrif|statue/.test(n);
  const role = has(n, /priest|cleric|acolyte|cultist|monk|wizard|mage|magic|sorcer|scholar|sage|oracle|alchem|shaman|necro|warlock|druid/) ? 'robe' : has(n, /guard|soldier|warrior|fighter|legion|captain|leader|chief|knight|merc|thegn|marine|hoplite/) ? 'war' : has(n, /slave|prisoner|captive|child|servant|worker/) ? 'poor' : 'any';
  const man = (o) => humanoid(k, { skin: petr ? S : o.skin, ...o, ...(petr ? { skin: S, cloth: S, armour: S, hair: S, legs: S } : {}) });
  switch (arch) {
    case 'troll': man({ skin: col('#5f7a58'), cloth: '#5a4632', kind: 'troll', bulk: 1.55, h: has(n, /child|young|whelp/) ? 5 : 8.4, hair: '#2c3a2c', hold: role === 'robe' ? 'staff' : pick(['club', null, 'axe']), robe: role === 'robe' }); break;
    case 'goblin': man({ skin: col('#8a8a4a'), cloth: pick(CLOTH), kind: 'goblin', h: has(n, /bugbear|hobgoblin|ogre/) ? 6.4 : 3.9, bulk: 1.05, hold: pick(['spear', 'sword', 'club', null]) }); break;
    case 'frogman': man({ skin: col('#5f7c48'), cloth: pick(['#4a4030', '#64503a', '#3a5048']), kind: 'frog', h: 5, bulk: 1.2, hold: role === 'robe' ? 'staff' : pick(['spear', 'club', null]), robe: role === 'robe' }); break;
    case 'zombie': man({ skin: col('#7f8466'), cloth: pick(['#4c443a', '#5a5348', '#3f4440']), kind: 'man', hair: '#2a2620', pose: 2 }); break;
    case 'skeleton': man({ skin: col('#d9d0b8'), cloth: '#5a4a3a', bone: true, kind: 'skull', hold: pick(['sword', 'spear', null, 'shield']) }); break;
    case 'golem': { const c = col('#8a8478'); humanoid(k, { skin: c, cloth: c, legs: c, armour: mix(c, '#000', .12), kind: 'bald', bulk: 1.5, h: 8 }); break; }
    case 'robot': { const c = col('#9a8a5c'); k.cyl(c, .9, 1.1, 2.6, 0, 1.6, 0, 8); k.ball(c, 1.05, .8, 1.05, 0, 4.4, 0); k.ball('#7fe0ff', .28, .28, .2, 0, 4.5, .95); for (const x of [-1, 1]) { k.limb('#5e5a50', [x * .5, 1.8, 0], [x * .8, 0, .2], .22, .3); k.limb('#5e5a50', [x * 1.1, 3.7, 0], [x * 1.6, 2.2, .7], .2, .16); } break; }
    case 'ghost': { const c = '#b9d4dc'; k.cyl(c, .15, .6, 3, 0, 1, 0, 8); k.ball(c, .75, .4, .45, 0, 4.2, 0); for (const x of [-1, 1]) k.limb(c, [x * .7, 4.2, 0], [x * .8, 3.2, 1], .17, .08); head(k, 'skull', 4.6, .95, c); break; }
    case 'goatman': man({ skin: col('#8a6a4a'), cloth: '#5a4632', kind: 'goat', h: 6.4, bulk: 1.25, hold: pick(['spear', 'axe', 'club']) }); break;
    case 'lizardman': man({ skin: col('#4f7a5a'), cloth: '#6a5a3a', kind: 'croc', h: 6.4, bulk: 1.15, tail: true, hold: pick(['spear', 'club']) }); break;
    case 'fishman': man({ skin: col('#5a8088'), cloth: '#4a5a4a', kind: 'fish', bulk: 1.1, hold: pick(['spear', null]) }); break;
    case 'baboon': if (has(n, /thoth|priest|scribe/)) man({ skin: '#7a6a50', cloth: '#d8ccb0', kind: 'baboon', h: 5, robe: true, hair: '#8a7a5a' }); else { const c = col('#7a6a4a'); beast(k, { c, L: 2.6, H: 2.2, r: .62, kind: 'baboon', tail: 1, hair: mix(c, '#fff', .15) }); } break;
    case 'halfling': man({ skin: pick(SKIN), cloth: pick(CLOTH), h: 3.5, hair: '#5a3a20', hold: role === 'war' ? 'sword' : null }); break;
    case 'dwarf': man({ skin: pick(SKIN), cloth: pick(CLOTH), h: 4.3, bulk: 1.35, hair: '#7a4a24', armour: role === 'war' ? '#7a7e84' : undefined, hold: 'axe' }); break;
    case 'demon': man({ skin: col('#8a3428'), cloth: '#2a1e1c', kind: 'horned', h: 7.2, bulk: 1.35, wings: R() > .35, tail: true, hold: pick(['sword', null]) }); break;
    case 'wolf': beast(k, { c: col(has(n, /bear/) ? '#4a3626' : has(n, /cat|lion|leopard|panther|tiger/) ? '#b08a4a' : has(n, /boar|pig/) ? '#5a463a' : '#6a6258'), L: has(n, /bear/) ? 4.6 : 3.4, H: has(n, /bear/) ? 3.6 : 2.7, r: has(n, /bear/) ? 1.05 : .62, kind: has(n, /lion/) ? 'lion' : 'wolf', legw: has(n, /bear/) ? .3 : .17 }); break;
    case 'lizard': { const c = col('#6a7a4a'); k.ball(c, .75, .55, 1.9, 0, .85, 0); k.limb(c, [0, .8, -1.5], [0, .25, -4], .5, .05); for (const x of [-1, 1]) for (const z of [-1, 1]) { k.limb(c, [x * .55, .8, z], [x * 1.25, .7, z + .1], .2, .16); k.limb(c, [x * 1.25, .7, z + .1], [x * 1.35, .02, z + .3], .16, .1); } shiftHead(k, 1.9, () => head(k, 'croc', .65, 1.2, c)); for (let i = -3; i < 4; i++) k.cyl(mix(c, '#000', .3), .12, .01, .4, 0, 1.3 - Math.abs(i) * .05, i * .42, 4); break; }
    case 'rat': { const c = col('#5a4e44'); k.ball(c, .42, .4, .85, 0, .5, 0); shiftHead(k, .75, () => head(k, 'rat', .35, .75, c)); k.limb('#b08a80', [0, .4, -.75], [.3, .1, -2.1], .07, .02); for (const x of [-.28, .28]) for (const z of [-.45, .4]) k.limb(c, [x, .35, z], [x * 1.2, 0, z + .08], .1, .06); break; }
    case 'bat': { const c = col(has(n, /stirge|bloodsucker/) ? '#7a3a30' : '#3a302c'); k.ball(c, .32, .4, .55, 0, 0, 0); shiftHead(k, .4, () => head(k, has(n, /stirge|bloodsucker/) ? 'ibis' : 'rat', -.1, .6, c)); for (const x of [-1, 1]) { k.box(mix(c, '#a66', .25), 1.3, .05, .9, x * .9, .1, 0, 0, 0, x * .35); k.box(mix(c, '#a66', .15), 1, .05, .6, x * 1.9, .35, -.1, 0, x * .3, -x * .1); } break; }
    case 'spider': { const c = col('#352c2a'); k.ball(c, .85, .75, 1.05, 0, 1.25, -.9); k.ball(c, .5, .42, .6, 0, 1.1, .35); for (const x of [-1, 1]) for (let i = 0; i < 4; i++) { const z = .55 - i * .32, zz = 1.7 - i * 1.15; k.limb(c, [x * .4, 1.1, z], [x * 1.5, 2.1, z + (zz - z) * .5], .1, .08, 5); k.limb(c, [x * 1.5, 2.1, z + (zz - z) * .5], [x * 2.4, 0, zz], .08, .03, 5); } for (const x of [-.18, .18, -.07, .07]) k.ball('#d03a2a', .07, .07, .06, x, 1.25 + Math.abs(x) * .3, .88); break; }
    case 'insect': { const c = col('#4a3a24'); k.ball(c, .65, .5, .95, 0, .85, -.9); k.ball(c, .42, .4, .5, 0, .85, .15); k.ball(mix(c, '#000', .25), .4, .34, .4, 0, .85, .85); for (const x of [-1, 1]) { for (let i = 0; i < 3; i++) { const z = .5 - i * .4; k.limb(c, [x * .3, .85, z], [x * 1, 1.2, z * 1.5], .07, .06, 4); k.limb(c, [x, 1.2, z * 1.5], [x * 1.4, 0, z * 2], .06, .03, 4); } k.limb(c, [x * .15, 1, 1.1], [x * .35, 1.3, 1.9], .05, .02, 4); k.limb('#c8b890', [x * .2, .75, 1.15], [x * .08, .65, 1.55], .08, .02, 4); } if (has(n, /bee|wasp|fly/)) for (const x of [-.7, .7]) k.box('#c8d0d0', 1, .03, .5, x, 1.4, -.3, 0, x * .5); break; }
    case 'centipede': { const c = col('#7a4a28'); for (let i = 0; i < 9; i++) { const z = 2 - i * .55, x = Math.sin(i * .8) * .4; k.ball(i % 2 ? c : mix(c, '#000', .25), .34, .28, .36, x, .42, z); for (const s of [-1, 1]) k.limb(c, [x + s * .25, .4, z], [x + s * .85, 0, z + .1], .06, .03, 4); } for (const s of [-1, 1]) k.limb('#c8b890', [s * .15, .45, 2.3], [s * .3, .7, 3], .05, .02, 4); break; }
    case 'snake': { const c = col('#6a6a34'); let a = [0, .3, 0]; for (let i = 0; i < 15; i++) { const t = i * .62, r = 1.5 - i * .055, b = [Math.cos(t) * r, .3 + i * .03, Math.sin(t) * r]; if (i) k.limb(i % 2 ? c : mix(c, '#000', .2), a, b, .28, .28); a = b; } k.limb(c, a, [0, 1.6, .3], .27, .25); k.limb(c, [0, 1.6, .3], [0, 2.6, .1], .25, .2); shiftHead(k, .1, () => head(k, 'snake', 2.4, .85, c)); break; }
    case 'squid': { const c = col('#7a4a52'); k.ball(c, 1.1, 1, 1.6, 0, 1.5, -1); k.ball('#e0d8b0', .25, .25, .25, .8, 1.6, .1); k.ball('#e0d8b0', .25, .25, .25, -.8, 1.6, .1); for (let i = 0; i < 8; i++) { const an = (i - 3.5) * .32, b = [Math.sin(an) * 2.2, .5 + (i % 2) * 1.1, .7 + Math.cos(an) * 1.6], e = [Math.sin(an) * 3.6, i % 3 * 1.1, .8 + Math.cos(an) * 3.2]; k.limb(c, [Math.sin(an) * .7, 1.2, .1], b, .28, .18); k.limb(c, b, e, .18, .04); } break; }
    case 'fish': { const c = col('#7f98a0'); k.ball(c, .3, .55, 1.1, 0, 0, 0); k.box(c, .05, .9, .55, 0, -.45, -1.25); k.box(c, .05, .5, .6, 0, .35, -.1); for (const x of [-.27, .27]) k.ball('#e8e4d0', .08, .09, .09, x, .12, .65); break; }
    case 'jelly': { const c = col(has(n, /ochre/) ? '#b08a2a' : has(n, /black|pudding/) ? '#1e1c20' : has(n, /ooze/) ? '#6a6e70' : '#7aa070'); if (has(n, /cube/)) k.box('#9ac0b0', 4.6, 4.6, 4.6, 0, 0, 0); else { k.ball(c, 1.9, .75, 1.7, 0, .35, 0); k.ball(mix(c, '#fff', .12), 1.1, .6, 1, .4, .75, .2); k.ball(c, .7, .35, .7, -1.5, .15, 1); k.ball(c, .5, .3, .6, 1.6, .12, -1.1); } break; }
    case 'plant': { const c = col('#5a7a3a'); if (has(n, /fung|mushroom|shriek|mold|myc/)) { k.cyl('#c8bca0', .5, .35, 2.6, 0, 0, 0, 8); k.ball(col('#8a4a6a'), 1.5, .7, 1.5, 0, 2.8, 0); } else { for (let i = 0; i < 9; i++) { const a = i * .7, r = 1 + (i % 3) * .5; k.limb(c, [0, .1, 0], [Math.cos(a) * r, 1.5 + (i % 4) * .7, Math.sin(a) * r], .16, .05, 5); k.ball(mix(c, '#fff', .1), .5, .1, .28, Math.cos(a) * r, 1.5 + (i % 4) * .7, Math.sin(a) * r, 0, 0, -a); } } break; }
    case 'eye': { const c = col('#8a5a4a'); k.ball(c, 1.7, 1.6, 1.6, 0, 0, 0, 2); k.ball('#e8e0cc', .75, .75, .4, 0, .25, 1.35, 2); k.ball('#2a5a3a', .35, .35, .2, 0, .25, 1.68); k.box('#2a1410', 1.5, .3, .3, 0, -1, 1.2); for (let i = 0; i < 8; i++) { const a = i * .78, x = Math.cos(a) * 1.1, z = Math.sin(a) * .8; k.limb(c, [x * .7, 1.2, z * .7], [x * 1.3, 2.4, z * 1.3], .12, .08); k.ball('#e8e0cc', .2, .2, .2, x * 1.3, 2.5, z * 1.3); } break; }
    default: { const kind = has(n, /woman|witch|priestess|queen|lady|girl|harpy/) ? 'woman' : has(n, /king|lord|prince|emperor/) ? 'king' : R() < .4 ? 'woman' : 'man', war = role === 'war' || has(n, /bandit|brigand|thief|assassin/);
      man({ skin: pick(SKIN), cloth: role === 'poor' ? '#8a7a60' : col(pick(CLOTH)), kind, robe: role === 'robe', hair: pick(['#2a1c12', '#5a3a1e', '#8a6a3a', '#777', '#1a1614']), armour: war && R() < .6 ? '#8a8e92' : undefined, h: has(n, /giant|ogre/) ? 9.5 : has(n, /child/) ? 3.6 : 5.3 + R() * .8, bulk: has(n, /giant|ogre/) ? 1.4 : 1, hold: role === 'robe' ? pick(['staff', 'book', null]) : war ? pick(['spear', 'sword', 'shield']) : null }); }
  }
  return k.geo();
}
