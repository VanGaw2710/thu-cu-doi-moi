import { dsPath } from '@/data/dmx-ds/ds-path';
// Chỉ gọi từ Server Component (đọc file lúc build)
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/** Token đọc thẳng từ khối `@theme` của globals.css lúc build — thêm / đổi token là trang docs tự cập nhật, không chép tay giá trị. */
export interface Token {
  /** Tên sau `--`, vd `color-action` */
  name: string;
  value: string;
  /** Comment cùng dòng (nguồn DS / QC) */
  note: string;
}

let cache: Token[] | null = null;

export function readTokens(): Token[] {
  if (cache) return cache;
  const css = readFileSync(dsPath('src/app/globals.css'), 'utf8');
  const theme = css.slice(css.indexOf('@theme'), css.indexOf('@layer base'));
  const out: Token[] = [];
  for (const line of theme.split('\n')) {
    const m = line.match(/^\s*--([a-z0-9-]+):\s*([^;]+);\s*(?:\/\*\s*(.*?)\s*\*\/)?/);
    if (!m || m[2].trim() === 'initial') continue;
    out.push({ name: m[1], value: m[2].trim(), note: m[3] ?? '' });
  }
  cache = out;
  return out;
}

export function tokensWithPrefix(prefix: string): Token[] {
  return readTokens().filter((t) => t.name.startsWith(prefix) && !t.name.includes('--'));
}

/** Nhóm màu theo vai trò — đoán theo tên token, thứ tự giữ như globals.css */
const COLOR_GROUPS: { id: string; title: string; lead: string; match: (n: string) => boolean }[] = [
  {
    id: 'neutral',
    title: 'Neutral — nền, chữ, viền',
    lead: 'Bảng màu live DMX (2026-10-07). Hex đặc, không alpha — viền alpha chồng nhau thành vệt đậm nhạt.',
    match: (n) => /^(bg-|text-|border-|control-border|rating-empty|wire-)/.test(n),
  },
  {
    id: 'brand',
    title: 'Brand theo vai trò',
    lead: 'Đặt tên theo VAI TRÒ (action, link, selected) để không gán nhầm sắc xanh.',
    match: (n) => /^(action|link|selected|brand)/.test(n),
  },
  {
    id: 'status',
    title: 'Trạng thái',
    lead: 'Lỗi, cảnh báo, miễn phí — kèm nền đi cặp.',
    match: (n) => /^(error|warning|free|sale-status)/.test(n),
  },
  {
    id: 'commerce',
    title: 'Commerce',
    lead: 'Giá, khuyến mãi, xếp hạng, giao hàng, Flash Sale, gói dịch vụ. Literal — không trỏ sang DS.',
    match: (n) =>
      /^(price|promo|rank|delivery|clearance|fs-|cta-|premium|suggest|pkg-|variant|edge-label|hook-border)/.test(n),
  },
  {
    id: 'staging',
    title: 'Clone staging',
    lead: 'Đo bằng computed style từ staging.dienmayxanh.com. Một số cặp dưới AA — CHỈ dùng trong khối clone.',
    match: (n) => /^(header|keyword|heading|ink|border-soft|cate-badge|banner-close|more|card-tag|article)/.test(n),
  },
  {
    id: 'v2',
    title: 'Trang chủ v2 (thử nghiệm)',
    lead: 'Figma New Core 2026. Chưa qua PO — CHỈ dùng trong khối home-v2-*.',
    match: (n) => n.startsWith('v2-'),
  },
  {
    id: 'docs',
    title: 'Docs site',
    lead: 'Chỉ cho khung trang tài liệu này.',
    match: (n) => n.startsWith('docs-'),
  },
];

export function colorGroups() {
  const colors = tokensWithPrefix('color-').map((t) => ({ ...t, name: t.name.slice('color-'.length) }));
  const used = new Set<string>();
  const groups = COLOR_GROUPS.map((g) => {
    const items = colors.filter((c) => !used.has(c.name) && g.match(c.name));
    items.forEach((c) => used.add(c.name));
    return { ...g, items };
  });
  const rest = colors.filter((c) => !used.has(c.name));
  if (rest.length) groups.push({ id: 'other', title: 'Khác', lead: '', match: () => true, items: rest });
  return groups.filter((g) => g.items.length);
}

/** Tỉ lệ tương phản WCAG trên nền trắng — null khi không phải hex đặc */
export function contrastOnWhite(hex: string): number | null {
  const m = hex.match(/^#([0-9a-f]{6})$/i);
  if (!m) return null;
  const lum = [0, 2, 4]
    .map((i) => parseInt(m[1].slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const l = 0.2126 * lum[0] + 0.7152 * lum[1] + 0.0722 * lum[2];
  return 1.05 / (l + 0.05);
}

/** Khối `@theme { … }` chép được cho tab Code — giữ comment nguồn */
export const themeCode = (rows: Token[], usage?: string) =>
  `@theme {\n${rows.map((t) => `  --${t.name}: ${t.value};${t.note ? ` /* ${t.note} */` : ''}`).join('\n')}\n}${usage ? `\n\n${usage}` : ''}`;

