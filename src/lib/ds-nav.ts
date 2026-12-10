/**
 * Khung Design System theo ZEN Kaiz (2026-11-22 user: "từ ZEN Kaiz dựng 1 template — dựng DS khác sẽ follow theo structure và UI của ZEN").
 * MỌI thư viện ở tab Design System dùng chung 1 mục lục (DsNavPanel) + cùng cấu trúc trang:
 *
 *   Mục lục 3 tầng như ZEN: Bắt đầu · Foundation · Components. v2 (2026-11-29, PLAN §5.11 A): tầng = tab có số, trong tab là cây kẻ dọc
 *   TẦNG → nhóm (`sections`, vd ZEN Components theo cấp Atom · Molecule · Organism) → trang. Bỏ nhãn cấp bên phải từng dòng.
 *   Trang: breadcrumb {thư viện / DS} › {tầng} › {tên} · tiêu đề · mô tả · chip (cấp…) · từng mục = tiêu đề trái + Segmented Hiển thị · Rule · Code phải
 *          + khung nội dung · cột "Trong trang này" · Trước / Tiếp.
 *
 * Thêm 1 DS mới:
 *   1. project/libraries.json: `{ id, label, "route": true }` → route riêng `src/app/(workspace)/design-system/<id>/[...path]/page.tsx`
 *      (rail đi thẳng trang đầu của DS đó → thêm case ở `design-system/entry.ts`)
 *   2. Adapter: dữ liệu mục lục của DS → `DsNavTier[]` (gom theo 3 tầng; nhóm con = `sections`) — mẫu: zenTiers (dưới) ·
 *      repo DMX-AI-UI có `dmxTiers` (design-system/dmx-global/nav.ts) cho DS nhiều nhóm con
 *   3. Nội dung: docs viết trong repo theo cấu trúc trang trên (mẫu ZEN: DocsArticle + DocSection) hoặc trang docs của chính DS nhúng iframe
 *      cùng origin (mẫu ở repo DMX-AI-UI: `DmxDsFrame` — trang docs của DS khác đã dựng theo cấu trúc ZEN)
 * File này không đọc fs — dùng được ở server lẫn client.
 */
import type { DocEntry, NavEntry } from '@/components/zen/docs/data/types';
import { matchQuery } from '@/lib/format';
import type { AssetItem, AssetKind } from '@/lib/store/ds-assets';

export type DsNavItem = {
  /** Đuôi data-id `…-item-{id}` */
  id: string;
  name: string;
  /** Link trang trong workspace */
  href: string;
  /** Chữ thêm cho ô tìm (keywords, mô tả, tên section…) */
  keywords?: string;
};

/** Nhóm con trong 1 tầng — `title` rỗng = danh sách phẳng (không tiêu đề nhóm) */
export type DsNavSection = { id: string; title?: string; items: DsNavItem[] };

export type DsNavTier = { id: string; title: string; sections: DsNavSection[] };

/** 3 tầng của ZEN Kaiz — DS khác gom về đúng các tầng này */
export const DS_TIER = { start: 'Bắt đầu', foundation: 'Foundation', component: 'Components' } as const;

/** Thứ tự cấp atomic — cấp lạ xếp sau, trang không ghi cấp vào nhóm "Khác" */
const LEVEL_ORDER = ['Atom', 'Molecule', 'Organism', 'Template', 'Page'];
const LEVEL_OTHER = 'Khác';
const levelRank = (l: string) => (LEVEL_ORDER.includes(l) ? LEVEL_ORDER.indexOf(l) : l === LEVEL_OTHER ? 99 : 50);

/** ZEN Kaiz: nav sinh bởi gen-registry (kind = start · foundation · component) → 3 tầng.
 *  Bắt đầu / Foundation = 1 danh sách phẳng · Components = nhóm theo `level` (Atom 15 · Molecule 16 · Organism 6), giữ thứ tự docs trong nhóm */
export function zenTiers(nav: NavEntry[], lib: string): DsNavTier[] {
  const item = (e: NavEntry): DsNavItem => ({
    id: e.slug,
    name: e.name,
    href: `/design-system/${lib}/${e.slug}`,
    keywords: [e.slug, e.group, e.level, e.keywords, e.description, ...e.sections.map((s) => s.title)].join(' '),
  });
  return (Object.keys(DS_TIER) as Array<keyof typeof DS_TIER>)
    .map((kind): DsNavTier => {
      const entries = nav.filter((e) => e.kind === kind);
      if (kind !== 'component') return { id: kind, title: DS_TIER[kind], sections: [{ id: kind, items: entries.map(item) }] };
      const levels = [...new Set(entries.map((e) => e.level || LEVEL_OTHER))].sort((a, b) => levelRank(a) - levelRank(b));
      return {
        id: kind,
        title: DS_TIER[kind],
        sections: levels.map((lv) => ({
          id: `${kind}-${lv.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
          title: lv,
          items: entries.filter((e) => (e.level || LEVEL_OTHER) === lv).map(item),
        })),
      };
    })
    .filter((t) => t.sections.some((s) => s.items.length));
}

/** Số kiểu Việt: 1585 → "1.585" */
export const fmtCount = (n: number) => n.toLocaleString('vi-VN');

/** Chân panel ZEN — đếm từ registry + token, không gõ tay: `37 component · 37 có ví dụ · 26 cấp chữ` */
export function zenStats(entries: DocEntry[], typeScale: number): string[] {
  const comps = entries.filter((e) => e.kind === 'component');
  return [`${comps.length} component`, `${comps.filter((e) => e.hasExamples).length} có ví dụ`, `${typeScale} cấp chữ`];
}

/* ───────────── Chế độ Asset (PLAN §5.11 B) — route /design-system/asset ───────────── */

export const DS_ASSET_HREF = '/design-system/asset';

/** Nhóm → loại, theo thứ tự cây. Nhãn loại theo nhóm (ảnh của ZEN là ảnh demo, của dự án là ảnh thật) */
export const ASSET_GROUPS: Array<{ id: string; label: string; kinds: Array<{ id: AssetKind; label: string }> }> = [
  { id: 'zen-kaiz', label: 'ZEN Kaiz', kinds: [{ id: 'icon', label: 'Icon' }, { id: 'anh', label: 'Ảnh demo' }, { id: 'font', label: 'Font' }] },
  { id: 'du-an', label: 'Dự án', kinds: [{ id: 'anh', label: 'Ảnh' }] },
];

export type AssetTree = {
  total: number;
  groups: Array<{ id: string; label: string; count: number; kinds: Array<{ id: AssetKind; label: string; count: number }> }>;
};

/** Cây Tất cả → nhóm → loại kèm số — bỏ loại / nhóm rỗng */
export function assetTree(items: AssetItem[]): AssetTree {
  const n = new Map<string, number>();
  for (const a of items) n.set(`${a.group}/${a.kind}`, (n.get(`${a.group}/${a.kind}`) ?? 0) + 1);
  const groups = ASSET_GROUPS.map((g) => {
    const kinds = g.kinds.map((k) => ({ ...k, count: n.get(`${g.id}/${k.id}`) ?? 0 })).filter((k) => k.count);
    return { id: g.id, label: g.label, count: kinds.reduce((s, k) => s + k.count, 0), kinds };
  }).filter((g) => g.count);
  return { total: items.length, groups };
}

/** Ô tìm Asset: tên file + gợi ý (tên export icon, thư mục, vai trò font), bỏ dấu */
export const matchAsset = (a: AssetItem, q: string) => matchQuery(`${a.name} ${a.hint ?? ''}`, q);

/** Bộ lọc Asset nằm ở query `?nhom=&loai=&q=` — reload giữ chỗ, 2 khối client (AssetNavPanel · AssetGrid) đọc chung */
export type AssetFilter = { group: string; kind: string; q: string };

export function readAssetFilter(sp: { get(key: string): string | null }): AssetFilter {
  return { group: sp.get('nhom') ?? '', kind: sp.get('loai') ?? '', q: sp.get('q') ?? '' };
}

/** Ghi bộ lọc vào URL bằng history.replaceState — Next đồng bộ useSearchParams, không hỏi lại server, không thêm mục lịch sử. Chỉ gọi ở client */
export function writeAssetFilter(f: AssetFilter) {
  const p = new URLSearchParams();
  if (f.group) p.set('nhom', f.group);
  if (f.kind) p.set('loai', f.kind);
  if (f.q) p.set('q', f.q);
  const qs = p.toString();
  window.history.replaceState(null, '', `${window.location.pathname}${qs ? `?${qs}` : ''}`);
}
