// Converts the client's photos (veon/research/img) into WebP sets in public/img and writes src/data/images.json.
// Run: node scripts/images.mjs  (sharp comes with Astro). Output files are referenced with relative paths.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "../../veon/research/img");
const OUT = path.resolve(here, "../public/img");
const DATA = path.resolve(here, "../src/data/images.json");
fs.mkdirSync(OUT, { recursive: true });

/** key: [source file, widths, crop?] */
const jobs = {
  hero: ["dji_0075-2-1.jpg", [640, 960, 1280], { left: 0, top: 96, width: 1280, height: 533 }],
  "hero-m": ["dji_0075-2-1.jpg", [390, 560], { left: 372, top: 0, width: 560, height: 719 }],
  map: ["map.jpg", [500, 800, 1000]],
  "map-m": ["map-mobile.jpg", [390, 744]],
  "land-forest": ["21.jpg", [480, 800, 1100]],
  "land-water": ["22.jpg", [480, 800, 1280]],
  "life-club": ["10-5.jpg", [480, 800, 1280]],
  "life-marina": ["2-1.jpg", [480, 800, 1440]],
  "life-kids": ["kids_new.jpg", [480, 800, 1400]],
  "life-sport": ["1-2.jpg", [480, 800, 1440]],
  "life-service": ["1-4.jpg", [480, 800, 1440]],
  "life-events": ["30.jpg", [480, 800, 1280]],
  "life-botanica": ["1-1.jpg", [480, 800, 1440]],
  genplan: ["genplan.jpg", [1300, 2000, 3000]],
  "progress-forest": ["villa_forest_700.jpg", [360, 563]],
  "progress-zen": ["villa_zen11_10.jpg", [360, 563]],
  contact: ["4.jpg", [640, 1000, 1600]],
  "villa-pine": ["villa-pine-gl.jpg", [400, 700, 1000]],
  "villa-timber": ["bg_villa_timber_mob.jpg", [400, 700, 1000]],
  "villa-oliva": ["villa-oliva-gl_.jpg", [400, 700, 1000]],
  "villa-aura": ["villa-aura-gl_.jpg", [400, 700, 1000]],
  "villa-zen": ["villa-zent-lup-2026-mob.jpg", [400, 700]],
  "villa-harmony": ["villa-harmony-gl.jpg", [400, 700, 1000]],
  "villa-verde": ["villa-verde-gl_.jpg", [400, 700, 1000]],
  "villa-forest": ["villa-forest-lup-2026-mob.jpg", [400, 700]],
  "villa-white": ["villa-white-gl_.jpg", [400, 700, 1000]],
  "villa-riva": ["villa-riva-gl_.jpg", [400, 700, 1000]],
};

const manifest = {};
for (const [key, [file, widths, crop]] of Object.entries(jobs)) {
  const base = sharp(path.join(SRC, file)).rotate();
  const meta = await base.metadata();
  const w0 = crop ? crop.width : meta.width;
  const h0 = crop ? crop.height : meta.height;
  const files = [];
  for (const w of widths.filter((x) => x <= w0)) {
    let img = sharp(path.join(SRC, file)).rotate();
    if (crop) img = img.extract(crop);
    const name = `${key}-${w}.webp`;
    await img.resize({ width: w }).webp({ quality: w >= 1200 ? 62 : 72 }).toFile(path.join(OUT, name));
    files.push({ w, name, kb: Math.round(fs.statSync(path.join(OUT, name)).size / 1024) });
  }
  manifest[key] = { width: w0, height: h0, files: files.map(({ w, name }) => ({ w, name })) };
  console.log(key, `${w0}x${h0}`, files.map((f) => `${f.w}:${f.kb}KB`).join(" "));
}
fs.writeFileSync(DATA, JSON.stringify(manifest, null, 2));
