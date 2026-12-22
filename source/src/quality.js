// How much work to ask of the device. Auto starts in the middle on a touch screen and follows the frame rate.
// Phones cap the frame rate (60, or 30 in low power mode), so a step down that buys no time is taken back.
export const LEVELS = {
  high: { pr: 2, far: 1.3, see: 1, relief: 1, mural: 1.25, aniso: 8 },
  medium: { pr: 1.6, far: 1, see: 1, relief: 1, mural: 1, aniso: 4 },
  low: { pr: 1.15, far: .7, see: .75, relief: 0, mural: .6, aniso: 1 },
};
const ORDER = ['low', 'medium', 'high'];
export class Quality {
  constructor(mode, coarse, onChange) { this.onChange = onChange; this.coarse = coarse; this.set(mode || 'auto'); }
  set(mode) {
    this.mode = LEVELS[mode] || mode === 'auto' ? mode : 'auto'; this.name = this.mode === 'auto' ? this.coarse ? 'medium' : 'high' : this.mode;
    this.ceiling = 2; this.capped = false; this.before = null; this.good = 0; this.rest(); this.onChange(LEVELS[this.name]);
  }
  rest(s = 2) { this.wait = s; this.t = 0; this.n = 0; } // ignore the hitches that follow a level load or a change
  tick(dt) { // dt: seconds since the last frame
    if (this.mode !== 'auto' || this.capped || dt <= 0 || dt > .25) return;
    if (this.wait > 0) { this.wait -= dt; return; }
    this.t += dt; this.n++; if (this.t < 3) return;
    const ms = this.t / this.n * 1000, i = ORDER.indexOf(this.name); this.t = 0; this.n = 0;
    if (this.before) { const was = this.before; this.before = null; if (ms > was.ms * .92 && ms > 30) { this.capped = true; return this.step(was.i); } } // the frame rate is fixed by the device, not by us
    if (ms > 22 && i > 0) { this.ceiling = i - 1; this.before = { ms, i }; this.good = 0; this.step(i - 1); }
    else if (ms < 17.6 && i < this.ceiling) { if (++this.good >= 4) { this.good = 0; this.step(i + 1); } }
    else this.good = 0;
  }
  step(i) { this.name = ORDER[i]; this.rest(1); this.onChange(LEVELS[this.name]); }
}
