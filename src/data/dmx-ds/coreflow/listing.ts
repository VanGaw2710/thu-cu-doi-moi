/**
 * Dữ liệu trang ngành (listing) Core Flow — chép từ `dmx/DMXListing.dc.html` + `catalog-data.js` (DMX-AI-UI, 2026-10-28).
 * Chính sách / sắp xếp / nhu cầu tivi là nội dung DỰNG của prototype. Nhóm lọc dựng từ SP THẬT trong `products.json`.
 */
import { CORE_PRODUCTS, hashIdx, type CoreProduct } from '.';
import listingTivi from './listing-tivi.json';

/** 7 chính sách dải marquee đầu listing */
/** Thứ tự sắp xếp listing (QC 2026-10-18: mặc định Bán chạy · "Giảm giá" → "Khuyến mãi HOT" · 2 mục giá gộp nút "Giá ⌄"; QC 2026-10-21 bỏ "Đánh giá cao") */
export const LISTING_SORTS = [
  { key: 'bestsell', label: 'Bán chạy' },
  { key: 'relevance', label: 'Nổi bật' },
  { key: 'discount', label: 'Khuyến mãi HOT' },
  { key: 'newest', label: 'Mới nhất' },
] as const;
export const PRICE_SORTS = [
  { key: 'priceAsc', label: 'Giá thấp → cao' },
  { key: 'priceDesc', label: 'Giá cao → thấp' },
] as const;
export type ListingSortKey = (typeof LISTING_SORTS)[number]['key'] | (typeof PRICE_SORTS)[number]['key'];
/** QC 2026-11-09: TẠM ẨN tab "Nổi bật" (relevance) — bỏ key khỏi set này để hiện lại; sort `relevance` truyền vào vẫn chạy */
export const LISTING_SORT_HIDE: ReadonlySet<ListingSortKey> = new Set<ListingSortKey>(['relevance']);

export function sortProducts(list: CoreProduct[], key: ListingSortKey) {
  const f: Partial<Record<ListingSortKey, (a: CoreProduct, b: CoreProduct) => number>> = {
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    discount: (a, b) => b.discount - a.discount,
    bestsell: (a, b) => b.sold - a.sold,
  };
  return f[key] ? [...list].sort(f[key]) : list;
}

/** Nhu cầu ngành tivi (catalog-data.js CONF.tivi.needTabs) + ảnh minh hoạ `listing-tivi-needs-v1` */
export const TIVI_NEEDS = [
  { slug: 'bong-da', title: 'Tivi xem bóng đá', image: '/coreflow/listing-tivi-needs/bong-da.webp', alt: 'Nhóm bạn vui vẻ cổ vũ bóng đá cùng nhau bên tivi', filter: { key: 'refresh', value: '120Hz' } },
  { slug: 'phong-khach', title: 'Tivi cho phòng khách', image: '/coreflow/listing-tivi-needs/phong-khach.webp', alt: 'Gia đình quây quần vui vẻ bên tivi trong phòng khách', filter: { key: 'size', value: '65 inch' } },
  { slug: 'gia-re', title: 'Tivi cho phòng trọ', image: '/coreflow/listing-tivi-needs/gia-re.webp', alt: 'Hai bạn trẻ thư giãn xem tivi trong phòng trọ nhỏ ấm cúng', filter: { key: 'price', value: '0-8000000' } },
  { slug: 'oled', title: 'Tivi xem phim tối', image: '/coreflow/listing-tivi-needs/oled.webp', alt: 'Cặp đôi vui vẻ thưởng thức phim buổi tối bên tivi', filter: { key: 'panel', value: 'OLED' } },
];

export interface FacetGroup {
  key: string;
  label: string;
  /** Khoảng giá (đ) — thanh trượt 2 đầu */
  range?: { min: number; max: number; step: number };
  options: string[];
  /** Nhóm "Nhà bạn thế nào": bấm lựa chọn = bật / tắt giá trị ở nhóm THẬT này (vd diện tích phòng → `size`) */
  filterKey?: string;
  /** Chữ hiển thị thay giá trị lọc (vd '43 inch' → '10–15m²') */
  optionLabels?: Record<string, string>;
}
/** key nhóm → giá trị chọn. `price` = [min, max] (chuỗi số đ) */
export type ListingFilters = Partial<Record<string, string[]>>;

/** Nhóm lọc theo ngành (catalog-data.js facetKeys) — giá trị lấy từ SP THẬT đang có */
export function facetGroups(cate: string, list: CoreProduct[] = CORE_PRODUCTS.filter((p) => p.cate === cate)): FacetGroup[] {
  const uniq = (xs: (string | null | undefined)[]) => [...new Set(xs.filter((x): x is string => !!x))].sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
  const price = { min: 0, max: Math.ceil(Math.max(...list.map((p) => p.price), 1) / 5e6) * 5e6, step: 1e6 };
  const base: FacetGroup[] = [
    { key: 'brand', label: 'Hãng', options: uniq(list.map((p) => p.brand)) },
    { key: 'price', label: 'Giá', range: price, options: [] },
  ];
  if (cate === 'tivi')
    base.push(
      { key: 'size', label: 'Kích thước', options: uniq(list.map((p) => p.specs.size)) },
      { key: 'panel', label: 'Loại màn hình', options: uniq(list.map((p) => p.specs.panel)) },
      { key: 'refresh', label: 'Tần số quét', options: uniq(list.map((p) => p.specs.refresh)) },
    );
  if (cate === 'may-lanh')
    base.push({ key: 'hp', label: 'Công suất', options: uniq(list.map((p) => p.specs.hp)) }, { key: 'inverter', label: 'Công nghệ', options: uniq(list.map((p) => p.specs.inverter)) });
  return base.filter((g) => g.range || g.options.length > 1);
}

export function applyFilters(list: CoreProduct[], f: ListingFilters) {
  return list.filter((p) =>
    Object.entries(f).every(([k, v]) => {
      if (!v || !v.length) return true;
      if (k === 'price') return p.price >= Number(v[0]) && p.price <= Number(v[1]);
      // QC 2026-11-10: lọc theo dòng SP — suy từ tên SP THẬT (catalog-data.js seriesOf)
      if (k === 'series') return v.includes(seriesOf(p));
      // F27 "Lắp trong hôm nay" — DỰNG như prototype (còn hàng siêu thị gần + còn slot thợ, băm theo id)
      if (k === 'install') return installToday(p);
      // SP trang ngành tivi có giá trị facet THẬT (D.facetValues) — SP khác suy từ thông số rút gọn
      const fv = LT.facetValues[p.id]?.[k];
      if (fv) return v.some((x) => fv.includes(x));
      const val = k === 'brand' ? p.brand : (p.specs as Record<string, unknown>)[k];
      return v.includes(String(val));
    }),
  );
}

// ── Trang ngành tivi — lưới SP đủ 98 tivi THẬT (listing-tivi.json, sinh cùng scripts/gen-coreflow-home.mjs, KHÔNG sửa tay — 2026-10-29) ──
const LT = listingTivi as unknown as { ids: string[]; facets: FacetGroup[]; facetValues: Record<string, Record<string, string[]>>; products: Record<string, CoreProduct> };
/** Bộ lọc THẬT của trang ngành tivi = `CATE_MAP.tivi.facets` của prototype (QC 2026-10-29 — thay nhóm tự dựng): Ưu tiên phổ biến · Kích thước · Thương hiệu ·
 * Hệ điều hành · Loại màn hình · Độ phân giải · Tần số quét · Khoảng giá · Khuyến mãi */
export const TIVI_FACETS: FacetGroup[] = LT.facets;
/**
 * Nhóm lọc "Nhà bạn thế nào" + "Tình trạng hàng" đứng TRƯỚC bộ facet THẬT ở cột lọc trang ngành tivi (prototype DMXListing F11 · F27, đối chiếu 2026-11-17).
 * Phòng / khoảng cách ngồi tra bảng hằng số [Mock] (`nlq-data.js` TV_AREA_TABLE · DIST_TABLE) ra kích thước màn hình rồi lọc đúng nhóm `size`.
 */
export const TIVI_LIFE_GROUPS: FacetGroup[] = [
  { key: 'area', label: 'Phòng rộng bao nhiêu?', filterKey: 'size', options: ['43 inch', '55 inch', '65 inch', '75 inch'],
    optionLabels: { '43 inch': '10–15m²', '55 inch': '15–20m²', '65 inch': '20–28m²', '75 inch': '28–40m²' } },
  { key: 'life-dist', label: 'Ngồi xem cách bao xa?', filterKey: 'size', options: ['43 inch', '50 inch', '55 inch', '65 inch', '75 inch'],
    optionLabels: { '43 inch': '1,5–2m', '50 inch': '2–2,5m', '55 inch': '2,5–3m', '65 inch': '3–3,5m', '75 inch': '3,5–4,5m' } },
  { key: 'install', label: 'Tình trạng hàng', options: ['today'], optionLabels: { today: 'Lắp trong hôm nay' } },
];
/** Cột lọc trang ngành tivi = nhóm đời sống + Tình trạng hàng + facet THẬT */
export const TIVI_FILTER_GROUPS: FacetGroup[] = [...TIVI_LIFE_GROUPS, ...TIVI_FACETS];
/** "Lắp trong hôm nay" — DỰNG (prototype `installToday`: còn hàng siêu thị gần ~4/5 SP · còn slot thợ ~7/10, băm theo id) */
export const installToday = (p: CoreProduct) => hashIdx(p.id) % 5 !== 0 && hashIdx('slot' + p.id) % 10 < 7;
/** Toàn bộ tivi theo thứ tự catalog (thứ hạng staging) */
export const LISTING_TIVI: CoreProduct[] = LT.ids.map((id) => LT.products[id]);

// DỰNG (QC 2026-10-21, DMXListing NEED_DESC): tiêu chí cho từng nhu cầu tivi — hiện dưới khối Nhu cầu khi thẻ đang chọn; chọn nhiều thẻ thì gộp, bỏ trùng
export const TIVI_NEED_DESC: Record<string, string[]> = {
  'bong-da': ['Tần số quét 120Hz trở lên — bóng lăn nhanh không nhoè, không bóng ma', 'Công nghệ xử lý chuyển động giữ cầu thủ sắc nét khi máy quay lia theo bóng', 'Màn 55 inch trở lên, góc nhìn rộng để cả nhà ngồi lệch vẫn thấy rõ', 'Âm thanh vòm, nghe rõ tiếng khán đài như ngồi trong sân', 'Độ trễ thấp, có HDMI 2.1 nếu muốn chơi game bóng đá'],
  'phong-khach': ['Phòng 20m², ngồi cách 2,5–3m → màn 65 inch vừa mắt', '4K + HDR cho hình sáng rõ cả ban ngày', 'Tấm nền chống chói — phòng khách thường nhiều cửa sổ', 'Giao diện tiếng Việt, đủ YouTube, Netflix, FPT Play', 'Viền mỏng, treo tường gọn cho phòng khách'],
  'gia-re': ['Màn 32–43 inch vừa phòng 10–15m²', 'Dưới 8 triệu vẫn đủ Smart TV, kết nối Wi-Fi', 'Tiết kiệm điện, công suất thấp cho phòng trọ', 'Chiếu màn hình điện thoại lên tivi chỉ một chạm', 'Chân đế gọn, dễ chuyển khi đổi phòng'],
  oled: ['Tấm nền OLED tự phát sáng — màu đen sâu khi xem phim trong phòng tối', 'Độ tương phản cao, hỗ trợ HDR / Dolby Vision', 'Góc nhìn rộng, ngồi lệch không bị bạc màu', 'Chế độ phim giữ đúng màu đạo diễn', 'Âm thanh vòm cho trải nghiệm như rạp'],
};

// ── Đồng bộ prototype QC 2026-11-02 → 11-16 (DMXListing.dc.html, worktree run-b05da5) ──

/** QC 2026-11-02: tối đa 5 tiêu chí, KHÔNG cộng dồn — lấy xen kẽ tiêu chí thứ i của từng nhu cầu (mỗi nhu cầu ≥ 1 dòng), bỏ trùng */
export function needDescPoints(slugs: string[]): string[] {
  const lists = TIVI_NEEDS.filter((n) => slugs.includes(n.slug)).map((n) => TIVI_NEED_DESC[n.slug] ?? [n.title]);
  const out: string[] = [];
  for (let i = 0; out.length < 5 && lists.some((l) => i < l.length); i++) for (const l of lists) if (l[i] && !out.includes(l[i]) && out.length < 5) out.push(l[i]);
  return out;
}

/** Logo hãng THẬT (CDN staging) — chép `BRAND_LOGO` của DMXListing (QC 2026-11-02, cùng `CE_LOGO` trang chủ). Hãng không có → hiện tên hãng */
export const BRAND_LOGO: Record<string, string> = {
  Toshiba: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/Toshiba2002-b_12092638.png',
  Hisense: 'https://cdn.tgdd.vn/Brand//2/HISENSE-200x80-1.png',
  Sony: 'https://cdnv2.tgdd.vn/mwg-static/common/Category/9c/fa/9cfabab46685f2f48704dc575feb1990.png',
  TCL: 'https://cdn.tgdd.vn/Brand//1/tcl-logo-lon-220x48.jpg',
  Haier: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Category/1944/be/21/be21da4827a445a5dfa5e2f83589dbd4.png',
  Samsung: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/samsungnew-220x48-1111537.png',
  LG: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/lg-61x80-61x80-12092316.png',
  Crystal: 'https://cdn.tgdd.vn/Brand//2/Crystal-194x80-2-194x80-3.png',
  Panasonic: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/Panasonic2002-b092114.png',
  Xiaomi: 'https://cdn.tgdd.vn/Brand//1/logo-xiaomi-220x48-5.png',
  Casper: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/abc4d480770a281d683c37fcceec069c092536.png',
  Sharp: 'https://cdnv2.tgdd.vn/pim/cdn/images/202511/Sharp2002-b_15092741.png',
};

const SERIES_CASE = new Map<string, string>();
/** Dòng SP của tivi (catalog-data.js `seriesOf`, nhánh tivi): chữ đứng TRƯỚC tên hãng trong tên SP — "Smart Tivi QLED Toshiba …" → "Toshiba QLED", không có → "{Hãng} UHD" */
export function seriesOf(p: CoreProduct): string {
  const n = p.name || '';
  const b = String(p.brand || '');
  const i = b ? n.toLowerCase().indexOf(b.toLowerCase()) : -1;
  if (i < 0 || p.cate !== 'tivi') return '';
  const t = n.slice(0, i).replace(/^(Smart|Google)\s+tivi\s*/i, '').replace(/Khung Tranh\s*/i, '').trim();
  const s = b + ' ' + (t || 'UHD');
  const key = s.toLowerCase();
  if (!SERIES_CASE.has(key)) SERIES_CASE.set(key, s); // gộp khác hoa / thường
  return SERIES_CASE.get(key)!;
}

/** Cụm "Dòng sản phẩm" (QC 2026-11-10 / 11-12): dòng của các hãng đang chọn, xếp theo số SP giảm dần. Rỗng khi chưa chọn hãng / chỉ 1 dòng phủ hết SP của hãng */
export function seriesOptions(list: CoreProduct[], brands: string[]): { label: string; count: number }[] {
  if (!brands.length) return [];
  const ofBrand = list.filter((p) => brands.includes(p.brand));
  const cnt = new Map<string, number>();
  ofBrand.forEach((p) => {
    const v = seriesOf(p);
    if (v) cnt.set(v, (cnt.get(v) ?? 0) + 1);
  });
  const covered = [...cnt.values()].reduce((a, b) => a + b, 0);
  if (!cnt.size || (cnt.size < 2 && covered >= ofBrand.length)) return [];
  return [...cnt.entries()].sort((a, b) => b[1] - a[1]).map(([label, count]) => ({ label, count }));
}

// Họp SEO 2026-11-10: định nghĩa nhóm lọc (eval-data.js GROUP_DEF) + giải thích giá trị (ATTR_EXPLAIN · TERM_EXTRA) — DỰNG, chờ ONLINE / Ngành hàng duyệt câu chữ
const GROUP_DEF: Record<string, string> = {
  resolution: 'Số điểm ảnh trên màn hình — càng nhiều điểm ảnh, hình càng nét.',
  refresh: 'Số lần màn hình làm mới hình trong 1 giây (Hz) — càng cao, chuyển động càng mượt.',
  panel: 'Công nghệ tấm nền — quyết định độ sáng, độ rực màu và độ đen của hình.',
  os: 'Phần mềm điều khiển tivi — quyết định kho ứng dụng và cách dùng điều khiển, giọng nói.',
};
const ATTR_EXPLAIN: Record<string, Record<string, string>> = {
  panel: { OLED: 'Từng điểm ảnh tự tắt nên màu đen sâu — hợp phim tối, phòng ít nắng.', 'Mini-LED': 'Đèn nền chia nhiều vùng nhỏ, sáng khoẻ khi phòng nhiều nắng.', QLED: 'Chấm lượng tử cho màu rực, sáng tốt hơn LED thường.' },
  refresh: { '120Hz': 'Bóng đá và game đỡ nhoè khi khung hình chuyển nhanh.', '60Hz': 'Đủ cho phim và truyền hình; cảnh chuyển nhanh sẽ thấy nhoè nhẹ.' },
  resolution: {
    '4K': 'Nét gấp 4 lần Full HD — ngồi gần màn lớn vẫn không thấy rỗ.',
    // DỰNG (QC 2026-11-16, tooltip chip bộ lọc)
    'Full HD': '1920×1080 điểm ảnh — đủ nét cho tivi 32–43 inch, xem ở khoảng cách 1,5m trở lên.',
    HD: '1366×768 điểm ảnh — hợp tivi nhỏ 32 inch đặt phòng ngủ, bếp.',
    '8K': 'Nét gấp 4 lần 4K — chỉ thấy khác biệt rõ trên màn từ 75 inch, nội dung 8K còn ít.',
  },
};
const TERM_EXTRA: Record<string, string> = {
  webOS: 'Hệ điều hành tivi LG — giao diện thẻ, có điều khiển giọng nói tiếng Việt.',
  'Google TV': 'Hệ điều hành của Google — kho ứng dụng Google Play, tìm nội dung bằng giọng nói.',
  Tizen: 'Hệ điều hành tivi Samsung — kho ứng dụng Samsung, kết nối nhanh điện thoại Galaxy.',
};
/** Tooltip icon "i" cạnh tên nhóm (Họp SEO 2026-11-10): định nghĩa nhóm · giải thích từng giá trị có trong bảng. Rỗng → không hiện icon */
export function filterGroupTip(key: string, options: string[]): string {
  const ex = options.filter((o) => ATTR_EXPLAIN[key]?.[o]).map((o) => o + ': ' + ATTR_EXPLAIN[key][o]);
  return [GROUP_DEF[key] ?? '', ...ex].filter(Boolean).join(' · ');
}
/** Tooltip khi rê / chạm CHIP giá trị (QC 2026-11-16 đợt 3 #3): giải thích giá trị → thuật ngữ (webOS, Google TV…) → "{giá trị} — {định nghĩa nhóm}". Rỗng → không tooltip */
export function filterChipTip(key: string, value: string): string {
  const ex = ATTR_EXPLAIN[key]?.[value];
  if (ex) return value + ': ' + ex;
  if (TERM_EXTRA[value]) return value + ': ' + TERM_EXTRA[value];
  return GROUP_DEF[key] ? value + ' — ' + GROUP_DEF[key] : '';
}

/** QC 2026-11-06: khối "Sản phẩm nổi bật" = 10 SP bán chạy nhất ngành (catalog THẬT). QC 2026-11-10 (rule): ngành dưới 6 SP → tắt khối */
export function featuredOf(list: CoreProduct[]): CoreProduct[] {
  return list.length < 6 ? [] : [...list].sort((a, b) => (b.sold || 0) - (a.sold || 0)).slice(0, 10);
}
/** Ngành ICT (Điện thoại · Camera · Tai nghe…) chưa có banner thật → ẩn ListingHero + Sản phẩm nổi bật (2026-11-05 / QC 2026-11-10) */
export type ListingCateGroup = 'ce' | 'ict';

/** Bộ lọc đang chọn → chip "bỏ lọc" (QC 2026-11-10 mobile, cạnh nút Lọc). `price` = 1 chip khoảng giá; còn lại mỗi giá trị 1 chip */
export function activeFilterChips(f: ListingFilters, groups: FacetGroup[] = TIVI_FACETS): { key: string; value: string; label: string }[] {
  const trieu = (n: number) => (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' triệu';
  const out: { key: string; value: string; label: string }[] = [];
  const keys = [...groups.map((g) => g.key), ...Object.keys(f).filter((k) => !groups.some((g) => g.key === k))];
  for (const k of keys) {
    const v = f[k];
    if (!v?.length) continue;
    if (k === 'price') out.push({ key: k, value: v.join('-'), label: trieu(Number(v[0])) + ' – ' + trieu(Number(v[1])) });
    else v.forEach((x) => out.push({ key: k, value: x, label: groups.find((g) => g.key === k)?.optionLabels?.[x] ?? x }));
  }
  return out;
}

/** Chip "lọc theo xu hướng" mobile (QC 2026-10-19, DỰNG): giá trị khớp nhiều SP nhất ngành — Thương hiệu lấy 2, mỗi nhóm khác lấy 1, tối đa 8 chip, xếp theo số SP */
export function trendOptions(list: CoreProduct[], groups: FacetGroup[] = TIVI_FACETS): { key: string; value: string; count: number }[] {
  const out: { key: string; value: string; count: number }[] = [];
  for (const g of groups) {
    if (g.range) continue;
    g.options
      .map((o) => ({ key: g.key, value: o, count: applyFilters(list, { [g.key]: [o] }).length }))
      .filter((x) => x.count > 0)
      .sort((a, b) => b.count - a.count)
      .slice(0, g.key === 'brand' ? 2 : 1)
      .forEach((x) => out.push(x));
  }
  return out.sort((a, b) => b.count - a.count).slice(0, 8);
}

/** Nhu cầu có bộ lọc đang bật (thẻ Nhu cầu = BỘ LỌC — QC 2026-10-21) */
export function needOn(f: ListingFilters, n: (typeof TIVI_NEEDS)[number]): boolean {
  const { key, value } = n.filter;
  return key === 'price' ? (f.price ?? []).join('-') === value : (f[key] ?? []).includes(value);
}
/** Chọn nhu cầu — CHỈ 1 (QC 2026-11-03): gỡ bộ lọc của mọi thẻ nhu cầu, rồi bật bộ lọc của thẻ mới (`null` = bỏ chọn) */
export function selectNeed(f: ListingFilters, slug: string | null): ListingFilters {
  const out: ListingFilters = { ...f };
  for (const n of TIVI_NEEDS) {
    const { key, value } = n.filter;
    if (key === 'price') {
      if (needOn(out, n)) delete out.price;
    } else if (out[key]) out[key] = out[key]!.filter((x) => x !== value);
  }
  const pick = TIVI_NEEDS.find((n) => n.slug === slug);
  if (pick) {
    const { key, value } = pick.filter;
    out[key] = key === 'price' ? value.split('-') : [...(out[key] ?? []), value];
  }
  return out;
}
