// Surfaces for everything built with the kit: grain, weave, tool marks and shine worked out in the shader from one small noise picture.
import * as THREE from 'three';
import { rng } from './kit.js';
let noise = null, leaves = null, mats = null;
function noiseTex() { // tiling value noise in four sizes: r broad, g fine, b streaks
  const S = 256, d = new Uint8Array(S * S * 4), R = rng(7), layer = (n, m = n) => { const g = Float32Array.from({ length: n * m }, R); return (x, y) => { const u = x / S * n, v = y / S * m, i = Math.floor(u), j = Math.floor(v), f = u - i, h = v - j, a = f * f * (3 - 2 * f), b = h * h * (3 - 2 * h), q = (p, r) => g[(r % m) * n + p % n]; return (q(i, j) * (1 - a) + q(i + 1, j) * a) * (1 - b) + (q(i, j + 1) * (1 - a) + q(i + 1, j + 1) * a) * b; }; };
  const a = [layer(8), layer(16), layer(32), layer(64), layer(128)], s1 = layer(64, 4), s2 = layer(128, 8); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = (y * S + x) * 4; d[i] = 255 * (a[0](x, y) * .45 + a[1](x, y) * .3 + a[2](x, y) * .25); d[i + 1] = 255 * (a[3](x, y) * .5 + a[4](x, y) * .5); d[i + 2] = 255 * (s1(x, y) * .6 + s2(x, y) * .4); d[i + 3] = 255; }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}
function leafTex() { // sprays of oak, birch and pine, and a tuft of grass
  const S = 512, H = S / 2, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d'), R = rng(5), r = (a, b) => a + R() * (b - a), shade = () => { const v = Math.round(r(150, 255)); return `rgb(${v},${v},${Math.round(v * .93)})`; };
  const cell = (k, f) => { g.save(); g.beginPath(); g.rect(k % 2 * H, S - H - Math.floor(k / 2) * H, H, H); g.clip(); g.translate(k % 2 * H + H / 2, S - H - Math.floor(k / 2) * H + H / 2); f(); g.restore(); }, leaf = (x, y, a, l, w, lobes) => { g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = shade(); g.beginPath(); g.moveTo(0, 0); if (lobes) { for (let i = 1; i <= 3; i++) g.quadraticCurveTo(w * (i % 2 ? 1.3 : 1.1), l * (i - .6) / 3, w * .5, l * i / 3.2); g.lineTo(0, l); for (let i = 3; i >= 1; i--) g.quadraticCurveTo(-w * 1.25, l * (i - .4) / 3, -w * .5, l * (i - 1) / 3.2); } else { g.quadraticCurveTo(w, l * .4, 0, l); g.quadraticCurveTo(-w, l * .4, 0, 0); } g.fill(); g.strokeStyle = 'rgba(70,70,60,.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, l * .9); g.stroke(); g.restore(); };
  const spray = (n, l, w, lobes) => { g.strokeStyle = '#6a5c48'; g.lineWidth = 3; for (let i = 0; i < 7; i++) { const a = i * .9; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * 88, Math.sin(a) * 88); g.stroke(); } for (let i = 0; i < n; i++) { const a = r(0, 6.28), d = Math.sqrt(R()) * 98; leaf(Math.cos(a) * d, Math.sin(a) * d, a - 1.57 + r(-1, 1), Math.min(l, 122 - d) * r(.7, 1.05), w * r(.7, 1.1), lobes); } };
  cell(0, () => spray(80, 36, 11, true)); cell(1, () => spray(110, 24, 11, false)); cell(2, () => { g.lineCap = 'round'; for (let b = 0; b < 9; b++) { const a = -1.57 + (b - 4) * .33, L = r(85, 118); for (let i = 0; i < 34; i++) { const t = i / 34, x = Math.cos(a) * L * t, y = Math.sin(a) * L * t + 96, l = 24 * (1.1 - t * .6); g.strokeStyle = shade(); g.lineWidth = 2.4; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a + s * .85) * l, y + Math.sin(a + s * .85) * l); g.stroke(); } } } });
  cell(3, () => { for (let i = 0; i < 46; i++) { const x = r(-90, 90), h = r(90, 236), b = r(-50, 50); g.fillStyle = shade(); g.beginPath(); g.moveTo(x - 3.4, H / 2); g.quadraticCurveTo(x, H / 2 - h * .6, x + b, H / 2 - h); g.quadraticCurveTo(x + 4, H / 2 - h * .5, x + 3.4, H / 2); g.fill(); } });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function solidMaterial() {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .9, metalness: 0 }); noise ||= noiseTex();
  m.onBeforeCompile = (s) => {
    s.uniforms.uNoise = { value: noise }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aux; varying vec3 vOb; varying vec3 vOn; varying float vTy;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOb = position; vOn = normal; vTy = aux.z;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D uNoise; varying vec3 vOb; varying vec3 vOn; varying float vTy; float gRough, gMetal, gBump, gH, gGlow;
void finish(inout vec3 col) {
  vec3 a = abs(vOn); vec2 uv = a.y > max(a.x, a.z) ? vOb.xz : a.x > a.z ? vOb.zy : vOb.xy; int t = int(vTy + .5); gGlow = 0.;
  vec3 n = texture2D(uNoise, uv * .23).rgb, f = texture2D(uNoise, uv * .9).rgb; gRough = .92; gMetal = 0.; gBump = .03; gH = f.r;
  if (t == 0) { float crack = smoothstep(.47, .5, n.r) * smoothstep(.53, .5, n.r); col *= .72 + .34 * n.r + .16 * (f.g - .5) + .12 * f.r; col *= 1. - .13 * crack; gH = f.r * .6 + f.g * .35 - crack * .25; gBump = .026; gRough = .86; }
  else if (t == 1) { vec2 w = a.y > max(a.x, a.z) ? uv.yx : uv; vec3 g = texture2D(uNoise, w * vec2(.55, .3)).rgb; col *= .58 + .62 * g.b + .18 * (f.g - .5); gH = g.b; gBump = .03; gRough = .72; }
  else if (t == 2) { col *= .72 + .36 * f.r + .12 * n.g; gRough = .34 + .3 * f.r; gMetal = .45; gH = f.r; gBump = .012; col *= 1.25; }
  else if (t == 3) { float v = sin(uv.x * 170.) * sin(uv.y * 170.); float d = clamp(1.5 - fwidth(uv.x * 170.) , 0., 1.); col *= .74 + .4 * n.r + .05 * v * d; gH = n.r * .8 + .05 * v * d; gBump = .04; gRough = .96; }
  else if (t == 4) { col *= .82 + .26 * f.r + .1 * (f.g - .5); col.r *= 1.03; gH = f.g * .5 + f.r * .5; gBump = .014; gRough = .66; }
  else if (t == 5) { col *= .7 + .5 * f.r; gRough = .8; gBump = .03; }
  else if (t == 6) { gGlow = 1.; gBump = 0.; }
  else if (t == 7) { gRough = .1; gMetal = .1; gBump = 0.; col *= .85 + .3 * n.r; }
  else { vec3 g = texture2D(uNoise, uv * vec2(1.6, .5)).rgb; col *= .56 + .62 * g.b + .24 * (n.r - .5); gH = g.b; gBump = .05; gRough = .95; }
}`).replace('#include <color_fragment>', '#include <color_fragment>\nfinish(diffuseColor.rgb);').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = gRough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = gMetal;')
      .replace('#include <normal_fragment_maps>', `{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); float far = clamp(1.3 - length(vViewPosition) / 45., 0., 1.); vec2 dh = clamp(vec2(dFdx(gH), dFdy(gH)), -.25, .25) * gBump * 2.2 * far; vec3 g = sign(dt) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(dt) * normal - g); }`).replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * gGlow * .9;');
  }; m.customProgramCacheKey = () => 'av-solid'; return m;
}
function leafMaterial() {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, alphaTest: .42, side: THREE.DoubleSide }); leaves ||= leafTex();
  m.onBeforeCompile = (s) => {
    s.uniforms.uLeaf = { value: leaves }; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aux; varying vec2 vLf;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLf = aux.xy;'); // both faces are lit as the crown, not as a flat card
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uLeaf; varying vec2 vLf;').replace('#include <color_fragment>', '#include <color_fragment>\nvec4 lf = texture2D(uLeaf, vLf); diffuseColor.rgb *= lf.rgb * 1.25; diffuseColor.a = lf.a;').replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
  }; m.customProgramCacheKey = () => 'av-leaf'; return m;
}
export const finishes = () => mats ||= [solidMaterial(), leafMaterial()];
