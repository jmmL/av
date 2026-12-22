// Reads the figure codes written by hand from the room descriptions, and poses a body for them.
// head.tag.tag*count^scale@x  or  #creature.tag. Statues (figures.js) and paintings (murals.js) share the pose.
export const COLOUR = { red: '#a03426', white: '#ece4d2', blue: '#31609a', gold: '#d3a43a', golden: '#d3a43a', purple: '#6a3f86', orange: '#c56d28', yellow: '#d6b23c', black: '#2a252c', green: '#4d7a3e', brown: '#6a4a2e' };
export function parse(s) {
  let n = 1, scale = 1, at = null; s = s.replace(/@([\d.]+)/, (_, v) => (at = +v, '')).replace(/\^([\d.]*\d)/, (_, v) => (scale = +v, '')).replace(/\*(\d+)/, (_, v) => (n = +v, ''));
  const creature = s[0] === '#', [head, ...list] = (creature ? s.slice(1) : s).split('.'), tags = new Set(list);
  return { creature, head, tags, has: (...a) => a.some((t) => tags.has(t)), n, scale, at, colour: list.map((t) => COLOUR[t]).find(Boolean) };
}
export const garment = (f) => ['kilt', 'robe', 'gown', 'toga', 'armor', 'uniform', 'nude', 'rags', 'cloak', 'wrap', 'straps', 'apron', 'bust'].find((g) => f.tags.has(g)) || 'kilt';
// joints in feet for a body six feet tall: [forward, up, out from the middle]. a is the right side, b the left
export function pose(f) {
  const t = (x) => f.tags.has(x), P = { hip: 2.8, lean: 0, seat: null, lie: false };
  P.a = { knee: [0, 1.5, .34], foot: [-.12, .18, .36] }; P.b = { knee: [.22, 1.52, .34], foot: [.42, .18, .36] }; // left foot forward
  if (t('walk') || t('dance') || t('stab') || t('trample')) { P.a = { knee: [-.3, 1.5, .34], foot: [-.8, .22, .36] }; P.b = { knee: [.6, 1.55, .34], foot: [.85, .18, .36] }; }
  if (t('dance')) P.b = { knee: [.8, 2.5, .5], foot: [.6, 1.35, .45] };
  if (t('trample')) P.b = { knee: [1, 2.2, .36], foot: [1.15, .85, .36] };
  if (t('crouch')) { P.hip = 1.75; P.lean = .25; P.a = { knee: [.9, 1.5, .55], foot: [.15, .18, .55] }; P.b = { knee: [1, 1.5, .55], foot: [.35, .18, .55] }; }
  if (t('kneel') || t('bow')) { P.hip = 1.7; P.a = { knee: [.05, .25, .36], foot: [-1.3, .2, .36] }; P.b = { knee: [1.15, 1.6, .36], foot: [1.1, .18, .36] }; if (t('bow')) P.lean = .9; }
  if (t('throne') || t('sit')) { P.hip = 1.95; P.seat = 'chair'; P.a = { knee: [1.35, 1.95, .36], foot: [1.4, .18, .38] }; P.b = { knee: [1.35, 1.95, .36], foot: [1.4, .18, .38] }; }
  if (t('sit') && t('book')) { P.hip = .55; P.seat = 'cross'; P.a = { knee: [.75, .4, 1.25], foot: [1.05, .22, -.25] }; P.b = { knee: [.75, .4, 1.25], foot: [.85, .22, -.35] }; }
  if (t('brood')) P.lean = .55;
  const S = P.hip + 1.72, arm = (e, h) => ({ elbow: [e[0] + P.lean, S + e[1] - (P.lean > .7 ? .25 : 0), e[2]], hand: [h[0] + P.lean, S + h[1] - (P.lean > .7 ? .4 : 0), h[2]] });
  const down = arm([0, -.95, .9], [.06, -1.85, .92]), lap = arm([.2, -.95, .86], [1.1, -1.5, .45]), fwd = arm([.85, -.2, .74], [1.75, -.15, .66]), up = arm([.15, .5, 1.15], [.25, 1.55, 1]), offer = arm([.5, -.85, .76], [1.4, -.65, .34]);
  P.A = P.seat ? lap : down; P.B = P.seat ? lap : down;
  if (t('offer') || t('carry')) P.A = P.B = offer;
  if (t('point') || t('wand')) P.A = fwd;
  if (t('arms')) P.A = P.B = down;
  if (t('raise') || t('applaud') && 0) { P.A = P.B = up; }
  if (t('sing')) P.A = P.B = arm([.45, -.55, 1.1], [1.1, .15, 1.2]);
  if (t('book') && !t('write')) { if (P.seat) P.A = P.B = arm([.4, -1.15, .82], [1.05, -1.35, .34]); else P.B = arm([.35, -.85, .84], [1.05, -.55, .3]); }
  if (t('write')) { P.B = arm([.35, -1, .84], [1.05, -1.05, .28]); P.A = arm([.55, -.8, .84], [1.15, -.55, .12]); }
  if (f.has('spear', 'staff', 'was', 'glaive', 'trident') && !t('stab')) P.A = arm([.35, -.8, .98], [.75, -.55, 1]);
  if (t('hammer') && f.tags.size && !t('raise') && !t('point') && !t('dance') && !t('throne')) P.A = arm([.25, -.9, .95], [.85, -.8, .75]);
  if (f.has('sword', 'axe', 'club', 'hammer', 'pick', 'whip', 'torch', 'dagger', 'mace', 'lantern') && t('raise')) { P.A = arm([.3, .55, .95], [.55, 1.45, .7]); P.B = down; }
  if (t('stab')) { P.A = arm([.1, .45, .95], [.75, .95, .55]); P.B = arm([.7, -.5, .7], [1.4, -.5, .4]); }
  if (t('ankh') && !t('raise') && !t('offer') && !P.seat) P.B = arm([.1, -.95, .95], [.35, -1.7, 1]);
  if (t('shield')) P.B = arm([.45, -.85, .9], [.9, -.7, .55]);
  if (t('cross')) P.A = P.B = arm([.25, -.9, .82], [.55, -.45, -.3]);
  if (t('applaud')) P.A = P.B = arm([.45, -.7, .85], [.95, -.35, .07]);
  if (t('flail') && t('wrap')) { P.A = arm([.25, -.95, .8], [.55, -.4, -.25]); P.B = P.A; }
  if (t('stop')) P.A = arm([.65, -.55, .8], [1.05, .25, .75]);
  if (t('blow')) P.A = arm([.5, -.7, .8], [1.1, -.35, .4]);
  if (t('brood')) P.A = P.B = arm([.45, -1.35, .42], [.35, -.05, .12]);
  if (t('knees')) P.A = P.B = arm([.3, -.95, .7], [1.15, -1.55, .42]);
  P.lie = t('fall') || t('dead') || t('fallen'); P.S = S; return P;
}
