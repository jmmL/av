// Keeps every model that has been built and builds the missing ones, nearest first: in a worker where there is one,
// otherwise a few milliseconds a frame. Models are kept from level to level until there are too many.
import * as THREE from 'three';
import { build } from './build.js';
export class Builder {
  constructor(keep) { // keep: how many corners of unused models to hold on to
    this.keep = keep; this.cache = new Map(); this.queue = new Map(); this.busy = new Map(); this.bad = new Set(); this.verts = 0; this.round = 0; this.sync = false; this.ids = 0; this.workers = [];
    const many = (navigator.hardwareConcurrency || 4) >= 6 ? 2 : 1;
    if (!window.FILES && window.Worker) try { for (let i = 0; i < many; i++) { const w = new Worker(new URL('worker.js', document.baseURI), { type: 'module' }); w.load = 0; w.onmessage = (e) => this.done(e.data); w.onerror = (e) => { console.warn('model worker unavailable', e.message || ''); this.fall(); }; this.workers.push(w); } } catch (e) { console.warn(e); }
  }
  fall() { for (const w of this.workers) w.terminate(); this.workers = []; this.recall(); }
  recall() { for (const q of this.busy.values()) { if (q.w) q.w.load--; this.queue.set(q.key, q); } this.busy.clear(); }
  get(key) { const e = this.cache.get(key); if (!e) return null; e.round = this.round; return e.geo; }
  want(key, job, d) {
    if (this.cache.has(key) || this.bad.has(key)) return;
    const q = this.queue.get(key); if (q) { if (d < q.d) q.d = d; return; }
    for (const b of this.busy.values()) if (b.key === key) return;
    this.queue.set(key, { key, job: job(), d });
  }
  put(key, geo) { geo.computeBoundingSphere(); const n = geo.attributes.position.count; this.cache.set(key, { geo, n, round: this.round }); this.verts += n; }
  take() { let best = null; for (const q of this.queue.values()) if (!best || q.d < best.d) best = q; if (best) this.queue.delete(best.key); return best; }
  make(q) { try { this.put(q.key, build(q.job)); } catch (e) { console.error(e); this.bad.add(q.key); } }
  pump(ms = 6) {
    if (this.sync) { this.recall(); for (let q; (q = this.take());) this.make(q); return; }
    if (this.workers.length) { for (let n = 0; n < 3; n++) for (const w of this.workers) { if (w.load > n) continue; const q = this.take(); if (!q) return; const id = ++this.ids; q.w = w; w.load++; this.busy.set(id, q); w.postMessage({ id, job: q.job }); } return; } // a few in hand each, so nearer things can still go first
    const t = performance.now(); for (let q; (q = this.take());) { this.make(q); if (performance.now() - t > ms) break; }
  }
  done(m) {
    const q = this.busy.get(m.id); if (!q) return; this.busy.delete(m.id); q.w.load--;
    if (m.err) { console.error(m.err); this.bad.add(q.key); } else { const g = new THREE.BufferGeometry(); for (const [n, [a, size]] of Object.entries(m.a)) g.setAttribute(n, new THREE.BufferAttribute(a, size)); for (const p of m.g) g.addGroup(p.start, p.count, p.materialIndex); this.put(q.key, g); }
    this.pump();
  }
  // how much is still to come within d feet
  waiting(d) { let n = 0; for (const q of this.queue.values()) if (q.d < d) n++; for (const q of this.busy.values()) if (q.d < d) n++; return n; }
  drop() { this.queue.clear(); } // leaving a level: what was still waiting is not needed
  trim() { // called when nothing is being drawn from the cache
    this.round++; if (this.verts <= this.keep) return;
    for (const [k, e] of [...this.cache].sort((a, b) => a[1].round - b[1].round)) { e.geo.dispose(); this.cache.delete(k); this.verts -= e.n; if (this.verts <= this.keep) break; }
  }
}
