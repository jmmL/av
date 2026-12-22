// The light worked out beforehand (src/bake.py): one picture per map piece, seen from above, of what every fixed lamp throws with its shadows.
// Every surface reads it, shades itself by the side the light comes from, and darkens in corners and under furniture.
import * as THREE from 'three';
const blank = (d, type = THREE.UnsignedByteType) => { const t = new THREE.DataTexture(d, 1, 1, THREE.RGBAFormat, type); t.needsUpdate = true; return t; };
export const U = { uLm: { value: blank(new Uint8Array([0, 0, 0, 255])) }, uInfo: { value: blank(new Uint16Array(4), THREE.HalfFloatType) }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) }, uCell: { value: new THREE.Vector2(1, 1) }, uBake: { value: 0 }, uAo: { value: 0 }, uLamp: { value: new THREE.Vector3() }, uLampK: { value: 0 }, uTime: { value: 0 }, uRelief: { value: 1 },
  // thrown torches: where each is and how bright, and the shut doors near them (end to end, x z x z)
  uTorch: { value: [0, 1, 2].map(() => new THREE.Vector4()) }, uShut: { value: [0, 1, 2, 3].map(() => new THREE.Vector4()) } };
const GROUND = { column: 1.1, statue: 1.7, altar: 2.6, sarcophagus: 2.5, throne: 1.9, table: 2, bookcase: 1.6, cabinet: 1.4, machine: 2, tank: 1.8, forge: 2.2, brazier: .8, pedestal: 1.1, basin: 1.5, barrel: 1, crate: 1.4, well: 2.6, fountain: 3.6, obelisk: 1.6, cauldron: 1.3, chest: 1.3, bed: 2, tree: 1.2, rubble: 1.4 };
// one piece of a level: colour of the light with the distance to the nearest wall, and a coarser picture of floor, lamp height and ceiling
function make(L, p) {
  const J = L.J; let W, H, T, rgb = null; if (p.lm) { const [b, w, h, t] = p.lm; W = w; H = h; T = t; rgb = L.blob(Uint8Array, b); } else { T = Math.max(1, Math.ceil(Math.sqrt(p.w * p.h * p.cell * p.cell / 1.6e6))); W = Math.floor(p.w * p.cell / T) + 1; H = Math.floor(p.h * p.cell / T) + 1; }
  const N = W * H, d = new Uint8Array(N * 4), f = T / p.cell, D = new Float32Array(N);
  if (rgb) for (let c = 0; c < 3; c++) for (let j = 0, i = 0; j < H; j++) { let v = 0; for (let x = 0; x < W; x++, i++) { v = v + rgb[c * N + i] & 255; d[i * 4 + c] = v; } }
  for (let j = 0, i = 0; j < H; j++) { const y = Math.min(p.h - 1, Math.floor((j + .5) * f)) * p.w; for (let x = 0; x < W; x++, i++) D[i] = p.reg[y + Math.min(p.w - 1, Math.floor((x + .5) * f))] ? 99 : -.35; }
  for (const q of J.props) { const r = GROUND[q.t]; if (!r) continue; const R = (q.t === 'column' ? (q.s || 1) : r * (q.s || 1)), cx = (q.x - p.x) / T - .5, cz = (q.z - p.z) / T - .5, k = Math.ceil(R / T); if (cx < 0 || cz < 0 || cx >= W || cz >= H) continue; const o = L.at(p, q.x, q.z); if (!o || Math.abs(o.h - q.y) > 2) continue; for (let b = -k; b <= k; b++) for (let a = -k; a <= k; a++) { const X = Math.round(cx) + a, Y = Math.round(cz) + b; if (X >= 0 && Y >= 0 && X < W && Y < H) { const e = Math.hypot(X - cx, Y - cz) * T - R; if (e < 0) D[Y * W + X] = Math.min(D[Y * W + X], .55); } } }
  const s2 = Math.SQRT2; for (let j = 0, i = 0; j < H; j++) for (let x = 0; x < W; x++, i++) { let v = D[i]; if (x && D[i - 1] + 1 < v) v = D[i - 1] + 1; if (j) { if (D[i - W] + 1 < v) v = D[i - W] + 1; if (x && D[i - W - 1] + s2 < v) v = D[i - W - 1] + s2; if (x < W - 1 && D[i - W + 1] + s2 < v) v = D[i - W + 1] + s2; } D[i] = v; }
  for (let i = N - 1, j = H - 1; j >= 0; j--) for (let x = W - 1; x >= 0; x--, i--) { let v = D[i]; if (x < W - 1 && D[i + 1] + 1 < v) v = D[i + 1] + 1; if (j < H - 1) { if (D[i + W] + 1 < v) v = D[i + W] + 1; if (x < W - 1 && D[i + W + 1] + s2 < v) v = D[i + W + 1] + s2; if (x && D[i + W - 1] + s2 < v) v = D[i + W - 1] + s2; } D[i] = v; d[i * 4 + 3] = Math.max(0, Math.min(255, v * T * 42)); }
  const lm = new THREE.DataTexture(d, W, H); lm.magFilter = lm.minFilter = THREE.LinearFilter; lm.needsUpdate = true;
  const G = 2 * T, w = Math.ceil(W / 2), h = Math.ceil(H / 2), g = new Uint16Array(w * h * 4), hf = THREE.DataUtils.toHalfFloat, o = {}, lh = p.lh && L.blob(Uint8Array, p.lh[0]), A = new Float32Array(w * h * 3).fill(NaN);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let q = null; for (const [a, b] of [[.5, .5], [.25, .25], [.75, .75], [.25, .75], [.75, .25]]) if (q = L.at(p, p.x + (i + a) * G, p.z + (j + b) * G, o)) break; if (q) { const k = (j * w + i) * 3; A[k] = q.h; A[k + 1] = lh ? lh[Math.min(p.lh[2] - 1, j >> 1) * p.lh[1] + Math.min(p.lh[1] - 1, i >> 1)] : 6; A[k + 2] = q.h + q.reg[1]; } }
  for (let r = 0; r < 2; r++) { const B = A.slice(); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = (j * w + i) * 3; if (A[k] === A[k]) continue; for (const e of [i && k - 3, i < w - 1 && k + 3, j && k - w * 3, j < h - 1 && k + w * 3]) if (e && A[e] === A[e]) { B[k] = A[e]; B[k + 1] = A[e + 1]; B[k + 2] = A[e + 2]; break; } } A.set(B); }
  for (let i = 0; i < w * h; i++) for (let c = 0; c < 3; c++) g[i * 4 + c] = hf(A[i * 3 + c] || 0);
  const info = new THREE.DataTexture(g, w, h, THREE.RGBAFormat, THREE.HalfFloatType); info.magFilter = info.minFilter = THREE.LinearFilter; info.needsUpdate = true;
  return { lm, info, rect: new THREE.Vector4(p.x, p.z, W * T, H * T), T, w: G * w, h: G * h };
}
let have = [];
export function useLight(L, p) { // called whenever the walker may have come to another piece
  if (!p) return; let e = have.find((q) => q.p === p); if (!e) { e = { p, ...make(L, p) }; have.push(e); if (have.length > 2) { const o = have.shift(); o.lm.dispose(); o.info.dispose(); } }
  U.uLm.value = e.lm; U.uInfo.value = e.info; U.uRect.value.copy(e.rect); U.uCell.value.set(e.w / e.rect.z, e.h / e.rect.w); return e;
}
export function dropLight() { for (const o of have) { o.lm.dispose(); o.info.dispose(); } have = []; }
const HEAD = `
uniform sampler2D uLm, uInfo; uniform vec4 uRect; uniform vec2 uCell; uniform float uBake, uAo, uLampK, uTime, uRelief; uniform vec3 uLamp; varying vec3 vWp;
float gPolish = 0.;
uniform vec4 uTorch[3], uShut[4];
// does the light of a torch reach here? walk toward it across the map's distance to walls, so that walls throw shadows
float torchSees(vec2 a, vec2 b) {
  vec2 d = b - a; float len = length(d); if (len < 1.5) return 1.;
  for (int i = 0; i < 4; i++) { vec4 s = uShut[i]; if (s == vec4(0.)) break; vec2 e = s.zw - s.xy, f = s.xy - a; float den = d.x * e.y - d.y * e.x; if (abs(den) < 1e-4) continue; float t = (f.x * e.y - f.y * e.x) / den, u = (f.x * d.y - f.y * d.x) / den; if (t > 0. && t < 1. && u >= 0. && u <= 1.) return 0.; }
  d /= len; float t = .7;
  for (int i = 0; i < 24; i++) { if (t >= len - 1.) return 1.; vec2 q = (a + d * t - uRect.xy) / uRect.zw; if (min(q.x, q.y) < 0. || max(q.x, q.y) > 1.) return 1.; float w = texture2D(uLm, q).a * 6.07; if (w < .2) return 0.; t += max(w, .8); }
  return 1.;
}
vec3 torchLight(vec3 n) {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 3; i++) {
    vec4 T = uTorch[i]; if (T.w <= 0.) continue; vec3 v = T.xyz - vWp; float d = length(v); if (d > 45.) continue;
    float nl = max(dot(n, v / max(d, .1)) * .75 + .25, 0.); float win = 1. - pow(d / 45., 4.); if (nl <= 0.) continue;
    sum += vec3(1., .6, .28) * T.w * nl * win * win / max(1.5, pow(d, 1.05)) * torchSees(vWp.xz + n.xz * 1.1, T.xz);
  }
  return sum;
}
vec3 bakedLight(vec3 n, vec3 v, float polish, out float ao, out vec3 spec) {
  vec2 q = (vWp.xz + n.xz * 1. - uRect.xy) / uRect.zw; ao = 1.; spec = vec3(0.); if (min(q.x, q.y) < 0. || max(q.x, q.y) > 1.) return vec3(0.);
  vec4 a = texture2D(uLm, q), inf = texture2D(uInfo, q / uCell); vec3 l = a.rgb * a.rgb * 4.; float wall = texture2D(uLm, (vWp.xz + n.xz * 2. - uRect.xy) / uRect.zw).a * 6.07; float h = vWp.y - inf.r, top = inf.b - vWp.y;
  float up = abs(n.y), side = 1. - up; ao = mix(1., .42 + .58 * smoothstep(-.3, 2.1, wall), uAo); ao *= mix(1., (.55 + .45 * smoothstep(-.1, 1.8, h)) * (.62 + .38 * smoothstep(-.2, 2.2, top)), uAo * side);
  vec2 e = vec2(1.6) / uRect.zw; const vec3 K = vec3(.35, .5, .15); float gx = dot(sqrt(texture2D(uLm, q + vec2(e.x, 0.)).rgb) - sqrt(texture2D(uLm, q - vec2(e.x, 0.)).rgb), K), gz = dot(sqrt(texture2D(uLm, q + vec2(0., e.y)).rgb) - sqrt(texture2D(uLm, q - vec2(0., e.y)).rgb), K), m = sqrt(dot(a.rgb, K)) + .02;
  float dy = inf.g - h; vec2 g = vec2(gx, gz) / m; g *= 14.; g /= max(1., length(g) * .8); vec3 dir = normalize(vec3(g.x, clamp(dy * .13, -1.1, 1.1) + .02, g.y)); float nl = dot(n, dir), w = clamp(nl * .6 + .4, 0., 1.);
  float fall = 1. / (1. + pow(max(0., -dy) / (6. + inf.g * .5), 2.)); fall *= 1. + .35 * exp(-dy * dy / 30.) * side; vec3 li = l * (.34 + .95 * w * w) * fall; vec3 hv = normalize(dir + v); spec = l * fall * polish * polish * (pow(max(dot(n, hv), 0.), 60.) * 3. + pow(1. - max(dot(n, v), 0.), 4.) * .5);
  vec3 lp = uLamp - vWp; float ld = length(lp); hv = normalize(lp / ld + v); spec += vec3(1., .78, .5) * uLampK * smoothstep(60., 36., ld) * polish * polish * pow(max(dot(n, hv), 0.), 70.) / (1. + ld * ld * .012);
  return li;
}`;
// teach a material to use it
export function lit(m, key, extra) {
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    before?.call(m, s, r); Object.assign(s.uniforms, U); extra?.(s);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 w_ = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nw_ = instanceMatrix * w_;\n#endif\nvWp = (modelMatrix * w_).xyz; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>${HEAD}`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float ao; vec3 sp; vec3 wn = inverseTransformDirection(normal, viewMatrix), wv = normalize(cameraPosition - vWp); vec3 b = bakedLight(wn, wv, gPolish, ao, sp); reflectedLight.indirectDiffuse *= ao; reflectedLight.directDiffuse *= mix(1., ao, .55); reflectedLight.directDiffuse += (b * ao * diffuseColor.rgb + sp * ao * (.35 + .65 * diffuseColor.rgb)) * uBake; reflectedLight.directDiffuse += torchLight(wn) * diffuseColor.rgb * mix(1., ao, .6) * .32; }`);
  };
  m.customProgramCacheKey = () => 'av-lit-' + key; return m;
}
