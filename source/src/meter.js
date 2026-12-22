// A small readout for checking how smoothly a device runs: Settings > Show frame rate. Tap it to start the count again.
export class Meter {
  constructor(el, info) { this.el = el; this.info = info; this.on = false; this.reset(); el.onclick = () => this.reset(); }
  show(on) { this.on = on; this.el.hidden = !on; this.reset(); }
  reset() { this.t = 0; this.n = 0; this.max = 0; this.cpu = 0; this.worst = 0; this.slow = 0; this.skip = 2; this.el.textContent = 'Measuring…'; }
  // ms: since the last frame; cpu: time spent making this one
  tick(ms, cpu, quality) {
    if (!this.on) return; if (this.skip > 0 || ms > 1000) { this.skip--; return; } // ignore loading and switching away
    this.t += ms; this.n++; this.cpu += cpu; this.max = Math.max(this.max, ms); this.worst = Math.max(this.worst, ms); if (ms > 50) this.slow++;
    if (this.t < 1000) return; const r = this.info.render;
    this.el.textContent = `${Math.round(this.n / this.t * 1000)} fps · this second: worst ${Math.round(this.max)} ms\nsince reset: worst ${Math.round(this.worst)} ms, ${this.slow} stutter${this.slow === 1 ? '' : 's'}\nwork ${(this.cpu / this.n).toFixed(1)} ms · ${quality} · ${Math.round(r.triangles / 1000)}k triangles`;
    this.t = 0; this.n = 0; this.max = 0; this.cpu = 0;
  }
}
