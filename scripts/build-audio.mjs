/**
 * Build audio for the Mock Exam Lab.
 *
 * Reads the `audio` script arrays from src/data/mocks/set1.js … set5.js,
 * renders each clip with macOS `say` and encodes it to a small mono AAC
 * (.m4a) file under public/audio/mocks/<setId>/<itemId>-<clipIndex>.m4a.
 *
 * Usage:
 *   node scripts/build-audio.mjs              # render missing/stale clips for all sets
 *   node scripts/build-audio.mjs --set 2      # only set 2
 *   node scripts/build-audio.mjs --force      # re-render everything
 *   node scripts/build-audio.mjs --only m2-rs # filter by item id prefix
 *
 * Incremental: a manifest in public/audio/mocks/manifest.json records a hash
 * of (voice, text) per clip; clips are only re-rendered when that changes.
 * Requires macOS (`say`, `afconvert`).
 */
import fs from "node:fs";
import fsp from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { pathToFileURL } from "node:url";

const execFileP = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, "..");
const OUT_DIR = path.join(ROOT, "public/audio/mocks");
const MANIFEST = path.join(OUT_DIR, "manifest.json");

const args = process.argv.slice(2);
const onlySet = args.includes("--set") ? Number(args[args.indexOf("--set") + 1]) : null;
const onlyItem = args.includes("--only") ? args[args.indexOf("--only") + 1] : null;
const force = args.includes("--force");
const CONCURRENCY = args.includes("--jobs") ? Number(args[args.indexOf("--jobs") + 1]) : 5;

// UK / Australian / US accent mix only (Apple `say` voices).
const VOICE_MAP = {
  Samantha: "Samantha",
  Daniel: "Daniel (English (UK))",
  Karen: "Karen",
};

const RATE = { Samantha: 172, Daniel: 168, Karen: 170 };

const sha = (value) => crypto.createHash("sha1").update(value).digest("hex").slice(0, 16);

async function readManifest() {
  try {
    return JSON.parse(await fsp.readFile(MANIFEST, "utf8"));
  } catch {
    return { clips: {} };
  }
}

function clipsFromItems(items, section, setId) {
  const clips = [];
  for (const item of items) {
    if (!Array.isArray(item.audio)) continue;
    item.audio.forEach((clip, idx) => {
      clips.push({
        key: `${setId}/${item.id}-${idx}`,
        setId,
        section,
        itemId: item.id,
        idx,
        voice: clip.voice,
        text: clip.text,
      });
    });
  }
  return clips;
}

function collectClips(set, setId) {
  const clips = [];
  for (const [section, items] of Object.entries(set.sections ?? {})) {
    clips.push(...clipsFromItems(items, section, setId));
  }
  return clips;
}

function bankFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...bankFiles(full));
    else if (entry.name.endsWith(".js")) out.push(full);
  }
  return out.sort();
}

async function renderClip(clip, tmpDir) {
  const voice = VOICE_MAP[clip.voice] ?? clip.voice;
  const aiff = path.join(tmpDir, `${clip.key.replace(/\//g, "__")}.aiff`);
  const outDir = path.join(OUT_DIR, clip.setId);
  const out = path.join(outDir, `${clip.itemId}-${clip.idx}.m4a`);
  await fsp.mkdir(outDir, { recursive: true });
  const rate = RATE[clip.voice] ?? 170;
  // `-r` sets words-per-minute; gives a natural exam-like pace.
  try {
    await execFileP("say", ["-v", voice, "-r", String(rate), "-o", aiff, clip.text], {
      timeout: 120000,
    });
  } catch (e) {
    // Retry with the short voice name in case the locale suffix isn't needed.
    await execFileP("say", ["-v", clip.voice, "-r", String(rate), "-o", aiff, clip.text], {
      timeout: 120000,
    });
  }
  await execFileP(
    "afconvert",
    ["-f", "m4af", "-d", "aac", "-b", "32000", "--strategy", "0", aiff, out],
    { timeout: 120000 }
  );
  await fsp.rm(aiff, { force: true });
  const stat = await fsp.stat(out);
  return { out, bytes: stat.size };
}

async function probeDuration(file) {
  try {
    const { stdout } = await execFileP("afinfo", [file], { timeout: 15000 });
    const m = stdout.match(/estimated duration:\s*([\d.]+)\s*sec/);
    return m ? Number(m[1]) : null;
  } catch {
    return null;
  }
}

async function mapLimit(list, limit, fn) {
  const results = new Array(list.length);
  let i = 0;
  async function worker() {
    while (i < list.length) {
      const idx = i++;
      results[idx] = await fn(list[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, list.length) }, worker));
  return results;
}

async function main() {
  const manifest = await readManifest();
  manifest.clips ??= {};
  const tmpDir = await fsp.mkdtemp(path.join(os.tmpdir(), "pte-audio-"));
  const jobs = [];
  let totalWords = 0;

  for (let n = 1; n <= 5; n++) {
    if (onlySet && n !== onlySet) continue;
    const file = path.join(ROOT, "src/data/mocks", `set${n}.js`);
    if (!fs.existsSync(file)) {
      console.log(`set${n}: file missing — skipped`);
      continue;
    }
    const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
    const set = mod.default;
    const setId = `set${n}`;
    const clips = collectClips(set, setId);
    for (const clip of clips) {
      if (onlyItem && !clip.itemId.startsWith(onlyItem)) continue;
      totalWords += clip.text.split(/\s+/).filter(Boolean).length;
      const hash = sha(`${clip.voice}|${clip.text}`);
      const outPath = path.join(OUT_DIR, setId, `${clip.itemId}-${clip.idx}.m4a`);
      const entry = manifest.clips[clip.key];
      const upToDate = !force && entry && entry.hash === hash && fs.existsSync(outPath);
      if (upToDate) {
        clip.duration = entry.duration ?? null;
        continue;
      }
      jobs.push({ clip, hash, outPath });
    }
  }

  if (!onlySet) {
    const bankDir = path.join(ROOT, "src/data/drills/bank");
    for (const file of bankFiles(bankDir)) {
      const mod = await import(`${pathToFileURL(file).href}?t=${Date.now()}`);
      const items = mod.default ?? mod.items ?? [];
      const rel = path.relative(path.join(ROOT, "src/data/drills/bank"), file).split(path.sep);
      const section = rel[0] ?? "drills";
      const clips = clipsFromItems(items, section, "drills");
      for (const clip of clips) {
        if (onlyItem && !clip.itemId.startsWith(onlyItem)) continue;
        totalWords += clip.text.split(/\s+/).filter(Boolean).length;
        const hash = sha(`${clip.voice}|${clip.text}`);
        const outPath = path.join(OUT_DIR, "drills", `${clip.itemId}-${clip.idx}.m4a`);
        const entry = manifest.clips[clip.key];
        const upToDate = !force && entry && entry.hash === hash && fs.existsSync(outPath);
        if (upToDate) {
          clip.duration = entry.duration ?? null;
          continue;
        }
        jobs.push({ clip, hash, outPath });
      }
    }
  }

  console.log(
    `Audio build: ${jobs.length} clip(s) to render${onlySet ? ` (set ${onlySet})` : ""}, ` +
      `${totalWords} script words in scope, concurrency ${CONCURRENCY}.`
  );

  let done = 0;
  let failed = 0;
  await mapLimit(jobs, CONCURRENCY, async ({ clip, hash, outPath }) => {
    try {
      const { bytes } = await renderClip(clip, tmpDir);
      const duration = await probeDuration(outPath);
      manifest.clips[clip.key] = {
        hash,
        voice: clip.voice,
        bytes,
        duration: duration ? Math.round(duration * 10) / 10 : null,
        text: clip.text,
      };
      done += 1;
      if (done % 10 === 0 || done === jobs.length) {
        process.stdout.write(`  rendered ${done}/${jobs.length}\r`);
      }
    } catch (e) {
      failed += 1;
      console.error(`\nFAILED ${clip.key}: ${e.message}`);
    }
  });

  await fsp.rm(tmpDir, { recursive: true, force: true });

  // Drop manifest entries whose file no longer exists, then sort keys.
  const sorted = {};
  for (const key of Object.keys(manifest.clips).sort()) {
    const [setId, file] = key.split("/");
    const p = path.join(OUT_DIR, setId, `${file}.m4a`);
    if (fs.existsSync(p)) sorted[key] = manifest.clips[key];
  }
  manifest.clips = sorted;
  manifest.generatedAt = new Date().toISOString();
  await fsp.mkdir(OUT_DIR, { recursive: true });
  await fsp.writeFile(MANIFEST, JSON.stringify(manifest, null, 2));

  let totalBytes = 0;
  for (const c of Object.values(sorted)) totalBytes += c.bytes ?? 0;
  console.log(
    `\nRendered ${done} clip(s)${failed ? `, ${failed} failed` : ""}. ` +
      `Library: ${Object.keys(sorted).length} clips, ${(totalBytes / 1024 / 1024).toFixed(1)} MB.`
  );
  if (failed) process.exitCode = 1;
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
