/**
 * Asset cho chế độ Asset của tab Design System (PLAN §5.11 B) — CHỈ ĐỌC:
 *   ZEN Kaiz · Ảnh demo = public/zen/<thư mục>/<file> (bản sync ZEN: avatars · images · logo) → chép link /zen/…
 *   ZEN Kaiz · Font     = họ font trong token typography (`families` của tokens.generated) → chép biến CSS khai trong @theme của
 *                         src/styles/tokens.css (`--font-sans: …, "Inter", …`); họ không có biến → chép tên họ
 *   Dự án · Ảnh         = kho project/assets/manifest.json (assets.ts) → chép link /assets/…
 * Icon ZEN (1.585 glyph) KHÔNG qua đây — client đọc thẳng src/lib/asset-icons.ts (chỉ chunk trang Asset).
 * Lên live: route đọc đĩa lúc chạy → next.config.ts khai outputFileTracingIncludes cho /design-system/asset.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { tokens } from '../../components/zen/docs/data/tokens.generated.ts';
import { ASSETS_DIR, type AssetEntry } from './assets.ts';
import { ROOT } from './root.ts';

export type AssetKind = 'icon' | 'anh' | 'font';

/** 1 ô trong lưới Asset — dữ liệu thuần (server → client) */
export type AssetItem = {
  /** Đuôi data-id `…-item-{id}` */
  id: string;
  /** Nhóm (ASSET_GROUPS ở src/lib/ds-nav.ts) */
  group: string;
  kind: AssetKind;
  /** Tên dưới ô */
  name: string;
  /** Chữ chép khi bấm ô */
  copy: string;
  /** Ảnh: link xem trước */
  src?: string;
  /** Font: giá trị font-family để vẽ chữ mẫu */
  font?: string;
  /** Chữ thêm cho tooltip + ô tìm */
  hint?: string;
};

const IMAGE = /\.(?:jpe?g|png|webp|avif|gif|svg)$/i;
const idOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const byName = (a: string, b: string) => a.localeCompare(b, 'vi', { numeric: true });

async function zenImages(): Promise<AssetItem[]> {
  const dir = path.join(ROOT, 'public', 'zen');
  const out: AssetItem[] = [];
  const walk = async (rel: string) => {
    const entries = await readdir(path.join(dir, rel), { withFileTypes: true }).catch(() => []);
    for (const e of entries.sort((a, b) => byName(a.name, b.name))) {
      const p = rel ? `${rel}/${e.name}` : e.name;
      if (e.isDirectory()) await walk(p);
      else if (IMAGE.test(e.name)) out.push({ id: `zen-${idOf(p)}`, group: 'zen-kaiz', kind: 'anh', name: p, copy: `/zen/${p}`, src: `/zen/${p}`, hint: rel });
    }
  };
  await walk('');
  return out;
}

async function zenFonts(): Promise<AssetItem[]> {
  const css = await readFile(path.join(ROOT, 'src', 'styles', 'tokens.css'), 'utf8').catch(() => '');
  const theme = css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? '';
  /** họ font → biến CSS (`--font-sans: var(--font-inter), "Inter", …` → Inter → --font-sans) */
  const varOf = new Map<string, string>();
  for (const m of theme.matchAll(/(--font-[a-z0-9-]+):\s*([^;]+);/g)) {
    const family = m[2].match(/"([^"]+)"/)?.[1];
    if (family && !varOf.has(family)) varOf.set(family, m[1]);
  }
  const roles = new Map<string, string[]>();
  for (const [role, family] of Object.entries(tokens.families as Record<string, string>)) roles.set(family, [...(roles.get(family) ?? []), role]);
  return [...roles].map(([family, rs]) => {
    const v = varOf.get(family);
    return { id: `font-${idOf(family)}`, group: 'zen-kaiz', kind: 'font', name: family, copy: v ? `var(${v})` : family, font: v ? `var(${v})` : family, hint: rs.join(' · ') };
  });
}

async function projectImages(): Promise<AssetItem[]> {
  const manifest = JSON.parse(await readFile(path.join(ASSETS_DIR, 'manifest.json'), 'utf8').catch(() => '{}')) as Record<string, AssetEntry>;
  return Object.entries(manifest)
    .map(([hash, e]) => {
      // Xem trước = bản nhỏ nhất (webp nhiều cỡ), chép = link mặc định (bản lớn nhất)
      const small = e.widths?.length ? e.src.replace(/-\d+\.webp$/, `-${Math.min(...e.widths)}.webp`) : e.src;
      return { id: `du-an-${hash}`, group: 'du-an', kind: 'anh' as const, name: e.from?.[0] ?? e.alt ?? path.basename(e.src), copy: e.src, src: small, hint: e.alt };
    })
    .sort((a, b) => byName(a.name, b.name));
}

/** Mọi asset trừ icon, theo thứ tự cây (nhóm → loại) */
export async function getDsAssets(): Promise<AssetItem[]> {
  const [images, fonts, project] = await Promise.all([zenImages(), zenFonts(), projectImages()]);
  return [...images, ...fonts, ...project];
}
