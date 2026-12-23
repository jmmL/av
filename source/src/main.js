// Arden Vul walkthrough: first-person exploration and god mode.
import * as THREE from 'three';
import { U, useLight, dropLight, lit } from './light.js';
import { fetchLevel, surface, shutOff, initTextures, setAniso } from './level.js';
import { Quality } from './quality.js';
import { Shadows, castFrom } from './shadows.js';
import { Pools } from './pools.js';
import { propKey } from './props.js';
import { ready as lodReady } from './build.js';
import { prop } from './props.js'; // the last three are for the model gallery
import { being } from './beings.js';
import { thin } from './lod.js';
import { Builder } from './builder.js';
import { Meter } from './meter.js';
import { drawMural } from './murals.js';
import { Wander } from './wander.js';
import { settleStanding, footprint, overlap } from './space.js';
import { Kit, hash } from './kit.js';
import { finishes } from './finish.js';
import { Lantern } from './lantern.js';
import { ui, $, toast, renderText } from './ui.js';
import { PLACES } from './places.js';
import { vantage } from './vantage.js';
import { Sound } from './audio.js';
import { Scans } from './scans.js';
import { People } from './people.js';
import { buildChasm, inChasm, roarAt } from './chasm.js';
import { buildVista, sky as skyDome, tickSky, daylight, lantern as vistaLamp, HORIZON, SUN } from './vista.js';
import { Clock } from './daynight.js';
import { makeDragon } from './craas.js';
import { Climb, wayKind } from './climb.js';
import { Compass } from './compass.js';
import { Torches } from './torch.js';
import { Reveal, photos } from './reveal.js';

const REACH = 60; // feet the lantern's light travels
const EYE = 5.1, RAD = .95, STEP = 3.1, coarse = matchMedia('(pointer: coarse)').matches;
const store = (() => { try { return JSON.parse(localStorage.getItem('av-walk') || '{}'); } catch { return {}; } })();
const save = () => { try { localStorage.setItem('av-walk', JSON.stringify(store)); } catch { /* private mode: progress lasts for this visit */ } };
store.seen ||= {}; store.bright ??= 1; store.gm ??= false; store.music ??= .5; store.sfx ??= .7; store.look ??= 1;
const sound = new Sound(store), clk = new Clock(store), reveal = new Reveal(store, () => { app.dirty = true; });
let climb = null, dragon = null, indoors = 0, shownTime = '', dim = false;
const canvas = $('view'), renderer = new THREE.WebGLRenderer({ canvas, antialias: !coarse, powerPreference: 'high-performance' });
initTextures(renderer); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.info.autoReset = false;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(72, 1, .25, 420), FOG = new THREE.Color('#0a0807'); scene.background = FOG.clone(); scene.fog = new THREE.FogExp2(FOG, .011); cam.rotation.order = 'YXZ';
const hemi = new THREE.HemisphereLight('#b9c4d6', '#5a4632', .5), sun = new THREE.DirectionalLight('#fff1d8', 0), lamp = new THREE.PointLight('#ffcf98', 70, REACH, 1.05); sun.position.set(.5, 1, .35); scene.add(hemi, sun, lamp);
const spots = Array.from({ length: 2 }, () => { const l = new THREE.PointLight('#ffa24d', 0, 60, 1.3); l.userData = { src: null, k: 0 }; scene.add(l); return l; });
const things = finishes(), builder = new Builder(coarse ? 1.5e6 : 4e6), pools = new Pools(scene, things, builder, 'p:'), mobs = new Pools(scene, things, builder, 'm:'), M4 = new THREE.Matrix4(), Q4 = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3(), E3 = new THREE.Euler(0, 0, 0, 'YXZ');
const glow = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 1, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.18, 'rgba(255,225,170,.75)'); r.addColorStop(.5, 'rgba(255,170,90,.2)'); r.addColorStop(1, 'rgba(255,140,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
const hand = new Lantern(glow, coarse);
const torches = new Torches(scene, glow, sound), compass = new Compass($('compass'));
const scans = new Scans(scene); scans.load().then(() => { last[0] = 1e9; });
const people = new People(scene); people.ready = () => { last[0] = 1e9; };
const shade = new Shadows(scene); let Q = null;
scene.onBeforeRender = (r, s, c) => { pools.cull(c); mobs.cull(c); scans.cull(c); people.cull(c); }; // only what is in view is sent to be drawn
const meter = new Meter($('fps'), renderer.info);
const quality = new Quality(store.quality, coarse, (q) => { Q = q; renderer.setPixelRatio(Math.min(devicePixelRatio, q.pr)); renderer.setSize(innerWidth, innerHeight, false); U.uRelief.value = q.relief; setAniso(q.aniso); });
const me = { x: 0, y: 0, z: 0, p: null, yaw: 0, pitch: 0, eye: 0 }, god = { x: 0, y: 0, z: 0, d: 260, az: .5, po: .85 };
let L = null, index = [], mode = 'walk', wander = null, room = -2, doors = [], flames = null, murals = [], cells = null, mapImg = [], busy = false, txt = {}, gmTxt = {}, last = [1e9, 0, 0, ''], act = null;
const app = window.app = { clock: clk, get dragon() { return dragon; }, get climbing() { return climb; }, people, scans, torches, compass, me, god, store, quality, sound, places: PLACES, get Q() { return Q; }, get L() { return L; }, get mode() { return mode; }, get wander() { return wander; } };

// ---------- level ----------
async function openLevel(key, spot) {
  if (busy) return; endClimb(); busy = true; quality.rest(3); ui.loading(index.find((l) => l.k === key)?.n || key);
  try {
    const [nl, t] = await Promise.all([fetchLevel(key), index[0].text ? fetch(`data/text/${key}.json`).then((r) => r.ok ? r.json() : {}).catch(() => ({})) : {}]);
    if (L) { dropLight(); scene.remove(L.group); L.dispose(); pools.clear(); mobs.clear(); scans.clear(); people.clear(); torches.clear(); builder.drop(); builder.trim(); for (const m of murals) freeMural(m); for (const d of doors) d.obj && scene.remove(d.obj); if (flames) { scene.remove(flames); flames.geometry.dispose(); } if (overview) { scene.remove(overview); overview = null; } }
    L = nl; txt = t; gmTxt = {}; store.level = key; reveal.end(); photo.close(); if (L.J.chasm) { L.group.add(L.chasm = buildChasm(L)); L.roar = roarAt(); } if (key === 'EX') try { L.group.add(L.vista = await buildVista(quality.name === 'low')); } catch (e) { console.error(e); toast('The view did not load. Check your connection and try again.'); } scene.add(L.group); room = -2; last[0] = 1e9; if (dragon) { dragon.removeFromParent(); dragon = null; } if (key === 'AV') scene.add(dragon = makeDragon()); indoors = 0; dim = clk.covered;
    const J = L.J; doors = J.doors.map(([x, y, z, r, w, t, H, mat, tint, mat2 = mat, tint2 = tint, how = [t === 3 || t === 2 ? 3 : t === 1 ? 2 : 0, -1, 1, 1.5]]) => ({ x, y, z, r, w, t, H, mat, tint, mat2, tint2, how, id: `${Math.round(x)},${Math.round(z)}`, k: 0, open: t === 3 && !!store.seen[key]?.open?.includes(`${Math.round(x)},${Math.round(z)}`) })); murals = J.murals.map((m) => ({ m, mesh: null })); const solid = J.props.filter((p) => SOLID[p.t]).map((p) => [p.x, p.z, p.t === 'column' ? (p.s || 1) : (p.rad || SOLID[p.t])]); L.space = settleStanding(L, solid); const li = index.find((l) => l.k === key), at = spot || entrance(); wander = new Wander(L, li?.w || [], key, L.space.caps, li?.enc, clk.night, [at[0], at[2]]); buildFlames(lamps()); ways = doors.some((d) => d.t === 3) ? wayOut() : null; buildCells(); clearSigns(); mapImg = [];
    if (store.gm) await loadGM();
    const s = spot && L.settle(spot[0], spot[1], spot[2], 40) || L.settle(...entrance(), 60);
    if (s) place(s); god.x = me.x; god.z = me.z; god.y = me.y; ui.level(index.find((l) => l.k === key), store.seen[key]?.rooms?.length || 0); save(); setMode(mode === 'all' ? 'god' : mode);
  } catch (e) { console.error(e); toast('That level did not load. Check your connection and try again.'); } finally { try { await ready(); } catch (e) { console.error(e); } ui.loading(null); busy = false; if (L?.key === key && mode === 'walk') { const l = index.find((q) => q.k === key); ui.banner(l.n, depth(), true); } }
}
// draw one unseen frame so that everything near is asked for, then wait for it (never more than a few seconds)
async function ready(limit = 6000) {
  if (!L) return; render(0, true); const t = performance.now(), sleep = () => new Promise((r) => setTimeout(r, 15));
  while (builder.waiting(90) && performance.now() - t < limit) { builder.pump(40); await sleep(); }
}
let ways = null;
const stepWays = (ms) => { if (!ways) return; const t = performance.now(); while (!ways.next().done) if (performance.now() - t > ms) return; ways = null; };
// Stairs and shafts sometimes arrive behind a secret door. Anyone who would be shut in there can see how it opens from the inside.
function* wayOut() { // worked out a little each frame: it takes a while on a big level
  const L_ = L, doors_ = doors;
  for (const l of L_.J.links) {
    if (L !== L_) return;
    const s = L.settle(l.p[0], l.p[1], l.p[2], 40); if (!s) continue; const G = 1.5, seen = new Set(), key = (i, j) => i * 100003 + j; let todo = [[s.x, s.z, s.y]], shut = new Set(), n = 0; seen.add(key(Math.round(s.x / G), Math.round(s.z / G)));
    while (n < 4000) { if (!todo.length) { const d = [...shut].find((q) => !q.inner); if (!d) break; d.inner = true; l.hid = true; shut.delete(d); todo = d.wait; }
      const [x, z, h] = todo.pop(); if (++n % 100 === 0) { yield; if (L !== L_) return; } for (const [a, b] of [[G, 0], [-G, 0], [0, G], [0, -G]]) { const X = x + a, Z = z + b, k = key(Math.round(X / G), Math.round(Z / G)); if (seen.has(k)) continue; const o = L.at(s.p, X, Z, tmpC); if (!o || Math.abs(o.h - h) > (o.f & 4 ? 13 : STEP)) continue; seen.add(k); const H = o.h, d = doors.find((q) => q.t === 3 && !q.inner && !q.open && Math.abs(q.y - H) < 6 && Math.abs((X - q.x) * Math.cos(q.r) - (Z - q.z) * Math.sin(q.r)) < q.w / 2 + 1.2 && Math.abs((X - q.x) * Math.sin(q.r) + (Z - q.z) * Math.cos(q.r)) < 1.6); if (d) { shut.add(d); (d.wait ||= []).push([X, Z, H]); } else todo.push([X, Z, H]); } }
    for (const d of doors_) d.wait = null;
  }
}
const air = { d: .011, see: 170, glow: 0, lit: 0 }; // lit: the room has its own lamps or magic // glow: a great space lit dimly all over by what grows in it
const see = () => (L.J.sky ? (coarse ? 330 : 460) : air.see) * Q.see, outdoorFog = () => L?.J.fog ?? .0013; // open country is seen from further off
const depth = () => { const d = Math.round(-me.y / 5) * 5; return d > 4 ? `${d} ft below the city` : d < -4 ? `${-d} ft above the city` : 'At city level'; };
const entrance = () => { if (L.J.start) return L.J.start; if (L.J.sky) { const r = L.rooms.find((q) => q.id === 'AV-1'); return [r.x, r.y, r.z]; } const ups = L.J.links.filter((l) => l.q[1] > l.p[1]); if (ups.length) return ups[0].p; const r = L.rooms[0]; return [r.cx ?? r.x, r.y, r.cz ?? r.z]; };
function place(s) { me.lift = null; me.x = s.x; me.z = s.z; me.y = s.y; me.eye = s.y + EYE; me.p = s.p; me.air = false; me.vy = 0; dodge(); last[0] = 1e9; faceOpen(); }
// step aside if a pillar, a table or a creature already stands here
function dodge() {
  const list = [...L.J.props.filter((p) => SOLID[p.t]).map((p) => [p.x, p.z, p.t === 'column' ? (p.s || 1) + 1 : (p.rad || SOLID[p.t]) + .8]), ...L.J.npcs.map((p) => [p[0], p[2], Math.max(2.2, (({ r, h }) => r + h)(footprint(p[4], p[6], p[5])))])].filter((q) => Math.abs(q[0] - me.x) < 24 && Math.abs(q[1] - me.z) < 24), ok = (x, z) => list.every((q) => Math.hypot(q[0] - x, q[1] - z) > q[2] + 1);
  for (let r = 0; r < 16; r += 1.5) for (let i = 0; i < (r ? 12 : 1); i++) { const x = me.x + Math.cos(i * .524) * r, z = me.z + Math.sin(i * .524) * r, o = L.at(me.p, x, z); if (o && Math.abs(o.h - me.y) < 3 && L.clear(me.p, x, z, 1.4) && ok(x, z)) { me.x = x; me.z = z; me.y = o.h; me.eye = o.h + EYE; return; } }
}
function faceOpen() { let b = 0, best = me.yaw; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; let d = 0; while (d < 60 && L.at(me.p, me.x - Math.sin(a) * d, me.z - Math.cos(a) * d)) d += 2; if (d > b) { b = d; best = a; } } me.yaw = best; me.pitch = 0; }
function mark() { if (!L) return; const r = room >= 0 ? L.rooms[room] : null; app.back = { k: L.key, p: [me.x, me.y, me.z], yaw: me.yaw, pitch: me.pitch, n: `${short(index.find((l) => l.k === L.key))}${r ? `, ${r.id} ${title(r)}` : ''}` }; }
app.goBack = async () => { const b = app.back; if (!b || busy) return; mark(); if (mode !== 'walk') await setMode('walk'); if (L.key !== b.k) await openLevel(b.k, b.p); else jump(b.p); if (L.key === b.k) { me.yaw = b.yaw; me.pitch = b.pitch; } };
// ---------- ladders, wells, shafts and stairs ----------
function startClimb(link, kind, arrive) {
  if (climb || busy) return; const t = index.find((q) => q.k === link.to), day = clk.day; ui.closeMenus(); $('card').hidden = true;
  climb = new Climb(link, L.key, kind, { toSky: ['AV', 'EX'].includes(link.to), day }); climb.look = [me.yaw, me.pitch]; climb.arrive = arrive; me.yaw = 0; me.pitch = 0; me.air = false; app.moving = false; document.body.classList.add('climbing'); ui.prompt([]); clearSigns();
  $('climbA').textContent = `${climb.up ? 'Up' : 'Down'} the ${climb.word.replace(/^the /, '')}${t && link.to !== L.key ? ` to ${short(t)}` : ''}`; $('climb').hidden = false; climb.held = false; renderer.info.reset();
}
function endClimb() { if (!climb) return; const c = climb; climb = null; [me.yaw, me.pitch] = c.look; c.dispose(); document.body.classList.remove('climbing'); $('climb').hidden = true; input.f = input.s = 0; last[0] = 1e9; return c; }
function climbFrame(dt, still) {
  const push = Math.max(-1, Math.min(1, input.f + (input.keys.has('w') ? 1 : 0) - (input.keys.has('s') ? 1 : 0) + (climb.held ? 1 : 0))), done = climb.step(dt, push, me);
  $('climbB').textContent = `${climb.feet} of ${Math.round(climb.H)} ft`;
  if (done) { const c = endClimb(); if (done === 'arrived') c.arrive(); return; }
  if (still) return; renderer.info.reset(); climb.draw(renderer, innerWidth / innerHeight); if (climb.kind !== 'cliff' || clk.night) hand.draw(renderer, innerWidth / innerHeight, dt, clock, me, push !== 0, store.bright);
}
app.skipClimb = () => { const c = endClimb(); c?.arrive(); }; app.holdClimb = (on) => { if (climb) climb.held = on; };
// take a way out of here: climbed by hand if it goes up or down, at once if it is on the level
function takeWay(l, go) { const k = wayKind(l, L.key); if (k) startClimb(l, k, go); else go(); }
// stand at a famous place and face what makes it one
app.goPlace = async (i) => {
  const q = PLACES[i]; if (!q || busy) return; mark(); if (mode !== 'walk') await setMode('walk');
  if (L?.key !== q.k) await openLevel(q.k, q.at); else jump(q.at); if (L?.key !== q.k) return;
  await ready(); me.yaw = q.look ? Math.atan2(me.x - q.look[0], me.z - q.look[1]) : q.yaw; me.pitch = (q.tilt || 0) * Math.PI / 180; store.pos = [me.x, me.y, me.z]; save();
};
const loadGM = async () => { const k = L.key; if (!index[0].text || gmTxt._k === k) return; try { const j = await (await fetch(`data/text/${k}.gm.json`)).json(); if (L.key === k) { gmTxt = j; gmTxt._k = k; } } catch { toast('GM notes are not included in this copy.'); } };

// ---------- lights and flames ----------
const lamps = () => key_() === 'AV' && clk.covered ? L.J.lights.filter((l) => l[5] !== 'magic') : L.J.lights, key_ = () => L?.key;
const shafts = [], beamMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { uTime: U.uTime, uCol: { value: new THREE.Color('#ffe9c0') } }, vertexShader: 'varying vec2 vU; varying vec3 vW; varying float vF; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; vec3 n = normalize(mat3(modelMatrix) * normal); vF = abs(dot(n, normalize(cameraPosition - w.xyz))); gl_Position = projectionMatrix * viewMatrix * w; }', fragmentShader: 'varying vec2 vU; varying vec3 vW; varying float vF; uniform float uTime; uniform vec3 uCol; void main(){ float s = .75 + .25 * sin(vU.x * 44. + sin(vU.x * 17.) * 3. + uTime * .13); float d = distance(cameraPosition, vW); gl_FragColor = vec4(uCol, vF * vF * s * .16 * smoothstep(0., .25, vU.y) * smoothstep(1., 60., 260. - d) * smoothstep(1., 7., d)); \n#include <colorspace_fragment>\n}' });
function buildFlames(L_) { // a glow for every lamp; candles are small, spell light sits on the ceiling, daylight falls in a beam
  const P = [], C = [], S = [], size = { torch: 2.6, brazier: 4.4, candle: 1.1, fire: 5, ember: 4, globe: 3.4, magic: 3.2, panel: 2.2, shaft: 0, glow: 0 };
  for (const s of shafts.splice(0)) { scene.remove(s); s.geometry.dispose(); }
  for (const l of L_) { const z = size[l[5]] ?? 3; if (l[5] === 'shaft') { const o = L.settle(l[0], l[1] - 20, l[2], 6), y = o ? o.y : l[1] - 12, h = l[1] + .7 - y, g = new THREE.CylinderGeometry(3, 5.2, h, 20, 1, true), m = new THREE.Mesh(g, beamMat); m.position.set(l[0], y + h / 2, l[2]); m.renderOrder = 4; scene.add(m); shafts.push(m); } if (!z) continue; P.push(l[0], l[1] + (l[5] === 'magic' || l[5] === 'globe' ? 0 : .3), l[2]); const c = new THREE.Color(l[3]); C.push(c.r, c.g, c.b); S.push(z); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('size', new THREE.Float32BufferAttribute(S, 1)); const m = new THREE.PointsMaterial({ map: glow, size: 1, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexColors: true, fog: true });
  m.onBeforeCompile = (s) => { s.uniforms.uTime = U.uTime; s.vertexShader = s.vertexShader.replace('uniform float size;', 'attribute float size; uniform float uTime;').replace('gl_PointSize = size;', 'gl_PointSize = size * (.93 + .07 * sin(uTime * 11. + position.x * 3.1) * sin(uTime * 6.3 + position.z));'); }; flames = new THREE.Points(g, m); flames.frustumCulled = false; scene.add(flames);
}
const BURN = { torch: 1, brazier: 1, fire: 1.3, candle: .5, ember: .8, globe: .8, glow: .4, magic: .9, panel: .7, shaft: .6 };
function lightUp(dt, t) { // the two nearest lamps also shine live, for flicker and for shading on faces
  const near = lamps().map((l) => [(l[0] - me.x) ** 2 + (l[1] - me.y) ** 2 * 4 + (l[2] - me.z) ** 2, l]).filter((a) => a[0] < 70 ** 2 && L.at(me.p, a[1][0], a[1][2], tmpC)).sort((a, b) => a[0] - b[0]).slice(0, spots.length).map((a) => a[1]);
  for (const s of spots) { const u = s.userData; if (u.src && !near.includes(u.src)) { u.k -= dt * 2.5; if (u.k <= 0) u.src = null; } else if (u.src) u.k = Math.min(1, u.k + dt * 2.5); }
  for (const l of near) if (!spots.some((s) => s.userData.src === l)) { const s = spots.find((q) => !q.userData.src); if (s) { s.userData.src = l; s.userData.k = .02; s.position.set(l[0], l[1] + (l[5] === 'magic' ? -1 : .4), l[2]); s.color.set(l[3]); } }
  spots.forEach((s, i) => { const u = s.userData, k = u.src && u.src[5], live = /torch|brazier|fire|candle|ember/.test(k || ''); s.intensity = u.src ? u.k * u.src[4] * 34 * (BURN[k] || 1) * (live ? .8 + .2 * Math.sin(t * 9 + i * 2) * Math.sin(t * 5.3 + i) : 1) * store.bright : 0; });
}
// thin air in great halls, thick dark in tunnels: how far you see follows the height and size of the place
function breathe(dt) { const o = L.at(me.p, me.x, me.z, tmpC); if (L.J.sky || !o) return; const r = o.room >= 0 ? L.rooms[o.room] : null, gulf = inChasm(L.J, me.x, me.y, me.z, 25), big = gulf ? 1 : Math.min(1, Math.max(0, (o.reg[1] - 12) / 45) + (r ? Math.min(.45, r.a / 22000) : 0)), want = .0115 - .0068 * big; air.glow += ((r?.glow && o.reg[1] >= 30 ? 1 : 0) - air.glow) * Math.min(1, dt * .8); air.lit += ((r?.lit ? 1 : 0) - air.lit) * Math.min(1, dt * 1.5); air.d += (want - air.d) * Math.min(1, dt * 1.2); air.see = Math.min(330, 1.85 / air.d); scene.fog.density = air.d; }

// ---------- props, murals, doors, creatures ----------
const mtx = (x, y, z, r, sx, sy = sx, sz = sx, rx = 0, rz = 0) => M4.compose(V3.set(x, y, z), Q4.setFromEuler(E3.set(rx, r, rz)), S3.set(sx, sy, sz));
const BIG = { bighead: 220, colossus: 250, facepillar: 120, eyeoval: 150, rib: 90, wainscot: 70, dais3: 110, lilypool: 90, sunken: 90, obsgate: 160, lzig: 110, plank: 90, spanstub: 130, waterfall: 220, vines: 160, lightshaft: 120, gmush: 100, highbridge: 200, highshrine: 200, gargoyle: 110, setrail: 70, bigorb: 200, specbox: 180, lordbox: 180, boxwindow: 140, ballista: 100, stonepier: 130, cliff: 200, creeper: 80, eel: 140, tombdoor: 110, stump: 80, fallen: 80 };
// a copy without the cached fields, to hand to the worker
const plain = (p) => { const { _k, _sh, ...q } = p; return q; };
function refreshProps(cx, cz, R) {
  pools.begin(cx, cz); scans.begin(cx, cz); for (const p of L.J.props) { if (Math.abs(p.x - cx) > R || Math.abs(p.z - cz) > R) continue; if (mode !== 'walk' && (p.t === 'web' || p.t === 'stalactite')) continue; const s = p.s || 1, lo = mode !== 'walk' || Math.max(Math.abs(p.x - cx), Math.abs(p.z - cz)) > (p.t === 'tree' ? 110 : p.t === 'column' ? 70 : BIG[p.t] || 52) * Q.far; if (scans.prop(p, lo)) continue; pools.add((p._k ||= propKey(p)) + (lo ? '~' : ''), () => ({ p: plain(p), lo }), p.t === 'column' ? mtx(p.x, p.y, p.z, p.r, s, 1, s) : mtx(p.x, p.y, p.z, p.r, s)); } pools.end(); scans.end();
}
const holder = (m) => m.m.k === 'relief' ? 1 : m.m.k === 'mosaic' ? .97 : .94;
function freeMural(m) { if (m.mesh) { scene.remove(m.mesh); m.mesh.material.map.dispose(); m.mesh.material.dispose(); m.mesh.geometry.dispose(); m.mesh = null; } }
function refreshMurals(cx, cz, limit) { // painted when you come near, at most one a frame
  const R = mode === 'walk' ? 85 : 0; let made = 0; for (const a of murals) { const d = Math.hypot(a.m.x - cx, a.m.z - cz); if (a.mesh) { if (d > R + 40) freeMural(a); } else if (d < R && made < limit) { made++; const m = a.m, px = Math.min(40, 512 / Math.max(m.w, m.h) * (m.w > 14 ? 1.7 : 1)) * Q.mural, cv = drawMural(m, Math.round(m.w * px), Math.round(m.h * px)), t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const g = new THREE.PlaneGeometry(m.w, m.h); if (m.f) g.rotateX(m.f === 3 ? Math.PI / 2 : -Math.PI / 2); a.mesh = new THREE.Mesh(g, lit(new THREE.MeshLambertMaterial({ map: t, transparent: true, opacity: holder(a), polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, depthWrite: false }), 'mural')); a.mesh.position.set(m.x, m.y, m.z); a.mesh.rotation.y = m.r; a.mesh.renderOrder = 1; scene.add(a.mesh); } }
  return made;
}
const doorGeo = {}; const doorMat = things[0], H0 = 7.6;
const wallMats = {};
// a slab of wall, each side in the finish of the room it faces
const wallBox = (d, w, H, th, y0) => { const o = new THREE.Group(); for (const s of [1, -1]) { const g = new THREE.BoxGeometry(w, H, th / 2), P = g.attributes.position, N = g.attributes.normal, U_ = g.attributes.uv, n = L.J.mats[s > 0 ? d.mat : d.mat2] || 'ashlar', c = new THREE.Color(`rgb(${((s > 0 ? d.tint : d.tint2) || [150, 140, 120]).join(',')})`); for (let i = 0; i < P.count; i++) U_.setXY(i, (Math.abs(N.getX(i)) > .5 ? P.getZ(i) : P.getX(i)) * 8, (P.getY(i) + H / 2 + y0 + d.y - L.J.elev) * 8); const m = new THREE.Mesh(g, wallMats[n + c.getHexString()] ||= surface(n, { color: c, vertexColors: false }, 'p')); m.position.set(0, y0 + H / 2, s * th / 4); o.add(m); } return o; };
function secretObj(d) { // a slab in the finish of the wall round it; only the GM sees the mark
  const o = new THREE.Group(), leaf = new THREE.Group(); leaf.add(wallBox(d, d.w + 1, d.H + .3, 1.6, 0)); d.leaf = [leaf]; o.add(leaf);
  if (store.gm) { const s = sign('S', 'Secret door', '#ffb35c'); s.position.y = 5; s.scale.multiplyScalar(.6); s.material.depthTest = false; o.add(s); } o.position.set(d.x, d.y, d.z); o.rotation.y = d.r; return o;
}
// ---------- signposts at stairs and shafts ----------
let signs = [];
function sign(a, b, col = '#f4e2b8') { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 512; c.height = 144; g.fillStyle = 'rgba(21,16,12,.86)'; g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); g.roundRect(4, 4, 504, 136, 22); g.fill(); g.stroke(); g.textAlign = 'center'; g.fillStyle = col; g.font = '600 56px Georgia,serif'; g.fillText(a, 256, 64, 480); g.font = '34px Georgia,serif'; g.fillStyle = '#e2d5b8'; g.fillText(b, 256, 114, 480); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true, depthWrite: false, fog: true })); s.scale.set(5.4, 1.52, 1); s.renderOrder = 3; return s; }
const freeSign = (s) => { s.removeFromParent(); s.material.map.dispose(); s.material.dispose(); };
function clearSigns() { for (const s of signs) s && freeSign(s); signs = []; }
function where(l) { const up = l.q[1] > l.p[1] + 5, dn = l.q[1] < l.p[1] - 5, t = l.to === L.key ? null : index.find((q) => q.k === l.to); return [`${up ? '\u25b2 ' : dn ? '\u25bc ' : ''}${t ? short(t) : 'This level'}`, t ? t.n.split(' · ')[1] || t.n : l.n]; }
function stepSigns() { L.J.links.forEach((l, i) => { const d = Math.hypot(l.p[0] - me.x, l.p[2] - me.z), on = mode === 'walk' && d < 80 && Math.abs(l.p[1] - me.y) < 25; if (on && !signs[i]) { const o = L.settle(l.p[0], l.p[1], l.p[2], 12), s = signs[i] = sign(...where(l)); s.position.set(l.p[0], (o ? o.y : l.p[1]) + 6.6 + 1.6 * L.J.links.slice(0, i).filter((q) => Math.hypot(q.p[0] - l.p[0], q.p[2] - l.p[2]) < 3).length, l.p[2]); scene.add(s); } else if (!on && signs[i]) { freeSign(signs[i]); signs[i] = null; } }); }
// how a door opens is worked out when the levels are built (src/doorfit.py): 0 one hinged leaf, 1 two, 2 a sliding pair, 3 sinks into the floor
const doorTop = (d) => Math.min(d.t === 1 ? 10 : H0, d.H - .3);
function doorObj(d) {
  if (d.t === 3) return secretObj(d);
  const o = new THREE.Group(), w = d.w, top = doorTop(d), th = 1.5, st = ['#8d8474', '#b9bcc4', '#666d58', '#8a8172'][d.t], k = new Kit();
  if (d.H > top + .2) o.add(wallBox(d, w + .8, d.H - top + .3, th, top)); for (const s of [-1, 1]) k.box(st, .5, top, th + .25, s * (w / 2 + .1), 0, 0); if (d.t !== 3) k.box(st, w + 1.2, .5, th + .3, 0, top - .1, 0); o.add(new THREE.Mesh(k.geo(), doorMat));
  const [kind, hinge] = d.how, leaves = kind === 1 || kind === 2 ? 2 : 1; d.leaf = [];
  for (let i = 0; i < leaves; i++) { const q = new Kit(), lw = w / leaves; if (d.t === 0) { q.box('#6e4a2a', lw - .1, top - .1, .3, lw / 2, .05, 0); for (let j = 1; j < 5; j++) q.box('#4e3420', .06, top - .1, .34, lw * j / 5, .05, 0); for (const y of [1.2, top - 1.8]) q.box('#4a4c50', lw - .3, .35, .4, lw / 2, y, 0); q.ring('#4a4c50', .3, .07, lw - .6, 3.4, .26, 0, 0, 8); q.ring('#4a4c50', .3, .07, lw - .6, 3.4, -.26, 0, 0, 8); } else if (d.t === 1) { q.box('#9aa0ac', lw, top - .1, .5, lw / 2, .05, 0); q.box('#7f8694', lw * .7, top * .28, .6, lw / 2, top * .1, 0); q.box('#7f8694', lw * .7, top * .28, .6, lw / 2, top * .58, 0); } else q.box(d.t === 3 ? '#8f8674' : '#5c6650', lw - .06, top - .06, .7, lw / 2, .03, 0); const lf = new THREE.Mesh(q.geo(), doorMat), g = new THREE.Group(); g.add(lf); const side = leaves === 2 ? (i ? 1 : -1) : hinge; if (side > 0) { g.scale.x = -1; lf.material = doorMat2; } g.position.x = side * w / 2; g.userData.side = side; o.add(g); d.leaf.push(g); }
  o.position.set(d.x, d.y, d.z); o.rotation.y = d.r; return o;
}
const doorMat2 = doorMat.clone(); doorMat2.side = THREE.DoubleSide;
function stepDoors(dt, cx, cz, R) {
  for (const d of doors) {
    const dist = Math.hypot(d.x - cx, d.z - cz); if (dist > R + 25) { if (d.obj) { scene.remove(d.obj); d.obj.traverse((m) => { if (m.isSprite) { m.material.map.dispose(); m.material.dispose(); } else m.geometry?.dispose(); }); d.obj = null; } continue; } if (dist < R && !d.obj) scene.add(d.obj = doorObj(d)); if (!d.obj) continue;
    let want = d.t === 3 ? d.open || store.gm && mode === 'walk' && dist < 9 && Math.abs(d.y - me.y) < 8 : mode === 'walk' && dist < 10 && Math.abs(d.y - me.y) < 8; if (!want && d.t !== 3) for (const g of wander.groups) if (Math.hypot(g.x - d.x, g.z - d.z) < 8) { want = true; break; }
    if (want && d.k === 0 && mode === 'walk' && Math.abs(d.y - me.y) < 14) sound.door(d.t === 0 ? 'wood' : d.t === 3 ? 'secret' : 'stone', dist);
    const [kind, , swing, angle] = d.how; d.k += (want ? 1 : -1) * dt * (kind < 2 ? 1.8 : 1.1); d.k = Math.min(1, Math.max(0, d.k)); const e = d.k * d.k * (3 - 2 * d.k); d.leaf.forEach((g) => { const side = g.userData.side; if (kind < 2) g.rotation.y = side * swing * e * angle; else if (kind === 2) g.position.x = side * (d.w / 2 + e * d.w * .46); else g.position.y = -e * (d.t === 3 ? d.H + .4 : doorTop(d)) * .985; }); }
}
const WIDE = /wolf|lizard$|squid|jelly|centipede|spider|dragon|salamander|setbeast|frog|cephalopod|xorn|achaierai|selenite|c_lion|kaliyani/, BODILESS = /ghost|wraith|shadow|fish/, VARIED = /^(halfling|human|priscian|varlet|cultist|guildsman|wiskin|thorcin|caveman|slave)$/;
function drawMobs(t, cx, cz, R) {
  mobs.begin(cx, cz); scans.begin(cx, cz, 'mobs'); people.begin(cx, cz); shade.begin(); let n = 0; const add = (a, name, seed, x, y, z, yaw, s, fly, ph, walk) => { const stat = /petrif/i.test(name), v = seed % (VARIED.test(a) ? 6 : 3), k = `${a}|${(name || '').slice(0, 40)}|${v}`; let yy = y, rz = 0, rx = 0; if (!stat) { if (fly || a === 'fish') yy += (a === 'fish' ? .2 : 5.2) + Math.sin(t * 1.7 + ph) * .5; else if (a === 'ghost') yy += Math.sin(t + ph) * .3; else if (walk) { yy += Math.abs(Math.sin(t * 6 + ph)) * .14; rz = Math.sin(t * 6 + ph) * .035; } else { rz = Math.sin(t * 1.1 + ph) * .012; rx = Math.sin(t * .8 + ph * 2) * .012; yaw += Math.sin(t * .35 + ph) * .1; } } const lo = mode !== 'walk' || (x - cx) ** 2 + (z - cz) ** 2 > (s > 1.4 ? 5200 : 2300) * Q.far ** 2; if (a === 'rat' && !stat && scans.rat(x, yy, z, yaw, s, lo)) { n++; return; } const at = mtx(x, yy, z, yaw, s, s * (stat || walk ? 1 : 1 + Math.sin(t * 1.6 + ph) * .008), s, rx, rz); if (!stat && people.add(a, name, seed, x, z, at, lo)) { n++; return; } mobs.add(lo ? k + '~' : k, () => ({ a, name, seed: v, lo }), at); n++; };
  const under = (a, x, y, z, s, fly, c) => { if (mode === 'walk' && !BODILESS.test(a) && (x - cx) ** 2 + (z - cz) ** 2 < 110 ** 2) shade.add(x, y, z, (WIDE.test(a) ? 3.2 : 1.6) * s * (fly ? .7 : 1), c.away, fly ? 0 : c.k); };
  for (const p of L.J.npcs) if (Math.abs(p[0] - cx) < R && Math.abs(p[2] - cz) < R) under(p[4], p[0], p[1], p[2], p[5], p[8], p._sh ||= castFrom(L.J.lights, p[0], p[1], p[2])), add(p[4], p._n ??= p[6] || nameNear(p), p[9], p[0], p[1], p[2], p[3], p[5], p[8], p[9], false);
  for (const [x, y, z, yaw, m, g] of wander.each()) if (Math.abs(x - cx) < R && Math.abs(z - cz) < R) under(m.u.a, x, y, z, m.s, m.u.f, castFrom(L.J.lights, x, y, z)), add(m.u.a, m.u.n, m.seed, x, y + (m.u.alt || 0), z, yaw, m.s, m.u.f, m.seed * 2 + m.s * 9, g.move); mobs.end(); scans.end('mobs'); people.end(); shade.end(); return n;
}
const nameNear = (p) => { const i = L.J.npcs.indexOf(p); for (let j = i; j >= 0; j--) if (L.J.npcs[j][7] === p[7] && L.J.npcs[j][4] === p[4] && L.J.npcs[j][6]) return L.J.npcs[j][6]; return ''; };

// ---------- walking ----------
const input = { f: 0, s: 0, run: false, keys: new Set() }, SOLID = { column: 1, statue: 1.6, altar: 2.4, sarcophagus: 2.4, throne: 1.8, fountain: 3.6, well: 2.4, obelisk: 1.4, table: 1.7, bookcase: 1.4, cabinet: 1.2, machine: 1.8, tank: 1.7, forge: 2, cauldron: 1.2, brazier: .8, pedestal: 1, basin: 1.4, barrel: .9, crate: 1.2, cage: 2.2, tent: 0, orb: .8, tree: 1.2, block: 1 };
function can(x, z) { // returns the new floor, or a reason not to go there
  let o = L.at(me.p, x, z); if (!o) return 'wall'; const h = top(x, z, o.h), f = o.f, was = L.at(me.p, me.x, me.z, tmpB), wf = was ? was.f : 0, dy = h - me.y;
  if (me.air ? dy > 2.2 : Math.abs(dy) > ((f | wf) & 4 ? 13 : STEP)) return dy; for (let i = 0; i < 8; i++) { const q = L.at(me.p, x + Math.cos(i * .785) * RAD, z + Math.sin(i * .785) * RAD, tmpC); if (!q || shutOff(h, o.reg[1], q)) return 'wall'; }
  for (const d of doors) { // a shut door stops you: a secret one until it is opened, the others until they are most of the way
    const hid = d.t === 3; if (Math.abs(d.y - me.y) >= 6 || (hid ? d.open || store.gm && d.k > .6 : d.k > .6)) continue; const dx = x - d.x, dz = z - d.z, c = Math.cos(d.r), s = Math.sin(d.r), u = dx * c - dz * s, v = dx * s + dz * c; if (Math.abs(u) < d.w / 2 + (hid ? .5 : 0) && Math.abs(v) < (hid ? 1.5 : .9)) { const v0 = (me.x - d.x) * s + (me.z - d.z) * c; if (Math.abs(v) < Math.abs(v0)) return 'door'; } }
  return { h };
}
const tmpB = {}, tmpC = {};
// furniture low enough to stand on, by the height of its top
const TOP = { table: 2.65, altar: 3.15, sarcophagus: 2.8, crate: 2.3, barrel: 2.8, basin: 2.7, pedestal: 3.15, forge: 2.9 }, GRAV = 31, LEAP = 14.6;
function top(x, z, h) { for (const p of solids) { const t = TOP[p.t]; if (t && Math.abs(p.y - h) < 1 && me.y > p.y + t - 1.2 && Math.hypot(x - p.x, z - p.z) < SOLID[p.t] + .5) return p.y + t; } return h; }
app.input = input; app.doors = () => doors;
app.leap = () => { if (mode === 'walk' && !climb && !me.air && !me.lift && !busy) { me.air = true; me.vy = LEAP; } };
function fall(dt) { // up, over and down again; a low ceiling cuts the jump short
  const o = L.at(me.p, me.x, me.z, tmpB); if (!o) { me.air = false; return; } const g = top(me.x, me.z, o.h), roof = o.h + o.reg[1] - EYE - .7;
  me.vy -= GRAV * dt; me.y += me.vy * dt; if (me.vy > 0 && me.y > Math.max(g, roof)) { me.y = Math.max(g, roof); me.vy = 0; } if (me.y <= g && (me.vy <= 0 || g - me.y > .6)) { me.y = g; me.air = false; me.dip = Math.min(1.1, Math.max(0, -me.vy) * .035); me.vy = 0; }
}
function near(list, r) { return list.filter((p) => Math.abs(p.x - me.x) < r && Math.abs(p.z - me.z) < r); }
let solids = [];
function walk(dt) {
  if (me.lift) { const l = me.lift, f = Math.min(1, (l.t += dt) / l.T), up = l.s.y > l.y, a = Math.min(1, f / .7), b = Math.max(0, (f - (up ? .55 : 0)) / .45); // up the face first, then over the edge; over first on the way down
    const h = up ? a : Math.max(0, (f - .3) / .7), o = up ? Math.min(1, b) : Math.min(1, f / .45); me.x = l.x + (l.s.x - l.x) * o; me.z = l.z + (l.s.z - l.z) * o; me.y = l.y + (l.s.y - l.y) * h * h * (3 - 2 * h); me.eye = me.y + EYE; app.moving = true; if (f >= 1) { const y = me.yaw; place(l.s); me.yaw = y; } return; }
  let f = input.f + (input.keys.has('w') ? 1 : 0) - (input.keys.has('s') ? 1 : 0), s = input.s + (input.keys.has('d') ? 1 : 0) - (input.keys.has('a') ? 1 : 0); if (input.keys.has('q')) me.yaw += dt * 1.9; if (input.keys.has('e')) me.yaw -= dt * 1.9;
  const m = Math.hypot(f, s); app.moving = m > .05; let drop = null;
  if (m > .05) {
    const o0 = L.at(me.p, me.x, me.z), sp = (input.run || m > .97 && input.touch ? 15 : 8) * Math.min(1, m) * (o0 && o0.f & 1 ? .6 : 1), dx = (-Math.sin(me.yaw) * f + Math.cos(me.yaw) * s) / m * sp * dt, dz = (-Math.cos(me.yaw) * f - Math.sin(me.yaw) * s) / m * sp * dt, n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / .4));
    for (let i = 0; i < n; i++) { let x = me.x + dx / n, z = me.z + dz / n; for (const p of solids) { if (TOP[p.t] && me.y > p.y + TOP[p.t] - 1.2) continue; const r = (p.t === 'column' ? (p.s || 1) : p.rad || SOLID[p.t]) + .75, ex = x - p.x, ez = z - p.z, l = Math.hypot(ex, ez); if (l < r && l > .01 && Math.abs(p.y - me.y) < 5 && Math.hypot(me.x - p.x, me.z - p.z) > l - .001) { x = p.x + ex / l * r; z = p.z + ez / l * r; } }
      let c = can(x, z); if (typeof c === 'object') { me.x = x; me.z = z; if (!me.air) me.y = c.h; continue; } if (typeof c === 'number') drop = [c, x, z]; let ok = false; for (const [X, Z] of Math.abs(dx) > Math.abs(dz) ? [[x, me.z], [me.x, z]] : [[me.x, z], [x, me.z]]) { c = can(X, Z); if (typeof c === 'object') { me.x = X; me.z = Z; if (!me.air) me.y = c.h; ok = true; break; } } if (!ok) break; }
  }
  if (me.air) fall(dt); me.dip = (me.dip || 0) * Math.exp(-dt * 8); me.eye += (me.y + EYE - me.eye) * Math.min(1, dt * (me.air ? 26 : 9)); if (drop && !me.air) app.ledge = { dy: drop[0], x: drop[1], z: drop[2], t: 3 }; else if (app.ledge && (app.ledge.t -= dt) <= 0) app.ledge = null;
}
const openSecret = (d) => { d.open = true; (store.seen[L.key].open ||= []).push(d.id); save(); };
// a tap or click on a secret door opens it, if you are close and nothing stands in front of it
function knock(px, py) {
  if (climb) return false;
  ray.setFromCamera(new THREE.Vector2(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2), cam); const o = ray.ray.origin, v = ray.ray.direction; let best = null;
  for (const d of doors) { if (d.t !== 3 || d.open || Math.hypot(d.x - me.x, d.z - me.z) > 14) continue; const nx = Math.sin(d.r), nz = Math.cos(d.r), den = v.x * nx + v.z * nz; if (Math.abs(den) < .05) continue; const t = ((d.x - o.x) * nx + (d.z - o.z) * nz) / den; if (t < 0 || t > 16 || best && t > best.t) continue; const x = o.x + v.x * t, y = o.y + v.y * t, z = o.z + v.z * t, u = (x - d.x) * nz - (z - d.z) * nx; if (Math.abs(u) > d.w / 2 + .7 || y < d.y - .5 || y > d.y + d.H + .5) continue; let blocked = false; for (let s = 1; s < t - 1.6; s += .8) if (!L.at(me.p, o.x + v.x * s, o.z + v.z * s, tmpC)) { blocked = true; break; } if (!blocked) best = { d, t }; }
  if (best) openSecret(best.d); return !!best;
}
app.knock = knock;
function prompt() { // what you can do here; several ways can start from one spot, so each gets its own button
  let a = null, list = []; const reach = L.J.links.filter((l) => Math.abs(l.p[1] - me.y) < (l.s ? 6 : 25)).map((l) => { const a = l._at ||= L.settle(l.p[0], l.p[1], l.p[2], 40) || { x: l.p[0], z: l.p[2] }; return [Math.min(Math.hypot(l.p[0] - me.x, l.p[2] - me.z), Math.hypot(a.x - me.x, a.z - me.z)), l]; }).sort((p, q) => p[0] - q[0]);
  if (reach[0]?.[0] < 9) { const o = reach[0][1].p; for (const [d, l] of reach) { if (list.length > 3 || d > 26 || d >= 9 && Math.hypot(l.p[0] - o[0], l.p[2] - o[2]) > 18) continue; const up = l.q[1] > l.p[1] + 5, dn = l.q[1] < l.p[1] - 5, t = index.find((q) => q.k === l.to), text = `${up ? 'Go up' : dn ? 'Go down' : 'Go on'} to ${l.to === L.key ? l.n : short(t)}`; if (!list.some((q) => q.text === text)) list.push({ text, go: () => takeWay(l, () => l.to === L.key ? jump(l.q) : openLevel(l.to, l.q)) }); } a = list[0]; }
  for (const d of doors) if (d.t === 3 && !d.open && !store.gm && d.inner && Math.hypot(d.x - me.x, d.z - me.z) < 6.5 && Math.abs(d.y - me.y) < 6) list.unshift(a = { id: 'S' + d.x, text: 'Open the hidden door', go: () => openSecret(d) });
  if (!a && app.ledge) { const g = app.ledge; a = { id: 'C' + Math.round(g.x) + Math.round(g.z), text: `Climb ${g.dy > 0 ? 'up' : 'down'} ${Math.round(Math.abs(g.dy))} ft`, go: () => { const s = L.settle(g.x + (g.x - me.x) * 3, me.y + g.dy, g.z + (g.z - me.z) * 3, 8); if (s) me.lift = { x: me.x, y: me.y, z: me.z, s, t: 0, T: Math.min(2.6, .5 + Math.abs(s.y - me.y) * .08) }; app.ledge = null; } }; }
  if (!a && L) { const near_ = hatches().find((h) => Math.hypot(h.x - me.x, h.z - me.z) < 7 && h.p === me.p); if (near_) a = { id: 'H' + near_.x, text: store.gm ? near_.text : near_.text.replace(/ to .*/, ''), go: () => takeWay({ p: [near_.x, me.y, near_.z], q: near_.to, to: L.key, n: '', k: 'stair' }, () => jump(near_.to)) }; }
  app.acts = list.length ? list : a ? [a] : []; act = a; ui.prompt(app.acts.map((q) => q.text));
}
const short = (l) => (l?.n || '').split(' · ')[0];
const jump = (q) => { endClimb(); const s = L.settle(q[0], q[1], q[2], 40); if (s) place(s); };
const hatches = () => L._h ||= (index.find((l) => l.k === L.key)?.h || []).map((h) => ({ ...h, p: L.pieces[h.p] }));
app.act = (i = 0) => !climb && app.acts?.[i]?.go();

// ---------- exploring: rooms, fog of war, map ----------
function buildCells() { const s = store.seen[L.key] ||= { rooms: [], c: '' }; cells = new Set(s.c ? s.c.split(',') : []); if (!Array.isArray(s.rooms)) s.rooms = []; }
const FC = () => L.J.sky ? 16 : 8; // size of one square of the uncovered map
function explore() {
  const o = L.at(me.p, me.x, me.z); if (!o) return; const pi = L.pieces.indexOf(me.p); let nw = false;
  const ck = (x, z) => { const k = `${pi}.${Math.floor((x - me.p.x) / FC())}.${Math.floor((z - me.p.z) / FC())}`; if (!cells.has(k)) { cells.add(k); nw = true; } };
  const shut = doors.filter((d) => d.t === 3 && !d.open && !(store.gm && d.k > .4) && Math.hypot(d.x - me.x, d.z - me.z) < 52), hid = (x, z) => shut.some((d) => { const c = Math.cos(d.r), s = Math.sin(d.r), u = (x - d.x) * c - (z - d.z) * s, v = (x - d.x) * s + (z - d.z) * c, v0 = (me.x - d.x) * s + (me.z - d.z) * c; return Math.abs(u) < d.w / 2 + 2 && (Math.abs(v) < 2 || v * v0 < 0 && Math.abs(v) < 6); });
  ck(me.x, me.z); const far = L.J.sky, rays = far ? 40 : 24, reach = far ? 140 : 44, st = far ? 8 : 4; for (let i = 0; i < rays; i++) { const a = i / rays * 6.283; for (let d = 4; d < reach; d += st) { const x = me.x + Math.cos(a) * d, z = me.z + Math.sin(a) * d; if (!L.at(me.p, x, z, tmpC) || hid(x, z)) break; ck(x, z); } } for (const l of L.J.links) if (Math.hypot(l.p[0] - me.x, l.p[2] - me.z) < 14 && Math.abs(l.p[1] - me.y) < 25) { const S = store.seen[L.key].stairs ||= [], n = where(l).join(' '); if (!S.some((q) => q.n === n && q.p[0] === l.p[0])) { S.push({ n, p: l.p }); app.dirty = true; } }
  if (nw) { store.seen[L.key].c = [...cells].join(','); app.dirty = true; }
  const r = o.reg[3] ? -1 : o.room; if (r !== room && !(r < 0 && room >= 0 && Math.hypot(L.rooms[room].cx - me.x, L.rooms[room].cz - me.z) < 14)) { room = r; if (r >= 0) enter(r); else ui.leave(); }
}
// room titles often give the game away, so players see a trimmed one
const title = (r) => { const t = r.t || 'Unnamed room'; if (store.gm || r.d) return t; if (/secret|hidden|conceal|trap|false|fake|illus|ambush|disguis|decoy|lair|nest|den\b|treasur|wight|wraith|ghoul|ghost|zombie|undead|demon|dragon|wyrm|troll|goblin|ogre|giant|golem|spider|beast|monster|guard/i.test(t)) return /cave|tunnel|cavern/i.test(t) ? 'Unmarked cave' : 'Unmarked chamber'; return t.replace(/\s*\(.*$|[,;:]? (with|leading|leads|containing|guarded)\b.*$|:.*$/i, '').trim() || 'Unmarked chamber'; };
app.title = title;
const shown = (r) => ({ ...r, t: title(r) });
function enter(i, quietly) { const r = L.rooms[i], s = store.seen[L.key], first = !s.rooms.includes(r.id); if (first) { s.rooms.push(r.id); app.dirty = true; } if (!quietly) ui.banner(title(r), `${index.find((l) => l.k === L.key).n}, ${depth().toLowerCase()}`, first); ui.card(shown(r), txt[r.id] || describe(i), store.gm ? gmTxt[r.id] : null, first, false, true); ui.count(s.rooms.length, L.rooms.length); }
app.roomNotes = () => { if (mode !== 'walk' || room < 0) return; enter(room, true); ui.showCard(); };
// a plain summary of what the model holds in a room, in our own words
const MANY = { bench: 'benches', torch: 'torches', bookcase: 'bookcases', niche: 'niches', shelf: 'shelves', trash: 'litter', reeds: 'reeds', rubble: 'rubble', bones: 'bones', corpse: 'corpses', coins: 'coins', straw: 'straw', lichen: 'lichen', coral: 'coral', manacles: 'manacles', dais: 'daises', sarcophagus: 'sarcophagi', web: 'webs' }, MASS = new Set(['trash', 'rubble', 'bones', 'coins', 'straw', 'lichen', 'coral', 'manacles', 'reeds']);
const ground = (r) => r.d || `${r.a > 9000 ? 'A wide stretch' : r.a > 2500 ? 'A stretch' : 'A small patch'} of open ground in the ruined city.`;
const SUBJ = { set: 'Set', thoth: 'Thoth', heqet: 'Heqet', geom: 'patterns', magic: 'magical signs', woman: 'women', sea: 'the sea', sun: 'the sun', moon: 'the moon', feast: 'a feast', hand: 'hands', ibis: 'ibises', croc: 'crocodiles', building: 'buildings' }, KIND = { paint: 'Wall paintings', mosaic: 'Mosaics', relief: 'Carved reliefs', graffiti: 'Graffiti', tapestry: 'Tapestries' };
const list = (a) => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
function describe(i) {
  if (!L._in) { L._in = L.rooms.map(() => new Map()); for (const p of L.J.props) for (const q of L.pieces) { const o = L.at(q, p.x, p.z); if (o && Math.abs(o.h - p.y) < 2) { if (o.room >= 0) { const m = L._in[o.room]; m.set(p.t, (m.get(p.t) || 0) + 1); } break; } } }
  const r = L.rooms[i], out = [], big = r.a > 3500 ? 'huge ' : r.a > 1400 ? 'large ' : r.a < 220 ? 'small ' : ''; if (r.o) out.push(ground(r)); if (!r.st && !r.o) return ''; const first = r.st === 'cave' ? `${big}cave` : `${big}${{ pebbled: 'pebble-walled', fused: 'smooth white', dark: 'dark stone', carved: 'carved' }[r.st] || 'stone'} chamber`; if (!r.o) out.push(`${/^[aeiou]/i.test(first) ? 'An' : 'A'} ${first}, about ${Math.round(r.h)} feet high.`);
  const things = [...L._in[i]].map(([t, n]) => MASS.has(t) ? MANY[t] : n === 1 ? `${/^[aeiou]/.test(t) ? 'an' : 'a'} ${t}` : `${n > 6 ? 'many' : ['', '', 'two', 'three', 'four', 'five', 'six'][n]} ${MANY[t] || t + 's'}`); if (things.length) out.push(`It holds ${list(things.slice(0, 8))}.`);
  const by = new Map(); for (const m of L.J.murals) if (m.room === i) { const s = by.get(m.k) || by.set(m.k, new Set()).get(m.k); m.m.forEach((x) => s.add(m.g ? x : SUBJ[x] || `${x}s`)); } for (const [k, s] of by) out.push(s.size ? `${KIND[k]} show ${list([...s].slice(0, 5))}.` : `${KIND[k]} ${k === 'graffiti' ? 'covers' : 'cover'} the walls.`);
  const who = [...new Set(L.J.npcs.filter((p) => p[7] === i && p[6]).map((p) => p[6]))]; if (who.length && store.gm) out.push(`Here: ${who.slice(0, 5).join('; ')}.`); return out.join(' ');
}
function mapPiece(pi) { if (mapImg[pi]) return mapImg[pi]; const p = L.pieces[pi], k = Math.round(1 / p.cell), W = Math.floor(p.w / k), H = Math.floor(p.h / k), wet = [92, 134, 150], c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), d = g.createImageData(W, H), D = d.data; for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = (j * p.w + i) * k, r = p.reg[q]; if (!r) { if (p.fl[q] & 1) { const o = (j * W + i) * 4; D[o] = wet[0]; D[o + 1] = wet[1]; D[o + 2] = wet[2]; D[o + 3] = 255; } continue; } const R = L.regs[r - 1], f = p.fl[q], o = (j * W + i) * 4, e = !(p.reg[q - 1] && p.reg[q + k] && p.reg[q - p.w] && p.reg[q + k * p.w]), col = e ? [52, 38, 26] : f & 1 ? [84, 122, 134] : f & 4 ? [160, 128, 84] : L.J.sky && R[4] ? [170, 178, 128] : R[5] === 1 ? [176, 156, 128] : R[3] ? [196, 180, 148] : [222, 207, 172]; D[o] = col[0]; D[o + 1] = col[1]; D[o + 2] = col[2]; D[o + 3] = 255; } g.putImageData(d, 0, 0); return mapImg[pi] = c; }
function drawMap(cv, big) {
  const pi = L.pieces.indexOf(me.p), p = me.p, g = cv.getContext('2d'), W = cv.width, H = cv.height, z = (big ? app.mapZoom || 3 : 2.2 * (W / 240)) * (L.J.sky ? .4 : 1), fc = FC(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); const cx = (big && app.mapAt ? app.mapAt[0] : me.x) - p.x, cz = (big && app.mapAt ? app.mapAt[1] : me.z) - p.z, tf = () => g.setTransform(z, 0, 0, z, W / 2 - cx * z, H / 2 - cz * z);
  tf(); if (!(store.gm && store.fullmap)) { g.beginPath(); const x0 = cx - W / z / 2 - fc, x1 = cx + W / z / 2 + fc, y0 = cz - H / z / 2 - fc, y1 = cz + H / z / 2 + fc; for (let j = Math.floor(y0 / fc); j * fc < y1; j++) for (let i = Math.floor(x0 / fc); i * fc < x1; i++) if (cells.has(`${pi}.${i}.${j}`)) g.rect(i * fc - .1, j * fc - .1, fc + .2, fc + .2); g.fillStyle = '#000'; g.fill(); g.globalCompositeOperation = 'source-in'; }
  g.imageSmoothingEnabled = z < 2; g.drawImage(mapPiece(pi), 0, 0); g.globalCompositeOperation = 'source-over'; const seen = new Set(store.seen[L.key].rooms);
  if (big) { const hits = app.mapHits = []; g.setTransform(1, 0, 0, 1, 0, 0); g.textAlign = 'center'; g.font = `600 ${Math.max(11, Math.min(20, z * 4.4))}px Georgia,serif`; for (const r of L.rooms) { if (L.pieces[r.p] !== p || !((store.gm && store.fullmap) || seen.has(r.id))) continue; const x = W / 2 + ((r.cx ?? r.x) - p.x - cx) * z, y = H / 2 + ((r.cz ?? r.z) - p.z - cz) * z; if (x < 0 || y < 0 || x > W || y > H) continue; g.lineWidth = 3; g.strokeStyle = 'rgba(240,228,196,.9)'; const t = r.id.replace(/^.*-/, ''), h = Math.max(11, Math.min(20, z * 4.4)), w = g.measureText(t).width / 2 + 2; if (hits.some((q) => Math.abs(q[0] - x) < q[3] + w && Math.abs(q[1] - y) < h)) continue; hits.push([x, y, r, w]); g.strokeText(t, x, y); g.fillStyle = '#5a1f16'; g.fillText(t, x, y); } for (const l of L.J.links) { const x = W / 2 + (l.p[0] - p.x - cx) * z, y = H / 2 + (l.p[2] - p.z - cz) * z; if (!(store.gm && store.fullmap) && !cells.has(`${pi}.${Math.floor((l.p[0] - p.x) / fc)}.${Math.floor((l.p[2] - p.z) / fc)}`)) continue; g.fillStyle = '#b8641e'; g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } }
  if (big && store.gm) { g.setTransform(1, 0, 0, 1, 0, 0); g.font = '700 14px Georgia,serif'; g.textAlign = 'center'; for (const d of doors) if (d.t === 3) { const x = W / 2 + (d.x - p.x - cx) * z, y = H / 2 + (d.z - p.z - cz) * z; g.fillStyle = '#7a1fa0'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillText('S', x, y + 5); } }
  g.setTransform(1, 0, 0, 1, W / 2 + (me.x - p.x - cx) * z, H / 2 + (me.z - p.z - cz) * z); g.rotate(-me.yaw); const a = big ? 1.5 : W / 240; g.scale(a, a); g.fillStyle = '#c8321e'; g.strokeStyle = '#fff4d8'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, -8); g.lineTo(6, 7); g.lineTo(0, 3.5); g.lineTo(-6, 7); g.closePath(); g.fill(); g.stroke();
  if (!big) { g.setTransform(W / 240, 0, 0, W / 240, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(17,13,10,.85)'; g.strokeStyle = '#a08054'; g.lineWidth = 2; g.beginPath(); g.arc(120, 22, 18, 0, 7); g.fill(); g.stroke(); g.font = '700 26px Georgia,serif'; g.fillStyle = '#ff8a5c'; g.fillText('N', 120, 23.5); g.fillStyle = 'rgba(234,223,198,.75)'; g.fillRect(219, 118, 15, 4); g.fillRect(118, 219, 4, 15); g.fillRect(6, 118, 15, 4); g.textBaseline = 'alphabetic'; }
}

// open the map showing all that has been found, centred on it
app.fitMap = (cv) => {
  const pi = L.pieces.indexOf(me.p), p = me.p, fc = FC(), k = Math.min(2, devicePixelRatio), sky = L.J.sky ? .4 : 1; let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  const add = (a, b, c, d) => { x0 = Math.min(x0, a); x1 = Math.max(x1, b); z0 = Math.min(z0, c); z1 = Math.max(z1, d); };
  if (store.gm && store.fullmap) add(0, p.w * p.cell, 0, p.h * p.cell); else for (const c of cells) { const [q, i, j] = c.split('.').map(Number); if (q === pi) add(i * fc, i * fc + fc, j * fc, j * fc + fc); }
  if (x1 < x0) add(me.x - p.x, me.x - p.x, me.z - p.z, me.z - p.z);
  const fit = Math.min(cv.width / (x1 - x0 + 30), cv.height / (z1 - z0 + 30)) / sky; app.mapZoom = Math.min(3.2 * k, Math.max(1.1 * k, fit)); app.mapAt = fit >= app.mapZoom * .999 ? [p.x + (x0 + x1) / 2, p.z + (z0 + z1) / 2] : null; drawMap(cv, true);
};
app.zoomMap = (f) => { app.mapZoom = Math.min(14, Math.max(.6, app.mapZoom * f)); drawMap($('big'), true); };
// a tap on a room number offers to take you there
app.mapTap = (x, y, k) => {
  const q = (app.mapHits || []).map((h) => [Math.hypot(h[0] - x, h[1] - y), h[2]]).sort((a, b) => a[0] - b[0])[0]; if (!q || q[0] > 24 * k) return;
  const r = q[1], s = L.settle(r.cx ?? r.x, r.y, r.cz ?? r.z, 25); if (!s) return; app.pick = { x: s.x, y: s.y, z: s.z }; ui.closeMenus(); ui.card(shown(r), txt[r.id] || describe(L.rooms.indexOf(r)), store.gm ? gmTxt[r.id] : null, false, true);
};

// ---------- compass and torches ----------
// What the compass may show. A player: the famous places already found, stairs and ways out already found, and those close by.
// The GM: every one of them, and the secret doors. Only a few of these are marked at once, the nearest of each sort.
function fewest(list) {
  const d = (q) => Math.hypot(q.x - me.x, q.z - me.z), out = [];
  const take = (n, want, cost = d, apart = 0) => { let k = 0; for (const q of list.filter(want).sort((a, b) => cost(a) - cost(b))) { if (k === n) break; if (out.some((o) => Math.hypot(o.x - q.x, o.z - q.z) < apart)) continue; out.push(q); k++; } };
  take(2, (q) => q.type === 'place');
  take(2, (q) => q.type === 'up' || q.type === 'down' || q.type === 'level' && d(q) < 60, (q) => d(q) + (q.type === 'level' ? 200 : 0), 40); // stairs first, and one mark for a cluster of them
  take(1, (q) => q.type === 'secret' && d(q) < 60);
  return out;
}
function sights() {
  const out = [], gm = store.gm, s = store.seen[L.key], fc = FC(), sky = L.J.sky, dist = (x, z) => Math.hypot(x - me.x, z - me.z);
  const found = L._places ||= PLACES.filter((q) => q.k === L.key).map((q) => { const at = L.settle(q.at[0], q.at[1], q.at[2], 40); return { q, at, x: q.look ? q.look[0] : q.at[0] - Math.sin(q.yaw) * 25, z: q.look ? q.look[1] : q.at[2] - Math.cos(q.yaw) * 25 }; });
  for (const { q, at, x, z } of found) { if (!gm) { if (!at) continue; const o = L.at(at.p, at.x, at.z, tmpC), r = o && o.room >= 0 ? L.rooms[o.room] : null; if (r ? !s.rooms.includes(r.id) : !cells.has(`${L.pieces.indexOf(at.p)}.${Math.floor((at.x - at.p.x) / fc)}.${Math.floor((at.z - at.p.z) / fc)}`)) continue; } out.push({ type: 'place', name: q.n, x, z }); }
  const way = (x, z, y, to, text) => { const up = to > y + 5, dn = to < y - 5, high = y - me.y; if (!out.some((q) => q.name.startsWith(text) && Math.hypot(q.x - x, q.z - z) < 12)) out.push({ type: up ? 'up' : dn ? 'down' : 'level', name: `${text}${Math.abs(high) > 20 ? high > 0 ? ' (above)' : ' (below)' : ''}`, x, z }); };
  for (const l of L.J.links) {
    const near = dist(l.p[0], l.p[2]) < (sky ? 250 : 100) && Math.abs(l.p[1] - me.y) < 25; // l.hid: it opens only through a secret door, so being near it gives nothing away
    if (!gm && !(near && !l.hid && !ways) && !s.stairs?.some((q) => q.p[0] === l.p[0] && q.p[2] === l.p[2])) continue;
    const t = l.to === L.key ? null : index.find((q) => q.k === l.to), up = l.q[1] > l.p[1] + 5, dn = l.q[1] < l.p[1] - 5;
    way(l.p[0], l.p[2], l.p[1], l.q[1], `${up ? 'Up' : dn ? 'Down' : 'On'} to ${t ? short(t) : l.n}`);
  }
  for (const h of hatches()) if (h.p === me.p && (gm || dist(h.x, h.z) < 60 && !ways)) way(h.x, h.z, me.y, h.to[1], gm ? h.text : h.text.replace(/ to .*/, ''));
  if (gm) for (const d of doors) if (d.t === 3) out.push({ type: 'secret', name: 'Secret door', x: d.x, z: d.z });
  return fewest(out);
}
// what a flying torch can knock into near it: [x, z, radius, floor, top]
function inTheWay(t) {
  const out = []; for (const p of L.J.props) { if (!SOLID[p.t] || Math.abs(p.x - t.x) > 12 || Math.abs(p.z - t.z) > 12) continue; const r = p.t === 'column' ? (p.s || 1) : (p.rad || SOLID[p.t]); out.push([p.x, p.z, r, p.y, p.y + (TOP[p.t] || (p.t === 'column' || p.t === 'statue' || p.t === 'obelisk' ? 200 : p.t === 'tree' ? 14 : 6)), !!TOP[p.t]]); }
  for (const p of L.J.npcs) if (!p[8] && Math.abs(p[0] - t.x) < 12 && Math.abs(p[2] - t.z) < 12) out.push([p[0], p[2], 1.1 * p[5], p[1], p[1] + 5 * p[5]]);
  return out;
}
app.throwTorch = () => { if (mode === 'walk' && !climb && !busy && L) torches.throw(L, me); };

// ---------- god mode ----------
let overview = null, overKeys = [];
async function setMode(m) {
  if (m !== 'walk') endClimb(); hemi.color.copy(DAY_SKY); hemi.groundColor.set('#5a4632'); sun.color.copy(DAY_SUN);
  if (!store.gm) m = 'walk'; if (m !== 'walk') clearSigns();
  mode = m; const g = m !== 'walk'; torches.group.visible = !g; if (g) torches.light(null, [], null); if (dragon) dragon.visible = m !== 'all'; document.body.dataset.mode = m; if (!g) for (const e of pool) e.hidden = true; else if (!store.godHint) { store.godHint = 1; save(); toast(coarse ? 'Drag to move. Pinch to zoom or turn. Tap a room to see it.' : 'Drag or W A S D to move, right-drag to turn, scroll to zoom. Click a room to see it.'); } if (document.pointerLockElement) document.exitPointerLock();
  if (L) { L.group.visible = m !== 'all'; L.ceil.visible = m === 'walk'; } if (flames) flames.visible = m === 'walk'; for (const b of shafts) b.visible = m === 'walk';
  const sky = !g && L?.J.sky; scene.fog.density = g ? 0 : sky ? outdoorFog() : air.d; scene.fog.color.copy(sky ? HORIZON : FOG); scene.background.copy(sky ? HORIZON : FOG); const dome = skyDome(); if (!dome.parent) scene.add(dome); dome.visible = !!sky; sun.position.copy(sky ? SUN : V3.set(.5, 1, .35)); lamp.visible = !g; spots.forEach((s) => { s.visible = !g; }); sun.intensity = g ? 3 : sky ? 2.7 : 0; hemi.intensity = g ? 4.6 : .3 * store.bright; cam.far = g ? L?.J.far || 9000 : sky ? L.J.far || 2600 : 420; cam.near = g ? 2 : sky ? .5 : .25; cam.fov = g ? 45 : view(); cam.updateProjectionMatrix(); last[0] = 1e9;
  if (m === 'god') { god.x = me.x; god.y = me.y; god.z = me.z; god.d = Math.min(god.d, 420); for (const a of murals) freeMural(a); }
  if (m === 'all') { pools.begin(); pools.end(); mobs.begin(); mobs.end(); people.begin(0, 0); people.end(); shade.begin(); shade.end(); for (const d of doors) if (d.obj) { scene.remove(d.obj); d.obj = null; } if (!overview) await buildOverview(); const b = new THREE.Box3().setFromObject(overview), c = b.getCenter(new THREE.Vector3()); god.x = c.x; god.y = c.y; god.z = c.z; god.d = b.getSize(V3).length() * (innerWidth < innerHeight ? 1.15 : .75); god.po = 1.05; } else if (overview) overview.visible = false; if (m === 'all' && overview) overview.visible = true; if (m === 'all') { sun.intensity = 1.6; hemi.intensity = 1.5; } ui.mode(m); render(0);
}
async function buildOverview() {
  let r = await (await fetch('data/overview.bin')).arrayBuffer(); const b = new Uint8Array(r); if (b[0] === 31 && b[1] === 139) r = await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); const n = new DataView(r).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(r, 4, n))); overview = new THREE.Group(); overKeys = [];
  H.forEach((l, i) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Int16Array(r, 4 + n + l.v[0], l.v[1]), 3)); g.setIndex(new THREE.BufferAttribute(new Uint32Array(r, 4 + n + l.i[0], l.i[1]), 1)); g.computeBoundingSphere(); const mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: new THREE.Color().setHSL((i * .137) % 1, .38, .58), flatShading: true, side: THREE.DoubleSide })); mesh.userData.key = l.k; mesh.userData.c = l.c; overview.add(mesh); }); scene.add(overview);
}
const ray = new THREE.Raycaster();
function tap(px, py) {
  ray.setFromCamera(new THREE.Vector2(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2), cam); const o = ray.ray.origin, d = ray.ray.direction;
  if (mode === 'all') { const h = ray.intersectObjects(overview.children)[0]; if (h) { const k = h.object.userData.key; ui.pickLevel(index.find((l) => l.k === k), () => { mode = 'god'; k === L.key ? setMode('god') : openLevel(k); }); } return; }
  let best = null; for (const p of L.pieces) for (let t = 0, prev = 1; t < 3000; t += 2) { const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t, a = L.at(p, x, z); if (a) { if (y <= a.h + .2 && prev > 0) { if (!best || t < best.t) best = { t, x, y: a.h, z, room: a.room, p }; break; } prev = y - a.h; } if (y < -3500) break; }
  if (!best) return ui.card(null); app.pick = best; if (best.room >= 0) { const r = L.rooms[best.room]; ui.card(r, txt[r.id] || describe(best.room), store.gm ? gmTxt[r.id] : null, false, true); } else ui.card({ id: '', t: 'Passage' }, '', null, false, true);
}
app.walkHere = () => { endClimb(); const b = app.pick; if (b) { const s = L.settle(b.x, b.y, b.z, 14); if (s) { mark(); place(s); setMode('walk'); } } };
// Jumping to a room puts you at its best view. A famous place keeps the one chosen for it by hand.
app.goRoom = async (key, id) => {
  const i = PLACES.findIndex((q) => q.k === key && q.r?.includes(id)); if (i >= 0 && mode === 'walk') return app.goPlace(i);
  endClimb(); mark();
  if (L.key !== key) { const r = index.find((l) => l.k === key).r.find((q) => q[0] === id); await openLevel(key, r && [r[2], r[3], r[4]]); }
  const n = L.rooms.findIndex((q) => q.id === id); if (n < 0) return; const r = L.rooms[n];
  const s = L.settle(r.cx ?? r.x, r.y, r.cz ?? r.z, 25); if (s) place(s); room = -2;
  if (mode !== 'walk') { mode = 'god'; setMode('god'); god.d = 150; return; }
  await ready();
  const v = L.J.sky ? null : vantage(L, n, [...L.J.props.filter((p) => SOLID[p.t]).map((p) => [p.x, p.z, p.t === 'column' ? (p.s || 1) : (p.rad || SOLID[p.t])]), ...L.J.npcs.map((p) => [p[0], p[2], 2])]);
  if (v) { place(v); me.x = v.x; me.z = v.z; me.y = v.y; me.eye = v.y + EYE; me.yaw = v.yaw; me.pitch = v.pitch; store.pos = [me.x, me.y, me.z]; save(); }
};
const labels = $('labels'), pool = [];
function drawLabels() {
  const list = []; if (mode === 'god' && L) { for (const r of L.rooms) list.push([r.cx ?? r.x, r.y + 9, r.cz ?? r.z, r.id.replace(/^.*-/, ''), 'r', r.t]); if (app.showMobs !== false) { for (const p of L.J.npcs) if (p[6]) list.push([p[0], p[1] + 9 * p[5], p[2], p[6], 'n']); for (const g of wander.groups) list.push([g.x, g.y + 11, g.z, g.name, 'w']); } } else if (mode === 'all' && overview) for (const m of overview.children) list.push([...m.userData.c, short(index.find((l) => l.k === m.userData.key)), 'l']);
  let n = 0; const used = [], W = innerWidth, H = innerHeight; for (const pass of ['l', 'w', 'r', 'n']) for (const q of list) { if (q[4] !== pass || n >= (coarse ? 70 : 130)) continue; V3.set(q[0], q[1], q[2]); if (mode === 'god' && V3.distanceTo(cam.position) > (pass === 'n' ? 230 : 900)) continue; V3.project(cam); if (V3.z > 1 || Math.abs(V3.x) > 1 || Math.abs(V3.y) > 1) continue; const x = (V3.x + 1) / 2 * W, y = (1 - V3.y) / 2 * H, wide = pass === 'r' && god.d < 190, t = wide && q[5] ? `${q[3]} ${q[5]}` : q[3], hw = Math.min(190, t.length * (pass === 'l' ? 7.6 : 6.6)) / 2 + 3; if (y < 96 || used.some((u) => Math.abs(u[0] - x) < u[2] + hw && Math.abs(u[1] - y) < 15)) continue; used.push([x, y, hw]); let e = pool[n]; if (!e) { e = document.createElement('span'); labels.append(e); pool.push(e); } n++; if (e._t !== t) e.textContent = e._t = t; e.className = q[4]; e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; e.hidden = false; } for (let i = n; i < pool.length; i++) pool[i].hidden = true;
}

// ---------- out of doors: day and night, and inside the Broken Head ----------
const DAY_SKY = new THREE.Color('#b9c4d6'), NIGHT_SKY = new THREE.Color('#5a6c9c'), DAY_SUN = new THREE.Color('#fff1d8'), LOW_SUN = new THREE.Color('#ffa860'), MOONLIGHT = new THREE.Color('#8fa4d8');
const inInn = () => L.key === 'AV' && me.x > 3.5 && me.x < 45.5 && me.z > -395 && me.z < -365.5 && me.y < 24; // inside the walls of the inn, either floor
function outdoors(dt) {
  if (mode === 'walk') clk.tick(dt);
  const day = clk.day, dusk = clk.dusk; daylight(day, dusk); wander.night = clk.night;
  if (clk.covered !== dim) { dim = clk.covered; buildFlames(lamps()); }
  const t = `${clk.text}${clk.night ? ' \u263e' : ''}`; if (t !== shownTime) $('clock').textContent = shownTime = t;
  if (mode !== 'walk') return 0;
  const inside = inInn() ? 1 : 0, upper = inside && me.y > 8; indoors += (inside - indoors) * Math.min(1, dt ? dt * 4 : 1);
  sun.color.copy(MOONLIGHT).lerp(DAY_SUN, day).lerp(LOW_SUN, dusk * .7); sun.intensity = (.22 + 2.48 * day) * (1 - indoors);
  hemi.color.copy(NIGHT_SKY).lerp(DAY_SKY, day); hemi.intensity = ((.3 + 1.8 * day) * (1 - indoors) + (.25 + .2 * day) * indoors) * store.bright;
  scene.fog.color.copy(HORIZON); scene.background.copy(HORIZON);
  // how much the lantern is wanted: all of it by night, some of it in the dark upstairs
  return Math.max(1 - day, upper ? .8 * indoors : .25 * indoors);
}

// ---------- frame ----------
let clock = 0, acc = 0;
const view = () => innerWidth < innerHeight ? 82 : 72; // a phone held upright gets a taller view, so walls and vaults tower
function render(dt, still) {
  if (!L) return; if (climb) { clock += dt; if (canvas._w !== innerWidth || canvas._h !== innerHeight) { canvas._w = innerWidth; canvas._h = innerHeight; renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); } return climbFrame(dt, still); } renderer.info.reset(); clock += dt; const W = innerWidth, H = innerHeight; if (canvas._w !== W || canvas._h !== H) { canvas._w = W; canvas._h = H; renderer.setSize(W, H, false); cam.aspect = W / H; if (mode === 'walk') cam.fov = view(cam.aspect); cam.updateProjectionMatrix(); }
  let want = L.J.sky ? outdoors(dt) : 1; if (L.key === 'EX' && ['EX-9', 'EX-10'].includes(L.rooms[L.at(me.p, me.x, me.z, tmpC)?.room]?.id)) want = 1;   // the lantern comes out in the cut chambers wander.step(dt, me.x, me.z); if (L.J.sky) { tickSky(clock, mode === 'walk' ? 1 : .08); scene.fog.color.copy(mode === 'walk' ? HORIZON : FOG); } else if (shownTime) $('clock').textContent = shownTime = '';
  dragon?.userData.step(clock);
  if (mode === 'walk') { L.vista?.userData.grass(L, me.p, me.x, me.z);
    if (Math.hypot(me.x - last[0], me.z - last[1]) > 14) { last = [me.x, me.z]; refreshProps(me.x, me.z, see()); solids = near(L.J.props, 40).filter((p) => SOLID[p.t]); }
    walk(dt); torches.step(dt, L, me, doors, inTheWay); refreshMurals(me.x, me.z, dt ? 1 : 99); stepDoors(dt, me.x, me.z, 150); drawMobs(clock, me.x, me.z, see() * .8); lightUp(dt || 1, clock); const bob = app.moving ? Math.sin(clock * 8.4) * .045 : 0;
    cam.position.set(me.x, me.eye + bob - me.dip, me.z); cam.rotation.set(me.pitch, me.yaw, 0); lamp.position.set(me.x + Math.cos(me.yaw) * 1.1 * hand.side - Math.sin(me.yaw) * .6, me.eye - .2, me.z - Math.sin(me.yaw) * 1.1 * hand.side - Math.cos(me.yaw) * .6); lamp.intensity = 72 * store.bright * (.96 + .04 * Math.sin(clock * 11) * Math.sin(clock * 4.1)); if (L.J.sky) lamp.intensity *= want; else hemi.intensity = (.2 + .45 * air.lit + 1.6 * air.glow) * store.bright; vistaLamp(lamp.position, L.J.sky ? want * store.bright : 0); useLight(L, me.p); breathe(dt || 1); U.uTime.value = clock; U.uBake.value = 1.15 * store.bright; U.uAo.value = 1; U.uLamp.value.copy(lamp.position); U.uLampK.value = 1.4 * store.bright * want;
    sound.tick(dt, L, me, wander, room, inChasm(L.J, me.x, me.y, me.z, 25)); if (dt) reveal.tick(dt, L, me, room, sound, `${index.find((l) => l.k === L.key).n} · ${depth().toLowerCase()}`);
    const clear = reveal.left > 0 || document.body.classList.contains('photo'); for (const s of signs) if (s) s.visible = !clear;
    acc += dt; if (acc > .2 || !dt) { acc = 0; stepSigns(); explore(); prompt(); drawMap($('mini'), false); compass.set(sights()); }
    compass.draw(me.x, me.z, me.yaw);
  } else { U.uBake.value = U.uAo.value = U.uLampK.value = 0; godKeys(dt); orbit(); if (mode === 'god') { if (last[0] === 1e9 || Math.hypot(god.x - last[0], god.z - last[1]) > 60) { last = [god.x, god.z]; refreshProps(god.x, god.z, coarse ? 260 : 500); } drawMobs(clock, god.x, god.z, coarse ? 260 : 500); stepDoors(dt, god.x, god.z, coarse ? 200 : 400); } }
  builder.sync = !app.run && !app.useWorker; builder.pump(); stepWays(builder.sync ? 1e9 : 3); // tests stop the loop and want everything at once
  if (still) return; renderer.render(scene, cam); if (mode === 'walk' && (!L.J.sky || clk.night || indoors > .5 && me.y > 8)) hand.draw(renderer, cam.aspect, dt, clock, me, app.moving, store.bright); if (mode !== 'walk') drawLabels();
}
function godKeys(dt) { const k = input.keys, v = (input.run ? 1400 : 650) * dt; const f = (k.has('w') ? 1 : 0) - (k.has('s') ? 1 : 0), s = (k.has('d') ? 1 : 0) - (k.has('a') ? 1 : 0); if (f || s) pan(-s * v, f * v); god.az += ((k.has('q') ? 1 : 0) - (k.has('e') ? 1 : 0)) * dt * 1.6; }
function orbit() { god.po = Math.min(1.5, Math.max(.08, god.po)); god.d = Math.min(8000, Math.max(25, god.d)); const s = Math.sin(god.po); cam.position.set(god.x + Math.sin(god.az) * s * god.d, god.y + Math.cos(god.po) * god.d, god.z + Math.cos(god.az) * s * god.d); cam.lookAt(god.x, god.y, god.z); }
app.reveal = reveal; app.closeMenus = () => ui.closeMenus(); const photo = photos(app, toast); app.photo = photo;
app.builder = builder; app.ready3d = ready; app.showMeter = (on) => { store.fps = on; save(); meter.show(on); };
app.setQuality = (v) => { store.quality = v; save(); quality.set(v); last[0] = 1e9; for (const m of murals) freeMural(m); }; app.render = render; app.overlap = overlap; app.openLevel = openLevel; app.setMode = setMode; app.drawMap = drawMap; app.loadGM = loadGM; app.setGM = async (on) => { store.gm = on; save(); document.body.dataset.role = on ? 'gm' : 'player'; for (const d of doors) if (d.obj) { scene.remove(d.obj); d.obj = null; } if (!on && mode !== 'walk') setMode('walk'); if (on) await loadGM(); if (room >= 0 && mode === 'walk') enter(room); }; app.travel = async (key, p) => { mark(); if (key !== L.key) await openLevel(key, p); else jump(p); if (mode !== 'walk') { mode = 'god'; setMode('god'); } }; app.enter = () => { if (room >= 0 && mode === 'walk') enter(room); }; app.save = save; app.jump = jump; app.tap = tap; app.can = can; app.scene = scene; app.renderer = renderer; app.THREE = { Scene: THREE.Scene, PerspectiveCamera: THREE.PerspectiveCamera, Color: THREE.Color, Vector3: THREE.Vector3, Mesh: THREE.Mesh, BoxGeometry: THREE.BoxGeometry, MeshLambertMaterial: THREE.MeshLambertMaterial, HemisphereLight: THREE.HemisphereLight, DirectionalLight: THREE.DirectionalLight, WebGLRenderTarget: THREE.WebGLRenderTarget }; /* for the test scripts */ app.being = being; app.thin = thin; app.prop = prop; app.things = things; app.cam = cam; app.ray = ray; app.counts = () => ({ info: renderer.info.render, doors: doors.length });
let t0 = 0, last_ = 0; app.run = true; function loop(t) { const dt = Math.min(.05, (t - t0) / 1000 || 0); t0 = t; if (app.run && !busy && !document.hidden) { if (mode === 'walk') quality.tick((t - last_) / 1000); const a = performance.now(); render(dt); meter.tick(t - last_, performance.now() - a, quality.name); } else meter.skip = 2; last_ = t; requestAnimationFrame(loop); }
setInterval(() => { if (app.dirty) { app.dirty = false; store.pos = [me.x, me.y, me.z]; save(); } }, 4000); addEventListener('pagehide', () => { store.pos = [me.x, me.y, me.z]; save(); });

// ---------- touch, mouse, keys ----------
const touches = new Map(), stick = $('stick'), nub = $('nub'); let moved = 0, pinch = null;
const pan = (dx, dy) => { const k = god.d * .0011, c = Math.cos(god.az), s = Math.sin(god.az); god.x -= (dx * c + dy * s) * k; god.z -= (-dx * s + dy * c) * k; };
canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture?.(e.pointerId); const t = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, b: e.button, locked: document.pointerLockElement === canvas, move: mode === 'walk' && e.pointerType === 'touch' && e.clientX < innerWidth * .45, type: e.pointerType }; if (t.move && [...touches.values()].some((q) => q.move)) t.move = false; touches.set(e.pointerId, t); moved = touches.size > 1 ? 99 : 0; pinch = null; const had = document.body.classList.contains('panel'); if (t.move) { stick.hidden = false; stick.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; nub.style.transform = ''; } ui.closeMenus(); if (mode === 'walk' && e.pointerType === 'mouse' && !had && app.lock !== false) canvas.requestPointerLock?.()?.catch?.(() => { app.lock = false; }); });
canvas.addEventListener('pointermove', (e) => {
  if (document.pointerLockElement === canvas) { me.yaw -= e.movementX * .0024 * store.look; me.pitch = Math.max(-1.4, Math.min(1.4, me.pitch - e.movementY * .0024 * store.look)); return; }
  const t = touches.get(e.pointerId); if (!t) return; const dx = e.clientX - t.x, dy = e.clientY - t.y; t.x = e.clientX; t.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
  if (mode === 'walk') { if (t.move) { let X = t.x - t.sx, Y = t.y - t.sy; const l = Math.hypot(X, Y), R = 52; if (l > R) { X *= R / l; Y *= R / l; } nub.style.transform = `translate(${X}px,${Y}px)`; const dead = l < 7 ? 0 : 1; input.s = X / R * dead; input.f = -Y / R * dead; input.touch = true; } else { const touch = t.type !== 'mouse', k = (touch ? .0062 : .004) * store.look; me.yaw -= dx * k * (touch && store.invertX ? -1 : 1); me.pitch = Math.max(-1.4, Math.min(1.4, me.pitch - dy * k * (touch && store.invertY ? -1 : 1))); } return; }
  const T = [...touches.values()]; if (T.length === 2) { const [a, b] = T, d = Math.hypot(a.x - b.x, a.y - b.y), an = Math.atan2(a.y - b.y, a.x - b.x), my = (a.y + b.y) / 2; if (pinch) { god.d *= pinch.d / Math.max(20, d); let q = an - pinch.an; q = Math.atan2(Math.sin(q), Math.cos(q)); god.az += q; god.po -= (my - pinch.my) * .005; } pinch = { d, an, my }; } else if (t.b === 2 || e.shiftKey) { god.az -= dx * .006; god.po -= dy * .005; } else pan(dx, dy);
});
const up = (e) => { const t = touches.get(e.pointerId); touches.delete(e.pointerId); pinch = null; if (!t) return; if (t.move) { stick.hidden = true; input.f = input.s = 0; } if (moved < 9 && e.type === 'pointerup') { if (mode !== 'walk') tap(e.clientX, e.clientY); else if (t.locked) knock(innerWidth / 2, innerHeight / 2); else knock(e.clientX, e.clientY); } };
canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up); canvas.addEventListener('contextmenu', (e) => e.preventDefault()); canvas.addEventListener('wheel', (e) => { e.preventDefault(); if (mode !== 'walk') god.d *= Math.exp(e.deltaY * .0012); }, { passive: false });
const KEY = { ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'q', ArrowRight: 'e', KeyW: 'w', KeyS: 's', KeyA: 'a', KeyD: 'd', KeyQ: 'q' };
addEventListener('keydown', (e) => { if (e.target.matches?.('input:not([type=checkbox]):not([type=range]),select,textarea') || e.metaKey || e.ctrlKey || e.altKey) return; if (KEY[e.code]) { input.keys.add(KEY[e.code]); if (mode === 'walk') e.preventDefault(); } input.run = e.shiftKey; if (e.code === 'Space' && mode === 'walk' && e.target === document.body) { e.preventDefault(); app.leap(); } if (e.repeat) return; if (/^Digit[1-4]$/.test(e.code)) app.act(+e.code[5] - 1); if (e.code === 'KeyE' || e.code === 'Enter' && e.target === document.body) app.act(); if (e.code === 'KeyT') app.throwTorch(); if (e.code === 'KeyG') setMode(mode === 'walk' ? 'god' : 'walk'); if (e.code === 'KeyM') ui.map(); if (e.code === 'KeyJ') ui.journalToggle(); if (e.code === 'KeyF' || e.code === 'Slash') { e.preventDefault(); input.keys.clear(); ui.find(); } if (e.code === 'KeyP') photo.open(); if (e.code === 'Escape') photo.close(); if (e.code === 'KeyI') { if ($('card').hidden) app.roomNotes(); else $('card').hidden = true; } if (e.code === 'Escape') { ui.closeMenus(); $('card').hidden = true; if ($('help').classList.contains('again')) $('help').hidden = true; } });
addEventListener('keyup', (e) => { if (KEY[e.code]) input.keys.delete(KEY[e.code]); input.run = e.shiftKey; }); addEventListener('blur', () => input.keys.clear());

(async () => { await lodReady; try { index = app.index = await (await fetch('data/index.json')).json(); } catch { ui.fail('The dungeon data did not load. If you opened this file directly, serve the folder from a web server instead.'); return; } document.body.dataset.role = store.gm ? 'gm' : 'player'; ui.init(app); meter.show(!!store.fps); const h = decodeURIComponent(location.hash.slice(1)), t = h && index.flatMap((l) => l.r.map((r) => [l.k, r])).find(([, r]) => r[0] === h); if (t) await openLevel(t[0], [t[1][2], t[1][3], t[1][4]]); else if (!store.started) await app.goPlace(0); // a first visit opens on a famous view; after that, where you left off
  else await openLevel(index.some((l) => l.k === store.level) ? store.level : 'AV', store.pos);
  if (L) { store.started = 1; save(); } app.ready = true; requestAnimationFrame(loop); })();
