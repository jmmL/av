// Sound: the soundtrack and the noises creatures make near you (made by src/sound.py), and recorded area sounds, doors and echo (src/scansound.py).
// Browsers (iPhone Safari most of all) stay silent until the first tap, so nothing starts before one.

// which sounds each model makes: a call, or a voice that chatters ("say-")
const VOICE = {
  wolf: 'growl', setbeast: 'growl', c_lion: 'grind', dragon: 'roar', xorn: 'roar', demon: 'roar', ogre: 'roar say-deep', bestial: 'roar say-deep',
  snake: 'hiss', lizard: 'hiss', salamander: 'hiss', hopper: 'hiss growl', insect: 'chitter', spider: 'chitter', centipede: 'chitter', rat: 'squeak', bat: 'squeak', baindara: 'squeak',
  baboon: 'hoot screech', achaierai: 'screech', jelly: 'squelch', vorantes: 'squelch roar', cephalopod: 'squelch', squid: 'squelch', fish: 'bubble', frog: 'croak', keqemander: 'croak roar',
  zombie: 'moan', ghoul: 'moan', mummy: 'moan', hopdead: 'moan rattle', wight: 'moan whisper', ghost: 'whisper', wraith: 'whisper', shadow: 'whisper', skeleton: 'rattle', giantbones: 'rattle',
  golem: 'grind', moanstone: 'moan', stoneguard: 'grind', c_guard: 'grind', c_boar: 'grind', c_ibis: 'grind', spiderbot: 'whirr', dragonfly: 'whirr', plant: 'creak', forester: 'creak', selenite: 'hum', elemental: 'hum', eye: 'hum',
  human: 'say-man say-woman', halfling: 'say-small', goblin: 'say-small', spriggan: 'say-small', quickling: 'say-small', mephit: 'say-small', dwarf: 'say-gruff', setguard: 'say-gruff', knight: 'say-gruff',
  varumani: 'say-deep', rudishva: 'say-deep', minotaur: 'say-deep', heqeti: 'say-croaky', frogman: 'say-croaky', fishman: 'say-croaky bubble', beastman: 'say-bleat', lizardman: 'say-sibilant', varuda: 'say-sibilant', kaliyani: 'say-sibilant',
  priscian: 'say-man say-woman', varlet: 'say-man say-woman', oathbound: 'say-gruff', caveman: 'say-gruff', guildsman: 'say-man', slave: 'say-man say-woman', wrangler: 'say-gruff', official: 'say-man say-woman', merchant: 'say-man say-woman', wiskin: 'say-man say-woman', thorcin: 'say-man say-woman', derro: 'say-small', miner: 'grind',
  setpriest: 'say-chant', cultist: 'say-chant', monk: 'say-chant', disciplined: 'say-man', ibisguard: 'say-chant',
};
const REACH = 48; // feet
const SWELL = 45, HUSH = 80; // seconds a found place's music holds, and the quiet after it
const GAIN = { 'age-of-wonder': 1.5, 'memories-of-stone': 1.5, 'light-in-dark-places': 1.5, incantation: 1.6, 'katabasis-i': 1.9 }; // evens them with our own pieces
const SILENCE = 'data:audio/wav;base64,UklGRiYAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQIAAAAAAA==';
const BED = { drips: .55, air: .35, rumble: .5 }; // loudness of each area's loop

export class Sound {
  constructor(store) {
    this.store = store; this.ctx = null; this.index = null; this.buf = new Map(); this.who = new Map(); this.live = 0; this.last = new Map(); this.quiet = 0; this.acc = 0; this.track = 0; this.swelling = 0; this.hush = 0; this.playing = false; this.played = []; // played: the last few calls, for the test script
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => this.unlock(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (!this.ctx) return; if (document.hidden) { this.ctx.suspend(); for (const d of this.decks) d.el.pause(); } else { this.ctx.resume(); if (this.now) this.decks[this.on].el.play().catch(() => {}); } });
  }
  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      this.ctx = new C(); this.music = this.ctx.createGain(); this.fx = this.ctx.createGain(); this.music.connect(this.ctx.destination); this.fx.connect(this.ctx.destination); this.levels(); this.wet = this.ctx.createGain(); this.wet.gain.value = 0;
      this.zone = null; this.on = 0; this.decks = [0, 1].map(() => { const el = new Audio(), g = this.ctx.createGain(); g.gain.value = 0; this.ctx.createMediaElementSource(el).connect(g); g.connect(this.music); return { el, g, name: null, primed: false }; });
      fetch('audio/index.json').then((r) => r.json()).then((j) => { this.index = j; this.track = Math.floor(Math.random() * j.music.length); }).catch(() => { /* a copy without sound stays silent */ });
    }
    // a phone lets a player start by itself later only if a tap has started it once
    for (const d of this.decks) if (!d.primed && !d.name) { d.el.src = SILENCE; d.el.play().then(() => { d.primed = true; }).catch(() => {}); }
    if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume();
  }
  // the small noises of a thrown torch: the swish, the knock, and the hiss when it goes out
  knock(kind, dist) {
    if (!this.ctx || !(this.store.sfx > 0) || dist > 140) return; const c = this.ctx, t = c.currentTime, len = { throw: .28, thud: .16, hiss: .7 }[kind];
    if (!this.grit) { this.grit = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = this.grit.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.grit; f.type = kind === 'thud' ? 'lowpass' : 'bandpass'; f.frequency.setValueAtTime({ throw: 420, thud: 240, hiss: 4200 }[kind], t); if (kind === 'throw') f.frequency.exponentialRampToValueAtTime(1400, t + len);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime({ throw: .25, thud: .9, hiss: .22 }[kind] / (1 + dist / 40), t + (kind === 'throw' ? .1 : .012)); g.gain.exponentialRampToValueAtTime(.0001, t + len); s.connect(f); f.connect(g); g.connect(this.fx); s.start(t); s.stop(t + len);
  }
  levels() { if (!this.ctx) return; const t = this.ctx.currentTime; this.music.gain.setTargetAtTime(this.store.music ** 2 * 1.1, t, .1); this.fx.gain.setTargetAtTime(this.store.sfx ** 2 * 1.6, t, .1); if (!(this.store.music > 0)) { for (const d of this.decks) d.el.pause(); this.now = null; } }
  load(name) {
    let b = this.buf.get(name);
    if (!b) { this.buf.set(name, b = fetch(`audio/${name}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => this.ctx.decodeAudioData(a, ok, no))).then((d) => (b.data = d)).catch(() => { this.buf.delete(name); return null; })); }
    return b;
  }
  // Music streams through two players that hand over to each other, so a long piece is never unpacked whole into memory.
  // Named places have a piece of their own (Scott Buckley, CC BY 4.0); everywhere else takes the three made by sound.py in turn.
  url(name) { return window.FILES ? `data:audio/mpeg;base64,${window.FILES[`audio/${name}`]}` : `audio/${name}`; }
  playMusic() {
    if (this.now || !this.index || !(this.store.music > 0) || document.hidden) return;
    const name = this.zone ? `sb-${this.zone}.mp3` : this.index.music[this.track % this.index.music.length], old = this.decks[this.on], d = this.decks[this.on = 1 - this.on], t = this.ctx.currentTime;
    this.fade(old); this.now = d.name = name; d.el.src = this.url(name); d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(0, t); d.g.gain.setTargetAtTime((GAIN[this.zone] || 1) * (this.swelling > 0 ? 1.4 : 1), t, this.swelling > 0 ? 1.8 : .9);
    d.el.onended = () => { if (this.decks[this.on] !== d) return; if (!this.zone) this.track++; this.now = null; this.rest = 4; };
    d.el.play().catch(() => { if (this.decks[this.on] === d) { this.now = null; this.rest = 2; } });
  }
  fade(d) { if (!d.name) return; const name = d.name; d.g.gain.setTargetAtTime(0, this.ctx.currentTime, .8); setTimeout(() => { if (d.name === name && this.decks[this.on] !== d) d.el.pause(); }, 3500); }
  // a great place is found: its piece starts from the top and louder, holds a while, then leaves the place quiet
  swell(L, room) {
    if (!this.ctx || !this.index || !(this.store.music > 0)) return;
    this.zone = this.piece(L, room) || 'light-in-dark-places'; this.scored = L; this.turn = 0; this.fade(this.decks[this.on]); this.now = null; this.rest = 0; this.hush = 0; this.swelling = SWELL; this.playMusic();
  }
  piece(L, room) { const r = room >= 0 ? L.rooms[room] : null; return L.J.key === 'EX' ? 'age-of-wonder' : L.J.sky ? 'memories-of-stone' : L.J.key === '4' || r && /\bSet\b/.test(r.t) ? 'incantation' : r && r.h >= 25 && r.a >= 900 ? 'light-in-dark-places' : L.J.elev <= -1000 ? 'katabasis-i' : null; }
  // which piece belongs to where the walker stands. A corridor keeps what was playing; a new place has to last a few seconds before the music turns.
  score(dt, L, room) {
    const r = room >= 0 ? L.rooms[room] : null, moved = L !== this.scored;
    let want = this.piece(L, room);
    if (moved) { this.swelling = 0; this.hush = 0; } else if (this.swelling > 0) { if ((this.swelling -= dt) <= 0) { this.fade(this.decks[this.on]); this.now = null; this.hush = HUSH; } return; }
    this.hush = Math.max(0, this.hush - dt);
    if (!moved && !r && !L.J.sky && L.J.key !== 'EX') want = this.zone;
    this.scored = L; this.rest = Math.max(0, (this.rest || 0) - dt);
    if (want === this.zone) this.turn = 0; else if (moved || (this.turn = (this.turn || 0) + dt) > 5) { this.zone = want; this.turn = 0; this.now = null; this.rest = 0; this.fade(this.decks[this.on]); }
    if (!this.rest && !this.hush) this.playMusic();
  }
  // the roar of the falls, from the places a level says water comes down: louder as you near it
  falls(L, me) {
    const at = L.roar || L.J.falls, far = L.roar ? 80 : 420; let k = 0; // underground, rock closes in the sound
    if (at && this.store.sfx > 0) for (const [x, y, z] of at) { const d = Math.hypot(x - me.x, z - me.z, (y - me.y) * .6); k = Math.max(k, 1 / (1 + (d / far) ** 2)); }
    if (L !== this.fell) { this.fell = L; if (this.roar) this.roar.gain.setTargetAtTime(0, this.ctx.currentTime, .2); }
    if (!this.roar) {
      if (!k || this.roaring) return; this.roaring = true;
      this.load('falls.mp3').then((b) => { if (!b) { this.roaring = false; return; } const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = b.duration - .08; g.gain.value = 0; s.connect(g); g.connect(this.fx); s.start(); this.roar = g; });
      return;
    }
    this.roar.gain.setTargetAtTime(k * .9, this.ctx.currentTime, .4);
  }
  // each kind of place has its own air: dripping caves, the hush of built halls, a rumble from the great chasm. One loops at a time, fading to the next.
  bed(want) {
    this.beds ||= {};
    for (const [k, b] of Object.entries(this.beds)) if (b.gain) b.gain.gain.setTargetAtTime(k === want ? BED[k] : 0, this.ctx.currentTime, 1.1);
    if (!want || this.beds[want]) return; const slot = this.beds[want] = {};
    this.load(`bed-${want}.mp3`).then((d) => { if (!d) { delete this.beds[want]; return; } const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = d; s.loop = true; s.loopStart = .05; s.loopEnd = d.duration - .08; g.gain.value = 0; s.connect(g); g.connect(this.fx); s.start(); slot.gain = g; this.buf.delete(`bed-${want}.mp3`); });
  }
  // how much a great room or a cave rings: creature noises and doors are sent through a real cave's echo
  echo(k) {
    if (!this.verb && k > 0 && !this.verbing) { this.verbing = true; this.load('echo.mp3').then((d) => { if (!d) return; const v = this.ctx.createConvolver(); v.buffer = d; this.wet.connect(v); v.connect(this.fx); this.verb = v; }); }
    this.wet.gain.setTargetAtTime(k, this.ctx.currentTime, .5);
  }
  place(L, me, room, gulf) {
    const r = room >= 0 ? L.rooms[room] : null, cave = r?.st === 'cave', sky = L.J.sky || L.J.key === 'EX';
    this.bed(sky ? null : gulf ? 'rumble' : cave ? 'drips' : 'air');
    this.echo(sky || !r ? 0 : Math.min(.6, (cave ? .2 : 0) + (gulf ? .35 : 0) + Math.max(0, (r.h - 12) / 60) + Math.min(.25, r.a / 12000)));
  }
  async door(kind, dist) {
    if (!this.ctx || this.ctx.state !== 'running' || !(this.store.sfx > 0) || dist > 40) return;
    const creak = kind === 'wood', name = creak ? 'creak.mp3' : `door-${kind}.mp3`, d = await this.load(name), slot = creak && this.index?.fx.creak?.[0]; if (!d || creak && !slot) return;
    const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = d; g.gain.value = (creak ? .5 : .9) * Math.pow(1 - dist / 40, 1.3); s.connect(g); g.connect(this.fx); g.connect(this.wet); if (creak) s.start(0, slot[0], slot[1]); else s.start();
    this.played.push(`door-${kind}`); if (this.played.length > 30) this.played.shift();
  }
  // creatures nearby call out now and then; those that talk chatter more when they have company
  tick(dt, L, me, wander, room, gulf) {
    if (!this.ctx || !this.index || this.ctx.state !== 'running') return;
    this.score(dt, L, room); this.falls(L, me); if (!(this.store.sfx > 0)) return;
    this.acc += dt; if (this.acc < .25) return; this.acc = 0; this.place(L, me, room, gulf); const now = this.ctx.currentTime;
    if (L !== this.level) { this.level = L; this.who.clear(); }
    const near = [], add = (key, a, name, seed, x, y, z) => { const d = Math.hypot(x - me.x, z - me.z); if (d < REACH && Math.abs(y - me.y) < 14 && VOICE[a] && !/petrif|statue|corpse|remains|dead body/i.test(name)) near.push({ key, a, seed, x, z, d }); };
    L.J.npcs.forEach((p, i) => add(i, p[4], p[6] || p._n || '', p[9], p[0], p[1], p[2]));
    let w = 0; for (const [x, y, z, , m] of wander.each()) add(`w${w++}`, m.u.a, m.u.n || '', m.seed, x, y, z);
    const here = new Set(near.map((c) => c.key)); for (const k of this.who.keys()) if (!here.has(k)) this.who.delete(k);
    // stone throats at the bottom of the dungeon (level 10) groan to whoever is near
    if (L.J.key === '10') { L._moan ||= L.J.props.filter((p) => p.t === 'statue' && L.pieces.some((q) => L.rooms[L.at(q, p.x, p.z, {})?.room]?.id === '10-32' && Math.abs(L.at(q, p.x, p.z, {}).h - p.y) < 14)); L._moan.forEach((p, i) => add(`m${i}`, 'moanstone', '', i * 3 + 1, p.x, p.y, p.z)); }
    near.sort((p, q) => p.d - q.d);
    for (const c of near) {
      const due = this.who.get(c.key); if (due === undefined) { this.who.set(c.key, now + .3 + Math.random() * 6); continue; }
      if (now < due || now < this.quiet || this.live >= 3) continue;
      const kinds = VOICE[c.a].split(' '), talks = kinds[0].startsWith('say-'), kind = kinds.length > 1 ? kinds[c.a === 'human' ? c.seed % 2 : (Math.random() * kinds.length) | 0] : kinds[0];
      const company = talks && near.some((q) => q !== c && q.a === c.a && Math.hypot(q.x - c.x, q.z - c.z) < 9);
      this.who.set(c.key, now + (company ? 4 + Math.random() * 9 : 8 + Math.random() * 14)); this.quiet = now + (talks ? .9 : .7) + Math.random() * .8;
      this.call(kind, c, L, me); break;
    }
  }
  async call(kind, c, L, me) {
    const slots = this.index.fx[kind]; if (!slots) return;
    const data = await this.load(`${kind}.mp3`); if (!data || this.ctx.state !== 'running') return;
    let i = (Math.random() * slots.length) | 0; if (i === this.last.get(kind)) i = (i + 1) % slots.length; this.last.set(kind, i);
    // behind a wall: fainter and duller
    let blocked = false; const o = {}; for (let s = 2; s < c.d - 2; s += 2) { const t = s / c.d; if (!L.at(me.p, me.x + (c.x - me.x) * t, me.z + (c.z - me.z) * t, o)) { blocked = true; break; } }
    const ctx = this.ctx, src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = data; src.playbackRate.value = (.93 + (c.seed % 4) * .035 + Math.random() * .03) * (c.a === 'moanstone' ? .6 : 1);
    g.gain.value = Math.pow(1 - c.d / REACH, 1.6) * (blocked ? .3 : 1); let tail = g;
    if (blocked) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 800; g.connect(f); tail = f; }
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = c.d < 1 ? 0 : .8 * ((c.x - me.x) * Math.cos(me.yaw) - (c.z - me.z) * Math.sin(me.yaw)) / c.d; tail.connect(p); tail = p; }
    src.connect(g); tail.connect(this.fx); tail.connect(this.wet); this.live++; src.onended = () => { this.live--; tail.disconnect(); };
    src.start(0, slots[i][0], slots[i][1] + .02);
    this.played.push(kind); if (this.played.length > 30) this.played.shift();
  }
}
