/**
 * Lazy loader for the drill item banks.
 *
 * Each category has its own folder `bank/<section>/<slug>/NN.js` exporting
 * an array of exam-styled practice items. Vite code-splits each part file so
 * opening one drill does not download every other category's items.
 */
const BANK_MODULES = import.meta.glob("./bank/*/*/*.js");

export async function loadDrillBank(section, slug) {
  const prefix = `./bank/${section}/${slug}/`;
  const keys = Object.keys(BANK_MODULES)
    .filter((key) => key.startsWith(prefix))
    .sort();
  if (!keys.length) return [];
  const mods = await Promise.all(keys.map((key) => BANK_MODULES[key]()));
  const items = [];
  for (const mod of mods) {
    const part = mod.default ?? mod.items ?? [];
    if (Array.isArray(part)) items.push(...part);
  }
  return items.map((item, index) => ({
    ...item,
    setId: "drills",
    drillNumber: index + 1,
  }));
}

export function bankPartPaths() {
  return Object.keys(BANK_MODULES).sort();
}
