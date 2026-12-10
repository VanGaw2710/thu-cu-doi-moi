// F23 · F24 — "Tổng dự kiến bạn trả" trên PDP + tự áp Phiếu mua hàng toàn hệ thống.
// Nguồn quyết định: brd/BRD03-validated-F23-F24.md (phiên validate PO 22/09/2026).
// Ghi nợ khi build thật: PE chưa xử lý "KM loại trừ" / "KM loại trừ gói trả góp" và chưa trả
// remainingQuota ở giỏ → hai trạng thái đó mô phỏng bằng cờ tĩnh trong file này.
import { fmt, SHIP_FEE, ZONE_LABEL, ALL_PRODUCTS } from './catalog-data.js';

// ── F23 · BẢNG PHÍ ─────────────────────────────────────────────────────────
// PO chốt: giữ nguyên số đang có trong bộ gói dịch vụ (tpl 67), không thêm biến thiên theo vùng;
// chỉ viết lại copy các dòng vật tư cho đúng ngôn ngữ khách hàng.
const ITEM_COPY = {
  ongday: ['Vật tư ống đồng từ mét thứ 6', 'Gói đã gồm 5m đầu. Từ mét thứ 6 tính vật tư ống đồng dày 0,71mm theo mét thực đi, thợ đo tại nhà.'],
  gian: ['Giá đỡ / khung treo dàn nóng', 'Khung sắt sơn tĩnh điện chịu 80kg, dùng khi dàn nóng treo ban công hoặc tường ngoài.'],
  aptomat: ['Aptomat chống giật riêng', 'Cầu dao riêng cho máy lạnh, đi dây âm — lắp khi tủ điện nhà chưa có ngõ riêng.'],
  wall: ['Giá đỡ / khung treo tường', 'Khung treo cố định + khoan lắp và đi dây gọn cho tivi.'],
  day: ['Vật tư dây và nẹp — 10m', 'Dây tín hiệu, nẹp trắng và khoan cố định theo đường dây thực đi.'],
  the: ['Thẻ nhớ 64GB gắn sẵn', 'Thẻ chuẩn camera, thợ gắn và định dạng sẵn trước khi bàn giao.'],
  nguon: ['Nguồn dự phòng khi mất điện', 'Camera chạy thêm khoảng 4 giờ khi cúp điện.'],
  vesinh: ['Vệ sinh định kỳ tận nhà', 'Bốn lần trong 2 năm: tháo dàn, rửa áp lực, khử mùi.'],
  gas: ['Bảo hành gas', 'Nạp bù gas miễn phí trong thời hạn gói.'],
  pvi: ['Bảo hiểm rơi vỡ PVI', 'Bồi thường đến 100% giá máy theo điều khoản PVI.'],
};
// Ngành không tính công lắp: thợ giao tới nơi, cắm điện chạy thử rồi bàn giao.
// Giá gạch cho dòng "Miễn phí" — công lắp tham chiếu theo ngành [Mock], chờ bảng giá dịch vụ thật.
const INSTALL_REF = { tivi: 200000, 'may-lanh': 350000, 'tu-lanh': 150000, 'may-giat': 200000, 'may-loc-nuoc': 250000, camera: 150000, 'den-nang-luong': 150000 };
const NO_INSTALL_FEE = { tivi: true, 'tu-lanh': true, 'may-giat': true, 'may-loc-nuoc': true, camera: true, 'den-nang-luong': true };

// Bảng phí dựng cho "Tổng dự kiến bạn trả" — mỗi dòng có một câu giải thích, mặc định thu gọn (chỉ hiện số).
export function feeRows(ctx) {
  const { p, v, cate, pkg, sel, ship, zone, vouchers } = ctx;
  const rows = [];
  const disc = v.originalPrice > v.price ? Math.round((1 - v.price / v.originalPrice) * 100) : 0;
  rows.push({ id: 'goods', label: 'Giá sản phẩm', value: v.price,
    why: disc > 0
      ? 'Giá niêm yết ' + fmt(v.originalPrice) + ', đã trừ ' + disc + '% khuyến mãi đang chạy. Đây là giá bán cuối của máy, không phải giá trước giảm.'
      : 'Giá bán hiện hành của ' + p.brand + ' ' + v.label + ' tại khu vực bạn chọn.' });

  // QC 2026-12-01 (đợt 4): bỏ dòng "Phí giao … Miễn phí" — chỉ hiện khi khu vực có tính phí giao (tổng vẫn cộng ship, không lệch số)
  if (ship > 0) rows.push({ id: 'ship', label: 'Phí giao', value: ship, free: ship === 0, strike: ship === 0 ? (SHIP_FEE[zone] || SHIP_FEE.outer || 50000) : 0, // nội thành phí 0 → gạch phí ngoại thành làm giá tham chiếu [Mock]
    why: 'Bảng phí giao toàn quốc: nội thành ' + fmt(SHIP_FEE.inner) + ', ngoại thành ' + fmt(SHIP_FEE.outer) + ', tỉnh ' + fmt(SHIP_FEE.province) + '. Đang tính theo ' + (ZONE_LABEL[zone] || 'Nội thành').toLowerCase() + ' — khu vực bạn chọn ở đầu trang.' });

  const base = pkg && pkg.price ? pkg.price : 0;
  // QC 2026-12-01 (đợt 4): gói "Chỉ giao, không lắp" → không có dòng Phí lắp cơ bản
  if (pkg && pkg.id === 'deliver') {
    // QC 2026-12-03 (pitch-dmx #13): máy lạnh Chỉ giao hàng trừ 1.000.000đ (giá DỰNG) — dòng trừ như phiếu mua hàng để tổng khớp thanh toán
    if (base < 0) rows.push({ id: 'install', label: 'Giảm khi chỉ giao hàng', value: base, minus: true,
      why: 'Bạn tự lắp nên không tính công lắp và vật tư — trừ thẳng vào tổng tiền.' });
  } else if (base > 0) {
    rows.push({ id: 'install', label: 'Phí lắp cơ bản', value: base,
      why: 'Công thợ và vật tư cơ bản của ' + pkg.name.toLowerCase() + '. Đã gồm khoan tường, thử máy và hướng dẫn dùng trước khi thợ rời đi.' });
  } else {
    rows.push({ id: 'install', label: 'Phí lắp cơ bản', value: 0, free: true, freeText: 'Miễn phí', strike: INSTALL_REF[p.cate] || 200000,
      why: NO_INSTALL_FEE[p.cate]
        ? 'Ngành hàng này không tính công lắp — thợ giao tới nơi, lắp cơ bản, cắm điện chạy thử rồi bàn giao.'
        : 'Gói bạn đang chọn đã gồm công lắp cơ bản, không tính thêm.' });
  }

  (pkg && pkg.items ? pkg.items : []).filter((i) => sel.includes(i.id) && i.price > 0).forEach((i) => {
    const c = ITEM_COPY[i.id];
    rows.push({ id: 'item-' + i.id, value: i.price, label: c ? c[0] : i.name, why: c ? c[1] : (i.desc || 'Dịch vụ thêm bạn đã tick trong gói.') });
  });

  (vouchers || []).forEach((vc) => rows.push({ id: 'pmh-' + vc.id, label: 'Phiếu mua hàng · ' + vc.code, value: -vc.amount, minus: true,
    why: vc.title + '. Phiếu trong ví của bạn, hệ thống tự áp — bạn có thể bỏ trong danh sách phiếu.' }));
  return rows;
}

export const rowsTotal = (rows) => rows.reduce((a, r) => a + (r.included ? 0 : (r.value || 0)), 0);

// BR-D-004 gọi lệch PDP ↔ Checkout là "lỗi chặn demo"; PO chốt chỉ log console, không hiện cho khách.
export function reconcile(tag, pdpTotal, checkoutTotal, detail) {
  if (Math.round(pdpTotal) === Math.round(checkoutTotal)) return true;
  console.warn('[F23] Lệch tổng ' + tag + ' — PDP ' + fmt(pdpTotal) + ' ≠ Checkout ' + fmt(checkoutTotal), detail || {});
  return false;
}

// ── F24 · VÍ PHIẾU MUA HÀNG ────────────────────────────────────────────────
// Mô hình PO viết lại: bỏ hoàn toàn lớp "lý do lỗi + mã thay thế", thay bằng ẩn / disable.
//   hết hạn · đã dùng cho đơn khác      → ẩn khỏi danh sách
//   không hợp SP · loại trừ KM · chưa đủ giá trị · hết suất · chỉ KH mới → disable, xem chi tiết được
export const WALLET = [
  // QC 2026-11-05 (DỰNG — PO yêu cầu thêm, liên quan PDP + giỏ hàng): 3 phiếu theo mức đơn 5 / 10 / 15 triệu, nhóm "order" (mỗi đơn tự áp 1 phiếu cao nhất trong nhóm)
  { id: 'giam500k', code: 'GIAM500K', group: 'order', amount: 500000, minOrder: 5000000,
    title: 'Voucher giảm 500.000đ', desc: 'Đơn từ 5 triệu · hạn 31/12/2026',
    detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 5 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'giam1tr', code: 'GIAM1TR', group: 'order', amount: 1000000, minOrder: 10000000,
    title: 'Voucher giảm 1.000.000đ', desc: 'Đơn từ 10 triệu · hạn 31/12/2026',
    detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 10 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'giam3tr', code: 'GIAM3TR', group: 'order', amount: 3000000, minOrder: 15000000,
    title: 'Voucher giảm 3.000.000đ', desc: 'Đơn từ 15 triệu · hạn 31/12/2026',
    detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 15 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'pmh500', code: 'PMH500', group: 'order', amount: 500000, minOrder: 8000000,
    title: 'Phiếu mua hàng 500.000đ', desc: 'Đơn từ 8 triệu · hạn 30/09/2026',
    detail: 'Phiếu quà tặng khách hàng thân thiết, trừ thẳng vào tổng đơn. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'vip3', code: 'VIP3', group: 'order', pct: 0.03, cap: 900000,
    title: 'Phiếu thành viên VIP giảm 3%', desc: 'Tối đa 900.000đ · hạn 31/12/2026',
    detail: 'Ưu đãi hạng thành viên Quà Tặng VIP, tính trên tiền hàng sau khuyến mãi.' },
  { id: 'pmh1tr', code: 'PMH1TR', group: 'order', amount: 1000000, minOrder: 30000000,
    title: 'Phiếu mua hàng 1.000.000đ', desc: 'Đơn từ 30 triệu · hạn 15/10/2026',
    detail: 'Phiếu giá trị lớn, chỉ mở khi tiền hàng trong đơn đạt 30 triệu.' },
  { id: 'dienlanh300', code: 'DIENLANH300', group: 'cate', amount: 300000, cates: ['may-lanh', 'tu-lanh', 'may-giat'],
    title: 'Phiếu ngành điện lạnh 300.000đ', desc: 'Máy lạnh, tủ lạnh, máy giặt · hạn 10/10/2026',
    detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'tivi400', code: 'TIVI400', group: 'cate', amount: 400000, cates: ['tivi'],
    title: 'Phiếu ngành tivi 400.000đ', desc: 'Tivi mọi thương hiệu · hạn 05/10/2026',
    detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'locnuoc200', code: 'LOCNUOC200', group: 'cate', amount: 200000, cates: ['may-loc-nuoc'],
    title: 'Phiếu máy lọc nước 200.000đ', desc: 'Máy lọc nước · hạn 20/10/2026',
    detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'lapdat150', code: 'LAPDAT150', group: 'service', amount: 150000, needService: true,
    title: 'Phiếu giảm 150.000đ tiền công lắp', desc: 'Đơn có gói lắp đặt trả phí · hạn 30/09/2026',
    detail: 'Trừ vào phần dịch vụ giao – lắp, không trừ vào giá máy.' },
  { id: 'freeship', code: 'FREESHIP', group: 'ship', amount: 150000, needShip: true,
    title: 'Phiếu miễn phí giao ngoại thành', desc: 'Đơn giao ngoài nội thành · hạn 31/10/2026',
    detail: 'Bù tối đa 150.000đ phí giao. Đơn nội thành vốn đã miễn phí giao nên phiếu không dùng tới.' },
  { id: 'new200', code: 'NEW200', group: 'order', amount: 200000, newOnly: true,
    title: 'Phiếu khách hàng mới 200.000đ', desc: 'Lần mua đầu tại Điện Máy Xanh',
    detail: 'Phiếu dành cho tài khoản chưa từng có đơn thành công.' },
  { id: 'flash100', code: 'FLASH100', group: 'order', amount: 100000, quotaLeft: 0,
    title: 'Phiếu Flash Sale 100.000đ', desc: '500 suất mỗi ngày · hạn 30/09/2026',
    detail: 'Suất phát theo ngày, làm mới lúc 0h. [Mock] PE chưa trả remainingQuota ở giỏ.' },
  { id: 'combo250', code: 'COMBO250', group: 'cate', amount: 250000, excluded: true,
    title: 'Phiếu mua kèm 250.000đ', desc: 'Mua kèm phụ kiện cùng đơn · hạn 12/10/2026',
    detail: 'Khuyến mãi đang chọn trong đơn loại trừ phiếu này. [Mock] PE chưa xử lý nhóm KM loại trừ.' },
  { id: 'hesale900', code: 'HESALE900', group: 'order', amount: 900000, expired: true,
    title: 'Phiếu Hè rực rỡ 900.000đ', desc: 'Hết hạn 31/08/2026', detail: '' },
  { id: 'pmh300', code: 'PMH300', group: 'order', amount: 300000, usedElsewhere: true,
    title: 'Phiếu mua hàng 300.000đ', desc: 'Đã dùng cho đơn DMX418902', detail: '' },
];

// ── PMH THEO MỨC GIỎ HÀNG (voucher level) — offer anh Nam, họp 02/11/2026 ──────────────────────────
// Cổng demo /demo-voucher-level bật app.vLevel ('in' = trong khung giờ · 'out' = ngoài khung giờ). Bật thì ví phiếu
// CHỈ còn bộ 3 phiếu này (để demo rõ 1 luồng), tắt thì ví quay về WALLET gốc. BRD: brd/BRD-Demo-Voucher-Level-v0.1.md
//  - 3 mức + 3 ngành: THẬT theo lời anh Nam (00:01:23 · 00:03:31 · 00:03:38) — số tiền là VÍ DỤ, chờ chốt
//  - Cùng group 'tier' → evalWallet chọn đúng 1 phiếu, phiếu giá trị cao nhất mà tổng giỏ đạt (quyết định 3: 1 đơn 1 phiếu)
//  - Tổng tính mức = tiền hàng các món tivi · tủ lạnh · máy giặt (ctx.tierBase), không gồm phí giao / dịch vụ
//  - Ranh giới đúng 7tr (mức 2) / đúng 20tr (vẫn mức 2) và giờ 3 khung: DỰNG
// QC 2026-11-05
export const TIER_CATES = ['tivi', 'tu-lanh', 'may-giat']; // họp 02/11: 3 ngành — QC 2026-11-05 đợt 5: demo áp phiếu MỌI ngành theo nhóm dealBucket, hằng giữ để tham chiếu
// QC 2026-11-05 (QC UI đợt 5): chia SP trong demo — DỰNG, băm theo id (cố định từng SP): 40% vừa khuyến mãi vừa phiếu · 30% chỉ phiếu · 30% chỉ khuyến mãi.
// Phiếu = "phiếu mua hàng" chung, KHÔNG phân loại PMH đích danh (phát theo user) hay PMH theo mức giỏ (phát hàng loạt, giỏ đủ mức tự áp).
// Khuyến mãi = nhóm chọn 1 "Giảm 200.000đ" mặc định chọn ở PDP. Ô SP · PDP · giỏ cùng đọc hàm này
// Xếp hạng SP TRONG TỪNG NGÀNH theo mã băm (FNV-1a + trộn bit murmur fmix32 — mã SP cùng ngành gần giống nhau, băm thường bị dồn cục) → k = phân vị [0,100).
// Cắt theo thứ hạng nên tỉ lệ đúng tới từng SP ở MỖI trang ngành. k < 70 = nhóm 70% trang ngành; trong nhóm 28 · 21 · 21 (= 40/30/30 của 70),
// ngoài nhóm 12 · 9 · 9 (= 40/30/30 của 30) → 40/30/30 đúng cả trong nhóm 70% lẫn cho mọi SP (khối nổi bật trang chủ có thể chứa SP ngoài nhóm 70%)
const mix = (s) => { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  h ^= h >>> 16; h = Math.imul(h, 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return h >>> 0; };
let RANK = null;
const dealK = (p) => {
  if (!RANK) { RANK = new Map(); const by = {}; ALL_PRODUCTS.forEach((x) => (by[x.cate] = by[x.cate] || []).push(String(x.id)));
    Object.values(by).forEach((L) => { L.sort((a, b) => mix('deal' + a) - mix('deal' + b) || (a < b ? -1 : 1)); L.forEach((id, i) => RANK.set(id, (i * 100) / L.length)); }); }
  const k = RANK.get(String((p && p.id) || ''));
  return k == null ? mix('deal' + ((p && p.id) || '')) % 100 : k;
};
export const dealBucket = (p) => { const k = dealK(p), r = k < 70 ? k : k - 70, n = k < 70 ? 70 : 30; return r < n * 0.4 ? 'bundle' : r < n * 0.7 ? 'voucher' : 'promo'; };
// QC 2026-11-05 đợt 6: hàm 40/30/30 CHỈ cho (1) khối "Sản phẩm nổi bật" trang chủ (home-suggest-panel) — 100% SP trong khối,
// (2) trang ngành hàng — 70% SP (băm theo id, DỰNG). Còn lại (khối khác trang chủ, 30% SP ngành hàng…) KHÔNG ưu đãi.
// PDP / giỏ theo SP: SP từng hiện ở khối nổi bật (ghi nhớ localStorage) hoặc thuộc nhóm 70% → có ưu đãi. Mở thẳng PDP chưa qua trang chủ → chỉ theo nhóm 70%
const FEAT_KEY = 'dmx-deal-featured-v1';
const FEAT = (() => { try { return new Set(JSON.parse(localStorage.getItem(FEAT_KEY) || '[]')); } catch (e) { return new Set(); } })();
const pid = (p) => String((p && (p.id || p.sku)) || '');
export const markFeatured = (p) => { const id = pid(p); if (!id || FEAT.has(id)) return; FEAT.add(id); try { localStorage.setItem(FEAT_KEY, JSON.stringify([...FEAT].slice(-400))); } catch (e) {} };
export const inDealPool = (p) => dealK(p) < 70;
export const dealOn = (p) => FEAT.has(pid(p)) || inDealPool(p);
/** Nhóm ưu đãi theo nơi hiển thị — `featured` khối nổi bật trang chủ (100%) · `listing` trang ngành (70%) · `product` PDP / giỏ · khác → 'none' */
export const dealOf = (p, scope) => (scope === 'featured' ? dealBucket(p) : scope === 'listing' ? (inDealPool(p) ? dealBucket(p) : 'none') : scope === 'product' ? (dealOn(p) ? dealBucket(p) : 'none') : 'none');
export const hasVoucherDeal = (p) => { const b = dealOf(p, 'product'); return b === 'bundle' || b === 'voucher'; };
export const hasPromoDeal = (p) => { const b = dealOf(p, 'product'); return b === 'bundle' || b === 'promo'; };
export const TIER_SLOTS = ['09:00 – 11:00', '12:00 – 14:00', '20:00 – 22:00'];
export const TIER_SLOT_ON = TIER_SLOTS[1], TIER_SLOT_NEXT = TIER_SLOTS[2];
export const TIERS = [
  { id: 'tier500', code: 'GIO-500K', label: 'Dưới 7 triệu', min: 0, over: true, amount: 500000 },
  { id: 'tier1tr5', code: 'GIO-1TR5', label: 'Từ 7 đến 20 triệu', min: 7000000, amount: 1500000 },
  { id: 'tier3tr5', code: 'GIO-3TR5', label: 'Trên 20 triệu', min: 20000000, over: true, amount: 3500000 },
];
const TIER_WALLET = TIERS.map((t) => ({ id: t.id, code: t.code, group: 'tier', amount: t.amount, tier: t,
  title: 'PMH theo giỏ hàng ' + fmt(t.amount), desc: 'Giỏ hàng ' + t.label.toLowerCase() + ' · khung giờ ' + TIER_SLOT_ON,
  detail: 'Phiếu tặng theo giá trị giỏ hàng, hệ thống tự áp vào chính đơn này — không cần bấm nhận. Mỗi đơn dùng 1 phiếu đúng mức giỏ.' }));
const reaches = (base, t) => (t.over ? base > t.min : base >= t.min);
/** Mức đạt được với tổng tính mức `base` (null khi base = 0) */
export const tierOf = (base) => { let hit = null; TIERS.forEach((t) => { if (reaches(base, t)) hit = t; }); return hit; };
/** Mức kế tiếp chưa đạt — để gợi ý "mua thêm X" */
export const tierNext = (base) => TIERS.find((t) => !reaches(base, t)) || null;
/** Phiếu theo giỏ của riêng 1 sản phẩm (ô SP, PDP) — 0 khi tắt / ngoài khung / chưa đăng nhập / sai ngành */
export const tierDeal = (p, price, vLevel, loggedIn) => {
  if (vLevel !== 'in' || !loggedIn || !p || !hasVoucherDeal(p)) return 0;
  const t = tierOf(price || 0); return t ? t.amount : 0;
};
/** Rút gọn 500k · 1,5tr · 3,5tr — cắt xuống tối đa 2 số lẻ, KHÔNG làm tròn lên (rule tổng DS) */
export const tierShort = (n) => n >= 1e6 ? (Math.floor(n / 1e4) / 100).toLocaleString('vi-VN') + 'tr' : Math.floor(n / 1000) + 'k';

const amountOf = (v, ctx) => {
  let a = v.pct ? Math.min(Math.round((ctx.subtotal || 0) * v.pct / 1000) * 1000, v.cap || Infinity) : v.amount;
  if (v.needShip) a = Math.min(a, ctx.ship || 0);
  if (v.needService) a = Math.min(a, ctx.svcTotal || 0);
  return Math.max(0, a);
};

// Một dòng lý do duy nhất, nằm trong chi tiết phiếu — không gợi ý mã thay thế (PO bỏ hoàn toàn).
function blockOf(v, ctx) {
  if (v.tier) { // PMH theo mức giỏ
    if (!ctx.tier || !ctx.tier.inSlot) return 'Ngoài khung giờ. Khung kế tiếp ' + TIER_SLOT_NEXT + ' hôm nay.';
    const base = ctx.tierBase != null ? ctx.tierBase : ctx.subtotal || 0;
    if (!(base > 0)) return 'Sản phẩm trong đơn chưa áp dụng phiếu mua hàng.';
    if (!reaches(base, v.tier)) return 'Tiền hàng áp dụng phiếu trong đơn chưa ' + (v.tier.over ? 'vượt ' : 'đạt ') + fmt(v.tier.min) + '.';
    return null;
  }
  if (v.newOnly && !ctx.newCustomer) return 'Phiếu chỉ dành cho khách mua lần đầu tại Điện Máy Xanh.';
  if (v.quotaLeft === 0) return 'Đã hết suất phát trong hôm nay, phiếu mở lại lúc 0h.';
  if (v.cates && !(ctx.cates || []).some((c) => v.cates.includes(c))) return 'Không có sản phẩm thuộc ngành hàng của phiếu trong đơn này.';
  if (v.excluded && ctx.hasExcludedPromo) return 'Khuyến mãi đang chọn trong đơn loại trừ phiếu này.';
  if (v.needService && !(ctx.svcTotal > 0)) return 'Đơn chưa có gói lắp đặt trả phí để trừ.';
  if (v.needShip && !(ctx.ship > 0)) return 'Đơn đang được miễn phí giao, phiếu không có phần nào để trừ.';
  if (v.minOrder && (ctx.subtotal || 0) < v.minOrder) return 'Tiền hàng trong đơn chưa đạt ' + fmt(v.minOrder) + '.';
  return null;
}

// Tổ hợp tốt nhất = giảm nhiều tiền nhất cho đơn này: mỗi nhóm phiếu chọn 1 mã có giá trị cao nhất.
// Khách bỏ mã nào thì mã đó rơi khỏi tổ hợp, tổng tính lại im lặng (không dòng chênh lệch).
export function evalWallet(ctx) {
  const off = ctx.off || [], on = ctx.on || [];
  const SRC = ctx.tier ? TIER_WALLET : WALLET; // cổng demo PMH theo giỏ: ví chỉ còn 3 phiếu theo mức
  const visible = SRC.filter((v) => !v.expired && !v.usedElsewhere);
  const hiddenCount = SRC.length - visible.length;
  const rated = visible.map((v) => {
    const block = blockOf(v, ctx);
    const amount = amountOf(v, ctx);
    return { ...v, amount, amountText: fmt(amount), block, usable: !block && amount > 0 && !!ctx.loggedIn };
  });
  const picked = {};
  rated.filter((v) => v.usable && off.indexOf(v.id) < 0).forEach((v) => {
    const cur = picked[v.group];
    const forced = on.indexOf(v.id) >= 0;
    if (!cur || forced || (on.indexOf(cur.id) < 0 && v.amount > cur.amount)) picked[v.group] = v;
  });
  const applied = Object.values(picked).sort((a, b) => b.amount - a.amount);
  const list = rated.map((v) => ({ ...v,
    state: applied.indexOf(v) >= 0 ? 'applied' : v.usable ? 'available' : 'disabled',
    reason: v.block || (!ctx.loggedIn ? 'Đăng nhập để hệ thống tự áp phiếu cho đơn này.' : '') })); // QC 2026-11-05: popup ví mở cả khi chưa đăng nhập (dòng chip phiếu PDP)
  return { list, applied, hiddenCount,
    count: applied.length, discount: applied.reduce((a, v) => a + v.amount, 0),
    usableCount: rated.filter((v) => v.usable).length, disabledCount: rated.filter((v) => v.block).length };
}

export const walletNote = (w, loggedIn) => !loggedIn
  ? 'Đăng nhập để áp dụng Phiếu mua hàng'
  : w.count > 0 ? 'Đã áp dụng ' + w.count + ' voucher' // QC 2026-11-05: thay "Đã tự áp x phiếu · giảm …" (số tiền đã có ở vé bên phải)
    : 'Chưa có phiếu nào dùng được cho đơn này';

// Dòng hiển thị của một phiếu — dùng chung cho PDP, Giỏ hàng, Thanh toán.
// Phiếu disable vẫn xem chi tiết được, chỉ không áp được; lý do nằm trong chi tiết phiếu.
export function walletRows(w, o) {
  const open = o.open || {}, F = o.fmt || fmt;
  return (w ? w.list : []).map((v) => {
    const applied = v.state === 'applied', dis = v.state === 'disabled', isOpen = !!open[v.id];
    return { id: v.id, title: v.title, desc: v.desc, code: v.code, detail: v.detail, reason: v.reason, open: isOpen,
      hasAmount: !dis, amountText: '−' + F(v.amount),
      amountStyle: 'font-size:12px;line-height:16px;font-weight:600;color:var(--zen-positive)',
      detailLabel: isOpen ? 'Thu gọn' : 'Xem chi tiết', toggleDetail: () => o.toggle(v.id, !isOpen),
      canApply: !dis, actionLabel: applied ? 'Bỏ' : 'Áp dụng', act: () => o.setVoucher(v.id, !applied),
      actStyle: 'min-height:32px;padding:0 12px;border-radius:1000px;font-family:Inter,sans-serif;font-size:12px;font-weight:600;cursor:pointer;'
        + (applied ? 'border:1px solid var(--zen-border);background:var(--zen-bg);color:var(--zen-fg)' : 'border:0;background:var(--zen-brand);color:#FFFFFF'),
      titleStyle: 'font-size:13px;line-height:19px;font-weight:600;color:' + (dis ? 'var(--zen-fg-base)' : 'var(--zen-fg)'),
      iconStyle: 'display:inline-flex;flex:none;margin-top:2px;color:' + (dis ? 'var(--zen-fg-placeholder)' : applied ? 'var(--zen-positive)' : 'var(--zen-fg-accent)'),
      wrapStyle: 'border-radius:12px;padding:12px;background:' + (applied ? 'var(--zen-bg-accent-subtle)' : 'var(--zen-bg-pale)') + (dis ? ';opacity:.72' : '') };
  });
}

export const walletFoot = (w) => w && w.hiddenCount > 0
  ? w.hiddenCount + ' phiếu hết hạn hoặc đã dùng cho đơn khác không hiện ở đây.' : '';

// QC 2026-11-06: nội dung điều kiện THẬT của phiếu mua hàng (mẫu PMH trên TGDĐ / ĐMX) — DỰNG, sinh từ chính dữ liệu phiếu
// nên dùng chung được cho cả phiếu trong ví lẫn phiếu chưa nhận. Trả về danh sách dòng PHẲNG (sc-for lồng 3 cấp không chạy).
const CATE_NAME = { tivi: 'Tivi', 'may-lanh': 'Máy lạnh', 'tu-lanh': 'Tủ lạnh', 'may-giat': 'Máy giặt', 'may-loc-nuoc': 'Máy lọc nước' };
const GROUP_NAME = { order: 'phiếu giảm trên tổng đơn', cate: 'phiếu ngành hàng', service: 'phiếu tiền công lắp đặt', ship: 'phiếu phí giao hàng', tier: 'phiếu theo mức giỏ hàng' };
export function voucherDetail(v, o) {
  const F = (o && o.fmt) || fmt, cates = v.cates || [], lower = (o && o.lower) || 'sản phẩm';
  const expiry = (String(v.desc || '').match(/hạn\s+([\d/]+)/i) || [])[1] || 'Không ghi hạn';
  const benefit = v.pct ? 'Giảm ' + Math.round(v.pct * 100) + '% tiền hàng, tối đa ' + F(v.cap || 0)
    : v.needShip ? 'Giảm ' + F(v.amount) + ' phí giao hàng'
    : v.needService ? 'Giảm ' + F(v.amount) + ' tiền công lắp đặt' : 'Giảm ' + F(v.amount);
  const applyTo = cates.length ? 'Sản phẩm ngành ' + cates.map((c) => (CATE_NAME[c] || c).toLowerCase()).join(', ') + ' tại Điện Máy Xanh'
    : v.needService ? 'Gói lắp đặt trả phí có trong đơn'
    : v.needShip ? 'Phí giao hàng của đơn'
    : v.minOrder ? 'Đơn hàng từ ' + F(v.minOrder) + ' tại Điện Máy Xanh'
    : v.tier ? 'Đơn hàng ' + String(v.tier.label || '').toLowerCase() + ' trong khung giờ phát phiếu'
    : 'Mọi ' + lower + ' đang kinh doanh tại Điện Máy Xanh';
  const sub = cates.length ? cates.map((c) => (CATE_NAME[c] || c) + ' mọi thương hiệu, mọi mức giá')
    : v.needService ? ['Gói lắp đặt trả phí đặt kèm trong đơn']
    : v.needShip ? ['Phần phí giao hàng khách phải trả của đơn']
    : ['Sản phẩm đang kinh doanh, không thuộc nhóm hàng loại trừ'];
  const rules = ['Sản phẩm áp dụng:'].concat(
    v.minOrder ? ['Tiền hàng trong đơn phải đạt ' + F(v.minOrder) + ' sau khuyến mãi.'] : [],
    v.newOnly ? ['Chỉ dành cho khách mua lần đầu tại Điện Máy Xanh.'] : [],
    ['Áp dụng tại website và ứng dụng Điện Máy Xanh.',
      'Chỉ áp dụng cho tài khoản đã nhận được ưu đãi này.',
      'Phiếu không quy đổi thành tiền mặt và không hoàn lại phần chưa dùng hết.',
      'Mỗi đơn dùng 1 ' + (GROUP_NAME[v.group] || 'phiếu cùng nhóm') + '; không cộng gộp phiếu cùng nhóm.']);
  const lines = [];
  rules.forEach((t, i) => { lines.push({ text: i + 1 + '. ' + t, sub: false });
    if (i === 0) sub.forEach((s) => lines.push({ text: '- ' + s, sub: true })); });
  return { expiry, benefit, applyTo, terms: lines };
}
