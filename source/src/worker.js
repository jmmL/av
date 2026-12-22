// Builds models away from the page, so walking never stops to wait for one.
import { build, ready } from './build.js';
onmessage = async ({ data }) => {
  await ready;
  try {
    const g = build(data.job), out = {}; for (const [n, a] of Object.entries(g.attributes)) out[n] = [a.array, a.itemSize];
    postMessage({ id: data.id, a: out, g: g.groups }, Object.values(out).map((v) => v[0].buffer));
  } catch (e) { postMessage({ id: data.id, err: String(e && e.stack || e) }); }
};
