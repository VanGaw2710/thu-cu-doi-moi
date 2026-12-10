#!/usr/bin/env node
/**
 * Kho ảnh của repo (workspace — PROPOSAL §4.3 · back-port từ DMX-AI-UI 2026-11-22).
 *   node scripts/assets-add.mjs <file|thư mục>… [--base <thư mục>]
 * Mỗi ảnh: băm nội dung (16 hex) → đã có trong manifest thì chỉ in link · chưa có thì ghi vào project/assets/files/:
 *   - PNG / JPG / WebP → WebP các cỡ 480 / 960 / 1440 nhỏ hơn ảnh gốc + 1 bản đúng cỡ gốc (tối đa 2880 — hero nét trên retina).
 *     KHÔNG phóng to. Link mặc định (`src`) = bản lớn nhất → hiện y như ảnh gốc
 *   - SVG → giữ vector, chép nguyên `<hash>.svg` (đổi sang WebP là mất nét)
 * Ghi project/assets/manifest.json (id = hash). `--base`: ghi đường dẫn gốc (tính từ base) vào `from` →
 * route /assets trả 308 từ link cũ sang link mới (src/app/assets/[...path]/route.ts).
 * Link trong repo KHÔNG ghi domain: /assets/<hash>-<cỡ>.webp
 */
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const DIR = path.join(ROOT, 'project', 'assets');
const FILES = path.join(DIR, 'files');
const MANIFEST = path.join(DIR, 'manifest.json');
const WIDTHS = [480, 960, 1440];
const MAX = 2880;
const RASTER = /\.(png|jpe?g|webp)$/i;

const args = process.argv.slice(2);
const bi = args.indexOf('--base');
const base = bi >= 0 ? path.resolve(args.splice(bi, 2)[1]) : null;
if (!args.length) {
  console.error('Dùng: node scripts/assets-add.mjs <file|thư mục>… [--base <thư mục>]');
  process.exit(1);
}

const walk = async (p) =>
  (await stat(p)).isDirectory()
    ? (await Promise.all((await readdir(p)).sort().map((n) => walk(path.join(p, n))))).flat()
    : [p];

const manifest = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'));
await mkdir(FILES, { recursive: true });
const today = new Date().toLocaleDateString('sv'); // giờ máy (toISOString là UTC — lệch ngày)
let added = 0;

for (const file of (await Promise.all(args.map((a) => walk(path.resolve(a))))).flat()) {
  const svg = /\.svg$/i.test(file);
  if (!svg && !RASTER.test(file)) continue;
  const buf = await readFile(file);
  const id = createHash('sha256').update(buf).digest('hex').slice(0, 16);
  const from = base ? path.relative(base, file).split(path.sep).join('/') : path.basename(file);
  let entry = manifest[id];
  if (!entry) {
    if (svg) {
      await writeFile(path.join(FILES, `${id}.svg`), buf);
      entry = { kind: 'local', src: `/assets/${id}.svg` };
    } else {
      const { width, height } = await sharp(buf).metadata();
      const top = Math.min(width, MAX);
      const widths = [...WIDTHS.filter((w) => w < top), top];
      for (const w of widths) {
        await sharp(buf).resize({ width: w }).webp({ quality: 85, alphaQuality: 100, effort: 6 }).toFile(path.join(FILES, `${id}-${w}.webp`));
      }
      entry = { kind: 'local', src: `/assets/${id}-${top}.webp`, widths, w: top, h: Math.round((height * top) / width) };
    }
    entry.from = [];
    entry.added = today;
    manifest[id] = entry;
    added++;
  }
  if (!entry.from.includes(from)) entry.from.push(from);
  console.log(`${entry.src}\t${from}`);
}

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
console.error(`${added} ảnh mới · manifest ${Object.keys(sorted).length} ảnh`);
