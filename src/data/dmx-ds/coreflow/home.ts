/**
 * Dữ liệu section trang chủ Core Flow (#/home) — `home.json` sinh bằng `node --no-warnings scripts/gen-coreflow-home.mjs "<DMX-AI-UI>/dmx"`, KHÔNG sửa tay.
 * Script nạp CHÍNH `catalog-data.js` của prototype (1.681 SP THẬT) rồi chạy lại logic `DMXHome.dc.html › renderVals` (2026-10-28, chạy lại 2026-11-16 theo QC prototype 11-01 → 11-12:
 * Gia dụng v2 · Điện thoại, Laptop · Gian hàng ưu đãi · Gia dụng giá rẻ dưới 1 triệu · tab "Sản phẩm nổi bật").
 * THẬT: SP, giá, ảnh SP, logo hãng, ngành, nhãn xếp hạng · DỰNG: ảnh banner chiến dịch (AI), bài mạng xã hội, livestream, mô tả gian hàng hãng — như prototype.
 */
import type { CoreProduct } from '.';
import data from './home.json';

export interface HomeCategory {
  slug: string;
  label: string;
  img: string;
  /** Hệ số phóng ảnh theo kích thước thật (tủ lạnh = 1), đã nén k' = .6 + .4k (QC 2026-10-14) */
  scale: number;
  /** Máy lạnh treo tường — neo ảnh 30% từ trên thay vì đáy */
  hang: boolean;
  /** Chỉ 4 ngành lõi bấm được — ngành khác hiện như thường nhưng không phản hồi */
  live: boolean;
}
export interface HomeFlashItem {
  id: string;
  total: number;
  left: number;
  /** new = Vừa mở bán · mid = trừ suất · out = Hết suất */
  state: 'new' | 'mid' | 'out';
}
export interface HomeTab {
  id: string;
  label: string;
  products: string[];
}
export interface HomeSuggestTab extends HomeTab {
  cate: string | null;
  brands: { label: string; logo: string }[];
  variant: { label: string; options: string[] } | null;
}
export interface HomeHouseholdGroup {
  id: string;
  title: string;
  banner: string;
  tiles: { slug: string; label: string; img: string; to: string | null }[];
}
/** 1 tab Gia dụng v2 (QC 2026-11-09): banner + ô "Sản phẩm nổi bật" + ngành (≤ 8 hiện) + dải SP ≤ 15 */
export interface HomeHouseholdTab {
  id: string;
  label: string;
  /** Chữ banner DỰNG (2 dòng, có `\n`) */
  headline: string;
  tagline: string;
  bannerImg: string;
  /** % giảm cao nhất của nhóm — nhãn "Giảm đến X%" */
  best: number;
  /** SP ô "Sản phẩm nổi bật" — bán chạy nhất lần lượt từng ngành (xen kẽ) */
  featured: string[];
  cates: { slug: string; label: string; img: string; products: string[] }[];
}
/** Ô ngành khối "Điện thoại, Laptop" — `listing` = ngành đã có trang listing (khác → tìm kiếm) */
export interface HomeIctTile {
  slug: string;
  label: string;
  img: string;
  listing: boolean;
}
/** Banner "Gian hàng ưu đãi" — link + ảnh THẬT dienmayxanh.com */
export interface HomeDealStore {
  slug: string;
  label: string;
  href: string;
  img: string;
}
export interface HomeBrandMall {
  slug: string;
  brand: string;
  thumb: string;
  logo: string;
  best: number;
  cate: string;
  desc: string;
  cates: { slug: string; label: string }[];
}

const D = data as unknown as {
  cates: Record<string, string>;
  winter: { area: string; slug: string; title: string; img: string }[];
  categories: HomeCategory[];
  live: { slug: string; title: string; viewers: string; src: string };
  flash: HomeFlashItem[];
  seasonal: HomeTab[];
  suggest: HomeSuggestTab[];
  household: HomeHouseholdGroup[];
  householdBrands: { label: string; cate: string }[];
  householdTabs: HomeHouseholdTab[];
  brandLogos: Record<string, string>;
  ict: HomeIctTile[];
  dealStores: HomeDealStore[];
  brandMall: HomeBrandMall[];
  bestSellers: string[];
  usedTiles: { slug: string; label: string; img: string }[];
  specials: { id: string; title: string; sub: string; img: string }[];
  social: { id: string; platform: string; title: string; views: string; date: string; slot: string }[];
  tags: string[];
  products: Record<string, CoreProduct>;
};

export const HOME_CATE_LABEL = D.cates;
export const HOME_WINTER = D.winter;
export const HOME_CATEGORIES = D.categories;
export const HOME_LIVE = D.live;
export const HOME_FLASH = D.flash;
export const HOME_SEASONAL = D.seasonal;
export const HOME_SUGGEST = D.suggest;
export const HOME_HOUSEHOLD = D.household;
export const HOME_HOUSEHOLD_BRANDS = D.householdBrands;
export const HOME_HOUSEHOLD_TABS = D.householdTabs;
/** Logo hãng cho chip lọc (prototype `CE_LOGO` — THẬT, staging / dienmayxanh.com). Rỗng → hiện tên hãng */
export const HOME_BRAND_LOGOS = D.brandLogos;
export const HOME_ICT = D.ict;
export const HOME_DEAL_STORES = D.dealStores;
export const HOME_BRAND_MALL = D.brandMall;
export const HOME_BEST_SELLERS = D.bestSellers;
export const HOME_USED_TILES = D.usedTiles;
export const HOME_SPECIALS = D.specials;
export const HOME_SOCIAL = D.social;
export const HOME_TAGS = D.tags;
/** SP theo id (chỉ SP các section trang chủ dùng) */
export const homeProduct = (id: string) => D.products[id];
export const homeProducts = (ids: string[]) => ids.map((id) => D.products[id]).filter(Boolean);

// Quyền lợi khách hàng (DMXHome benefits, QC 2026-10-14 đợt 5): icon filled vẽ tay 24×24 (evenodd), câu chữ theo PO — Freeship 20km, 1 đổi 1 30 ngày, ví đến 60 triệu THẬT; Thu cũ / Chính hãng DỰNG
export const HOME_BENEFITS = [
  { id: 'freeship', title: 'Freeship 20km', note: 'Có giao hỏa tốc', path: 'M1 5a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v2h3.6a1 1 0 0 1 .8.4l3.4 4.5a1 1 0 0 1 .2.6V17a1 1 0 0 1-1 1h-1.3a3 3 0 0 1-5.4 0H9.7a3 3 0 0 1-5.4 0H2a1 1 0 0 1-1-1V5Zm6 13.3a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm10 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6ZM15 9v3h4.6l-2.2-3H15Z' },
  { id: 'installment', title: 'Trả góp 0%', note: 'Trả trước 0đ', path: 'M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V7Zm0 1.5V10h20V8.5H2ZM6 15a1 1 0 1 0 0 2h4a1 1 0 1 0 0-2H6Z' },
  { id: 'warranty', title: 'Bảo hành chính hãng', note: 'Toàn quốc', path: 'M12 2 4 5v6c0 5.1 3.4 9.4 8 11 4.6-1.6 8-5.9 8-11V5l-8-3Zm-1.2 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z' },
  { id: 'wallet', title: 'Ví MWG', note: 'Hạn mức đến 60 triệu', path: 'M3 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1h1a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6Zm14 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z' },
  { id: 'exchange', title: '1 đổi 1', note: 'Trong vòng 30 ngày', path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM7.5 9h7.1l-1.3-1.3 1.4-1.4L18.4 10l-3.7 3.7-1.4-1.4 1.3-1.3H7.5V9Zm9 6H9.4l1.3 1.3-1.4 1.4L5.6 14l3.7-3.7 1.4 1.4L9.4 13h7.1v2Z' },
  { id: 'tradein', title: 'Thu cũ giá ngon', note: 'Trợ giá lên đời', path: 'M3 4a1 1 0 0 1 1-1h7.6a1 1 0 0 1 .7.3l8.4 8.4a1 1 0 0 1 0 1.4l-7.6 7.6a1 1 0 0 1-1.4 0l-8.4-8.4a1 1 0 0 1-.3-.7V4Zm5 5.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z' },
  { id: 'authentic', title: 'Cam kết chính hãng', note: 'Hoàn tiền nếu hàng giả', path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 13.6-3.9-3.9 1.4-1.4 2.5 2.5 5.1-5.1 1.4 1.4-6.5 6.5Z' },
];
