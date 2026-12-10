// Dữ liệu dựng + pricing engine cho Giỏ hàng & Thanh toán — BRD 09 (§8.1, §8.2, §8.3).
// Mọi số tiền là dữ liệu dựng để demo experience; công thức stacking/rounding thật thuộc OP-010/OP-011/OP-018.
import { findProduct, ALL_PRODUCTS, SERVICE_PKGS, pkgsOf, defaultItems, pkgPrice } from './catalog-data.js';

export const CONSENT = {
  version: 'v2026.03-draft',
  text: 'Tôi đồng ý cho Điện Máy Xanh dùng số điện thoại này để xác thực đơn hàng (OTP) và liên hệ giao hàng, theo Chính sách xử lý dữ liệu cá nhân.',
  note: 'Bản copy đang chờ Legal duyệt (OP-025).',
};
export const HOTLINE = { sale: '1900 232 461', complain: '1800 1063' };

export const CUSTOMER = { name: 'Nguyễn Minh Khang', phone: '0912 345 678' };
export const ADDRESSES = [
  { id: 'a1', label: 'Nhà riêng', text: '284 Nguyễn Văn Cừ, P. Cầu Kho, Quận 1, TP. Hồ Chí Minh', zone: 'inner' },
  { id: 'a2', label: 'Công ty', text: 'Tầng 12, 123 Võ Văn Tần, P. Xuân Hoà, TP. Hồ Chí Minh', zone: 'inner' },
  { id: 'a3', label: 'Nhà ba mẹ', text: '45 Lê Lợi, TP. Biên Hoà, Đồng Nai', zone: 'outer' },
];
export const STORES = [
  { id: 's1', name: 'ĐMX Nguyễn Văn Cừ', addr: '212 Nguyễn Văn Cừ, Quận 1', km: 1.2, note: 'Còn đủ hàng' },
  { id: 's2', name: 'ĐMX Võ Văn Ngân', addr: '58 Võ Văn Ngân, TP. Thủ Đức', km: 8.6, note: 'Còn 2/4 sản phẩm' },
  { id: 's3', name: 'ĐMX Phan Văn Trị', addr: '301 Phan Văn Trị, Gò Vấp', km: 11.4, note: 'Còn đủ hàng' },
];
export const PICKUP_SLOTS = [
  { id: 'p1', label: 'Hôm nay, 17/09 · 18:00 - 21:00' },
  { id: 'p2', label: 'Mai, 18/09 · 08:00 - 12:00' },
  { id: 'p3', label: 'Mai, 18/09 · 13:00 - 17:00' },
];
export const DELIVERY_SLOTS = [
  { id: 'd1', label: 'Thứ 5, 18/09 · 08:00 - 12:00' },
  { id: 'd2', label: 'Thứ 5, 18/09 · 13:00 - 17:00' },
  { id: 'd3', label: 'Thứ 6, 19/09 · 08:00 - 12:00', note: 'Còn ít suất' },
  { id: 'd4', label: 'Thứ 7, 20/09 · 13:00 - 17:00' },
];
export const REQUEST_OPTIONS = [
  { id: 'r1', label: 'Gọi trước 30 phút khi tới giao' },
  { id: 'r2', label: 'Xuất hoá đơn công ty' },
  { id: 'r3', label: 'Thực hiện vệ sinh máy cũ khi lắp máy mới', note: 'Wording chờ Service Ops chốt (OP-016)' },
  { id: 'r4', label: 'Thu hồi máy cũ khi giao' },
];

export const VOUCHERS = [
  { id: 'v1', code: 'DMX500K', title: 'Giảm 500.000đ', desc: 'Đơn từ 15 triệu, tối đa 1 lần/khách', amount: 500000, usable: true },
  { id: 'v2', code: 'DIENLANH200', title: 'Giảm 200.000đ điện lạnh', desc: 'Áp cho máy lạnh, tủ lạnh, máy giặt', amount: 200000, usable: true },
  { id: 'v3', code: 'DMX1TR', title: 'Giảm 1.000.000đ', desc: 'Đơn từ 30 triệu', amount: 1000000, usable: false, reason: 'Đơn hàng chưa đạt 30.000.000đ' },
  { id: 'v4', code: 'FREESHIP', title: 'Miễn phí giao ngoại thành', desc: 'Đơn giao ngoài nội thành', amount: 150000, usable: false, reason: 'Địa chỉ nội thành đã được miễn phí giao' },
  { id: 'v5', code: 'VIP3', title: 'Giảm 3% cho thành viên VIP', desc: 'Tối đa 900.000đ', amount: 900000, usable: false, reason: 'Cần đăng nhập tài khoản thành viên' },
];
export const LOYALTY = { points: 12480, rate: 10, capPct: 0.05, label: 'Quà Tặng VIP' };

export const PAYMENT_METHODS = [
  { id: 'bank', name: 'Chuyển khoản ngân hàng', desc: 'Chuyển khoản qua VNPAY, xác nhận trong 5 phút', icon: 'IconBankLine', primary: true, discount: 100000, promo: 'Giảm 100.000đ khi chuyển khoản qua VNPAY', result: 'pending' },
  { id: 'cod', name: 'Tiền mặt khi nhận hàng', desc: 'Trả cho nhân viên giao hàng', icon: 'IconBankNote01Line', primary: true, fee: 11000, feeLabel: 'Phí thu hộ', result: 'success' },
  { id: 'atm', name: 'Thẻ ATM nội địa', desc: 'Internet Banking qua cổng VNPAY', icon: 'IconCreditCardLine', result: 'success' },
  { id: 'credit', name: 'Thẻ tín dụng / ghi nợ quốc tế', desc: 'Visa, Mastercard, JCB', icon: 'IconCreditCardLine', discount: 200000, promo: 'Giảm 200.000đ với thẻ Sacombank', result: 'failed' },
  { id: 'qr', name: 'VNPAY QR', desc: 'Quét mã bằng app ngân hàng', icon: 'IconZapLine', discount: 100000, promo: 'Giảm 100.000đ cho đơn từ 5 triệu', result: 'pending' },
  { id: 'momo', name: 'Ví MoMo', desc: 'Thanh toán qua ứng dụng MoMo', icon: 'IconWallet01Line', result: 'success' },
  { id: 'zalopay', name: 'ZaloPay', desc: 'Thanh toán qua ứng dụng ZaloPay', icon: 'IconWallet01Line', result: 'success' },
  { id: 'hcredit', name: 'Trả chậm', desc: 'Home Credit, FE Credit, HD Saison · duyệt online, không cần thẻ', icon: 'IconClockRefreshLine', primary: true, result: 'pending' },
  { id: 'inst0', name: 'Trả góp 0% qua thẻ tín dụng', desc: 'Kỳ hạn 3 - 12 tháng', icon: 'IconPercent01Line', result: 'success' },
  { id: 'mwg', name: 'Ví MWG', desc: 'Số dư 120.000đ', icon: 'IconWallet01Line', eligible: false, reason: 'Số dư ví không đủ cho số tiền cần thanh toán' },
];

export const ORDER_PROMO = {
  label: 'Khuyến mãi trên đơn hàng', amount: 300000, minOrder: 20000000,
  detail: ['Smart Tivi QNED LG AI 4K 65 inch 65QNED70BSA', 'Máy lạnh LG Inverter 1 HP IFC09M1'],
};
// QC 2026-11-05 (DỰNG — PO): "Khuyến mãi tổng đơn" theo bậc tiền hàng, bật / tắt ở menu tài khoản › Cấu hình › Toàn site (app.orderTiers).
// Bật thì THAY ORDER_PROMO cũ (300.000đ từ 20 triệu): đơn đạt bậc cao nhất nào giảm theo bậc đó, không cộng dồn các bậc.
export const ORDER_TIERS = [
  { min: 5000000, off: 500000 },
  { min: 10000000, off: 700000 },
  { min: 15000000, off: 1000000 },
];
export const ORDER_TIERS_LABEL = 'Khuyến mãi tổng đơn';
export const ORDER_GIFTS = [
  { id: 'og1', name: 'Phiếu mua hàng Điện Máy Xanh 500.000đ', value: 500000, note: 'Áp dụng cho đơn từ 20 triệu, gửi qua Zalo sau khi giao', mode: 'fixed', status: 'ok' },
];

export const SCENARIOS = [
  { id: 'empty', label: 'Giỏ trống', note: 'AC-CART-01.01' },
  { id: 'oos', label: 'Hết hàng tại địa chỉ', note: 'AC-CART-02.03' },
  { id: 'requiredPromo', label: 'Chưa chọn khuyến mãi bắt buộc', note: 'AC-CART-04.02' },
  { id: 'giftOOS', label: 'Quà hết hàng → hoàn tiền / nợ quà', note: 'AC-CART-04.05' },
  { id: 'noSelection', label: 'Không chọn sản phẩm nào', note: 'AC-CART-02.02' },
  { id: 'conflict', label: 'Version conflict khi Đặt mua', note: 'AC-PAY-03.05' },
  { id: 'payFail', label: 'Thanh toán thất bại', note: 'AC-PAY-04.01' },
  { id: 'expired', label: 'Session checkout hết hạn', note: 'AC-PAY-04.04' },
];

const TEXT_PROMOS = {
  '3041094002205': ['Trả chậm 0% qua thẻ tín dụng, kỳ hạn tới 12 tháng', 'Thu cũ đổi mới trợ giá tới 1.000.000đ', 'Giảm thêm 3% khi mua kèm gói An tâm sử dụng'],
  '1751098000194': ['Trả chậm 0%, trả trước từ 0đ', 'Tặng 3m ống đồng khi lắp trong nội thành'],
  '3051097001790': ['Trả chậm 0%', 'Giảm thêm 200.000đ khi mua kèm máy lọc nước'],
  'ezviz-c6n': ['Tặng thẻ nhớ 32GB', 'Mua 2 tặng 1 tháng lưu trữ cloud'],
};

// QC 2026-10-30 (#3): tên + ảnh quà THẬT (ảnh CDN crawl catalog staging / thegioididong.com 30/10) — ghép theo id quà / id lựa chọn
// để giỏ đã lưu cũng nhận ảnh mới. Quà dạng dịch vụ / phiếu không có ảnh SP → icon riêng. Gắn quà ↔ SP vẫn là DỰNG.
export const GIFT_REF = {
  gf1: { icon: 'IconPlayCircleLine' },
  o1: { image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/9418/340429/noi-chien-khong-dau-lock-lock-ejf161blk-3-2-lit-thumb-638889771763354537-300x300.png' },
  o2: { image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/9418/217595/noi-chien-khong-dau-kangaroo-kg55af1a-thumb1-638933605332588471-600x600.jpg' },
  o3: { image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1989/339939/binh-dun-sieu-toc-elmich-18-lit-kee-9147pg-thumb-638869669553414165-300x300.jpg' },
  gf3: { image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1922/340522/noi-com-nap-roi-sharp-1-8-lit-ksh-f188v-gb-thumb-639155570775591140-600x600.jpg' },
  'loa-den': { image: 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/2162/325334/loa-bluetooth-marshall-kilburn-ii-thumb-1-600x600.jpg' },
  'loa-do': { image: 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/2162/325334/loa-bluetooth-marshall-kilburn-ii-thumb-1-600x600.jpg' },
  'pdp-gift-clean': { icon: 'IconTool01Line' },
  'pdp-gift-pmh': { icon: 'IconTicket01Line', image: '/assets/beceed1a241e93a7.svg' /* QC 2026-11-30 (đợt 17 #3): ô quà phiếu mua hàng dùng SVG Global Voucher (PO gửi) */ },
};
// QC 2026-10-30 (#1): nhóm "Chọn 1 trong 3" của PDP — đổi trong popup Đổi quà được cả "Giảm 200.000đ" (kind discount: trừ thẳng giá, nằm ở mục Khuyến mãi)
export const PDP_PICK = [
  { id: 'giam-200', label: 'Giảm 200.000đ', variant: 'Trừ thẳng vào giá sản phẩm', value: 200000, kind: 'discount', discount: 200000 },
  { id: 'loa-den', label: 'Loa Bluetooth Marshall', variant: 'Màu đen', value: 500000 },
  { id: 'loa-do', label: 'Loa Bluetooth Marshall', variant: 'Màu đỏ', value: 500000 },
];
// Giỏ đã lưu trước 30/10 có slot quà loa thiếu lựa chọn giảm tiền → bù cho đủ 3
export const giftOptions = (g) => (g.id === 'pdp-gift-loa' || g.id === 'pdp-pick' ? PDP_PICK : g.options || []);
export const pickedOption = (g) => (g.mode === 'selectable' && g.selected ? giftOptions(g).find((o) => o.id === g.selected) || null : null);
export const isDiscountPick = (g) => { const o = pickedOption(g); return !!(o && o.kind === 'discount'); };

// QC 2026-10-30 (#2): mục "Khuyến mãi" của dòng SP — LOẠI các KM đã có chỗ riêng trong dòng: quà tặng, phiếu mua hàng,
// gói dịch vụ, vật tư lắp đặt (+ dòng chính sách giao / bảo hành / đổi trả). KM khách CHỌN (vd Giảm 200.000đ) thì vào danh sách này.
const NOT_PROMO = /^tặng|phiếu mua hàng|gói (dịch vụ|vệ sinh|bảo hành|lắp|an tâm)|vệ sinh máy|ống đồng|vật tư|giá treo|miễn phí giao|^bảo hành|đổi trả/i;
export const isLinePromo = (t) => !NOT_PROMO.test(t);
export function linePromos(l) {
  const p = findProduct(l.productId) || {};
  const base = (l.promos || TEXT_PROMOS[l.productId] || p.promos || []).filter((t) => !/trả chậm/i.test(t) || TEXT_PROMOS[l.productId]);
  const picked = (l.gifts || []).filter(isDiscountPick).map((g) => ({ text: pickedOption(g).label, giftId: g.id }));
  const seen = new Set();
  return picked.concat(base.filter(isLinePromo).map((t) => ({ text: t })))
    .filter((x) => { const k = x.text.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
}

// QC 2026-10-30 (#4 #7): SP thuộc danh sách Flash Sale = cùng cách chọn 12 SP của khối Flash Sale trang chủ (DMXHome / DMXProductCard.flashIds).
// Giá Flash Sale giới hạn FLASH_LIMIT sản phẩm / khách — phần vượt tính giá thường (Figma Giỏ 3319:100416) — DỰNG
export const FLASH_LIMIT = 1;
let FLASH_IDS = null;
export function flashIds() {
  if (FLASH_IDS) return FLASH_IDS;
  const ALL = ALL_PRODUCTS, top6 = new Set([...ALL].sort((a, b) => b.discount - a.discount).slice(0, 6).map((p) => p.id));
  const pool = ALL.filter((p) => !top6.has(p.id) && p.discount >= 10).sort((a, b) => b.discount - a.discount || b.sold - a.sold);
  const out = [], seen = new Set();
  for (const p of pool) if (out.length < 12 && !seen.has(p.cate)) { seen.add(p.cate); out.push(p); }
  for (const p of pool) if (out.length < 12 && out.indexOf(p) < 0) out.push(p);
  return (FLASH_IDS = new Set(out.map((p) => p.id)));
}
export const isFlash = (l) => !!l.flash || flashIds().has(l.productId);
// Tiền hàng của dòng: SP Flash Sale chỉ FLASH_LIMIT cái đầu được giá Flash, phần còn lại giá thường
export function lineMerch(l) {
  const { v } = unit(l), reg = v.originalPrice && v.originalPrice > v.price ? v.originalPrice : 0;
  if (!isFlash(l) || !reg || l.qty <= FLASH_LIMIT) return { total: v.price * l.qty, limited: false, promoQty: l.qty, regQty: 0, promo: v.price, reg: reg || v.price };
  return { total: v.price * FLASH_LIMIT + reg * (l.qty - FLASH_LIMIT), limited: true, promoQty: FLASH_LIMIT, regQty: l.qty - FLASH_LIMIT, promo: v.price, reg };
}

// QC 2026-10-30 (#5): biến thể đổi được trong giỏ = SKU cùng ngành + cùng hãng, khác nhãn biến thể (khối lượng / kích cỡ / công suất…) — tối đa 5, xếp theo số
const VARIANT_TITLE = { 'may-giat': 'Chọn khối lượng giặt', 'may-say-quan-ao': 'Chọn khối lượng sấy', tivi: 'Chọn kích cỡ màn hình', 'may-lanh': 'Chọn công suất', 'tu-lanh': 'Chọn dung tích' };
export function variantChoices(l) {
  const p = findProduct(l.productId); if (!p) return { title: '', items: [] };
  const num = (x) => parseFloat(String(x).replace(',', '.')) || 0, seen = new Set([p.variants[0].label]);
  const sib = ALL_PRODUCTS.filter((x) => x.cate === p.cate && x.brand === p.brand && x.id !== p.id && x.variants[0].label && !seen.has(x.variants[0].label) && seen.add(x.variants[0].label));
  const items = [p].concat(sib).slice(0, 5).sort((a, b) => num(a.variants[0].label) - num(b.variants[0].label))
    .map((x) => ({ productId: x.id, label: x.variants[0].label, name: x.name, price: x.variants[0].price, inStock: x.variants[0].inStock !== false }));
  return { title: VARIANT_TITLE[p.cate] || 'Chọn phiên bản', items };
}

// Dữ liệu tham chiếu hàng mua kèm — ghép theo id để giỏ đã lưu vẫn nhận tên/ảnh/giá gạch mới
export const ADDON_REF = {
  a1: { name: 'Cáp HDMI 8K 2m Ugreen HD140 80403', original: 220000, image: 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/12979/366761/cap-hdmi-8k-2m-ugreen-hd140-80403-thumb-639136096768340238-600x600.jpg' },
  a2: { name: 'Ổ cắm điện Điện Quang 5 lỗ 2m SM-750SL', original: 270000, image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/346/183658/o-cam-5-lo-3-chau-day-2m-dien-quang-sm-750sl-thumb-99-639227464688117616-300x300.jpg' },
};
const line = (o) => ({
  selected: true, eligibility: 'valid', reason: null, serviceItems: [], promoGroups: [], gifts: [], addOns: [], group: 1, ...o,
});

export function seedCart() {
  const cart = {
    v: 7, mode: 'delivery', storeId: 's1', addressId: 'a1', coupon: null, useLoyalty: false,
    lines: [
      line({
        id: 'L1', productId: '3041094002205', vi: 0, qty: 1, serviceId: 'standard', group: 1,
        promoGroups: [{
          id: 'g1', title: 'Chọn 1 trong 2 khuyến mãi', required: true, selected: 'p1',
          options: [
            { id: 'p1', label: 'Phiếu mua hàng Loa karaoke trị giá 1.000.000đ', note: 'Áp dụng khi mua kèm loa tại Điện Máy Xanh' },
            { id: 'p2', label: 'Giảm thêm 700.000đ vào giá sản phẩm', note: 'Không nhận phiếu mua hàng', discount: 700000 },
          ],
        }],
        // QC 2026-10-29 (đợt 3 #4 #5): quà có biến thể (màu / thời hạn) hiện cùng hàng SL — DỰNG
        gifts: [{ id: 'gf1', name: 'Gói Ứng dụng Giải trí', variant: '12 tháng', value: 900000, mode: 'fixed', status: 'ok' }],
        addOns: [],
      }),
      line({
        id: 'L2', productId: '1751098000194', vi: 0, qty: 1, serviceId: 'standard', group: 2,
        gifts: [{
          id: 'gf2', name: 'Nồi chiên không dầu Lock&Lock 3.2 lít', variant: 'Màu đen', // QC 2026-10-30 (#3): đổi sang SP có ảnh thật value: 390000, mode: 'selectable', selected: 'o1', status: 'ok',
          options: [
            { id: 'o1', label: 'Nồi chiên không dầu Lock&Lock 3.2 lít', variant: 'Màu đen', value: 390000 },
            { id: 'o2', label: 'Nồi chiên không dầu Kangaroo KG55AF1A', variant: 'Màu đen', value: 390000 },
            { id: 'o3', label: 'Bình đun siêu tốc Elmich 1.8 lít', variant: 'Màu trắng', value: 390000 },
          ],
        }],
      }),
      line({
        id: 'L3', productId: '3051097001790', vi: 0, qty: 1, serviceId: 'standard', group: 2,
        gifts: [{ id: 'gf3', name: 'Nồi cơm nắp rời Sharp 1.8 lít', variant: 'Màu đen', value: 790000, mode: 'fixed', status: 'late', note: 'Quà nhận sau, dự kiến 25/09' }],
      }),
      line({
        id: 'L4', productId: 'ezviz-c6n', vi: 0, qty: 2, serviceId: 'deliver', group: 1,
        flash: { label: 'Flash Sale 18h hôm nay', sold: 86, total: 120 },
      }),
    ],
  };
  // 2026-11-05: bỏ dòng SP không còn trong catalog (L4 ezviz-c6n) ngay tại nguồn — mọi chỗ gọi seedCart (nạp giỏ, áp kịch bản flow, Đặt lại giỏ) đều an toàn,
  // trước đó áp flow lúc D chưa nạp (`!s.D`) vẫn lưu dòng này → DMXCart vỡ "reading 'variants'"
  cart.lines = cart.lines.filter((l) => findProduct(l.productId));
  return cart;
}

export const textPromos = (l) => TEXT_PROMOS[l.productId] || [];
export function unit(l) {
  const p = findProduct(l.productId);
  return { p, v: p.variants[Math.min(l.vi, p.variants.length - 1)] };
}
export const serviceOptions = (l) => { const p = findProduct(l.productId); return pkgsOf(p); };
export function serviceOf(l) {
  const opts = serviceOptions(l);
  return opts.find((s) => s.id === l.serviceId) || opts[0] || null;
}
export function servicePrice(l) {
  const s = serviceOf(l);
  if (!s) return 0;
  return pkgPrice(s, l.serviceItems && l.serviceItems.length ? l.serviceItems : defaultItems(s));
}
export const serviceItemsFor = (s) => defaultItems(s);

// Kịch bản chỉ biến đổi snapshot lúc đọc — không ghi vào cart đã lưu (BR-CART-001).
export function applyScenario(cart, scn) {
  const s = scn || {};
  let lines = cart.lines.map((l) => ({ ...l, promoGroups: l.promoGroups.map((g) => ({ ...g })), gifts: l.gifts.map((g) => ({ ...g })) }));
  if (s.empty) lines = [];
  if (s.oos) lines = lines.map((l) => (l.id === 'L4'
    ? { ...l, eligibility: 'unavailable', selected: false, reason: 'Sản phẩm tạm hết hàng tại địa chỉ của bạn' } : l));
  if (s.requiredPromo) lines = lines.map((l) => (l.id === 'L1'
    ? { ...l, promoGroups: l.promoGroups.map((g) => ({ ...g, selected: g.required ? null : g.selected })) } : l));
  if (s.giftOOS) lines = lines.map((l) => {
    if (l.id === 'L2') return { ...l, gifts: l.gifts.map((g) => ({ ...g, status: 'oos', resolution: { type: 'refund', amount: 390000, text: 'Quà đã hết — hoàn 390.000đ vào tổng thanh toán' } })) };
    if (l.id === 'L3') return { ...l, gifts: l.gifts.map((g) => ({ ...g, status: 'oos', resolution: { type: 'debt', amount: 0, text: 'Quà đã hết — ĐMX nợ quà, giao trước 30/09' } })) };
    return l;
  });
  if (s.noSelection) lines = lines.map((l) => ({ ...l, selected: false }));
  return { ...cart, lines };
}

export function selectedLines(cart) { return cart.lines.filter((l) => l.selected && l.eligibility === 'valid'); }
export function selectableLines(cart) { return cart.lines.filter((l) => l.eligibility === 'valid'); }
export function missingRequiredPromo(cart) {
  return selectedLines(cart).filter((l) => l.promoGroups.some((g) => g.required && !g.selected));
}
export function cartCount(cart) { return cart.lines.reduce((a, l) => a + l.qty, 0); }

const SHIP_META = {
  1: {
    title: 'Lần giao 1', pickTitle: 'Lần nhận 1', deposit: 500000, storeId: 's1',
    methods: [
      { id: 'std', name: 'Giao tiêu chuẩn', fee: 0, eta: 'Hôm nay, trước 21:00', slotable: true },
      { id: 'fast', name: 'Giao siêu nhanh', fee: 120000, eta: 'Trong 4 giờ kể từ khi đặt', badge: 'Trong 4h' },
    ],
  },
  2: {
    title: 'Lần giao 2', pickTitle: 'Lần nhận 2', deposit: 1000000, storeId: 's2',
    methods: [
      { id: 'std', name: 'Giao tiêu chuẩn', fee: 0, eta: 'Thứ 5, 18/09', slotable: true, install: 'Lắp đặt sau 3 tiếng kể từ lúc giao' },
      { id: 'fast', name: 'Giao siêu nhanh', fee: 250000, eta: 'Trong 4 giờ kể từ khi đặt', badge: 'Trong 4h', slotable: true, install: 'Lắp đặt sau 3 tiếng kể từ lúc giao' } /* QC UI 2026-10-30 (#4, Figma 1063:35781): DỰNG — trước là "Lắp đặt ngay khi giao" */,
    ],
  },
};

// Nhóm lần giao / lần nhận do service trả về; UI không tự gộp (BR-CKO-005).
export function buildShipments(cart, opt) { // QC 2026-12-07 (đợt 12): opt.noFast — go-live 4/1 ẩn Giao siêu nhanh
  const groups = [];
  selectedLines(cart).forEach((l) => {
    let g = groups.find((x) => x.key === l.group);
    if (!g) { g = { key: l.group, lines: [] }; groups.push(g); }
    g.lines.push(l);
  });
  groups.sort((a, b) => a.key - b.key);
  const pickup = cart.mode === 'pickup';
  return groups.map((g, i) => {
    const meta = SHIP_META[g.key] || SHIP_META[1];
    const store = STORES.find((s) => s.id === meta.storeId) || STORES[0];
    return {
      id: 'sh' + g.key, no: i + 1, key: g.key,
      title: (pickup ? meta.pickTitle : meta.title).replace(/\d+$/, String(i + 1)),
      lines: g.lines, deposit: meta.deposit,
      methods: pickup ? [] : opt && opt.noFast ? meta.methods.filter((m) => m.id !== 'fast') : meta.methods,
      store: pickup ? store : null,
      needInstall: g.key === 2,
    };
  });
}

export function shipmentFee(sh, draft) {
  if (!sh.methods.length) return 0;
  const m = sh.methods.find((x) => x.id === ((draft.methods || {})[sh.id] || 'std'));
  return m ? m.fee : 0;
}
export function methodOf(sh, draft) {
  if (!sh.methods.length) return null;
  return sh.methods.find((x) => x.id === ((draft.methods || {})[sh.id] || 'std')) || sh.methods[0];
}

export function loyaltyValue(merchandise) {
  return Math.min(LOYALTY.points * LOYALTY.rate, Math.floor((merchandise * LOYALTY.capPct) / 1000) * 1000);
}

// BR-PAY-009: hàng + dịch vụ + mua kèm + phí − giảm = tổng thanh toán.
export function priceCart(cart, o) {
  const opt = o || {};
  const sel = selectedLines(cart);
  let merchandise = 0, listTotal = 0, itemDiscount = 0, serviceTotal = 0, addOnTotal = 0, addOnSaving = 0, giftRefund = 0;
  sel.forEach((l) => {
    const { v } = unit(l);
    merchandise += lineMerch(l).total; // QC 2026-10-30 (#7): Flash Sale giới hạn số lượng
    listTotal += (v.originalPrice || v.price) * l.qty;
    l.promoGroups.forEach((g) => {
      const c = g.options.find((x) => x.id === g.selected);
      if (c && c.discount) itemDiscount += c.discount;
    });
    serviceTotal += servicePrice(l);
    l.addOns.filter((a) => a.on).forEach((a) => { addOnTotal += a.price; addOnSaving += a.original - a.price; });
    l.gifts.forEach((g) => { if (isDiscountPick(g)) itemDiscount += pickedOption(g).discount; }); // QC 2026-10-30 (#1): chọn Giảm tiền thay quà
    l.gifts.forEach((g) => { if (g.resolution && g.resolution.type === 'refund') giftRefund += g.resolution.amount; });
  });
  const tier = opt.orderTiers ? ORDER_TIERS.filter((t) => merchandise >= t.min).pop() : null;
  const nextTier = opt.orderTiers ? ORDER_TIERS.find((t) => merchandise < t.min) || null : null;
  const orderDiscount = opt.orderTiers ? (tier ? tier.off : 0) : merchandise >= ORDER_PROMO.minOrder ? ORDER_PROMO.amount : 0;
  const orderLabel = opt.orderTiers ? ORDER_TIERS_LABEL : ORDER_PROMO.label;
  // F24 — phiếu tự áp do app chấm (promo-data.evalWallet) rồi truyền vào; giữ nhánh coupon cũ cho giỏ đã lưu.
  const vouchers = opt.vouchers || (cart.coupon ? [VOUCHERS.find((v) => v.id === cart.coupon)].filter(Boolean) : []);
  const coupon = vouchers[0] || null;
  const couponDiscount = vouchers.reduce((a, v) => a + (v.amount || 0), 0);
  const loyaltyDiscount = cart.useLoyalty ? loyaltyValue(merchandise) : 0;
  const deliveryFee = opt.deliveryFee || 0;
  const method = opt.paymentMethodId ? PAYMENT_METHODS.find((m) => m.id === opt.paymentMethodId) : null;
  const transferFee = method && method.fee ? method.fee : 0;
  const paymentDiscount = method && method.discount ? method.discount : 0;
  const discounts = itemDiscount + orderDiscount + couponDiscount + loyaltyDiscount + giftRefund + paymentDiscount;
  const finalTotal = Math.max(merchandise + serviceTotal + addOnTotal + deliveryFee + transferFee - discounts, 0);
  const deposits = (opt.shipments || []).map((sh) => ({ id: sh.id, title: sh.title, amount: sh.deposit }));
  const minimum = deposits.reduce((a, d) => a + d.amount, 0);
  const payableNow = opt.amountOption === 'min' && minimum > 0 ? Math.min(minimum, finalTotal) : finalTotal;
  const saving = listTotal - merchandise + addOnSaving + discounts;
  const rows = [
    { label: 'Tiền hàng (' + sel.length + ' sản phẩm)', value: merchandise, kind: 'plus' },
    { label: 'Dịch vụ giao - lắp', value: serviceTotal, kind: 'plus', hide: serviceTotal <= 0 },
    { label: 'Giảm khi chỉ giao hàng', value: -serviceTotal, kind: 'minus', hide: serviceTotal >= 0 }, // QC 2026-12-03 (pitch-dmx #13): máy lạnh Chỉ giao hàng trừ tiền
    { label: 'Mua kèm', value: addOnTotal, kind: 'plus', hide: addOnTotal === 0 },
    { label: 'Phí giao hàng', value: deliveryFee, kind: 'plus', hide: !opt.showFee, zero: 'Miễn phí' },
    { label: (method && method.feeLabel) || 'Phí thu hộ', value: transferFee, kind: 'plus', hide: transferFee === 0 },
    { label: 'Giảm giá sản phẩm', value: listTotal - merchandise + itemDiscount, kind: 'minus', hide: listTotal - merchandise + itemDiscount === 0 },
    { label: orderLabel, value: orderDiscount, kind: 'minus', hide: orderDiscount === 0 },
    { label: vouchers.length > 1 ? 'Phiếu mua hàng (' + vouchers.length + ' phiếu)' : 'Phiếu mua hàng' + (coupon ? ' ' + coupon.code : ''), value: couponDiscount, kind: 'minus', hide: couponDiscount === 0 },
    { label: 'Điểm ' + LOYALTY.label, value: loyaltyDiscount, kind: 'minus', hide: loyaltyDiscount === 0 },
    { label: 'Hoàn tiền quà hết hàng', value: giftRefund, kind: 'minus', hide: giftRefund === 0 },
    { label: 'Ưu đãi phương thức thanh toán', value: paymentDiscount, kind: 'minus', hide: paymentDiscount === 0 },
  ].filter((r) => !r.hide);
  return {
    merchandise, listTotal, itemDiscount, serviceTotal, addOnTotal, orderDiscount, couponDiscount, loyaltyDiscount,
    giftRefund, deliveryFee, transferFee, paymentDiscount, discounts, finalTotal, minimum, deposits, payableNow,
    remaining: Math.max(finalTotal - payableNow, 0), saving, rows, count: sel.length, coupon, vouchers,
    orderTiers: !!opt.orderTiers, orderLabel, nextTier, toNextTier: nextTier ? nextTier.min - merchandise : 0,
  };
}

export const orderCode = () => 'DMX' + String(Math.floor(Math.random() * 900000) + 100000);
