import { MOCK_META } from "./manifest.js";

const LOADERS = {
  set1: () => import("./set1.js"),
  set2: () => import("./set2.js"),
  set3: () => import("./set3.js"),
  set4: () => import("./set4.js"),
  set5: () => import("./set5.js"),
};

const cache = new Map();

export async function loadMockSet(id) {
  if (cache.has(id)) return cache.get(id);
  const loader = LOADERS[id];
  if (!loader) throw new Error(`Unknown mock set: ${id}`);
  const mod = await loader();
  const set = mod.default ?? mod;
  cache.set(id, set);
  return set;
}

export async function loadAllMockSets() {
  return Promise.all(MOCK_META.map((m) => loadMockSet(m.id)));
}

export { MOCK_META };
