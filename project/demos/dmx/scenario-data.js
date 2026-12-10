// Kịch bản bán hàng PDP — 25 kịch bản (32 của DS − 4 bỏ QC 2026-11-17 − 2 bỏ QC 2026-11-20: clear-out · bogo − 1 bỏ QC 2026-11-25: price-tabs) của DS ĐMX (`DMX-DS-new/src/data/coreflow/scenario.ts` › SCENARIOS, đọc 2026-11-10).
// Mỗi kịch bản = 1 trang PDP riêng: `#/pdp/{pid}?sc={key}` (DMXPDP đọc `sc`, truyền xuống DMXPDPBuybox · mục lục ở "Kịch bản mua hàng.dc.html").
// `pid` = SP THẬT trong catalog (data/catalog.json · ict-live.json), chọn theo ngành hợp kịch bản (2026-11-10).
// Giá bán / giá gạch lấy THẬT theo SP; phần riêng của kịch bản là DỰNG (2026-11-10): giá xả kho = giá thường − 10% (rule DS PDPScenario),
// KM giảm 300.000đ, suất 100/100, mốc "22:00 | 31/07", danh sách đăng ký hàng về, combo loa Paramax, địa chỉ phục vụ — số mẫu Figma của DS.
// Ánh xạ field DS: installment → `inst` (+ `zero` = gói 0%) · campaign · clearance · notice · altStore · restock · combo · delivery · buy · notes.
// QC 2026-11-12 (PO "Bỏ cái này, update DS"): tab Trả chậm KHÔNG còn nhãn in hoa "TRẢ CHẬM" trên giá góp (trùng tên tab) — `zero: false` chỉ đổi tên tab +
//   nút thanh mua thành "Trả chậm"; `zero` (0%) giữ nhãn "Trả chậm 0% · Trả trước 0đ". Nhãn trên giá còn lại: `expected` → "Giá dự kiến" · `regularLabel` → "Mua giá thường".

export const SCENARIO_GROUPS = [
  ['normal', 'Kịch bản thường'], // QC 2026-11-17: gộp nhóm 'price' (Biến thể giá Core Flow) vào đây
  ['campaign', 'Kịch bản có đếm suất (OLGR · OLTK · OL)'],
  ['clearance', 'Hàng xả kho'],
  ['status', 'Trạng thái kinh doanh'],
  ['special', 'Loại SP đặc biệt'],
];

const I0 = { inst: true, zero: true }; // trả chậm 0% (DS INST · zeroLabel)
const CD = { type: 'countdown' }; // đồng hồ chạy thật tới 0h (cùng dải Flash sale hiện có)
const DATE = { type: 'date', value: '22:00 | 31/07' }; // DỰNG — số mẫu Figma

export const SCENARIOS = {
  // ── Thường · trả góp ──
  normal: { title: 'Kịch bản thường', group: 'normal', pid: '1751097000189', ...I0, buy: 'full', notes: true },
  'no-installment': { title: 'Không có gói trả góp', group: 'normal', pid: '1751099000106', status: 'CHỈ BÁN ONLINE', preorder: 'Giao từ 7 - 15 ngày', buy: 'buy' },
  'no-zero-label': { title: 'Trả góp không phải 0%', group: 'normal', pid: '1751099000264', inst: true, zero: false, status: 'CHỈ BÁN ONLINE', preorder: 'Giao từ 7 - 15 ngày', buy: 'full' },
  // QC 2026-11-17 (PO): gộp nhóm "Biến thể giá Core Flow" vào "Kịch bản thường" — bỏ price-default (≤ 20%) · price-hot (> 20%) trùng kịch bản thường,
  //   bỏ price-tabs-installment · price-detail (mở sẵn chi tiết của 2 tab). Còn lại 2 kịch bản giá, giữ key cũ để link ?sc= không vỡ.
  'price-voucher': { title: 'Đã áp voucher', group: 'normal', pid: '1751097000258', vouchers: true, buy: 'buy' },
  // QC 2026-11-25: bỏ price-tabs (Tab Mua ngay | Trả chậm 0%) — toàn dự án không dùng tab folder ở buybox nữa (đã tắt từ QC 2026-11-24),
  //   kịch bản còn lại trùng `normal`
  // ── Chiến dịch (OLGR · OLTK · OL) ──
  'fs-quota': { title: 'Flash sale · còn suất · đếm ngược', group: 'campaign', pid: '3041094002293', ...I0, tone: 'hot', campaign: { label: 'Flash sale', end: CD, quota: { left: 100, total: 100 } }, buy: 'full', notes: true },
  'fs-quota-date': { title: 'Flash sale · còn suất · có thời hạn', group: 'campaign', pid: '3051097001821', ...I0, tone: 'hot', campaign: { label: 'Flash sale', end: DATE, quota: { left: 100, total: 100 } }, buy: 'full', notes: true },
  'fs-no-quota': { title: 'Flash sale · không khai báo suất', group: 'campaign', pid: '4844439000161', ...I0, tone: 'hot', campaign: { label: 'Flash sale', end: CD }, buy: 'full', notes: true },
  'online-date': { title: 'Ưu đãi online · có thời hạn', group: 'campaign', pid: '4843639000352', ...I0, tone: 'hot', campaign: { label: 'Ưu đãi online', end: DATE }, buy: 'full', notes: true },
  'online-ontop': { title: 'OLGR tự động · không KM (OL on top)', group: 'campaign', pid: '1751099000266', ...I0, tone: 'hot', campaign: { label: 'Ưu đãi online' }, buy: 'full', notes: true },
  'fs-no-installment': { title: 'Flash sale · không trả góp', group: 'campaign', pid: '4844158000217', tone: 'hot', campaign: { label: 'Flash sale', end: CD }, buy: 'buy', notes: true },
  'fs-burnt': { title: 'Flash sale · đã cháy suất', group: 'campaign', pid: '4844439000165', ...I0, regularLabel: true, tone: 'hot', campaign: { label: 'Flash sale', burnt: true }, buy: 'full', notes: true },
  oltk: { title: 'OLTK (nền cam)', group: 'campaign', pid: '4840965000533', tone: 'saving', campaign: { label: 'Flash sale', end: CD }, buy: 'none' },
  // ── Xả kho ──
  'clear-both': { title: 'Xả kho · còn suất', group: 'clearance', pid: '3041094002308', ...I0, clearance: 'both', buy: 'full', notes: true },
  // QC 2026-11-20 (PO): bỏ kịch bản clear-out (Xả kho · hết suất)
  'clear-only': { title: 'Chỉ có giá xả kho', group: 'clearance', pid: '1751099000261', ...I0, clearance: 'clearance-only', buy: 'full', notes: true },
  // ── Trạng thái kinh doanh ──
  'out-of-stock': { title: 'Tạm hết hàng', group: 'status', pid: '0131491004711', ...I0, promoOff: 300000, status: 'TẠM HẾT HÀNG', buy: 'none' }, // QC 2026-11-11 #3: bỏ banner "ghé TopZone" (thừa) — chờ cập nhật DS
  stop: { title: 'Ngưng kinh doanh', group: 'status', pid: '0131491005570', notice: 'stop', buy: 'none' },
  none: { title: 'Không kinh doanh', group: 'status', pid: '0131491005165', notice: 'none', buy: 'none' },
  rumor: { title: 'Tin đồn', group: 'status', pid: '0131491005393', notice: 'rumor', buy: 'none' },
  new: { title: 'Mới ra mắt', group: 'status', pid: '0131491005562', notice: 'new', buy: 'none' },
  'restock-form': { title: 'Hàng sắp về · có giá dự kiến', group: 'status', pid: '0131491004683', expected: true, promoOff: 300000, status: 'HÀNG SẮP VỀ, DỰ KIẾN T11/2026', restock: 'form', buy: 'notify' },
  'restock-done': { title: 'Hàng sắp về · đã đăng ký', group: 'status', pid: '0131491005280', noPrice: true, status: 'HÀNG SẮP VỀ', restock: 'done', buy: 'none' },
  'store-only': { title: 'Chỉ bán tại siêu thị', group: 'status', pid: '0163346000670', status: 'CHỈ NHẬN TẠI SIÊU THỊ', buy: 'buy' },
  // ── Loại SP đặc biệt ──
  service: { title: 'Dịch vụ vệ sinh máy lạnh', group: 'special', pid: '4241412000773', /* QC 2026-11-18: SP dịch vụ THẬT (thodienmayxanh.com) trong data/ict-live.json, cate dich-vu-bao-duong */ eta: false, delivery: 'service', buy: 'service' },
  combo: { title: 'Combo (loa · đồng hồ cặp)', group: 'special', pid: '3041094002292', promoOff: 300000, combo: true, buy: 'combo' },
  // QC 2026-11-20 (chị Phương confirm): bỏ kịch bản bogo (Mua 2 tính 1)
  software: { title: 'Sản phẩm phần mềm', group: 'special', pid: '0241951000036', /* QC 2026-11-18: Microsoft 365 Personal THẬT (staging /phan-mem) trong data/ict-live.json, cate phan-mem */ eta: false, buy: 'buy' },
};

// Giá xả kho DỰNG = giá thường − 10%, làm tròn 10.000đ (DS PDPScenario CLEARANCE_OFF)
export const clearancePrice = (price) => Math.round((price * 0.9) / 10000) * 10000;

export const SCENARIO_HOTLINE = '1900 232 461';
export const SCENARIO_HOTLINE_HOURS = '7:30 - 22:00';
export const SCENARIO_NOTICE_TITLE = { stop: 'NGƯNG KINH DOANH', none: 'KHÔNG KINH DOANH', rumor: 'TIN ĐỒN', new: 'MỚI RA MẮT' };
export const SCENARIO_NOTES = [
  'Giá hoặc khuyến mãi không áp dụng trả góp lãi suất đặc biệt (0%, 0.5%, 1%, 1.5%, 2%)',
  'Chính sách bảo hành, đổi trả áp dụng như mua giá thường.',
];
export const SCENARIO_CLEARANCE_TIP = {
  title: 'Giá xả kho là gì?',
  body: 'Giá xả kho là giá bán thanh lý hàng tồn kho với số suất giới hạn. Chính sách bảo hành, đổi trả áp dụng như mua giá thường.',
};
export const SCENARIO_ALT_STORE = { lead: 'Bạn có thể ghé', store: 'TopZone', tail: 'để mua sản phẩm', note: '*Thành viên Thế Giới Di Động' };
// DỰNG — số mẫu Figma (DS SCENARIO_RESTOCK_LIST)
export const SCENARIO_RESTOCK_LIST = [
  { name: 'Nguyễn Văn A', phone: '0939123136', at: 'Lúc 09:37 - 04/03' },
  ...Array.from({ length: 9 }, (_, i) => ({ name: 'Nguyễn Văn B', phone: '09' + i + '8456136', at: 'Lúc 09:37 - 04/03' })),
];
export const SCENARIO_RESTOCK_DONE = { gender: 'anh', name: 'Trần Nguyên', phone: '0939123456' }; // DỰNG — đã đăng ký sẵn (restock-done)
export const SCENARIO_SERVICE = {
  address: '123 Nguyễn Văn Trỗi, Phường 1, Phú Nhuận, TP.HCM',
  name: 'Giao tiết kiệm',
  lines: ['Giao từ 12-14h, ngày 09/05 (T5): Miễn phí', 'Thợ ĐMX lắp đặt sau 3 tiếng kể từ lúc giao.'],
};
// DỰNG — SKU con combo theo Figma (chưa có ảnh → khung xám, KHÔNG bịa ảnh)
export const SCENARIO_COMBO = [
  { name: 'Loa siêu trầm Paramax SW-1800', price: 5990000, originalPrice: 7490000, gift: 400000 },
  { name: 'Cặp loa karaoke Paramax LX-1800', price: 18490000, originalPrice: 22560000, gift: 400000 },
  { name: 'Vang số Paramax MX-1800', price: 18490000, originalPrice: 22560000, gift: 400000 },
];

// ─────────────────────────────────────────────────────────────────────────────
// QC 2026-11-12 (PO "Dựng thêm các trang có đầy đủ các biến thể Khuyến mãi … tương tự /DMXPDPScenarioHub"):
// biến thể khung Khuyến mãi PDP — mở bằng cùng tham số `?sc={key}` (DMXPDP tra SCENARIOS rồi tới PROMO_SCENARIOS), xem ở Flow viewer › flow 09 (Hub DMXPDPPromoHub đã gỡ 2026-11-22).
// `promo` = danh sách KM cùng định dạng KM THẬT staging (p.promoItems: text · kind qua_tang | uu_dai · group "Chọn 1 trong các quà:" | "Mua 1 tặng:" | "Ưu đãi thêm:" · value)
// → đi qua đúng rule khung KM hiện có (chọn 1 dòng 1 → quà đi kèm → PMH gom → may rủi; thu cũ / mua kèm / mua nhiều → khối Ưu đãi có điều kiện;
// dịch vụ → ra khỏi khung; thanh toán → chỉ trong popup). Nội dung KM là DỰNG (2026-11-12), SP + giá THẬT theo catalog.
const PK = 'Chọn 1 trong các quà:', GF = 'Mua 1 tặng:', MR = 'Ưu đãi thêm:';
const q = (text, group, value) => ({ text, kind: 'qua_tang', group, onlineOnly: false, value: value || null });
const u = (text, onlineOnly) => ({ text, kind: 'uu_dai', group: MR, onlineOnly: !!onlineOnly, value: null });
const PICK2 = [q('Giảm giá 1.000.000đ', PK, 1000000), q('Phiếu mua hàng phụ kiện trị giá 1.500.000đ', PK)];
const PICK3 = [q('Giảm giá 500.000đ', PK, 500000), q('Loa Bluetooth Marshall Emberton III trị giá 4.490.000đ', PK), q('Phiếu mua hàng gia dụng trị giá 800.000đ', PK)];
const GIFTS = [q('Tặng bình đun siêu tốc Sunhouse trị giá 390.000đ', GF), q('Tặng bộ nồi inox 3 món trị giá 590.000đ', GF), q('Tặng ổ cắm điện thông minh trị giá 250.000đ', GF), q('Tặng khăn lau đa năng 3 chiếc trị giá 90.000đ', GF)];
const PMH = [q('Phiếu mua hàng máy lọc không khí trị giá 1.000.000đ', GF), q('Phiếu mua hàng máy lọc nước trị giá 500.000đ', GF), q('Phiếu mua hàng camera trị giá 300.000đ', GF),
  q('Phiếu mua hàng quạt trị giá 200.000đ', GF), q('Phiếu mua hàng nồi chiên không dầu trị giá 100.000đ', GF)];
const TRADEIN = u('Thu cũ đổi mới: Giảm đến 2.000.000đ (Không kèm ưu đãi thanh toán qua cổng, mua kèm)');
const BUNDLE = u('Giảm 300.000đ khi mua kèm loa thanh hoặc khung treo');
const MULTI = u('Mua 2 sản phẩm cùng ngành giảm thêm 5% (tối đa 500.000đ)');
const SVC = [q('Miễn phí công lắp đặt trị giá 300.000đ', GF), q('Tặng 3m ống đồng và vật tư lắp đặt trị giá 450.000đ', GF)];
const PAY = [u('Giảm 1.000.000đ khi mở thẻ tín dụng VPBank MWG'), u('Giảm 5% tối đa 200.000đ qua cổng thanh toán VNPAY')];
const LUCKY = q('Cơ hội trúng thưởng xe máy Honda Vision khi mua hàng trong tháng 11', GF);
const P_TIVI = '3041094002308', P_ML = '1751098000073', P_TL = '1751097000249', P_MG = '1751099000264', P_IP = '0131491004723';

export const PROMO_GROUPS = [
  ['promo-basic', 'Chọn 1 · quà đi kèm'],
  ['promo-pmh', 'Phiếu mua hàng'],
  ['promo-cond', 'Ưu đãi có điều kiện'],
  ['promo-other', 'Dịch vụ · thanh toán'],
  ['promo-full', 'Tổng hợp nhiều loại'],
];

// QC 2026-11-17: bỏ km-pick-gift (mọi KM đã có Xem chi tiết) · km-pmh-1 · km-lucky · km-online (trùng biến thể trong km-full-*)
export const PROMO_SCENARIOS = {
  // ── Chọn 1 · quà đi kèm ──
  'km-none': { title: 'Không có khuyến mãi', group: 'promo-basic', pid: P_TL, ...I0, buy: 'full', promo: [] },
  'km-pick-2': { title: 'Chọn 1 trong 2 · giảm tiền hoặc phiếu', group: 'promo-basic', pid: P_TIVI, ...I0, buy: 'full', promo: [...PICK2] },
  'km-pick-3': { title: 'Chọn 1 trong 3 · giảm tiền · quà · phiếu', group: 'promo-basic', pid: P_TIVI, ...I0, buy: 'full', promo: [...PICK3] },
  'km-gift-1': { title: 'Chỉ 1 quà đi kèm (không chọn)', group: 'promo-basic', pid: P_TL, ...I0, buy: 'full', promo: [GIFTS[0]] },
  'km-gift-many': { title: '4 quà đi kèm → 3 dòng + "Xem chi tiết"', group: 'promo-basic', pid: P_TL, ...I0, buy: 'full', promo: [...GIFTS] },
  // ── Phiếu mua hàng ──
  'km-pmh-many': { title: 'Nhiều phiếu → gom "N phiếu · cao nhất X"', group: 'promo-pmh', pid: P_MG, ...I0, buy: 'full', promo: [...PMH] },
  'km-pick-pmh': { title: 'Chọn 1 + nhiều phiếu mua hàng', group: 'promo-pmh', pid: P_TIVI, ...I0, buy: 'full', promo: [...PICK2, ...PMH] },
  // ── Ưu đãi có điều kiện ── (QC 2026-11-12: chỉ còn thu cũ — mua kèm giảm ẩn vì trùng khối Mua kèm tiết kiệm · mua nhiều thành dòng chữ trong khung)
  'km-cond-tradein': { title: 'Thu cũ đổi mới → khối Ưu đãi có điều kiện', group: 'promo-cond', pid: P_TL, ...I0, buy: 'full', promo: [GIFTS[0], TRADEIN] },
  // QC 2026-11-24 (đợt 2 #7, DỰNG): riêng ưu đãi HSSV (trước chỉ thấy trong km-full-ict) — thẻ HSSV tự hiện ở ngành ICT
  'km-cond-edu': { title: 'Học sinh - Sinh viên → khối Ưu đãi có điều kiện · điện thoại', group: 'promo-cond', pid: P_IP, ...I0, buy: 'full', promo: [q('Tặng ốp lưng MagSafe trị giá 590.000đ', GF)] },
  'km-text-multi': { title: 'Mua nhiều giảm thêm → dòng chữ trong khung KM', group: 'promo-cond', pid: P_MG, ...I0, buy: 'full', promo: [GIFTS[0], MULTI] },
  'km-cond-mix': { title: 'Thu cũ + mua nhiều + mua kèm (mua kèm ẩn)', group: 'promo-cond', pid: P_TIVI, ...I0, buy: 'full', promo: [...PICK2, MULTI, BUNDLE, TRADEIN] },
  // ── Dịch vụ · thanh toán · may rủi · online ──
  'km-service': { title: 'Quà dịch vụ (công lắp, vật tư) → ra khỏi khung · máy lạnh', group: 'promo-other', pid: P_ML, ...I0, buy: 'full', promo: [GIFTS[0], ...SVC] },
  // QC 2026-11-18 (PO): bỏ kịch bản km-pay (Ưu đãi thanh toán → chỉ trong popup)
  // ── Tổng hợp ──
  'km-full-ce': { title: 'Điện máy · đủ mọi loại KM', group: 'promo-full', pid: P_TIVI, ...I0, buy: 'full', promo: [...PICK3, GIFTS[0], GIFTS[1], ...PMH.slice(0, 3), LUCKY, TRADEIN, BUNDLE, ...SVC, ...PAY] },
  'km-full-ict': { title: 'Điện thoại · đủ mọi loại KM + ưu đãi HSSV', group: 'promo-full', pid: P_IP, ...I0, buy: 'full', promo: [...PICK2, q('Tặng ốp lưng MagSafe trị giá 590.000đ', GF), ...PMH.slice(0, 2), TRADEIN, MULTI, ...PAY] },
};
