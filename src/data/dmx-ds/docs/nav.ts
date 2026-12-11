import { PAGE_TAGS, PAGE_TAG_LABEL, PATTERNS, PATTERN_FEATURES, patternPlaces, patternSlug, type PageTag } from './patterns';
import { RULES, SECTION_RULES } from './rules';
import { TEMPLATES } from './templates';

/** Menu trái + thứ tự trang (nút Trước / Sau cuối trang đọc từ đây). Thêm trang: tạo route trong `src/app/(docs)/` rồi thêm 1 dòng. */
export interface DocsPage {
  title: string;
  href: string;
  /** Chỉ trang Pattern — tag vị trí đặt component (Mọi trang · Trang chủ · Trang ngành · Trang sản phẩm) */
  tags?: PageTag[];
}

export interface DocsGroup {
  id: string;
  title: string;
  pages: DocsPage[];
  /** Nhãn khối trên menu trái — các nhóm cùng `section` nằm chung 1 khối, mỗi nhóm thu gọn được. Bỏ trống = nhóm phẳng, tiêu đề làm nhãn */
  section?: string;
  /** Nhóm con (cấp 3, thu gọn được — QC 2026-11-05). Có thì `pages` = các nhóm con nối theo thứ tự (nút Trước / Sau, đếm số) */
  subgroups?: DocsSubgroup[];
}

export interface DocsSubgroup {
  id: string;
  title: string;
  pages: DocsPage[];
}

function patternPage(p: (typeof PATTERNS)[number]): DocsPage {
  return { title: p.name, href: `/patterns/${patternSlug(p.name)}`, tags: patternPlaces(p) };
}

// "Thành phần Core Flow" chia nhóm con theo tính năng `feature` (QC 2026-11-05: 1 danh sách A→Z ~75 mục quá dài, khó tìm) —
// nhóm theo thứ tự luồng trang của PATTERN_FEATURES, trong nhóm A→Z; tính năng không có molecule (Khung trang) không dựng nhóm.
// Bỏ tiền tố "PDP · " (Buybox · Kịch bản bán hàng nằm ngay dưới "Trang sản phẩm (PDP)") — sidebar cấp 3 hẹp, "PDP · Kịch bản bán hàng" bị cắt
// QC UI 2026-11-17 #15: Bottom sheet + Popup (feature `overlay`) là khung dùng chung → lên nhóm "Cơ bản", không lặp trong "Thành phần Core Flow"
const BASIC_FEATURES = ['overlay'];
// QC UI 2026-11-17 #6: Breadcrumb dùng nhiều trang → component cơ bản
const BASIC_NAMES = ['Breadcrumb'];
const isBasic = (p: { name: string; feature: string }) => BASIC_FEATURES.includes(p.feature) || BASIC_NAMES.includes(p.name);
const PART_GROUPS: DocsSubgroup[] = PATTERN_FEATURES.filter(([feature]) => !BASIC_FEATURES.includes(feature)).map(([feature, title]) => ({
  id: `parts-${feature}`,
  title: title.replace(/^PDP · /, ''),
  pages: PATTERNS.filter((p) => p.level === 'molecules' && p.feature === feature && !isBasic(p))
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(patternPage),
})).filter((g) => g.pages.length);

// tag chưa có organism → không dựng nhóm rỗng. Giỏ hàng · Thanh toán · Thankyou có khối từ 2026-11-05 (QC: 18 component vùng trang mẫu dời sang organisms)
const BLOCK_GROUPS: DocsSubgroup[] = PAGE_TAGS.map(([tag, title]) => ({
  id: `blocks-${tag}`,
  title,
  pages: PATTERNS.filter((p) => p.level === 'organisms' && patternPlaces(p)[0] === tag).map(patternPage),
})).filter((g) => g.pages.length);

/** 3 tầng theo ZEN Kaiz (2026-11-22, user DMX-AI-UI: "đồng bộ 1 layout và cấu trúc tương tự ZEN Kaiz"): Bắt đầu · Foundation · Components.
 *  Cơ bản · Thành phần Core Flow · Khối theo trang · Trang mẫu thành nhóm (thu gọn được) dưới tầng Components — giữ nguyên nhóm con QC 2026-11-05 */
export const DOCS_TIERS = { start: 'Bắt đầu', foundation: 'Foundation', component: 'Components' } as const;

export const DOCS_NAV: DocsGroup[] = [
  {
    id: 'getting-started',
    title: 'Bắt đầu',
    pages: [
      { title: 'Tổng quan', href: '/getting-started/overview' },
      { title: 'Cách dùng', href: '/getting-started/usage' },
    ],
  },
  {
    id: 'foundations',
    title: DOCS_TIERS.foundation,
    pages: [
      { title: 'Màu sắc', href: '/foundations/colors' },
      { title: 'Chữ', href: '/foundations/typography' },
      { title: 'Khoảng cách & bo góc', href: '/foundations/spacing' },
      { title: 'Đổ bóng & chuyển động', href: '/foundations/elevation' },
      { title: 'Icon', href: '/foundations/icons' },
      { title: 'Logo & thương hiệu', href: '/foundations/brand' },
      { title: 'Illustration', href: '/foundations/illustration' },
    ],
  },
  // Tái cấu trúc 2026-10-29 (QC): thành phần dùng lại (molecule) gom vào "Component" xếp A→Z, gắn tag vị trí — PolicyStrip, ProductCard… nằm nhiều trang
  // nên không chia theo trang nữa. Khối lớn (organism) gom theo trang đặt nó. Trước: 7 nhóm Core Flow theo tính năng
  {
    id: 'components',
    title: 'Cơ bản',
    section: DOCS_TIERS.component,
    pages: [
      { title: 'Button', href: '/components/button' },
      { title: 'IconButton', href: '/components/icon-button' },
      { title: 'Badge', href: '/components/badge' },
      { title: 'DeliveryBadge', href: '/components/delivery-badge' },
      { title: 'AiAvatar', href: '/components/ai-avatar' },
      { title: 'WireBox', href: '/components/wire-box' },
      ...PATTERNS.filter(isBasic).map(patternPage),
    ],
  },
  {
    id: 'parts',
    title: 'Thành phần Core Flow',
    section: DOCS_TIERS.component,
    subgroups: PART_GROUPS,
    pages: PART_GROUPS.flatMap((g) => g.pages),
  },
  // Khối (organism) theo trang — khối ở nhiều trang (vd CoreHeader "Mọi trang") chỉ nằm nhóm tag đầu tiên.
  // 2026-11-22 (khung ZEN): từ khối riêng "Khối theo trang" thành 1 nhóm của tầng Components, mỗi trang 1 nhóm con (id giữ `blocks-{tag}`)
  {
    id: 'blocks',
    title: 'Khối theo trang',
    section: DOCS_TIERS.component,
    subgroups: BLOCK_GROUPS,
    pages: BLOCK_GROUPS.flatMap((g) => g.pages),
  },
  // Trang mẫu (QC 2026-10-29): 3 trang chốt dựng sẵn — copy cả trang, chỉ mở vùng của luồng cần làm
  { id: 'templates', title: 'Trang mẫu', section: DOCS_TIERS.component, pages: TEMPLATES.map((t) => ({ title: t.title, href: `/templates/${t.slug}` })) },
];

/** Tầng ZEN của 1 trang (breadcrumb "ĐMX › Components › Button", chip cấp) */
export function docsTier(href: string): string {
  if (href.startsWith('/getting-started/')) return DOCS_TIERS.start;
  if (href.startsWith('/foundations/')) return DOCS_TIERS.foundation;
  return DOCS_TIERS.component;
}

export const DOCS_PAGES: (DocsPage & { group: string })[] = DOCS_NAV.flatMap((g) => {
  const label = g.section ? `${g.section} · ${g.title}` : g.title;
  // Trang trong nhóm con: nhãn nhóm (kết quả tìm) thêm tên nhóm con — "Components · Thành phần Core Flow · PDP · Buybox"
  return g.subgroups ? g.subgroups.flatMap((s) => s.pages.map((p) => ({ ...p, group: `${label} · ${s.title}` }))) : g.pages.map((p) => ({ ...p, group: label }));
});

// ── Ô tìm kiếm header (QC 2026-10-29): tên trang + nhóm + tên biến thể + mục đích (tab Rule) — so khớp không dấu
export const normVi = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');

export interface DocsSearchItem extends DocsPage {
  group: string;
  /** Mô tả ngắn hiện dưới tên trong kết quả */
  hint: string;
  /** Chuỗi đã chuẩn hoá để so khớp */
  key: string;
  /** Tên trang đã chuẩn hoá — khớp ở tên xếp trước */
  titleKey: string;
  /** Nhãn tag vị trí đã chuẩn hoá — khớp tag xếp ngay sau khớp tên */
  tagKey: string;
}

export const DOCS_SEARCH: DocsSearchItem[] = DOCS_PAGES.map((p) => {
  const pat = PATTERNS.find((x) => `/patterns/${patternSlug(x.name)}` === p.href);
  const rule = pat ? RULES[pat.name] : undefined;
  const sections = pat ? pat.sections.map((s) => s.title).join(' ') : '';
  const extra = Object.entries(SECTION_RULES)
    .filter(([k]) => p.href.endsWith('/' + k.split('-')[0]) || p.href.includes(k.split('-').slice(0, 2).join('-')))
    .map(([, r]) => r.purpose)
    .join(' ');
  const hint = rule?.purpose ?? (pat ? pat.sections.map((s) => s.title).join(' · ') : p.group);
  // Tên CamelCase tách thành từ ("HomeFlashSale" → "home flash sale") để gõ "flash sale" khớp tên trước
  const words = p.title.replace(/([a-z0-9])([A-Z])/g, '$1 $2');
  const notes = pat ? pat.sections.map((s) => s.note ?? '').join(' ') : '';
  const ruleText = rule ? [rule.purpose, ...rule.usedOn, ...rule.groups.flatMap((g) => [g.title, ...g.items]), ...Object.values(rule.sections ?? {}).flat()].join(' ') : '';
  // Tag vị trí tìm được: gõ "trang ngành" / "trang chu" ra mọi component đặt ở đó
  const tags = (p.tags ?? []).map((t) => PAGE_TAG_LABEL[t]).join(' ');
  return { ...p, hint, titleKey: normVi(words), tagKey: normVi(tags), key: normVi([p.title, words, p.group, tags, sections, notes, ruleText, extra].join(' ')) };
});
