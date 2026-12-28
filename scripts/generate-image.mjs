#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QuePalaDePadel.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project.
 * 3. Calls Supabase Edge Function `quepaladepadel-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs anti-similarity specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quepaladepadel-images";
const TOKEN = process.env.QPDP_IMG_TOKEN || "qpdp-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level outdoor blue padel court framing near the glass wall",
  "50mm shallow depth-of-field close-up highlighting woven carbon fiber faces and drilled hole pattern",
  "45-degree diagonal overhead bench composition beside the padel net",
  "low-angle dynamic turf-level shot looking across fine silica sand and court lines",
  "85mm tight editorial macro detail focusing on textured carbon spin surface and grip tape",
  "three-quarter elevated editorial sports composition on a sunny Mediterranean club terrace",
  "clean side-profile studio-natural angle showing racket thickness, bridge structure and frame",
  "horizontal lifestyle photograph inside a modern indoor padel arena with crisp LED glass reflections",
  "golden-hour wide shot across an outdoor panoramic padel court with soft background bokeh",
  "crisp top-down flat-lay arrangement on textured dark slate and artificial court turf",
];

const LIGHTINGS = [
  "crisp late-afternoon golden-hour Mediterranean sunlight casting long net shadows",
  "bright clear morning club daylight with clean specular highlights on carbon weave",
  "balanced overcast outdoor sports lighting revealing authentic matte textures",
  "directional side-lighting emphasizing 3D spin relief, herringbone sole tread and felt fuzz",
  "clean indoor glass-court arena lighting with cool ambient blue and warm sand contrast",
  "warm sunset rim light catching airborne padel dust and court glass edges",
  "soft diffused natural window light inside a modern padel pro-shop locker bench",
];

const SETTINGS = [
  "blue monofilament panoramic padel court with crystal glass back wall",
  "green artificial turf padel court dusted with white silica sand along the baseline",
  "wooden player bench beside a sunlit outdoor padel club net post",
  "indoor Premier-style navy court surface with steel mesh fencing in soft bokeh",
  "clean architectural concrete and wood club lounge table overlooking padel courts",
  "terracotta-bordered Spanish padel club court entrance at golden hour",
  "modern minimalist equipment staging bench next to the court door",
  "textured dark basalt surface beside bright blue court turf and white service line",
];

const PALETTES = [
  "deep cobalt court blue, matte woven carbon black, vivid optic yellow, crisp white",
  "warm sand ochre, crimson grip accent, brushed titanium gray, midnight black",
  "emerald turf green, slate charcoal, optic lime-yellow felt, clean ivory",
  "navy arena blue, copper bronze weave, crisp white overgrip, light glass reflection",
  "warm terracotta club tones, matte graphite carbon, subtle royal blue, bright white",
];

function loadUsed() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    return JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
  } catch {
    return [];
  }
}

function saveUsed(entries) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(entries, null, 2) + "\n", "utf8");
}

function existingWebpCount() {
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function generateOne(item, idx) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(
      `[SKIP] ${item.slug}.webp already exists (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`
    );
    return;
  }

  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`SAFETY BLOCK: ${item.slug} is not an approved requiresImage transactional item.`);
  }

  const currentTotal = existingWebpCount();
  if (currentTotal >= MAX_TOTAL_IMAGES) {
    throw new Error(
      `HARD LIMIT REACHED: ${currentTotal}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`
    );
  }

  const angle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 5) % SETTINGS.length];
  const palette = PALETTES[(idx * 2) % PALETTES.length];

  const prompt = [
    item.uniqueVisualBrief,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Camera angle: ${angle}`,
    `Color palette: ${palette}`,
    "No text, no labels, no logos, no watermarks.",
  ].join(". ");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qpdp-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  let outBuf = rawBuf;
  let quality = 78;
  let width = 840;
  let height = 560;

  while (quality >= 38) {
    outBuf = await sharp(rawBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
    if (outBuf.length < MAX_BYTES) break;
    quality -= 8;
  }

  if (outBuf.length >= MAX_BYTES) {
    width = 720;
    height = 480;
    outBuf = await sharp(rawBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  if (outBuf.length >= MAX_BYTES) {
    throw new Error(`Could not compress ${item.slug}.webp below 100 KB (${outBuf.length} bytes)`);
  }

  fs.writeFileSync(outPath, outBuf);

  const used = loadUsed().filter((u) => u.slug !== item.slug);
  used.push({
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    setting,
    lighting,
    angle,
    palette,
    model: "gpt-image-2.5-flare",
    quality: "low",
    width,
    height,
    bytes: outBuf.length,
    createdAt: new Date().toISOString(),
  });
  saveUsed(used);

  console.log(
    `[OK] ${item.slug}.webp (${(outBuf.length / 1024).toFixed(1)} KB, ${width}x${height}) [${existingWebpCount()}/${MAX_TOTAL_IMAGES}]`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const required = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);

  if (required.length > MAX_TOTAL_IMAGES) {
    throw new Error(`SEO plan has ${required.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
  }

  if (args.includes("--all-required")) {
    for (let i = 0; i < required.length; i++) {
      await generateOne(required[i], i);
    }
    console.log(`Done! Total WebP images: ${existingWebpCount()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const idx = required.findIndex((r) => r.slug === slug);
    if (idx < 0) throw new Error(`Slug ${slug} is not in the approved 20 requiresImage list.`);
    await generateOne(required[idx], idx);
    return;
  }

  console.log("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
