// Time of day up top. It passes slowly while you are out of doors (two minutes of play to the hour), or Settings holds it at day or night.
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export class Clock {
  constructor(store) { this.store = store; store.hour ??= 10; store.time ||= 'run'; }
  tick(dt) { if (this.store.time === 'run') this.store.hour = (this.store.hour + dt / 120) % 24; }
  get hour() { return this.store.time === 'day' ? 13 : this.store.time === 'night' ? .5 : this.store.hour; }
  get day() { const h = this.hour; return smooth(5.2, 7.2, h) * (1 - smooth(17.6, 19.6, h)); } // 0 night, 1 full day
  get dusk() { const h = this.hour, b = (c) => Math.exp(-(((h - c) / .8) ** 2)); return Math.min(1, b(6.2) + b(18.6)); }
  get night() { return this.day < .5; }
  get covered() { const h = this.hour; return h >= 23 || h < 6; } // Kronos covers the pebbles in the common room
  get text() { const h = Math.floor(this.hour), m = Math.floor((this.hour - h) * 6) * 10; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; }
}
