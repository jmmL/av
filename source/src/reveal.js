// The moment of finding a great place: the first time only, the buttons fade, its name comes up and its music swells.
// And the photo mode, which clears the screen the same way and saves what you see.
import { PLACES } from './places.js';

const $ = (id) => document.getElementById(id);
const SHOW = 4.8; // seconds the screen stays clear

export class Reveal {
  constructor(store, save) { this.store = store; this.save = save; this.left = 0; this.acc = 0; this.timer = 0; this.began = 0; this.shown = null;
    // a tap brings everything straight back, after a moment so that the tap that brought you here does not count
    addEventListener('pointerdown', () => { if (this.left && performance.now() - this.began > 1000) this.end(); }, { capture: true, passive: true });
  }
  // which famous place the walker has just come upon, if it is one not seen before
  due(L, me, room) {
    const seen = this.store.revealed ||= [], id = room >= 0 ? L.rooms[room].id : '';
    return PLACES.find((p) => p.k === L.key && !seen.includes(p.n) && (p.r ? p.r.includes(id) : Math.hypot(me.x - p.see[0], me.z - p.see[1]) < p.see[2] && Math.abs(me.y - p.at[1]) < 60));
  }
  tick(dt, L, me, room, sound, sub) {
    if (this.left > 0) return;
    if ((this.acc += dt) < .3) return; this.acc = 0;
    const b = document.body.classList; if (b.contains('panel') || b.contains('photo') || !$('help').hidden || !$('load').hidden) return; // wait until the screen is the player's
    const p = this.due(L, me, room); if (!p) return;
    this.store.revealed.push(p.n); this.save(); this.shown = p.n; this.left = SHOW; this.began = performance.now(); this.timer = setTimeout(() => this.end(), SHOW * 1000); // by the clock, so a slow or stopped frame loop cannot hold the buttons away
    $('rvA').textContent = p.n; $('rvB').textContent = sub; $('reveal').hidden = false; b.add('reveal'); $('card').classList.remove('open');
    sound.swell(L, room);
  }
  end() { clearTimeout(this.timer); this.left = 0; document.body.classList.remove('reveal'); $('reveal').hidden = true; }
}

// Photo mode. The picture is read back in the same turn it is drawn, so no copy of the screen has to be kept all the time.
export function photos(app, toast) {
  const set = (on) => { document.body.classList.toggle('photo', on); $('photo').hidden = !on; };
  const shoot = () => {
    app.render(0);
    const bin = atob($('view').toDataURL('image/jpeg', .92).split(',')[1]), bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0)), name = `arden-vul-${Date.now()}.jpg`, file = new File([bytes], name, { type: 'image/jpeg' });
    const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 10000); toast('Picture saved.'); };
    // a phone offers its own sheet, with Save Image in it; elsewhere the file is downloaded
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) navigator.share({ files: [file] }).catch((e) => { if (e.name !== 'AbortError') download(); }); else download();
  };
  $('photoSave').onclick = shoot; $('photoDone').onclick = () => set(false);
  return { open: () => { app.closeMenus(); if (app.mode === 'walk' && !app.climbing) set(true); }, close: () => set(false) };
}
