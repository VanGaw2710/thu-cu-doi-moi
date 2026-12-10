import { DOCS_NAV } from '@/data/dmx-ds/docs/nav';
import { PATTERNS, patternSlug } from '@/data/dmx-ds/docs/patterns';
import { DS_TIER, type DsNavSection, type DsNavTier } from '@/lib/ds-nav';

/** 1 nhóm mục lục DS ĐMX (phẳng) — trang có href theo URL gốc của DS (/patterns/product-card…) */
export type DmxDsNavGroup = { id: string; title: string; pages: Array<{ title: string; href: string }> };

/**
 * Mục lục DOCS_NAV của DS ĐMX → nhóm phẳng (nhóm con cấp 3 thành nhóm riêng "Thành phần Core Flow · Buybox").
 * Dùng chung DMX-Global (đủ) · DMX-Current (lọc theo prototype dự án — dmx-current/usage.ts). Tách khỏi page.tsx 2026-11-22.
 */
export const DMX_DS_NAV: DmxDsNavGroup[] = DOCS_NAV.flatMap((g) => {
  const label = g.section ? `${g.section} · ${g.title}` : g.title;
  const strip = (pages: typeof g.pages) => pages.map((p) => ({ title: p.title, href: p.href }));
  return g.subgroups
    ? g.subgroups.map((s) => ({ id: s.id, title: `${g.title} · ${s.title}`, pages: strip(s.pages) }))
    : [{ id: g.id, title: label, pages: strip(g.pages) }];
}).filter((g) => g.pages.length);

const LEVEL = { molecules: 'Molecule', organisms: 'Organism' } as const;
const PATTERN_LEVEL = new Map(PATTERNS.map((p) => [`/patterns/${patternSlug(p.name)}`, LEVEL[p.level]]));
/** Nhãn cấp bên phải mục lục — như ZEN (Atom · Molecule…) */
function levelOf(href: string) {
  if (href.startsWith('/components/')) return 'Atom';
  if (href.startsWith('/templates/')) return 'Template';
  return PATTERN_LEVEL.get(href);
}
const tierOf = (href: string): keyof typeof DS_TIER =>
  href.startsWith('/getting-started/') ? 'start' : href.startsWith('/foundations/') ? 'foundation' : 'component';
const slugOf = (href: string) => href.replace(/^\//, '').replace(/\//g, '-');

/**
 * Adapter khung ZEN (src/lib/ds-nav.ts, 2026-11-22 user): nhóm DS ĐMX → 3 tầng Bắt đầu · Foundation · Components theo URL trang.
 * Tầng Components giữ nhóm con của DS (Cơ bản · Thành phần Core Flow · … · Khối theo trang · … · Trang mẫu — QC 2026-11-05), bỏ tiền tố "Component(s) · ".
 * `base` = tiền tố route workspace (/design-system/dmx-global).
 */
export function dmxTiers(groups: DmxDsNavGroup[], base: string): DsNavTier[] {
  const tiers = (Object.keys(DS_TIER) as Array<keyof typeof DS_TIER>).map((id) => ({ id, title: DS_TIER[id], sections: [] as DsNavSection[] }));
  for (const g of groups) {
    const tier = tiers.find((t) => t.id === tierOf(g.pages[0].href))!;
    tier.sections.push({
      id: g.id,
      // Panel hẹp: "Thành phần Core Flow · Card sản phẩm" → "Thành phần · Card sản phẩm" · "Khối theo trang · Trang chủ" → "Khối · Trang chủ"
      title: g.title.replace(/^Components? · /, '').replace(/^Thành phần Core Flow · /, 'Thành phần · ').replace(/^Khối theo trang · /, 'Khối · '),
      items: g.pages.map((p) => ({ id: slugOf(p.href), name: p.title, href: `${base}${p.href}`, level: levelOf(p.href), keywords: `${p.href} ${g.title}` })),
    });
  }
  // Tầng chỉ có 1 nhóm (Bắt đầu · Foundation) → danh sách phẳng như ZEN
  return tiers
    .filter((t) => t.sections.length)
    .map((t) => (t.sections.length === 1 ? { ...t, sections: [{ ...t.sections[0], title: undefined }] } : t));
}
