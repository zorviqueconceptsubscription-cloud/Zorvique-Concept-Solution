#!/usr/bin/env node
/**
 * Convert JPG / JPEG / PNG / TIFF images to WebP.
 *
 *   npm run images:webp
 *   npm run images:webp -- --quality=75 --max-width=1920 --overwrite
 *
 * Options
 *   --src=<dir>         Source directory   (default: public/images/originals)
 *   --out=<dir>         Output directory   (default: public/images/webp)
 *   --quality=<1-100>   WebP quality       (default: 80)
 *   --max-width=<px>    Downscale wider images, aspect ratio preserved
 *                       (default: 2400; 3840 for files in a hero/ folder — full-bleed images)
 *   --max-height=<px>   Downscale taller images, aspect ratio preserved (default: none)
 *   --overwrite         Re-convert even if the output already exists
 *
 * Originals are never modified. Subfolder structure is mirrored in the output.
 * Hard ceiling: 250 MB per source file and per generated file.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const MAX_BYTES = 250 * 1024 * 1024;
const EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.tif', '.tiff']);
const MIN_QUALITY = 40;
const QUALITY_STEP = 10;
const SCALE_STEP = 0.8;
const DEFAULT_MAX_WIDTH = 2400;
const HERO_MAX_WIDTH = 3840; // full-bleed hero images must stay sharp on 4K / retina screens

function parseArgs(argv) {
  const opts = {
    src: 'public/images/originals',
    out: 'public/images/webp',
    quality: 80,
    maxWidth: null, // null = folder-based default (see maxWidthFor)
    maxHeight: null,
    overwrite: false,
  };
  for (const arg of argv) {
    const [key, value] = arg.replace(/^--/, '').split('=');
    switch (key) {
      case 'src': opts.src = value; break;
      case 'out': opts.out = value; break;
      case 'quality': opts.quality = clampInt(value, 1, 100, 'quality'); break;
      case 'max-width': opts.maxWidth = clampInt(value, 1, 20000, 'max-width'); break;
      case 'max-height': opts.maxHeight = clampInt(value, 1, 20000, 'max-height'); break;
      case 'overwrite': opts.overwrite = true; break;
      default: throw new Error(`Unknown option: ${arg}`);
    }
  }
  return opts;
}

/** Explicit --max-width wins; otherwise hero/ images get a larger default. */
function maxWidthFor(rel, opts) {
  if (opts.maxWidth) return opts.maxWidth;
  return rel.split(path.sep)[0] === 'hero' ? HERO_MAX_WIDTH : DEFAULT_MAX_WIDTH;
}

function clampInt(value, min, max, name) {
  const n = Number.parseInt(value, 10);
  if (Number.isNaN(n) || n < min || n > max) throw new Error(`--${name} must be between ${min} and ${max}`);
  return n;
}

async function* walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (EXTENSIONS.has(path.extname(entry.name).toLowerCase())) yield full;
  }
}

const fmt = (bytes) =>
  bytes >= 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(2)} MB` : `${(bytes / 1024).toFixed(1)} KB`;

async function exists(file) {
  try { await fs.access(file); return true; } catch { return false; }
}

/** Encode, stepping quality then dimensions down until the result is under MAX_BYTES. */
async function encode(file, opts, maxWidth) {
  let quality = opts.quality;
  let width = maxWidth;
  let height = opts.maxHeight;
  const meta = await sharp(file).metadata();

  for (let attempt = 0; attempt < 12; attempt++) {
    const buffer = await sharp(file, { sequentialRead: true })
      .rotate() // honour EXIF orientation
      .resize({
        width: width ?? undefined,
        height: height ?? undefined,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (buffer.length < MAX_BYTES) return { buffer, quality };

    if (quality > MIN_QUALITY) {
      quality = Math.max(MIN_QUALITY, quality - QUALITY_STEP);
    } else {
      width = Math.round((width ?? meta.width) * SCALE_STEP);
      height = height ? Math.round(height * SCALE_STEP) : null;
    }
  }
  throw new Error('could not reduce output below 250 MB');
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const srcRoot = path.resolve(opts.src);
  const outRoot = path.resolve(opts.out);

  if (!(await exists(srcRoot))) {
    console.error(`Source directory not found: ${srcRoot}`);
    process.exit(1);
  }

  const stats = { processed: 0, skipped: 0, failed: 0, before: 0, after: 0 };
  console.log(`Converting ${path.relative(process.cwd(), srcRoot)} → ${path.relative(process.cwd(), outRoot)} (quality ${opts.quality})\n`);

  for await (const file of walk(srcRoot)) {
    const rel = path.relative(srcRoot, file);
    const target = path.join(outRoot, rel).replace(/\.(jpe?g|png|tiff?)$/i, '.webp');

    try {
      const { size } = await fs.stat(file);
      if (size > MAX_BYTES) {
        stats.failed++;
        console.error(`✗ ${rel} — rejected: ${fmt(size)} exceeds the 250 MB limit`);
        continue;
      }
      if (!opts.overwrite && (await exists(target))) {
        stats.skipped++;
        console.log(`– ${rel} — skipped (exists, use --overwrite)`);
        continue;
      }

      const { buffer, quality } = await encode(file, opts, maxWidthFor(rel, opts));
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, buffer);

      stats.processed++;
      stats.before += size;
      stats.after += buffer.length;
      const saved = ((1 - buffer.length / size) * 100).toFixed(1);
      const note = quality !== opts.quality ? ` (quality lowered to ${quality})` : '';
      console.log(`✓ ${rel} — ${fmt(size)} → ${fmt(buffer.length)} (${saved}% smaller)${note}`);
    } catch (err) {
      stats.failed++;
      console.error(`✗ ${rel} — failed: ${err.message}`);
    }
  }

  const totalSaved = stats.before ? ((1 - stats.after / stats.before) * 100).toFixed(1) : '0.0';
  console.log(
    `\nProcessed ${stats.processed} · Skipped ${stats.skipped} · Failed ${stats.failed}` +
      (stats.processed ? ` · ${fmt(stats.before)} → ${fmt(stats.after)} (${totalSaved}% saved)` : ''),
  );
  if (stats.failed) process.exitCode = 1;
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
