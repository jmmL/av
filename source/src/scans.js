// Scanned models (Poly Haven, CC0; made small by tools/models.mjs) standing in for plain furniture, urns, busts and rats.
// Until a scan has arrived, or if it cannot load, the modelled shape is drawn instead.
import * as THREE from 'three';
import { Pools } from './pools.js';
import { lit } from './light.js';

const WOOD = new Set([undefined, 'wood', 'wooden', 'oak']), CLAY = new Set([undefined, 'clay', 'ceramic']), PALE = new Set([undefined, 'marble', 'alabaster']);
const NAMES = ['chest', 'barrel', 'table', 'chair', 'cabinet', 'vase', 'vase2', 'bust', 'rat'];
// what stands in for a prop, as [scan, scaleX, scaleY, scaleZ, lift, turn] given the scan's own size in feet
const FIT = {
  chest: (p) => WOOD.has(p.mt) && ['chest', (s) => [(p.L || 3) / s[0], 1.9 / s[1], (p.W || 1.7) / s[2]]],
  barrel: (p) => WOOD.has(p.mt) && ['barrel', (s) => [1.85 / s[0], 2.8 / s[1], 1.85 / s[2]]],
  table: (p) => WOOD.has(p.mt) && ['table', (s) => [(p.L || 6) / s[0], 2.65 / s[1], (p.W || 3) / s[2]]],
  chair: (p) => WOOD.has(p.mt) && ['chair', () => [.66, .52, .66]],
  cabinet: (p) => WOOD.has(p.mt) && ['cabinet', () => [.72, .84, .6]],
  urn: (p) => CLAY.has(p.mt) && (Math.abs(Math.round(p.x * 7 + p.z * 13)) % 3 ? ['vase', () => [1.7, 1.65, 1.7]] : ['vase2', () => [2.1, 1.6, 2.1]]),
  statue: (p) => !!p.v && /\.bust/.test(p.v) && PALE.has(p.mt) && ['bust', (s) => { const k = (p.h || 5) * .4 / s[1]; return [k, k, k]; }, (p.h || 5) * .6],
};
export class Scans {
  constructor(scene) {
    this.scene = scene; this.have = new Map(); this.n = 0;
    const g = new THREE.BoxGeometry(1, 1, 1).translate(0, .5, 0), mat = lit(new THREE.MeshStandardMaterial({ color: '#b9b2a4', roughness: .7 }), 'plinth');
    this.plinth = this.pool({ plinth: g }, mat);
  }
  pool(geo, mat) { for (const g of Object.values(geo)) g.computeBoundingSphere(); return new Pools(this.scene, [mat], { get: (k) => geo[k], want() {} }, ''); }
  async load() {
    const file = async (n) => { if (window.FILES) return Uint8Array.from(atob(window.FILES[n]), (c) => c.charCodeAt(0)).buffer; const r = await fetch(n); if (!r.ok) throw new Error(`${n} ${r.status}`); return r.arrayBuffer(); };
    const tl = new THREE.TextureLoader(), pic = async (n, srgb) => { const t = await tl.loadAsync(window.FILES ? `data:image/jpeg;base64,${window.FILES[n]}` : n); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.needsUpdate = true; return t; };
    await Promise.all(NAMES.map(async (name) => {
      try {
        const [buf, map, normalMap] = await Promise.all([file(`models/${name}.mesh`), pic(`models/${name}.jpg`, true), pic(`models/${name}_n.jpg`)]);
        const n = new DataView(buf).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); let at = 4 + n; const geo = {};
        head.lods.forEach(([nv, ni], i) => { const v = new THREE.InterleavedBuffer(new Float32Array(buf, at, nv * 8), 8); at += nv * 32; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.InterleavedBufferAttribute(v, 3, 0)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(v, 3, 3)); g.setAttribute('uv', new THREE.InterleavedBufferAttribute(v, 2, 6)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(buf, at, ni), 1)); at += Math.ceil(ni / 2) * 4; geo[i ? `${name}~` : name] = g; });
        const mat = lit(new THREE.MeshStandardMaterial({ map, normalMap, roughness: .78, metalness: 0 }), 'scan'); mat.normalScale.set(1, 1);
        this.have.set(name, { size: head.size, pool: this.pool(geo, mat) }); this.n++;
      } catch (e) { console.warn('scan unavailable', name, e); }
    }));
  }
  begin(x, z, which) { for (const e of this.of(which)) e.begin(x, z); }
  end(which) { for (const e of this.of(which)) e.end(); }
  // props and creatures are listed at different times, so each has its own pools
  of(which) { const all = [...this.have].filter(([n]) => (n === 'rat') === (which === 'mobs')).map(([, v]) => v.pool); if (which !== 'mobs') all.push(this.plinth); return all; }
  prop(p, lo) {
    if (p.br || p.co) return false; const f = FIT[p.t]?.(p); if (!f) return false; const e = this.have.get(f[0]); if (!e) return false;
    const [sx, sy, sz] = f[1](e.size), s = p.s || 1, lift = (f[2] || 0) * s;
    e.pool.add(lo ? `${f[0]}~` : f[0], null, M.compose(V.set(p.x, p.y + lift, p.z), Q.setFromEuler(E.set(0, p.r + (f[3] || 0), 0)), S.set(sx * s, sy * s, sz * s)));
    if (lift) this.plinth.add('plinth', null, M.compose(V.set(p.x, p.y, p.z), Q.setFromEuler(E.set(0, p.r, 0)), S.set(1.3 * s, lift, 1.3 * s)));
    return true;
  }
  rat(x, y, z, yaw, s, lo) { const e = this.have.get('rat'); if (!e) return false; const k = 2.3 / e.size[2] * s; e.pool.add(lo ? 'rat~' : 'rat', null, M.compose(V.set(x, y, z), Q.setFromEuler(E.set(0, yaw, 0)), S.set(k, k, k))); return true; }
  cull(cam) { for (const v of this.have.values()) v.pool.cull(cam); this.plinth.cull(cam); }
  clear() { for (const v of this.have.values()) v.pool.clear(); this.plinth.clear(); }
}
const M = new THREE.Matrix4(), V = new THREE.Vector3(), Q = new THREE.Quaternion(), E = new THREE.Euler(), S = new THREE.Vector3();
