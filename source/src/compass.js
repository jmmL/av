// The strip across the top of the screen: which way you face, and what lies round about.
const CARD = [['N', 0], ['NE', 45], ['E', 90], ['SE', 135], ['S', 180], ['SW', 225], ['W', 270], ['NW', 315]];
const SPAN = 180; // degrees across the strip
const COL = { place: '#ffd27a', up: '#f4e2b8', down: '#f4e2b8', level: '#f4e2b8', secret: '#d79bf0' };
const turn = (a) => ((a % 360) + 540) % 360 - 180;
export class Compass {
  constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.list = []; this.key = ''; this.label = ''; this.shown = []; }
  set(list) { this.list = list; this.key = ''; }
  // yaw as the walker has it (0 faces north, which is -z; turning right makes it smaller)
  draw(x, z, yaw) {
    const W = this.cv.clientWidth, H = this.cv.clientHeight; if (!W) return;
    const head = ((-yaw * 180 / Math.PI) % 360 + 360) % 360, k = Math.min(3, devicePixelRatio || 1), key = `${head.toFixed(1)},${x.toFixed(0)},${z.toFixed(0)},${W},${k}`;
    if (key === this.key) return; this.key = key; this.head = head;
    if (this.cv.width !== Math.round(W * k)) { this.cv.width = Math.round(W * k); this.cv.height = Math.round(H * k); }
    const g = this.g, px = W / SPAN, mid = W / 2, at = (a) => mid + a * px;
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(17,13,10,.72)'; g.beginPath(); g.roundRect(0, 0, W, 26, 13); g.fill(); g.strokeStyle = 'rgba(160,128,84,.7)'; g.lineWidth = 1; g.stroke();
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const fade = (X) => Math.max(0, Math.min(1, (Math.min(X, W - X) - 4) / 26));
    for (let b = 0; b < 360; b += 15) { const a = turn(b - head); if (Math.abs(a) > SPAN / 2) continue; const X = at(a); g.globalAlpha = fade(X) * .5; if (b % 45) { g.fillStyle = '#eadfc6'; g.fillRect(X - .5, 10, 1, 6); } }
    for (const [n, b] of CARD) { const a = turn(b - head); if (Math.abs(a) > SPAN / 2) continue; const X = at(a); g.globalAlpha = fade(X) * (n.length > 1 ? .55 : 1); g.font = n.length > 1 ? '600 10px system-ui,sans-serif' : '700 15px Georgia,serif'; g.fillStyle = n === 'N' ? '#ff8a5c' : '#eadfc6'; g.fillText(n, X, 13.5); }
    const near = [];
    for (const p of this.list) { const d = Math.hypot(p.x - x, p.z - z), a = turn(Math.atan2(p.x - x, z - p.z) * 180 / Math.PI - head); if (Math.abs(a) <= SPAN / 2 && d > 3) near.push({ p, d, a }); }
    // where marks would pile up, a famous place wins over a stair, a stair over a secret door, and then the nearer one
    const rank = (q) => (q.p.type === 'place' ? 0 : q.p.type === 'secret' ? 2 : 1) * 1e5 + q.d, marks = [];
    for (const q of [...near].sort((a, b) => rank(a) - rank(b))) if (marks.every((m) => Math.abs(m.a - q.a) * px > 13)) marks.push(q);
    marks.sort((a, b) => b.d - a.d); this.shown = marks.map((q) => q.p);
    for (const { p, d, a } of marks) { const X = at(a), s = Math.max(.65, Math.min(1, 1.1 - d / 900)); g.globalAlpha = fade(X); icon(g, p.type, X, 13, 6.5 * s); }
    // a name for what is straight ahead
    const ahead = near.filter((q) => Math.abs(q.a) < 11).sort((a, b) => Math.abs(a.a) + a.d / 60 - Math.abs(b.a) - b.d / 60)[0];
    g.globalAlpha = 1; g.fillStyle = '#e0913c'; g.beginPath(); g.moveTo(mid - 4, 0); g.lineTo(mid + 4, 0); g.lineTo(mid, 5); g.fill();
    this.label = ahead ? `${ahead.p.name}, ${Math.max(5, Math.round(ahead.d / 5) * 5)} ft` : '';
    if (this.label) { g.font = '600 13px Georgia,serif'; g.lineWidth = 3; g.strokeStyle = 'rgba(10,8,7,.9)'; g.fillStyle = '#fff0cc'; g.strokeText(this.label, mid, 36, W - 8); g.fillText(this.label, mid, 36, W - 8); }
  }
}
function icon(g, type, x, y, r) {
  g.fillStyle = COL[type]; g.strokeStyle = 'rgba(10,8,7,.95)'; g.lineWidth = 2.5; g.beginPath();
  if (type === 'place') { g.moveTo(x, y - r - 2); g.lineTo(x + r, y); g.lineTo(x, y + r + 2); g.lineTo(x - r, y); }
  else if (type === 'up') { g.moveTo(x, y - r); g.lineTo(x + r, y + r * .8); g.lineTo(x - r, y + r * .8); }
  else if (type === 'down') { g.moveTo(x, y + r); g.lineTo(x + r, y - r * .8); g.lineTo(x - r, y - r * .8); }
  else g.arc(x, y, r * (type === 'secret' ? 1.1 : .75), 0, 7);
  g.closePath(); g.stroke(); g.fill();
  if (type === 'secret') { g.fillStyle = '#2a0c38'; g.font = `700 ${Math.round(r * 1.6)}px Georgia,serif`; g.fillText('S', x, y + .5); }
}
