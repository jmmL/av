// Open country: the sky over every outdoor level, and the sight that greets an arrival in the valley (cliff, falls, colossi, trees).
// Daylight only. The sun's shadows were worked out beforehand (src/valley.py); nothing here is a lamp in the game's sense.
import * as THREE from 'three';
import { U } from './light.js';

export const HORIZON = new THREE.Color('#a9a6ad'); // replaced by what the sky picture shows at its edge
export const SUN = new THREE.Vector3(-.70, .44, .56).normalize();
const loader = new THREE.TextureLoader(), cache = {};
const tex = (name, srgb = true, onload) => cache[name] ||= (() => { const t = loader.load(window.FILES ? `data:image/jpeg;base64,${window.FILES[`tex/${name}.jpg`]}` : `tex/${name}.jpg`, onload); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; })();

// shared by everything seen out here
const V = { uTime: { value: 0 }, uHaze: { value: 1 }, uFog: { value: HORIZON }, uSun: { value: SUN }, uFalls: { value: new THREE.Vector3(1e9, 0, 0) },
  uDay: { value: 1 }, uDusk: { value: 0 }, uSunC: { value: new THREE.Color() }, uAmbK: { value: new THREE.Color() }, uTint: { value: new THREE.Color() }, uLamp: { value: new THREE.Vector3() }, uLampK: { value: 0 }, uLate: { value: 0 }, uPool: { value: new THREE.Vector4(1e9, 0, 1, 0) }, uTorch: U.uTorch };

// ---------- day and night ----------
const noon = HORIZON.clone(), NIGHT = new THREE.Color().setRGB(.012, .018, .038, THREE.LinearSRGBColorSpace), DUSK = new THREE.Color().setRGB(.55, .25, .12, THREE.LinearSRGBColorSpace);
const SUNNY = new THREE.Color().setRGB(2.9, 2.44, 1.83, THREE.LinearSRGBColorSpace), LOW = new THREE.Color().setRGB(2.4, 1.1, .45, THREE.LinearSRGBColorSpace), MOON = new THREE.Color().setRGB(.09, .12, .2, THREE.LinearSRGBColorSpace);
export function daylight(day, dusk) {
  V.uDay.value = day; V.uDusk.value = dusk;
  V.uSunC.value.copy(MOON).lerp(SUNNY, day).lerp(LOW, dusk * .7);
  V.uAmbK.value.setRGB(.11 + .94 * day, .13 + .92 * day, .2 + .85 * day, THREE.LinearSRGBColorSpace);
  V.uTint.value.setRGB(.07 + .93 * day, .09 + .91 * day, .14 + .86 * day, THREE.LinearSRGBColorSpace);
  HORIZON.copy(NIGHT).lerp(noon, day).lerp(DUSK, dusk * .6);
}
// the lantern, for the valley, whose ground and rock have their own shading
export function lantern(pos, k) { V.uLamp.value.copy(pos); V.uLampK.value = k; }
daylight(1, 0);

// ---------- the sky ----------
let dome = null;
export function sky() {
  if (dome) return dome;
  const map = tex('sky', false, (t) => { // take the colour of the haze from the picture's own horizon
    const c = document.createElement('canvas'); c.width = 64; c.height = 8; const g = c.getContext('2d'), img = t.image; g.drawImage(img, 0, img.height * .9, img.width, img.height * .08, 0, 0, 64, 8); const d = g.getImageData(0, 0, 64, 8).data; let r = 0, gg = 0, b = 0, n = d.length / 4; for (let i = 0; i < d.length; i += 4) { r += d[i]; gg += d[i + 1]; b += d[i + 2]; } noon.setRGB(r / n / 255, gg / n / 255, b / n / 255, THREE.LinearSRGBColorSpace); daylight(V.uDay.value, V.uDusk.value);
  });
  map.wrapT = THREE.ClampToEdgeWrapping;
  dome = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, depthTest: false, uniforms: { map: { value: map }, uFog: V.uFog, uTime: V.uTime, uDay: V.uDay, uDusk: V.uDusk },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * viewMatrix * vec4(position * 500. + cameraPosition, 1.); gl_Position = p; }',
    fragmentShader: `uniform sampler2D map; uniform vec3 uFog; uniform float uTime, uDay, uDusk; varying vec3 vD;
void main(){ vec3 d = normalize(vD); float u = fract(atan(d.z, d.x) / 6.2831853 + uTime * .00012), e = asin(clamp(d.y, -1., 1.)) / 1.5707963;
  vec3 c = texture2D(map, vec2(u, clamp(e, .005, .995))).rgb;
  // after dark: the same clouds, very faint, and stars
  vec3 q = d * 170., i = floor(q); float h = fract(sin(dot(i, vec3(127.1, 311.7, 74.7))) * 43758.5453), star = step(.985, h) * smoothstep(.45, .1, length(fract(q) - .5)) * (.35 + .65 * fract(h * 91.)) * smoothstep(.02, .2, d.y);
  vec3 night = mix(vec3(.010, .015, .032), vec3(.003, .005, .016), smoothstep(0., .7, d.y)) + c * c * .02 + vec3(star);
  c = mix(night, c, uDay); c = mix(c, c * vec3(1.5, .85, .6), uDusk * smoothstep(.6, 0., d.y));
  gl_FragColor = vec4(mix(uFog, c, smoothstep(-.005, .11, e)), 1.); }` }));
  dome.frustumCulled = false; dome.renderOrder = -10; return dome;
}
export function tickSky(t, haze) { V.uTime.value = t; V.uHaze.value = haze; }

// ---------- the look of things out of doors ----------
const HEAD = `uniform vec3 uFog, uSun, uFalls, uSunC, uAmbK, uTint, uLamp; uniform float uTime, uHaze, uDay, uLampK, uLate; uniform vec4 uPool, uTorch[3]; varying vec3 vW, vN, vC, vL;`;
const VERT = `${HEAD}
attribute vec3 lit; attribute vec3 tint;
void main(){
  vec4 p = vec4(position, 1.); vec3 n = normal;
#ifdef USE_INSTANCING
  p = instanceMatrix * p; n = mat3(instanceMatrix) * n;
#endif
  vec4 w = modelMatrix * p; vW = w.xyz; vN = normalize(mat3(modelMatrix) * n); vC = tint; vL = lit; gl_Position = projectionMatrix * viewMatrix * w;
}`;
// light, then haze: the haze is mixed after tone mapping so that far things melt into exactly the colour of the sky's edge
const LIGHT = `
  float sun = max(dot(n, uSun), 0.) * vL.x; vec3 amb = mix(vec3(.30, .24, .17), vec3(.46, .55, .76), n.y * .5 + .5) * vL.y;
  vec3 lp = uLamp - vW; float ld = length(lp), lamp = uLampK * smoothstep(60., 30., ld) * (.3 + .7 * max(dot(n, lp / max(ld, .1)), 0.)) * 3.2 / (1. + ld * ld * .006);
  vec3 torch = vec3(0.); for (int i = 0; i < 3; i++) { vec4 T = uTorch[i]; if (T.w <= 0.) continue; vec3 v = T.xyz - vW; float d = length(v), win = max(0., 1. - pow(d / 45., 4.)); torch += vec3(1., .6, .28) * T.w * win * win * max(dot(n, v / max(d, .1)), 0.) / max(1.5, d) * .1; }
  // the afternoon sun is low and warm; wet stone is darker and shines
  vec3 sunC = uSunC * mix(vec3(1.), vec3(1.18, .93, .68), uLate * uDay); float wet = vL.z; alb *= 1. - .30 * wet;
  vec3 eye = normalize(cameraPosition - vW); float glint = pow(max(dot(reflect(-eye, n), uSun), 0.), 18.) * vL.x, sheen = pow(1. - max(dot(n, eye), 0.), 3.);
  gl_FragColor = vec4(alb * (sunC * sun + amb * uAmbK + vec3(1., .66, .36) * lamp + torch) + wet * (sunC * glint * .16 + uFog * sheen * .10 * vL.y), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;
const HAZE = `
  float d = distance(vW, cameraPosition), h = 1. - exp(-d * .000075 * uHaze);
  vec3 q = (vW - uFalls) * vec3(1., 1.6, 1.); float mist = exp(-dot(q, q) / 150000.) * smoothstep(20., 700., d) * .55 * uHaze;
  float low = exp(-max(vW.y - uFalls.y, 0.) / 260.) * (1. - exp(-d / 5200.)) * .28 * uHaze;
  gl_FragColor.rgb = mix(gl_FragColor.rgb, linearToOutputTexel(vec4(uFog, 1.)).rgb, clamp(h + low, 0., .96));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(.82, .85, .88) * uTint, mist);`;
const FRAG = {
  // rock, seen from whichever side it faces, at two sizes so that it does not repeat
  rock: `uniform sampler2D map, nmap; uniform float mean, rep;
void main(){
  vec3 g = normalize(vN); if (!gl_FrontFacing) g = -g;
  vec3 k = pow(abs(g), vec3(4.)); k /= k.x + k.y + k.z;
  vec3 p = vW / rep, P = vW / (rep * 5.5);
  vec3 a = texture2D(map, p.zy).rgb * k.x + texture2D(map, p.xz).rgb * k.y + texture2D(map, p.xy).rgb * k.z;
  vec3 b = texture2D(map, P.zy + .37).rgb * k.x + texture2D(map, P.xz + .11).rgb * k.y + texture2D(map, P.xy + .63).rgb * k.z;
  vec3 tx = texture2D(nmap, p.zy).xyz * 2. - 1., ty = texture2D(nmap, p.xz).xyz * 2. - 1., tz = texture2D(nmap, p.xy).xyz * 2. - 1.;
  vec3 n = normalize(g + (vec3(0., tx.y, tx.x) * k.x + vec3(ty.x, 0., -ty.y) * k.y + vec3(tz.x, tz.y, 0.) * k.z) * .9);
  float la = dot(a, vec3(.21, .72, .07)) / mean, lb = dot(b, vec3(.21, .72, .07)) / mean;
  float close = 1. - smoothstep(40., 420., distance(vW, cameraPosition)); vec2 f = abs(g.y) > .7 ? vW.xz : abs(g.x) > abs(g.z) ? vW.zy : vW.xy;
  la *= mix(1., dot(texture2D(map, f / 11.3).rgb, vec3(.21, .72, .07)) / mean, close * .6);
  vec3 alb = pow(vC, vec3(2.2)) * mix(1., la, .55) * mix(1., lb, .7) * mix(vec3(1.), a / max(dot(a, vec3(.21, .72, .07)), .01), .35);
  ${LIGHT}${HAZE}
}`,
  ground: `uniform sampler2D map, nmap; uniform float mean, rep;
void main(){
  vec3 g = normalize(vN); vec3 t = texture2D(nmap, vW.xz / 17.).xyz * 2. - 1.; vec3 n = normalize(g + vec3(t.x, 0., -t.y) * .6);
  vec3 a = texture2D(map, vW.xz / rep).rgb, b = texture2D(map, vW.xz / (rep * 9.) + .4).rgb;
  float near = 1. - smoothstep(60., 600., distance(vW, cameraPosition));
  vec3 alb = pow(vC, vec3(2.2)) * mix(1., dot(a, vec3(.21, .72, .07)) / mean, .75 * near) * mix(1., dot(b, vec3(.21, .72, .07)) / mean, .45) * 1.1;
  ${LIGHT}${HAZE}
}`,
  blade: `void main(){ vec3 n = vec3(0., 1., 0.); vec3 alb = pow(vC, vec3(2.2)); ${LIGHT}${HAZE} }`,
  plain: `float h3(vec3 p){ return fract(sin(dot(floor(p), vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main(){ vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; vec3 alb = pow(vC, vec3(2.2)); // broken up into leaf-sized patches close by
  float near = 1. - smoothstep(60., 500., distance(vW, cameraPosition)); alb *= 1. + near * (h3(vW * 1.3) - .5) * .9 + near * (h3(vW * .45 + 7.) - .5) * .5; ${LIGHT}${HAZE} }`,
  water: `uniform sampler2D nmap;
void main(){
  vec2 flow = vec2(uTime * .9, uTime * 1.6);
  vec3 a = texture2D(nmap, (vW.xz + flow) / 46.).xyz + texture2D(nmap, (vW.xz * 1.3 - flow * .7) / 27.).xyz - 1.;
  vec3 n = normalize(vec3(a.x * .5, 1., a.y * .5)), e = normalize(cameraPosition - vW), r = reflect(-e, n);
  float f = .04 + .96 * pow(1. - max(dot(n, e), 0.), 5.);
  vec3 above = mix(uFog, vec3(.13, .2, .36) * uTint, smoothstep(0., .5, r.y));
  float glint = pow(max(dot(r, uSun), 0.), 180.) * 2.5 * vL.x * uDay;
  // churning water where the fall lands: broken froth that boils outward in rings
  float from = length(vW.xz - uFalls.xz); vec2 away = (vW.xz - uFalls.xz) / max(from, 1.);
  float boil = texture2D(nmap, (vW.xz - away * uTime * 11.) / 41.).x + texture2D(nmap, (vW.xz + flow * 5.) / 19.).y - 1.;
  float ring = .5 + .5 * sin(from * .11 - uTime * 3.2 + boil * 9.);
  float foam = clamp(exp(-from / 75.) * 1.5 + exp(-from / 150.) * (smoothstep(-.02, .22, boil) * .8 + ring * .25), 0., 1.);
  gl_FragColor = vec4(mix(mix(vec3(.010, .030, .032), above, f) + glint, uTint * .78, foam), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>${HAZE}
}`,
};
const mats = {};
function material(kind, mean) {
  return mats[kind] ||= new THREE.ShaderMaterial({ side: kind === 'rock' || kind === 'wall' || kind === 'plain' || kind === 'blade' ? THREE.DoubleSide : THREE.FrontSide,
    uniforms: { ...V, rep: { value: kind === 'road' ? 8 : kind === 'wall' ? 9 : kind === 'ground' ? 19 : 62 }, mean: { value: mean.rock }, ...(kind === 'rock' ? { map: { value: tex('scan_rock') }, nmap: { value: tex('scan_rock_n', false) } } : kind === 'ground' ? { map: { value: tex('scan_grass') }, nmap: { value: tex('scan_grass_n', false) }, mean: { value: mean.grass } } : kind === 'road' ? { map: { value: tex('cobble') }, nmap: { value: tex('cobble_n', false) }, mean: { value: mean.cobble } } : kind === 'wall' ? { map: { value: tex('ashlar') }, nmap: { value: tex('ashlar_n', false) }, mean: { value: mean.ashlar } } : kind === 'water' ? { nmap: { value: tex('water_n', false) } } : {}) },
    vertexShader: VERT, fragmentShader: `${HEAD}\n${FRAG[kind === 'road' ? 'ground' : kind === 'wall' ? 'rock' : kind]}` });
}
const KIND = ['rock', 'ground', 'road', 'water', 'wall'];

function withTint(g, color, sun = 1, ao = 1) { const n = g.attributes.position.count, c = new Float32Array(n * 3), l = new Float32Array(n * 2); for (let i = 0; i < n; i++) { c.set(color, i * 3); l[i * 2] = sun; l[i * 2 + 1] = ao; } g.setAttribute('tint', new THREE.BufferAttribute(c, 3)); g.setAttribute('lit', new THREE.BufferAttribute(l, 2)); return g; }
// three ragged cones make a fir one foot tall
function fir() {
  const P = [], C = [], L = [];
  for (const [r, z0, z1] of [[.22, .1, .52], [.17, .34, .74], [.11, .57, 1]]) for (let j = 0; j < 9; j++) {
    const at = (k) => { const a = k * Math.PI * 2 / 9, q = r * (1 + .25 * (k % 2)); return [Math.cos(a) * q, z0 - .045 * (k % 2), Math.sin(a) * q]; };
    P.push(...at(j + 1), ...at(j), 0, z1, 0); C.push(.21, .28, .17, .21, .28, .17, .36, .43, .24); L.push(.9, .55, .9, .55, 1, 1);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('tint', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('lit', new THREE.Float32BufferAttribute(L, 2)); g.computeVertexNormals(); return g;
}
function plant(geo, list, mat, sx) {
  const n = list.length / 4, cell = 900, bins = new Map(), m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), group = new THREE.Group();
  for (let i = 0; i < n; i++) { const k = `${Math.floor(list[i * 4] / cell)},${Math.floor(list[i * 4 + 2] / cell)}`; (bins.get(k) || bins.set(k, []).get(k)).push(i); } // by squares, so what is behind you is skipped
  for (const ids of bins.values()) {
    const im = new THREE.InstancedMesh(geo.clone(), mat, ids.length);
    ids.forEach((i, j) => { const [x, y, z, s] = list.subarray(i * 4, i * 4 + 4); q.setFromAxisAngle(up, (i * 2.4) % 6.28); im.setMatrixAt(j, m.compose(new THREE.Vector3(x, y, z), q, new THREE.Vector3(s * sx, s * (.85 + (i % 7) * .05), s * sx))); });
    im.computeBoundingSphere(); group.add(im);
  }
  geo.dispose(); return group;
}

// ---------- the falls ----------
const NOISE = `float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }`;
function curtain(F, k, dz, seed, alpha) {
  const g = new THREE.PlaneGeometry(2, 1, 24, 60), P = g.attributes.position, H = F.top - F.bottom;
  for (let i = 0; i < P.count; i++) { const u = P.getX(i), v = P.getY(i) + .5, w = F.w0 + (F.w1 - F.w0) * (1 - v) ** 1.6; P.setXYZ(i, F.x + u * w * k, F.bottom + v * H, F.z + dz - u * u * 26 + (1 - v) * 14); }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { ...V, uSeed: { value: seed }, uA: { value: alpha } },
    vertexShader: 'varying vec2 vU; varying vec3 vW; void main(){ vU = uv; vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime, uSeed, uA, uHaze; uniform vec3 uFog, uTint; varying vec2 vU; varying vec3 vW; ${NOISE}
void main(){ float u = vU.x * 2. - 1., fall = vU.y * 26. + uTime * 2.6;   // streaks drawn long, sliding down
  float s = vnoise(vec2(u * 9. + uSeed, fall * .55)) * .55 + vnoise(vec2(u * 24. + uSeed, fall * 1.25)) * .3 + vnoise(vec2(u * 55., fall * 3.1)) * .15;
  float a = uA * (1. - pow(abs(u), 2.6)) * smoothstep(.22, .72, s + .12) * smoothstep(0., .04, vU.y);
  vec3 c = mix(vec3(.66, .75, .84), vec3(.99, .98, .96), smoothstep(.4, .8, s));
  float d = distance(vW, cameraPosition); gl_FragColor = vec4(c * uTint, a);
  #include <colorspace_fragment>
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uFog, (1. - exp(-d * .00006 * uHaze)) * .8); }` }));
  m.renderOrder = 3; m.frustumCulled = false; return m;
}
function cloud(F) {
  const N = 46, P = [], A = [], h = (k) => { const q = Math.sin(k * 127.1 + 3.7) * 43758.5453; return q - Math.floor(q); };
  for (let i = 0; i < N; i++) { const a = h(i) * 6.283, r = Math.sqrt(h(i + 91)) * 260; P.push(F.x + Math.cos(a) * r, F.bottom + 20 + h(i + 17) * h(i + 5) * 190, F.z + 90 + Math.sin(a) * r * .8); A.push(h(i + 41), h(i + 67), h(i + 29)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(A, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...V, uPx: { value: 500 } },
    vertexShader: `attribute vec3 seed; uniform float uTime, uPx; varying float vA;
void main(){ vec3 p = position + vec3(sin(uTime * .11 + seed.x * 6.3) * 45., sin(uTime * .17 + seed.y * 6.3) * 18., cos(uTime * .09 + seed.z * 6.3) * 35.);
  vec4 mv = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = min(uPx * (130. + 110. * seed.x) / max(-mv.z, 1.), 380.); vA = (.10 + .09 * seed.y) * smoothstep(90., 420., -mv.z); }`,
    fragmentShader: 'uniform vec3 uTint; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.88, .90, .93) * uTint, vA * smoothstep(1., .0, r)); }' }));
  m.renderOrder = 4; m.frustumCulled = false; m.onBeforeRender = (r, s, c) => { const t = r.getRenderTarget(); m.material.uniforms.uPx.value = (t ? t.height : r.domElement.height) / (2 * Math.tan(c.fov * Math.PI / 360)); };
  return m;
}
function spray(F) { // soft puffs that boil up at the foot and drift off
  const N = 90, P = [], A = [];
  for (let i = 0; i < N; i++) { const r = Math.sin(i * 91.7) * 43758.5453, q = r - Math.floor(r), r2 = Math.sin(i * 12.9) * 9631.77, p = r2 - Math.floor(r2); P.push(F.x + (q - .5) * 190, F.bottom, F.z + 10 + (p - .3) * 150); A.push(q, p, i / N); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('seed', new THREE.Float32BufferAttribute(A, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { ...V, uPx: { value: 500 } },
    vertexShader: `attribute vec3 seed; uniform float uTime, uPx; varying float vA;
void main(){ float life = fract(seed.z + uTime * (.035 + .03 * seed.x)); vec3 p = position + vec3((seed.x - .5) * 130. * life, 10. + life * (110. + 190. * seed.y * seed.y), life * 110. * seed.y);
  vec4 mv = viewMatrix * vec4(p, 1.); vA = sin(life * 3.14159) * (.2 + .2 * seed.y); gl_Position = projectionMatrix * mv; gl_PointSize = min(uPx * (55. + 120. * life) / max(-mv.z, 1.), 420.); vA *= smoothstep(20., 140., -mv.z); }`,
    fragmentShader: 'uniform vec3 uTint; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.9, .92, .95) * uTint, vA * smoothstep(1., .1, r)); }' }));
  m.renderOrder = 4; m.frustumCulled = false; m.onBeforeRender = (r, s, c) => { const t = r.getRenderTarget(); m.material.uniforms.uPx.value = (t ? t.height : r.domElement.height) / (2 * Math.tan(c.fov * Math.PI / 360)); };
  return m;
}

// ---------- the valley ----------
export async function buildVista(low) {
  const r = await fetch('data/EX.vista.bin'); if (!r.ok) throw new Error(`The valley did not load (${r.status})`);
  let buf = await r.arrayBuffer(); const b = new Uint8Array(buf); if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(buf).getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), arr = (T, i) => new T(buf, 4 + n + H.blobs[i][0], H.blobs[i][1] / T.BYTES_PER_ELEMENT);
  const group = new THREE.Group(); group.name = 'vista'; V.uFalls.value.set(H.falls.x, H.falls.bottom, H.falls.z + 30); V.uLate.value = 1; V.uPool.value.set(H.falls.pool[0], H.falls.pool[1], H.falls.pool[2], 0);
  for (const m of H.mesh) {
    if (m.n.endsWith(low ? '-near' : '-mid')) continue; // the colossi come in two weights
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr(Int16Array, m.p), 3)); g.setAttribute('normal', new THREE.BufferAttribute(arr(Int8Array, m.nr), 3, true)); g.setAttribute('tint', new THREE.BufferAttribute(arr(Uint8Array, m.c), 3, true)); g.setAttribute('lit', new THREE.BufferAttribute(arr(Uint8Array, m.l), 3, true)); g.setIndex(new THREE.BufferAttribute(arr(Uint32Array, m.i), 1));
    const mesh = new THREE.Mesh(g, material(m.n === 'stones' ? 'rock' : m.n.startsWith('stair') || m.n === 'frames' || m.n === 'chamber' ? 'wall' : KIND[m.k], H.mean)); mesh.name = m.n; mesh.scale.setScalar(.5); mesh.position.fromArray(H.org); group.add(mesh);
  }
  // clumps of grass: a few bent blades, seen from either side
  const tuft = new THREE.BufferGeometry(); { const P = [], C = [], Lt = []; for (let i = 0; i < 9; i++) { const a = i * 2.4, r = .15 + (i % 4) * .2, x = Math.cos(a) * r, z = Math.sin(a) * r, lx = Math.cos(a) * (.25 + (i % 3) * .15), lz = Math.sin(a) * (.25 + (i % 3) * .15), h = .7 + (i % 5) * .14; P.push(x - z * .12 / r, 0, z + x * .12 / r, x + z * .12 / r, 0, z - x * .12 / r, x + lx, h, z + lz); C.push(.27, .32, .16, .27, .32, .16, .52, .53, .30); Lt.push(.9, .75, .9, .75, 1, 1); }
    tuft.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); tuft.setAttribute('tint', new THREE.Float32BufferAttribute(C, 3)); tuft.setAttribute('lit', new THREE.Float32BufferAttribute(Lt, 2)); tuft.setAttribute('normal', new THREE.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); }
  // ragged clumps of leaves, for bushes and the heads of broad trees
  const clump = (at, seed) => { const P = [], v = new THREE.Vector3(), h = (k) => { const q = Math.sin(k * 127.1 + seed * 311.7) * 43758.5453; return q - Math.floor(q); };
    at.forEach(([x, y, z, r], b) => { for (let i = 0; i < 46; i++) { // leaf sprays scattered over a ball
      const u = h(b * 97 + i) * 2 - 1, a = h(b * 31 + i * 7) * 6.283, w = Math.sqrt(1 - u * u), n = [w * Math.cos(a), u, w * Math.sin(a)], k = r * (.75 + .4 * h(i * 3 + b)), c = [x + n[0] * k, y + n[1] * k * .85, z + n[2] * k];
      for (let j = 0; j < 3; j++) { const t = j * 2.09 + h(i + j * 5) * 1.2, s = r * .46; v.set(Math.cos(t) * s, Math.sin(t) * s * .8, (h(i * 11 + j) - .5) * s); v.applyAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(n[0], n[2])); P.push(c[0] + v.x, c[1] + v.y, c[2] + v.z); } } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i < P.length / 3; i++) { const l = Math.hypot(P[i * 3], P[i * 3 + 1] - at[0][1], P[i * 3 + 2]) || 1; N.setXYZ(i, P[i * 3] / l, (P[i * 3 + 1] - at[0][1]) / l * .6 + .5, P[i * 3 + 2] / l); } return g; };
  const bush = withTint(clump([[0, .35, 0, .8], [.6, .25, .2, .55], [-.5, .2, -.3, .6]], 3), [.34, .40, .21], .9, .85);
  // one tree in four is round-headed
  const trees = arr(Float32Array, H.trees), firs = [], round = [];
  for (let i = 0; i < trees.length / 4; i++) { const t = trees.subarray(i * 4, i * 4 + 4); if (i % 4 === 1) round.push(...t); else firs.push(...t); }
  const crown = withTint(clump([[0, .66, 0, .26], [.2, .55, .08, .2], [-.19, .57, -.1, .21], [.03, .82, -.05, .19], [-.06, .5, .19, .18]], 9), [.32, .40, .21], .9, .85), mat = material('plain', H.mean);
  const bole = withTint(new THREE.CylinderGeometry(.025, .045, .55, 6, 1, true).translate(0, .27, 0), [.30, .24, .17], .8, .7);
  group.add(plant(fir(), new Float32Array(firs), mat, 1), plant(crown, new Float32Array(round), mat, 1), plant(bole, new Float32Array(round), mat, 1), plant(bush, arr(Float32Array, H.bush), mat, 1));
  // grass grows round whoever walks: the clumps are moved along with them
  const grass = new THREE.InstancedMesh(tuft, material('blade', H.mean), low ? 1500 : 5000); grass.frustumCulled = false; grass.count = 0; group.add(grass);
  const at = [1e9, 1e9], m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), o = {}, rnd = (i, j, k) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
  group.userData.grass = (L, p, x, z) => {
    if (Math.hypot(x - at[0], z - at[1]) < 25) return; at[0] = x; at[1] = z; const S = low ? 7 : 4.6, R = S * (low ? 20 : 36); let n = 0;
    for (let i = Math.floor((x - R) / S); i <= (x + R) / S && n < grass.instanceMatrix.count; i++) for (let j = Math.floor((z - R) / S); j <= (z + R) / S && n < grass.instanceMatrix.count; j++) {
      const X = (i + rnd(i, j, 1)) * S, Z = (j + rnd(i, j, 2)) * S, d = Math.hypot(X - x, Z - z); if (d > R) continue; const c = L.at(p, X, Z, o); if (!c || c.room >= 0 && ['EX-2', 'EX-8', 'EX-9', 'EX-10'].includes(L.rooms[c.room].id) || c.h > -1470) continue;
      const k = (.6 + 1.3 * rnd(i, j, 3)) * Math.min(1, (R - d) / 40); grass.setMatrixAt(n++, m4.compose(new THREE.Vector3(X, c.h - .1, Z), q.setFromAxisAngle(up, rnd(i, j, 4) * 6.3), new THREE.Vector3(k, k, k)));
    }
    grass.count = n; grass.instanceMatrix.needsUpdate = true;
  };
  group.add(curtain(H.falls, 1, 0, 1.3, .97), curtain(H.falls, 1.45, 7, 7.9, .5), curtain(H.falls, .55, 11, 3.1, .85), spray(H.falls), cloud(H.falls));
  return group;
}
