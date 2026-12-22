// Sound: the soundtrack, and the noises creatures make near you. Everything is made by src/sound.py.
// Browsers (iPhone Safari most of all) stay silent until the first tap, so nothing starts before one.

// which sounds each model makes: a call, or a voice that chatters ("say-")
const VOICE = {
  wolf: 'growl', setbeast: 'growl', c_lion: 'grind', dragon: 'roar', xorn: 'roar', demon: 'roar', ogre: 'roar say-deep', bestial: 'roar say-deep',
  snake: 'hiss', lizard: 'hiss', salamander: 'hiss', hopper: 'hiss growl', insect: 'chitter', spider: 'chitter', centipede: 'chitter', rat: 'squeak', bat: 'squeak', baindara: 'squeak',
  baboon: 'hoot screech', achaierai: 'screech', jelly: 'squelch', vorantes: 'squelch roar', cephalopod: 'squelch', squid: 'squelch', fish: 'bubble', frog: 'croak', keqemander: 'croak roar',
  zombie: 'moan', ghoul: 'moan', mummy: 'moan', hopdead: 'moan rattle', wight: 'moan whisper', ghost: 'whisper', wraith: 'whisper', shadow: 'whisper', skeleton: 'rattle', giantbones: 'rattle',
  golem: 'grind', stoneguard: 'grind', c_guard: 'grind', c_boar: 'grind', c_ibis: 'grind', spiderbot: 'whirr', dragonfly: 'whirr', plant: 'creak', forester: 'creak', selenite: 'hum', elemental: 'hum', eye: 'hum',
  human: 'say-man say-woman', halfling: 'say-small', goblin: 'say-small', spriggan: 'say-small', quickling: 'say-small', mephit: 'say-small', dwarf: 'say-gruff', setguard: 'say-gruff', knight: 'say-gruff',
  varumani: 'say-deep', rudishva: 'say-deep', minotaur: 'say-deep', heqeti: 'say-croaky', frogman: 'say-croaky', fishman: 'say-croaky bubble', beastman: 'say-bleat', lizardman: 'say-sibilant', varuda: 'say-sibilant', kaliyani: 'say-sibilant',
  priscian: 'say-man say-woman', varlet: 'say-man say-woman', oathbound: 'say-gruff', caveman: 'say-gruff', guildsman: 'say-man', slave: 'say-man say-woman', wrangler: 'say-gruff', official: 'say-man say-woman', merchant: 'say-man say-woman', wiskin: 'say-man say-woman', thorcin: 'say-man say-woman', derro: 'say-small', miner: 'grind',
  setpriest: 'say-chant', cultist: 'say-chant', monk: 'say-chant', disciplined: 'say-man', ibisguard: 'say-chant',
};
const REACH = 48; // feet

export class Sound {
  constructor(store) {
    this.store = store; this.ctx = null; this.index = null; this.buf = new Map(); this.who = new Map(); this.live = 0; this.last = new Map(); this.quiet = 0; this.acc = 0; this.track = 0; this.playing = false; this.played = []; // played: the last few calls, for the test script
    for (const e of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, () => this.unlock(), { capture: true, passive: true });
    document.addEventListener('visibilitychange', () => { if (!this.ctx) return; if (document.hidden) this.ctx.suspend(); else this.ctx.resume(); });
  }
  unlock() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      this.ctx = new C(); this.music = this.ctx.createGain(); this.fx = this.ctx.createGain(); this.music.connect(this.ctx.destination); this.fx.connect(this.ctx.destination); this.levels();
      fetch('audio/index.json').then((r) => r.json()).then((j) => { this.index = j; this.track = Math.floor(Math.random() * j.music.length); this.playMusic(); }).catch(() => { /* a copy without sound stays silent */ });
    }
    if (this.ctx.state !== 'running' && !document.hidden) this.ctx.resume();
  }
  levels() { if (!this.ctx) return; const t = this.ctx.currentTime; this.music.gain.setTargetAtTime(this.store.music ** 2 * 1.1, t, .1); this.fx.gain.setTargetAtTime(this.store.sfx ** 2 * 1.6, t, .1); if (this.store.music > 0) this.playMusic(); }
  load(name) {
    let b = this.buf.get(name);
    if (!b) { this.buf.set(name, b = fetch(`audio/${name}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => this.ctx.decodeAudioData(a, ok, no))).then((d) => (b.data = d)).catch(() => { this.buf.delete(name); return null; })); }
    return b;
  }
  // one piece after another, with a breath between; only the one playing is kept in memory
  async playMusic() {
    if (this.playing || !this.index || !(this.store.music > 0)) return; this.playing = true;
    const name = this.index.music[this.track % this.index.music.length], data = await this.load(name);
    if (!data) { this.playing = false; return; }
    const s = this.ctx.createBufferSource(); s.buffer = data; s.connect(this.music); s.start(this.ctx.currentTime + .1); this.now = name;
    s.onended = () => { this.buf.delete(name); this.track++; setTimeout(() => { this.playing = false; this.playMusic(); }, 4000); };
  }
  // the roar of the falls, from the places a level says water comes down: louder as you near it
  falls(L, me) {
    const at = L.J.falls; let k = 0;
    if (at && this.store.sfx > 0) for (const [x, y, z] of at) { const d = Math.hypot(x - me.x, z - me.z, (y - me.y) * .6); k = Math.max(k, 1 / (1 + (d / 420) ** 2)); }
    if (!this.roar) {
      if (!k || this.roaring) return; this.roaring = true;
      this.load('falls.mp3').then((b) => { if (!b) { this.roaring = false; return; } const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .05; s.loopEnd = b.duration - .08; g.gain.value = 0; s.connect(g); g.connect(this.fx); s.start(); this.roar = g; });
      return;
    }
    this.roar.gain.setTargetAtTime(k * .9, this.ctx.currentTime, .4);
  }
  // creatures nearby call out now and then; those that talk chatter more when they have company
  tick(dt, L, me, wander) {
    if (!this.ctx || !this.index || this.ctx.state !== 'running') return;
    this.falls(L, me); if (!(this.store.sfx > 0)) return;
    this.acc += dt; if (this.acc < .25) return; this.acc = 0; const now = this.ctx.currentTime;
    if (L !== this.level) { this.level = L; this.who.clear(); }
    const near = [], add = (key, a, name, seed, x, y, z) => { const d = Math.hypot(x - me.x, z - me.z); if (d < REACH && Math.abs(y - me.y) < 14 && VOICE[a] && !/petrif|statue|corpse|remains|dead body/i.test(name)) near.push({ key, a, seed, x, z, d }); };
    L.J.npcs.forEach((p, i) => add(i, p[4], p[6] || p._n || '', p[9], p[0], p[1], p[2]));
    let w = 0; for (const [x, y, z, , m] of wander.each()) add(`w${w++}`, m.u.a, m.u.n || '', m.seed, x, y, z);
    const here = new Set(near.map((c) => c.key)); for (const k of this.who.keys()) if (!here.has(k)) this.who.delete(k);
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
    const ctx = this.ctx, src = ctx.createBufferSource(), g = ctx.createGain(); src.buffer = data; src.playbackRate.value = .93 + (c.seed % 4) * .035 + Math.random() * .03;
    g.gain.value = Math.pow(1 - c.d / REACH, 1.6) * (blocked ? .3 : 1); let tail = g;
    if (blocked) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 800; g.connect(f); tail = f; }
    if (ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = c.d < 1 ? 0 : .8 * ((c.x - me.x) * Math.cos(me.yaw) - (c.z - me.z) * Math.sin(me.yaw)) / c.d; tail.connect(p); tail = p; }
    src.connect(g); tail.connect(this.fx); this.live++; src.onended = () => { this.live--; tail.disconnect(); };
    src.start(0, slots[i][0], slots[i][1] + .02);
    this.played.push(kind); if (this.played.length > 30) this.played.shift();
  }
}
