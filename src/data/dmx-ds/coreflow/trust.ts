/**
 * Cụm NIỀM TIN trên PDP — chép từ `dmx/trust-data.js` (DMX-AI-UI, 2026-10-28): F15 đánh giá thật · F17 cam kết bốn câu.
 * Bỏ F20 lịch sử giá (chưa port) · gói 1 đổi 1 nằm ở `pdp.ts`. Mã tất định theo id SP (prototype dùng `sku`). Mọi bảng là [Mock].
 */
// Dữ liệu & quy tắc cụm NIỀM TIN trên PDP — BRD 02 §4.3: F15 đánh giá · F17 cam kết · F20 lịch sử giá.
// Nguyên tắc gốc: thiếu trường thì nói "chưa có thông tin", KHÔNG suy từ trường khác
// (BR-E-018 nhãn Đã mua · BR-E-021 bảo hành bộ phận · BR-E-023 SLA · BR-E-024 đủ 30 ngày mới vẽ).
// Mọi bảng dưới đây là [Mock]; chủ dữ liệu ghi trong ghi chú, ứng với câu hỏi mở §11.

import type { CoreProduct } from '.';

/** Che tên người đánh giá: "Ngô Gia Huy" → "N***Huy" (`maskName` trong `dmx/catalog-data.js`) — gallery + khối Đánh giá PDP */
export const maskName = (n: string) => {
  const w = n.trim().split(' ');
  return w.length === 1 ? `${w[0][0]}***` : `${w[0][0]}***${w[w.length - 1]}`;
};

type Sent = 'pos' | 'mid' | 'neg';
export interface Review {
  id: string; name: string; stars: number; sent: Sent; days: number; date: string;
  /** Chỉ true khi có dữ liệu đơn hàng (BR-E-018) */
  verified: boolean; helpful: number;
  ctx: { people: number | null; area: number | null; months: number | null };
  text: string;
}
const dayLabel = (back: number) => { const d = new Date(2026, 8, 17); d.setDate(d.getDate() - back); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); };

export const REVIEW_OWNER = 'Kho đánh giá [Mock] — bài đã duyệt sẵn; luồng duyệt qua AI đang dev (E-09)';

export const fmt = (n: number) => Math.round(n).toLocaleString('vi-VN') + 'đ';
export const trieu = (n: number) => (n / 1e6).toFixed(3).replace(/0+$/, '').replace('.', ',').replace(/,$/, '') + ' triệu';

// ── Tất định ────────────────────────────────────────────────────────────────
// Cùng SKU → cùng dữ liệu giữa mọi phiên: không dùng Math.random ở bất kỳ đâu.
const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = (seed: number) => { let x = seed || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; };

// F17 · Khối cam kết bốn câu — gỡ 2026-10-28 cùng PDPTrustQuestions (prototype đặt showTrust: false)

// ════════════════════════════════════════════════════════════════════════════
// F15 · Đánh giá thật (US-F15 · AC-F15.01–.07 · BR-E-017 → BR-E-020)
// ════════════════════════════════════════════════════════════════════════════
const NAMES = ['Nguyễn Văn Nhật', 'Trần Thu Hà', 'Lê Minh Quân', 'Phạm Quốc Bảo', 'Võ Thị Kim Chi', 'Đặng Hữu Phước',
  'Bùi Thanh Tâm', 'Hoàng Thị Lan', 'Ngô Gia Huy', 'Trương Mỹ Duyên', 'Phan Đình Khoa', 'Lý Thuỳ Trang',
  'Huỳnh Tấn Đạt', 'Đỗ Ngọc Hân', 'Cao Văn Lộc', 'Vũ Hải Yến', 'Tạ Quang Vinh', 'Mai Thị Nhung',
  'Châu Bảo Long', 'Lâm Kiều Oanh'];

// Nội dung bài viết [Mock] — có khen, có trung tính, có chê; bài chê KHÔNG bị lược bớt (BR-E-019).
// Mỗi nhóm đủ dài để danh sách 34 bài không lặp cùng một câu quá hai lần.
const TEXTS: Record<string, Record<Sent, string[]>> = {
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
function starBag(rating: number) {
  if (rating >= 4.8) return [5, 5, 5, 5, 5, 4, 5, 5, 5, 3, 5, 5, 4, 5, 5, 2, 5, 4, 5, 5, 5, 1, 5, 4, 5];
  if (rating >= 4.4) return [5, 5, 4, 5, 5, 3, 5, 4, 5, 5, 2, 5, 4, 5, 3, 5, 5, 1, 4, 5, 5, 4, 5, 2, 5];
  return [5, 4, 3, 5, 4, 2, 5, 3, 4, 5, 1, 4, 3, 5, 2, 4, 5, 3, 1, 4, 5, 2, 4, 3, 5];
}
const AREAS = [12, 14, 15, 16, 18, 20, 22, 25, 28, 30];
const CACHE: Record<string, Review[]> = {};

// Kho bài của một SKU: sinh tất định, bài mới nhất đứng đầu (AC-F15.04).
export function reviewsFor(p: CoreProduct & { reviewCount?: number }): Review[] {
  if (CACHE[p.id]) return CACHE[p.id];
  const n = Math.min(p.reviewCount ?? 34, 34);
  const pool = TEXTS[p.cate] || TEXTS.generic, bag = starBag(p.rating), r = rnd(hash('rv|' + p.id));
  // Rút bài theo cỗ đã xáo: một câu chỉ quay lại khi cả nhóm đã dùng hết một vòng.
  const deck = (arr: string[]) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const decks = { pos: deck(pool.pos), mid: deck(pool.mid), neg: deck(pool.neg) }, used = { pos: 0, mid: 0, neg: 0 };
  const out: Review[] = []; let back = 0;
  for (let i = 0; i < n; i++) {
    const stars = bag[i % bag.length], sent: Sent = stars >= 4 ? 'pos' : stars === 3 ? 'mid' : 'neg';
    back += 1 + Math.floor(r() * 6);
    // Một phần bài khen/trung tính không khai hoàn cảnh → không lọt qua bộ lọc trường đó (§8.2).
    // Bài chê luôn có hoàn cảnh và trải đều các nhóm người/diện tích — bộ lọc nào cũng còn bài chê (BR-E-019).
    const negIdx = used.neg, isNeg = sent === 'neg';
    const hasCtx = isNeg || r() > 0.14, months = isNeg ? [2, 8, 1, 14, 5, 20][negIdx % 6] : Math.floor(r() * 26);
    const people = isNeg ? [2, 4, 5, 3, 6, 1][negIdx % 6] : 1 + Math.floor(r() * 6);
    const area = isNeg ? [14, 18, 22, 16, 25, 12][negIdx % 6] : AREAS[Math.floor(r() * AREAS.length)];
    out.push({ id: p.id + '-r' + i, name: NAMES[(i * 7 + (p.id.charCodeAt(1) || 0)) % NAMES.length],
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
    { id: '1-2', label: '1 – 2 người', test: (v: number) => v <= 2 },
    { id: '3-4', label: '3 – 4 người', test: (v: number) => v >= 3 && v <= 4 },
    { id: '5+', label: '5 người trở lên', test: (v: number) => v >= 5 }] },
  { id: 'area', label: 'Phòng bao nhiêu m²', field: 'area', opts: [
    { id: 'lt15', label: 'Dưới 15 m²', test: (v: number) => v < 15 },
    { id: '15-20', label: '15 – 20 m²', test: (v: number) => v >= 15 && v <= 20 },
    { id: 'gt20', label: 'Trên 20 m²', test: (v: number) => v > 20 }] },
  { id: 'months', label: 'Đã dùng bao lâu', field: 'months', opts: [
    { id: 'lt1', label: 'Dưới 1 tháng', test: (v: number) => v < 1 },
    { id: '1-6', label: '1 – 6 tháng', test: (v: number) => v >= 1 && v <= 6 },
    { id: 'gt6', label: 'Trên 6 tháng', test: (v: number) => v > 6 }] },
];
export function filterReviews(list: Review[], sel: Record<string, string | undefined>) {
  const s = sel;
  return list.filter((rv) => CTX_FILTERS.every((f) => {
    const pick = s[f.id]; if (!pick) return true;
    const opt = f.opts.find((o) => o.id === pick); if (!opt) return true;
    const v = rv.ctx[f.field as keyof Review['ctx']];
    return v == null ? false : opt.test(v);
  }));
}
export const SORTS = [{ id: 'new', label: 'Mới nhất' }, { id: 'low', label: 'Bài chê trước' }, { id: 'helpful', label: 'Hữu ích nhất' }];
export function sortReviews(list: Review[], id: string) {
  const a = [...list];
  if (id === 'low') return a.sort((x, y) => x.stars - y.stars || x.days - y.days);
  if (id === 'helpful') return a.sort((x, y) => y.helpful - x.helpful || x.days - y.days);
  return a.sort((x, y) => x.days - y.days);
}
// Tỷ lệ bài chê hiện ngay trên khối để chứng minh bộ lọc không giấu bài chê (BR-E-019).
export function stats(list: Review[]) {
  const total = list.length, neg = list.filter((r) => r.sent === 'neg').length;
  return { total, neg, negPct: total ? Math.round((neg / total) * 100) : 0, verified: list.filter((r) => r.verified).length };
}
// Phân bố sao đọc từ chính kho bài, không phải số cứng.
export function starDist(list: Review[]) {
  return [5, 4, 3, 2, 1].map((star) => {
    const c = list.filter((r) => r.stars === star).length;
    return { star, count: c, pct: list.length ? Math.round((c / list.length) * 100) : 0 };
  });
}
export function ctxText(r: Review) {
  const parts: string[] = [];
  if (r.ctx.people != null) parts.push('nhà ' + r.ctx.people + ' người');
  if (r.ctx.area != null) parts.push('phòng ' + r.ctx.area + 'm²');
  if (r.ctx.months != null) parts.push(r.ctx.months < 1 ? 'mới dùng vài ngày' : 'đã dùng ' + r.ctx.months + ' tháng');
  return parts.length ? parts.join(' · ') : 'chưa khai hoàn cảnh sử dụng';
}
