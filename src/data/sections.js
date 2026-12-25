import speaking from "./speaking.js";
import writing from "./writing.js";
import reading from "./reading.js";
import listening from "./listening.js";
import { SECTION_META, SECTION_ORDER, SECTION_WEIGHTS } from "./landing.js";

const RAW = { speaking, writing, reading, listening };

/**
 * Merge each section's authored dossier with the shared landing metadata so
 * every page gets the same shape regardless of who wrote the source file.
 */
export const SECTIONS = SECTION_ORDER.reduce((acc, id) => {
  const raw = RAW[id];
  const meta = SECTION_META[id];
  acc[id] = {
    ...raw,
    id,
    meta: {
      ...meta,
      ...raw.meta,
      tagline: raw.meta.tagline ?? meta.tagline,
    },
    weights: SECTION_WEIGHTS[id],
  };
  return acc;
}, {});

export const SECTION_LIST = SECTION_ORDER.map((id) => SECTIONS[id]);

export default SECTIONS;
