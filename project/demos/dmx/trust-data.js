// Dữ liệu & quy tắc cụm NIỀM TIN trên PDP — BRD 02 §4.3: F15 đánh giá · F17 cam kết · F20 lịch sử giá.
// Nguyên tắc gốc: thiếu trường thì nói "chưa có thông tin", KHÔNG suy từ trường khác
// (BR-E-018 nhãn Đã mua · BR-E-021 bảo hành bộ phận · BR-E-023 SLA · BR-E-024 đủ 30 ngày mới vẽ).
// Mọi bảng dưới đây là [Mock]; chủ dữ liệu ghi trong ghi chú, ứng với câu hỏi mở §11.

import { MOCK_NOTE, logEvent } from './nlq-data.js';
export { MOCK_NOTE, logEvent };

export const PIM_GAP_NOTE = 'PIM chưa có trường này — gap G1, câu hỏi mở E-04';
export const SLA_NOTE = 'Vận hành lắp đặt chưa chốt SLA xử lý lắp hỏng — câu hỏi mở E-05';
export const POLICY_NOTE = 'Ngành này chưa khai báo chính sách lắp đặt';
export const PLAN_NOTE = 'Chưa có bảng giá gói 1 đổi 1 cho SKU này — CTBH cấp';
export const PRICE_OWNER = 'Lịch sử giá [Mock] — chưa có nguồn lưu theo vùng, câu hỏi mở E-06';
export const REVIEW_OWNER = 'Kho đánh giá [Mock] — bài đã duyệt sẵn; luồng duyệt qua AI đang dev (E-09)';

export const fmt = (n) => Math.round(n).toLocaleString('vi-VN') + 'đ';
export const trieu = (n) => (n / 1e6).toFixed(3).replace(/0+$/, '').replace('.', ',').replace(/,$/, '') + ' triệu';

// ── Tất định ────────────────────────────────────────────────────────────────
// Cùng SKU → cùng dữ liệu giữa mọi phiên: không dùng Math.random ở bất kỳ đâu.
const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = (seed) => { let x = seed || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };

// ════════════════════════════════════════════════════════════════════════════
// F17 · Khối cam kết bốn câu (US-F17 · AC-F17.01–.05)
// ════════════════════════════════════════════════════════════════════════════
// (a) Ai lắp — chính sách vận hành, chỉ hai ngành trong phạm vi demo có khai báo.
const INSTALL = {
  'may-lanh': { who: 'Thợ Điện Máy Xanh — nhân viên chuỗi, không qua thầu ngoài',
    detail: 'Thợ có mã số; tên và số điện thoại thợ hiện trong đơn trước giờ hẹn.' },
  tivi: { who: 'Thợ Điện Máy Xanh — nhân viên chuỗi, không qua thầu ngoài',
    detail: 'Giao và treo tường trong cùng một lượt; khoan lắp nằm trong gói treo tường.' },
};
export function installOf(p) { return INSTALL[p.cate] || null; }

// (c) Bảo hành máy [Mock] — tách khỏi bảo hành bộ phận cốt lõi (BR-E-021).
const MACHINE_YEARS = { 'may-lanh': 1, tivi: 2, 'tu-lanh': 2, 'may-giat': 2, 'may-loc-nuoc': 1, camera: 2, 'den-nang-luong': 2 };
const CORE_PART = { 'may-lanh': 'máy nén', tivi: 'tấm nền', 'tu-lanh': 'động cơ', 'may-giat': 'động cơ' };
export function warrantyOf(p) {
  // Máy lạnh: PIM đã có trường bảo hành máy nén (specs.warranty).
  // Các ngành còn lại chưa có trường riêng → trả null, UI hiện "chưa có thông tin" (AC-F17.02).
  const coreYears = p.cate === 'may-lanh' ? parseInt(p.specs.warranty) || null : null;
  return { years: MACHINE_YEARS[p.cate] || null, part: CORE_PART[p.cate] || null, coreYears };
}

// (d) Gói 1 đổi 1 — phải nêu số tiền chênh cụ thể, không có số thì ẩn khối (BR-E-022).
// Hai mốc dưới đây là số [Kiểm web] trong file nguồn (TSV F17).
export const SWAP_PLAN = {
  '3041094002226': { delta: 1225000, years: 2, src: '[Kiểm web] TSV F17 — mốc TCL 65 inch' },
  '3041094002175': { delta: 5250000, years: 2, src: '[Kiểm web] TSV F17 — LG OLED65C6PSA' },
  '1751098000225': { delta: 550000, years: 2, src: '[Mock] theo giá dịch vụ con PVI trong gói An tâm' },
  '1751098000073': { delta: 690000, years: 2, src: '[Mock] theo giá dịch vụ con PVI trong gói An tâm' },
};
export function swapPlanOf(p) { return SWAP_PLAN[p.id] || null; }
// Khác biệt quyền lợi — liệt kê để khách thấy trả thêm X được gì (AC-F17.03).
export const SWAP_BENEFITS = [
  { label: 'Lỗi nhà sản xuất', maker: true, plan: true },
  { label: 'Hỏng là đổi máy mới, không chờ sửa', maker: false, plan: true },
  { label: 'Hư do điện áp, cháy nổ', maker: false, plan: true },
  { label: 'Không giới hạn số lần đổi trong thời hạn gói', maker: false, plan: true },
  { label: 'Rơi vỡ do người dùng', maker: false, plan: false },
];

// ════════════════════════════════════════════════════════════════════════════
// F20 · Lịch sử giá 30 ngày (US-F20 · BR-E-024 → BR-E-026)
// ════════════════════════════════════════════════════════════════════════════
export const HISTORY_DAYS = 30;
// SKU mới lên sàn chưa có đủ 30 ngày dữ liệu → ẩn cả biểu đồ và nhãn, không vẽ đường ngắn.
export function historyDaysOf(p) { return p.year >= 2026 && p.sold < 500 ? 12 : HISTORY_DAYS; }
const ZONE_ADJ = { inner: 1, outer: 1.005, province: 1.012 };
const dayLabel = (back) => { const d = new Date(2026, 8, 17); d.setDate(d.getDate() - back); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); };

// Giá đi theo đoạn phẳng rồi nhảy bậc — đúng cách giá bán lẻ thật đổi, không phải nhiễu ngẫu nhiên.
export function priceHistory(p, regionId, zone) {
  const days = historyDaysOf(p), adj = ZONE_ADJ[zone] || 1, now = Math.round(p.price * adj / 1000) * 1000;
  const r = rnd(hash('ph|' + p.sku + '|' + (regionId || 'hcm')));
  const dip = r() < 0.45; // có đợt giảm sâu hơn giá hôm nay → hôm nay KHÔNG phải giá thấp nhất
  const points = []; let back = days - 1;
  while (back >= 0) {
    const len = Math.min(back + 1, 3 + Math.floor(r() * 6));
    let f = 1 + [0, 0.03, 0.06, 0.09][Math.floor(r() * 4)];
    if (back + 1 === days) f = 1 + 0.06 + r() * 0.06; // 30 ngày trước thường cao hơn hôm nay
    if (dip && back > 6 && back < 14) f = 1 - 0.02 - r() * 0.02; // đợt flash sale trong quá khứ
    const price = back < 3 ? now : Math.round(now * f / 1000) * 1000;
    for (let i = 0; i < len; i++, back--) points.push({ back, label: dayLabel(back), price: back < 3 ? now : price });
  }
  // points[0] = ngày xa nhất, points cuối = hôm nay (trục thời gian chạy từ trái sang phải)
  const prices = points.map((x) => x.price), min = Math.min(...prices), max = Math.max(...prices);
  return { enough: days >= HISTORY_DAYS, days, points, min, max, now,
    isLowest: now <= min, lowestLabel: dayLabel(points.find((x) => x.price === min).back),
    dropFromMax: max - now };
}

// ════════════════════════════════════════════════════════════════════════════
// F15 · Đánh giá thật (US-F15 · AC-F15.01–.07 · BR-E-017 → BR-E-020)
// ════════════════════════════════════════════════════════════════════════════
const NAMES = ['Nguyễn Văn Nhật', 'Trần Thu Hà', 'Lê Minh Quân', 'Phạm Quốc Bảo', 'Võ Thị Kim Chi', 'Đặng Hữu Phước',
  'Bùi Thanh Tâm', 'Hoàng Thị Lan', 'Ngô Gia Huy', 'Trương Mỹ Duyên', 'Phan Đình Khoa', 'Lý Thuỳ Trang',
  'Huỳnh Tấn Đạt', 'Đỗ Ngọc Hân', 'Cao Văn Lộc', 'Vũ Hải Yến', 'Tạ Quang Vinh', 'Mai Thị Nhung',
  'Châu Bảo Long', 'Lâm Kiều Oanh'];

// Nội dung bài viết [Mock] — có khen, có trung tính, có chê; bài chê KHÔNG bị lược bớt (BR-E-019).
// Mỗi nhóm đủ dài để danh sách 34 bài không lặp cùng một câu quá hai lần.
const TEXTS = {
  'may-lanh': {
    pos: ['Thợ tới đúng hẹn, che chắn sạch sẽ, lắp xong dọn luôn. Máy chạy êm, đêm không nghe tiếng.',
      'Phòng ngủ bật 26 độ mát nhanh, hoá đơn điện tháng đầu tăng khoảng 200 nghìn — đúng như trang web ước tính.',
      'Giá lúc chọn gói bằng đúng lúc thanh toán, không phát sinh vật tư như chỗ khác.',
      'Mua cho ba mẹ ở quê, thợ tỉnh vẫn tới lắp trong hai ngày, có gọi trước.',
      'Qua trọn một mùa nóng chưa phải gọi bảo hành lần nào.',
      'Chế độ ngủ êm, con nhỏ ngủ không bị lạnh sốc.',
      'Ống đồng trong gói đủ dùng, thợ có thử máy và hướng dẫn remote trước khi đi.',
      'Dàn lạnh mỏng, treo trên tủ quần áo vẫn gọn trong phòng 14m².',
      'Đặt sáng, chiều có thợ gọi; lắp xong test gas ngay trước mặt mình.',
      'Chạy 10 tiếng mỗi đêm mà tiền điện tăng ít hơn máy cũ, đổi sang Inverter là đúng.',
      'Hỏi gì nhân viên cũng trả lời rõ, kể cả chuyện khoan tường chung cư phải xin ban quản lý.',
      'Máy làm lạnh đều, không bị góc lạnh góc nóng như máy cũ.'],
    mid: ['Máy ổn nhưng ống đồng theo gói chỉ 3m, nhà mình phải mua thêm 2m.',
      'Làm lạnh tốt, có điều remote không có đèn nền nên tối khó bấm.',
      'Lắp xong mới biết cần thêm aptomat riêng, tốn thêm ngoài dự tính.',
      'Chạy êm nhưng app điều khiển trên điện thoại còn khó dùng, phải cài lại hai lần.',
      'Máy tốt trong tầm giá, chỉ tiếc hãng không công bố rõ bộ lọc bụi.',
      'Thợ lắp nhanh nhưng đi ống hơi lộ, muốn gọn phải trả thêm tiền nẹp.',
      'Dùng ổn, tuy nhiên vệ sinh định kỳ phải gọi riêng chứ gói tiêu chuẩn không có.'],
    neg: ['Hẹn lắp buổi sáng mà chiều thợ mới tới, phải chờ gần cả ngày.',
      'Dàn nóng kêu to hơn mình nghĩ, đặt sát cửa sổ phòng ngủ nghe rõ.',
      'Tháng đầu tiền điện tăng gần 400 nghìn, cao hơn mức ước tính trên trang.',
      'Gọi tổng đài ba lần mới có người hẹn lịch vệ sinh máy.',
      'Hai tuần sau lắp thì chảy nước ở dàn lạnh, chờ thợ quay lại mất bốn ngày.',
      'Thợ báo thêm chi phí khoan tường ngay lúc lắp, không nói trước lúc đặt hàng.',
      'Máy mát nhưng độ ồn thực tế cao hơn con số hãng công bố.'],
  },
  tivi: {
    pos: ['Màu đẹp, xem bóng đá không thấy bóng mờ. Thợ treo tường đi dây gọn gàng.',
      'Loa đủ nghe cho phòng khách 20m², chưa cần gắn thêm soundbar.',
      'Giao đúng ngày, mở thùng kiểm tra tại chỗ, không xước.',
      'Điều khiển giọng nói tiếng Việt nhận tốt, ba mẹ tự bật YouTube được.',
      'Ngồi cách 2,5m xem 65 inch là vừa mắt, không bị rát.',
      'Lắp kèm khung treo, dây giấu trong nẹp, phòng gọn hơn hẳn.',
      'Chuyển từ tivi 43 inch lên, cả nhà xem phim cuối tuần thấy khác rõ.',
      'Hình chơi game mượt, bật chế độ game là độ trễ giảm thấy được.',
      'Nhân viên giao hàng gọi trước 30 phút, lắp và cấu hình Wi-Fi giúp luôn.',
      'Giá thời điểm mua rẻ hơn hai nơi khác mình so, lại có hoá đơn đầy đủ.',
      'Remote nhỏ gọn, có phím tắt các ứng dụng hay dùng.',
      'Xem ban ngày trong phòng nhiều cửa sổ vẫn rõ, không phải kéo rèm.'],
    mid: ['Hình tốt nhưng hệ điều hành đôi lúc chậm khi mở nhiều app.',
      'Chân đế rộng, bàn nhà mình hơi nhỏ nên phải mua khung treo.',
      'Độ sáng ổn trong phòng kín, ban ngày mở cửa thì hơi chói.',
      'Ổn trong tầm giá, chỉ là loa yếu nên mình gắn thêm loa thanh.',
      'Hình đẹp nhưng bố cục menu hơi rối, mất vài ngày mới quen.',
      'Giao đúng hẹn, tuy nhiên hộp bị móp nhẹ ở góc, may là máy không sao.',
      'Ứng dụng có sẵn đủ dùng, riêng app xem bóng đá phải tự cài thêm.'],
    neg: ['Lịch giao trễ hai ngày so với hẹn, phải gọi hỏi mới biết.',
      'Remote kẹt nút nguồn sau ba tuần, đổi remote chờ gần một tuần.',
      'Loa có tiếng rè nhỏ khi mở âm lượng lớn.',
      'Màn hình bị hở sáng góc dưới, nhìn rõ khi xem cảnh tối.',
      'Gọi bảo hành thì hẹn ba ngày mới có người tới kiểm tra.',
      'Máy tự khởi động lại vài lần trong tuần đầu, phải cập nhật phần mềm mới hết.',
      'Treo tường tính phí cao hơn mức nhân viên báo lúc đặt.'],
  },
  generic: {
    pos: ['Giao nhanh, đóng gói kỹ, nhân viên gọi trước khi tới.',
      'Dùng một thời gian thấy ổn, đúng như mô tả trên trang.',
      'Giá tốt hơn chỗ khác cùng mẫu, có hoá đơn đầy đủ.',
      'Nhân viên tư vấn đúng nhu cầu, không chèo kéo gói thêm.',
      'Máy chạy ổn định, chưa gặp lỗi gì sau vài tháng.',
      'Đặt online mà nhận tại siêu thị gần nhà, nhanh hơn chờ giao.'],
    mid: ['Sản phẩm tạm ổn, có vài chi tiết chưa như mong đợi.',
      'Chạy tốt nhưng hướng dẫn sử dụng sơ sài.',
      'Đúng hàng, chỉ là thời gian giao lâu hơn dự kiến một ngày.',
      'Dùng được, tuy nhiên phụ kiện kèm theo khá ít.',
      'Ổn trong tầm giá, thiết kế thì không nổi bật.'],
    neg: ['Lịch giao trễ so với hẹn, phải gọi lên tổng đài.',
      'Sau hai tuần đã phải gọi bảo hành một lần.',
      'Máy có tiếng ồn lạ khi hoạt động liên tục.',
      'Nhận hàng thì thiếu một phụ kiện, chờ bổ sung mất mấy ngày.',
      'Thông tin trên trang chưa khớp với máy thực nhận ở một thông số.'],
  },
};

// Phân bố sao [Mock] theo điểm trung bình của SKU — luôn còn bài chê để kiểm BR-E-019.
function starBag(rating) {
  if (rating >= 4.8) return [5, 5, 5, 5, 5, 4, 5, 5, 5, 3, 5, 5, 4, 5, 5, 2, 5, 4, 5, 5, 5, 1, 5, 4, 5];
  if (rating >= 4.4) return [5, 5, 4, 5, 5, 3, 5, 4, 5, 5, 2, 5, 4, 5, 3, 5, 5, 1, 4, 5, 5, 4, 5, 2, 5];
  return [5, 4, 3, 5, 4, 2, 5, 3, 4, 5, 1, 4, 3, 5, 2, 4, 5, 3, 1, 4, 5, 2, 4, 3, 5];
}
const AREAS = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30];
const CACHE = {};

// Kho bài của một SKU: sinh tất định, bài mới nhất đứng đầu (AC-F15.04).
export function reviewsFor(p) {
  if (CACHE[p.id]) return CACHE[p.id];
  const n = Math.min(p.reviewCount || 0, 34);
  const pool = TEXTS[p.cate] || TEXTS.generic, bag = starBag(p.rating), r = rnd(hash('rv|' + p.sku));
  // Rút bài theo cỗ đã xáo: một câu chỉ quay lại khi cả nhóm đã dùng hết một vòng.
  const deck = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const decks = { pos: deck(pool.pos), mid: deck(pool.mid), neg: deck(pool.neg) }, used = { pos: 0, mid: 0, neg: 0 };
  const out = []; let back = 0;
  for (let i = 0; i < n; i++) {
    const stars = bag[i % bag.length], sent = stars >= 4 ? 'pos' : stars === 3 ? 'mid' : 'neg';
    back += 1 + Math.floor(r() * 6);
    // Một phần bài khen/trung tính không khai hoàn cảnh → không lọt qua bộ lọc trường đó (§8.2).
    // Bài chê luôn có hoàn cảnh và trải đều các nhóm người/diện tích — bộ lọc nào cũng còn bài chê (BR-E-019).
    const negIdx = used.neg, isNeg = sent === 'neg';
    const hasCtx = isNeg || r() > 0.14, months = isNeg ? [2, 8, 1, 14, 5, 20][negIdx % 6] : Math.floor(r() * 26);
    const people = isNeg ? [2, 4, 5, 3, 6, 1][negIdx % 6] : 1 + Math.floor(r() * 6);
    const area = isNeg ? [14, 18, 22, 16, 25, 12][negIdx % 6] : AREAS[Math.floor(r() * AREAS.length)];
    out.push({ id: p.id + '-r' + i, name: NAMES[(i * 7 + (p.sku.charCodeAt(1) || 0)) % NAMES.length],
      stars, sent, days: back, date: dayLabel(back) + '/2026',
      verified: r() > 0.26, // chỉ true khi có dữ liệu đơn hàng (BR-E-018)
      helpful: Math.floor(r() * 26),
      ctx: { people: hasCtx ? people : null, area: hasCtx ? area : null, months: hasCtx ? months : null },
      text: decks[sent][used[sent]++ % decks[sent].length] });
  }
  CACHE[p.id] = out;
  return out;
}

// Bộ lọc theo hoàn cảnh — đúng ba trục trong AC-F15.03.
export const CTX_FILTERS = [
  { id: 'people', label: 'Nhà mấy người', field: 'people', opts: [
    { id: '1-2', label: '1 – 2 người', test: (v) => v <= 2 },
    { id: '3-4', label: '3 – 4 người', test: (v) => v >= 3 && v <= 4 },
    { id: '5+', label: '5 người trở lên', test: (v) => v >= 5 }] },
  { id: 'area', label: 'Phòng bao nhiêu m²', field: 'area', opts: [
    { id: 'lt15', label: 'Dưới 15 m²', test: (v) => v < 15 },
    { id: '15-20', label: '15 – 20 m²', test: (v) => v >= 15 && v <= 20 },
    { id: 'gt20', label: 'Trên 20 m²', test: (v) => v > 20 }] },
  { id: 'months', label: 'Đã dùng bao lâu', field: 'months', opts: [
    { id: 'lt1', label: 'Dưới 1 tháng', test: (v) => v < 1 },
    { id: '1-6', label: '1 – 6 tháng', test: (v) => v >= 1 && v <= 6 },
    { id: 'gt6', label: 'Trên 6 tháng', test: (v) => v > 6 }] },
];
export function filterReviews(list, sel) {
  const s = sel || {};
  return list.filter((rv) => CTX_FILTERS.every((f) => {
    const pick = s[f.id]; if (!pick) return true;
    const opt = f.opts.find((o) => o.id === pick); if (!opt) return true;
    const v = rv.ctx[f.field];
    return v == null ? false : opt.test(v);
  }));
}
export const SORTS = [{ id: 'new', label: 'Mới nhất' }, { id: 'low', label: 'Bài chê trước' }, { id: 'helpful', label: 'Hữu ích nhất' }];
export function sortReviews(list, id) {
  const a = [...list];
  if (id === 'low') return a.sort((x, y) => x.stars - y.stars || x.days - y.days);
  if (id === 'helpful') return a.sort((x, y) => y.helpful - x.helpful || x.days - y.days);
  return a.sort((x, y) => x.days - y.days);
}
// Tỷ lệ bài chê hiện ngay trên khối để chứng minh bộ lọc không giấu bài chê (BR-E-019).
export function stats(list) {
  const total = list.length, neg = list.filter((r) => r.sent === 'neg').length;
  return { total, neg, negPct: total ? Math.round((neg / total) * 100) : 0, verified: list.filter((r) => r.verified).length };
}
// Phân bố sao đọc từ chính kho bài, không phải số cứng.
export function starDist(list) {
  return [5, 4, 3, 2, 1].map((star) => {
    const c = list.filter((r) => r.stars === star).length;
    return { star, count: c, pct: list.length ? Math.round((c / list.length) * 100) : 0 };
  });
}
export function ctxText(r) {
  const parts = [];
  if (r.ctx.people != null) parts.push('nhà ' + r.ctx.people + ' người');
  if (r.ctx.area != null) parts.push('phòng ' + r.ctx.area + 'm²');
  if (r.ctx.months != null) parts.push(r.ctx.months < 1 ? 'mới dùng vài ngày' : 'đã dùng ' + r.ctx.months + ' tháng');
  return parts.length ? parts.join(' · ') : 'chưa khai hoàn cảnh sử dụng';
}
