/**
 * Ưu đãi hiển thị trên ô SP (OSP) — chép rule `dealOf` / `dealBucket` / `inDealPool` của `dmx/promo-data.js` (DMX-AI-UI, QC 2026-11-05 đợt 5–6).
 * - Phạm vi: khối "Sản phẩm nổi bật" trang chủ (`featured`, 100% SP) · trang ngành hàng (`listing`, 70% SP). Nơi khác: không ưu đãi
 * - Trong phạm vi: 40% khuyến mãi + phiếu (BundleDeals) · 30% chỉ phiếu (Voucher) · 30% chỉ khuyến mãi (Promotion)
 * - Phiếu = "phiếu mua hàng" chung, KHÔNG phân loại PMH đích danh / PMH theo mức giỏ. Khuyến mãi = "Giảm 200.000đ" nhóm chọn 1 PDP
 * - Giá ô SP = "Tổng dự kiến" mặc định PDP (chưa phí giao / dịch vụ): giá bán − khuyến mãi − phiếu theo mức giỏ
 * Chia theo thứ hạng mã băm TRONG TỪNG NGÀNH (tỉ lệ đúng tới từng SP ở mỗi ngành). Mọi số là DỰNG.
 */
import { CORE_PRODUCTS, type CoreProduct } from './index';
import type { PromoKind } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';

export type DealScope = 'featured' | 'listing' | 'none';

/** Khuyến mãi nhóm chọn 1 mặc định PDP (`CORE_PROMO_PICKS[0]`) */
export const DEAL_PROMO_OFF = 200000;

/** 3 mức PMH theo giá trị giỏ (họp 02/11, số ví dụ): dưới 7tr 500k · 7–20tr 1,5tr · trên 20tr 3,5tr */
export const dealVoucherOf = (price: number) => (price > 20000000 ? 3500000 : price >= 7000000 ? 1500000 : price > 0 ? 500000 : 0);

const mix = (s: string) => {
  let h = 0x811c9dc5;
  for (const c of s) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
};

let RANK: Map<string, number> | null = null;
/** Phân vị [0,100) của SP trong ngành theo thứ hạng mã băm */
function dealK(p: CoreProduct) {
  if (!RANK) {
    RANK = new Map();
    const by: Record<string, string[]> = {};
    CORE_PRODUCTS.forEach((x) => (by[x.cate] ??= []).push(x.id));
    Object.values(by).forEach((L) => {
      L.sort((a, b) => mix('deal' + a) - mix('deal' + b) || (a < b ? -1 : 1));
      L.forEach((id, i) => RANK!.set(id, (i * 100) / L.length));
    });
  }
  return RANK.get(p.id) ?? mix('deal' + p.id) % 100;
}

/** k < 70 = nhóm 70% trang ngành; trong nhóm 28 · 21 · 21, ngoài nhóm 12 · 9 · 9 (= 40/30/30) */
function dealBucket(p: CoreProduct): PromoKind {
  const k = dealK(p);
  const r = k < 70 ? k : k - 70;
  const n = k < 70 ? 70 : 30;
  return r < n * 0.4 ? 'bundle' : r < n * 0.7 ? 'voucher' : 'promotion';
}

/**
 * Loại ưu đãi ĐANG ÁP trên ô SP theo nơi hiển thị — `undefined` = không ưu đãi.
 * Khách chưa đăng nhập (`loggedIn` = false): phiếu không tự áp → BundleDeals thành Promotion, Voucher thành không ưu đãi
 */
export function dealOf(p: CoreProduct, scope: DealScope, loggedIn = true): PromoKind | undefined {
  const k = scope === 'featured' ? dealBucket(p) : scope === 'listing' && dealK(p) < 70 ? dealBucket(p) : undefined;
  if (!k || loggedIn) return k;
  return k === 'bundle' ? 'promotion' : k === 'promotion' ? 'promotion' : undefined;
}

/** Giá ô SP sau ưu đãi đang áp (kết quả `dealOf`) */
export function dealPrice(p: CoreProduct, kind: PromoKind) {
  const promo = kind === 'voucher' ? 0 : DEAL_PROMO_OFF;
  const voucher = kind === 'promotion' ? 0 : dealVoucherOf(p.price);
  return Math.max(0, p.price - promo - voucher);
}
