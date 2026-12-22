// Textured people (Blender; see tools/people_mesh.mjs): skin, hair and clothes from MakeHuman and Poly Haven (all CC0).
// Three copies of each: near, middle and far. Until one has arrived, or if it cannot load, the modelled figure is drawn.
import * as THREE from 'three';
import { Pools } from './pools.js';
import { lit } from './light.js';

// which creatures they stand in for: [figure, test(model, label, variant)]
const WHO = { oathbound: (a) => a === 'oathbound', 'halfling-woman': (a, name, v) => a === 'halfling' && (/female|woman/i.test(name) || /^(small person)?$/i.test(name) && v % 2 === 0) };
const NEAR = 18 ** 2; // feet, squared
export class People {
  constructor(scene) { this.scene = scene; this.have = new Map(); }
  async load() {
    const file = async (n) => { if (window.FILES) return Uint8Array.from(atob(window.FILES[n]), (c) => c.charCodeAt(0)).buffer; const r = await fetch(n); if (!r.ok) throw new Error(`${n} ${r.status}`); return r.arrayBuffer(); };
    const tl = new THREE.TextureLoader(), pic = async (n, type, srgb) => { const t = await tl.loadAsync(window.FILES ? `data:image/${type};base64,${window.FILES[n]}` : n); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; return t; };
    await Promise.all(Object.keys(WHO).map(async (name) => {
      try {
        const base = `models/p-${name}`, [buf, map, normalMap] = await Promise.all([file(`${base}.mesh`), pic(`${base}.webp`, 'webp', true), pic(`${base}_n.jpg`, 'jpeg')]);
        const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let at = 4 + n; const geo = {};
        head.lods.forEach(([nv, ni], i) => {
          const g = new THREE.BufferGeometry(), I = (array, stride, size, offset, norm) => new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(array, stride), size, offset, norm);
          g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(buf, at, nv * 3), 3)); at += nv * 12;
          g.setAttribute('normal', I(new Int8Array(buf, at, nv * 12), 12, 3, 0, true)); g.setAttribute('uv', I(new Uint16Array(buf, at, nv * 6), 6, 2, 2, true)); g.setAttribute('extra', I(new Uint8Array(buf, at, nv * 12), 12, 3, 8, true)); at += nv * 12;
          g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, at, ni), 1)); at += Math.ceil(ni / 2) * 4; g.computeBoundingSphere(); geo[`${name}${i}`] = g;
        });
        // extra: baked shade, roughness, metalness
        const mat = lit(new THREE.MeshStandardMaterial({ map, normalMap, side: THREE.DoubleSide, alphaTest: .38 }), 'person', (p) => {
          p.vertexShader = p.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 extra; varying vec3 vX;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvX = extra;');
          p.fragmentShader = p.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vX;').replace('#include <color_fragment>', 'diffuseColor.rgb *= vX.x;').replace('#include <roughnessmap_fragment>', 'float roughnessFactor = vX.y;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vX.z * .6;');
        });
        this.have.set(name, new Pools(this.scene, [mat], { get: (k) => geo[k], want() {} }, ''));
      } catch (e) { console.warn('person unavailable', name, e); }
    }));
  }
  begin(x, z) { this.x = x; this.z = z; for (const p of this.have.values()) p.begin(x, z); }
  end() { for (const p of this.have.values()) p.end(); }
  // lo: the page's own "far away" test
  add(a, name, v, x, z, m, lo) {
    for (const [who, pool] of this.have) if (WHO[who](a, name || '', v)) { pool.add(`${who}${lo ? 2 : (x - this.x) ** 2 + (z - this.z) ** 2 < NEAR ? 0 : 1}`, null, m); return true; }
    return false;
  }
  cull(cam) { for (const p of this.have.values()) p.cull(cam); }
  clear() { for (const p of this.have.values()) p.clear(); }
}
