// One model from its description. Used by the background worker, and on the page itself where a worker cannot run.
import { prop } from './props.js';
import { being } from './beings.js';
import { thin } from './lod.js';
export { ready } from './lod.js';
export const FAR_TRIS = 600, PROP_TRIS = 700;
export function build(j) {
  if (j.p) return j.lo ? thin(prop(j.p, true), PROP_TRIS) : prop(j.p, false);
  return j.lo ? thin(being(j.a, j.name, j.seed, true), FAR_TRIS) : being(j.a, j.name, j.seed, false);
}
