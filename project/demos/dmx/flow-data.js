// Kịch bản mua hàng theo ngữ cảnh (Máy lạnh · Tivi) — nguồn duy nhất cho Core Flow (ẩn/hiện) và tài liệu luồng.
// Nguyên tắc: hệ thống SUY từ ngữ cảnh (URL, bộ lọc, lịch sử), không hỏi khách. Tính năng trả lời đúng phần khách đã biết thì ẩn hẳn.
// Mức rõ chỉ tăng trong phiên: khách chọn thêm bộ lọc thì nâng (chưa rõ → rõ một phần → rõ hết), xoá lọc không hạ.

export const FLOW_OPTIONS = [
  'Core · Mặc định (hiện đủ)',
  'AC1 · Máy lạnh · Rõ hết 1.5 HP từ 15 triệu',
  'AC2 · Máy lạnh · Chưa rõ nhu cầu',
  'AC3 · Máy lạnh · Biết diện tích phòng',
  'AC5 · Máy lạnh · Từ link quảng cáo',
  'AC6 · Máy lạnh · Quay lại, có giỏ',
  'TV1 · Tivi · Chưa rõ mục đích & kích thước',
  'TV2 · Tivi · Rõ hết 55 inch 15–20 triệu',
  'TV3 · Tivi · Rõ mục đích bóng đá/game',
  'TV5 · Tivi · Hỏi Trợ lý từ đầu',
  'TV6 · Tivi · Quay lại, đã xem 3 máy',
];
export const idOf = (opt) => (String(opt || 'core').split(' ')[0] || 'core').toLowerCase();

const enc = (o) => Object.entries(o).map(([k, v]) => k + '=' + encodeURIComponent(v)).join('&');
export const AC_PDP_ID = '1751098000073';
export const TV_VIEWED = ['3041094002226', '3041094002226', '3041094002284'];

export const SCENARIOS = [
  { id: 'ac1', code: 'AC1', cate: 'may-lanh', title: 'Rõ hết: 1,5 HP, từ 15 triệu', level: 'Rõ hết', entryLabel: 'Search',
    persona: 'Đã biết cần máy 1,5 HP, ngân sách từ 15 triệu, gõ thẳng vào ô tìm kiếm.',
    entry: '#/listing/may-lanh?' + enc({ f_hp: '1.5 HP', f_price: '15000000-19500000', sort: 'value', nlq: 'máy lạnh 1.5 HP từ 15 triệu' }),
    seed: { known: { hp: 1, price: 1 } },
    steps: [
      ['Search', 'Gõ "máy lạnh 1.5 HP từ 15 triệu". Câu gõ được dịch thành bộ lọc 1,5 HP và giá từ 15 triệu.'],
      ['Listing', 'Không hiện ô nhu cầu và nhóm "Phòng rộng bao nhiêu". Sắp xếp mặc định là "Đáng tiền nhất" trong tầm giá.'],
      ['Thẻ sản phẩm', 'Giữ tên, giá, lắp nhanh / tồn kho gần, đánh giá và lượt bán. Bỏ khuyến mãi, tiền điện, nút so sánh.'],
      ['PDP', 'Bỏ công cụ khớp phòng và tính tiền điện. Giữ lịch sử giá, đánh giá, ô mua.'],
      ['Giỏ → Thanh toán', 'Như core flow.'],
    ] },
  { id: 'ac2', code: 'AC2', cate: 'may-lanh', title: 'Chưa rõ: không biết công suất', level: 'Chưa rõ', entryLabel: 'Home / Listing',
    persona: 'Không biết phòng mình cần máy bao nhiêu HP, lo tiền điện hằng tháng.',
    entry: '#/listing/may-lanh', seed: { known: {} },
    steps: [
      ['Home → Listing', 'Vào ngành Máy lạnh từ trang chủ hoặc danh mục.'],
      ['Listing', 'Đầu trang có khối "Chọn công suất theo phòng": chọn m² và số giờ bật mỗi ngày → ra HP cần và tiền điện ước tính.'],
      ['Lọc theo kết quả', 'Bấm "Xem máy" để lọc đúng HP. Mức rõ nâng lên "rõ một phần": ô nhu cầu công suất và nhóm lọc m² tự ẩn.'],
      ['Thẻ sản phẩm', 'Tiền điện trên thẻ tính theo số giờ khách vừa chọn.'],
      ['PDP', 'Khớp phòng đầy đủ, dùng lại m² đã nhập, kèm tiền điện.'],
    ] },
  { id: 'ac3', code: 'AC3', cate: 'may-lanh', title: 'Rõ một phần: biết diện tích, chưa biết giá', level: 'Rõ một phần', entryLabel: 'Search',
    persona: 'Biết phòng 18m², chưa định ngân sách.',
    entry: '#/listing/may-lanh?' + enc({ f_hp: '1.5 HP', nlq: 'máy lạnh phòng 18m2', nlq_src: 'area:18', nlq_der: 'hp:1.5 HP' }),
    seed: { known: { area: 1 }, house: { area: 18 } },
    steps: [
      ['Search', 'Gõ "máy lạnh phòng 18m2". Hệ thống suy ra 1,5 HP theo bảng quy đổi.'],
      ['Listing', 'Ẩn công cụ chọn công suất, nhóm m² và ô nhu cầu công suất. Giữ bộ lọc giá và ô nhu cầu giá / tiết kiệm điện.'],
      ['Thẻ sản phẩm', 'Giữ tiền điện ước tính, vì khách chưa chốt tầm giá.'],
      ['PDP', 'Một dòng "Hợp phòng 18m² của bạn" thay cho công cụ khớp phòng.'],
    ] },
  { id: 'ac5', code: 'AC5', cate: 'may-lanh', title: 'Từ link quảng cáo vào PDP', level: 'Rõ sản phẩm', entryLabel: 'Link quảng cáo',
    persona: 'Bấm quảng cáo của một mẫu cụ thể, đã có ý định mua.',
    entry: '#/pdp/' + AC_PDP_ID + '?utm_source=ads', seed: { known: {}, ads: true },
    steps: [
      ['PDP', 'Vào thẳng trang sản phẩm. Ô mua là tâm điểm.'],
      ['Ô mua', 'Kèm đúng một dòng "Hợp phòng 15–20m²" để tự kiểm chứng.'],
      ['Ẩn', 'Lịch sử giá, đo thử AR, công cụ tư vấn.'],
      ['Giỏ → Thanh toán', 'Như core flow.'],
    ] },
  { id: 'ac6', code: 'AC6', cate: 'may-lanh', title: 'Quay lại, đã có máy trong giỏ', level: 'Rõ sản phẩm', entryLabel: 'Home (khách quay lại)',
    persona: 'Đã thêm máy lạnh vào giỏ hôm trước, quay lại để chốt đơn.',
    entry: '#/home', seed: { known: { hp: 1 }, cart: AC_PDP_ID },
    steps: [
      ['Home', 'Thẻ "Tiếp tục đơn Máy lạnh" nằm trên cùng. Ẩn bài tư vấn chọn mua.'],
      ['Giỏ', 'Báo giá và khuyến mãi thay đổi từ lần trước. Gợi ý gói lắp / vật tư còn thiếu, thêm được bằng một chạm.'],
      ['Thanh toán', 'Như core flow.'],
    ] },
  { id: 'tv1', code: 'TV1', cate: 'tivi', title: 'Chưa rõ mục đích và kích thước', level: 'Chưa rõ', entryLabel: 'Home',
    persona: 'Muốn mua tivi nhưng chưa biết cỡ nào, dùng để làm gì.',
    entry: '#/home', seed: { known: {} },
    steps: [
      ['Home', 'Bấm banner hoặc danh mục Tivi.'],
      ['Listing', 'Hiện đủ: quiz 5 câu, ô nhu cầu theo mục đích, nhóm "Ngồi cách bao xa" và "Phòng rộng bao nhiêu".'],
      ['Thu hẹp dần', 'Khách chọn kích thước hoặc mục đích → quiz và nhóm tương ứng tự ẩn.'],
      ['PDP', 'Giữ đo thử AR để kiểm tra chỗ đặt.'],
    ] },
  { id: 'tv2', code: 'TV2', cate: 'tivi', title: 'Rõ hết: 55 inch, 15–20 triệu', level: 'Rõ hết', entryLabel: 'Search',
    persona: 'Biết cần tivi 55 inch, ngân sách 15–20 triệu.',
    entry: '#/listing/tivi?' + enc({ f_size: '55 inch', f_price: '15000000-20000000', sort: 'value', nlq: 'tivi 55 inch 15-20 triệu' }),
    seed: { known: { size: 1, price: 1 } },
    steps: [
      ['Search', 'Gõ "tivi 55 inch 15-20 triệu" → vào Listing đã lọc sẵn.'],
      ['Listing', 'Ẩn quiz, ô nhu cầu, nhóm kích thước. Sắp xếp "Đáng tiền nhất".'],
      ['Thẻ sản phẩm', 'Giá, công nghệ màn hình, lắp nhanh / tồn kho gần, đánh giá và lượt bán.'],
      ['PDP', 'Ẩn đo thử AR vì kích thước đã chốt.'],
    ] },
  { id: 'tv3', code: 'TV3', cate: 'tivi', title: 'Rõ mục đích (bóng đá/game), chưa rõ cỡ', level: 'Rõ một phần', entryLabel: 'Search',
    persona: 'Mua tivi để xem bóng đá, chơi game; chưa biết nên lấy cỡ nào.',
    entry: '#/listing/tivi?' + enc({ f_refresh: '120Hz', nlq: 'tivi xem bóng đá' }), seed: { known: { purpose: 1 } },
    steps: [
      ['Search', 'Gõ "tivi xem bóng đá" → lọc tần số quét 120Hz.'],
      ['Listing', 'Ẩn quiz và ô nhu cầu theo mục đích. Giữ nhóm "Ngồi cách bao xa" để chọn cỡ.'],
      ['Thẻ sản phẩm', 'Thay khuyến mãi và tiền điện bằng một dòng thông số đúng mục đích: tần số quét, loại màn.'],
      ['PDP', 'Giữ đo thử AR để chọn cỡ.'],
    ] },
  { id: 'tv5', code: 'TV5', cate: 'tivi', title: 'Hỏi Trợ lý ĐMX từ đầu', level: 'Chưa rõ', entryLabel: 'Trợ lý ĐMX',
    persona: 'Muốn được hỏi han trước khi tự xem hàng.',
    entry: '#/tro-ly', seed: { known: {} },
    steps: [
      ['Trợ lý', 'Lời chào theo ngành Tivi, 3 gợi ý nhu cầu.'],
      ['Câu 1–2', 'Trợ lý hỏi ngân sách, rồi hỏi khoảng cách ngồi xem, mỗi câu kèm card chọn nhanh.'],
      ['Đề xuất', '3 mẫu hợp nhất ngay trong chat, có Thêm giỏ / Mua ngay.'],
      ['Đặt hàng', 'Chốt đơn ngay trong trò chuyện, không chuyển trang.'],
    ] },
  { id: 'tv6', code: 'TV6', cate: 'tivi', title: 'Quay lại, đã xem 2–3 máy', level: 'Rõ một phần', entryLabel: 'Home (khách quay lại)',
    persona: 'Lần trước đã xem 3 mẫu tivi 55 inch, quay lại để chọn.',
    entry: '#/home', seed: { known: { size: 1 }, viewed: TV_VIEWED },
    steps: [
      ['Home', 'Trợ lý chủ động chào: "Đang cân nhắc vài mẫu cùng loại? Em so nhanh giúp mình nhé".'],
      ['Trợ lý', 'Tóm tắt khác biệt đáng chú ý giữa 3 mẫu đã xem, kèm ý nghĩa khi dùng.'],
      ['Chốt', 'Chọn mẫu → xem chi tiết hoặc đặt ngay trong chat.'],
    ] },
];
export const byId = (id) => SCENARIOS.find((s) => s.id === id) || null;

// Tín hiệu suy từ URL của Listing — "khách đã biết gì"
const NEED_KEY = { 'phong-ngu': 'hp', 'phong-khach': null, 'tiet-kiem': 'inverter', 'gia-re': 'price', 'bong-da': 'purpose', 'choi-game': 'purpose', oled: 'purpose' };
export function signalsFromRoute(route) {
  const k = {}; if (!route || route.name !== 'listing') return k;
  const q = route.query || {}, cate = route.params[0];
  if (q.f_hp) k.hp = 1; if (q.f_price) k.price = 1; if (q.f_brand || q.brand) k.brand = 1; if (q.f_inverter) k.inverter = 1;
  if (q.f_size) k.size = 1; if (q.f_refresh || q.f_panel) k.purpose = 1;
  const src = q.nlq_src || '';
  if (/area:/.test(src)) k.area = 1; if (/dist:/.test(src)) k.dist = 1;
  if (q.need) { const nk = q.need === 'phong-khach' ? (cate === 'tivi' ? 'size' : 'hp') : NEED_KEY[q.need]; if (nk) k[nk] = 1; }
  return k;
}

export function resolve(id, known) {
  const S = byId(id); if (!S) return null;
  const k = known || {}, any = Object.keys(k).length > 0;
  const f = { id, code: S.code, cate: S.cate, title: S.title, known: k, byCate: {}, hideQuiz: false, ai: null, home: null, cart: null };
  if (S.cate === 'may-lanh') {
    const full = !!(k.hp && k.price), ads = !!(S.seed && S.seed.ads);
    f.byCate['may-lanh'] = { full, level: full ? 'Rõ hết' : any ? 'Rõ một phần' : 'Chưa rõ',
      hideNeeds: full, hideNeedKeys: ['hp', 'price', 'inverter'].filter((x) => k[x]).concat(k.area ? ['hp'] : []),
      hideArea: !!(k.hp || k.area), hideLife: !!(k.hp || k.area), powerTool: id === 'ac2', valueSort: !!k.price,
      card: { hideEnergy: full, hidePromo: full, hideCompare: full, showInstall: full, showPanel: false, purposeLine: false },
      pdp: { roomMatch: ads || k.area ? 'line' : k.hp ? 'off' : 'full', hideHistory: ads, hideAr: ads || full, hideDecision: ads || !!k.hp },
      compareHide: k.hp ? ['hp', 'area', 'btu'] : [] };
    f.hideQuiz = true;
    if (id === 'ac6') { f.home = { resume: true, hideArticles: true }; f.cart = { notes: true, prevDelta: 400000 }; }
  } else {
    const sized = !!(k.size || k.dist), full = !!(sized && k.price);
    f.byCate.tivi = { full, level: full ? 'Rõ hết' : any ? 'Rõ một phần' : 'Chưa rõ',
      hideNeeds: full, hideNeedKeys: [].concat(sized ? ['size'] : [], k.purpose ? ['refresh', 'panel'] : [], k.price ? ['price'] : []),
      hideArea: sized, hideLife: sized, powerTool: false, valueSort: !!k.price,
      card: { hideEnergy: full || !!k.purpose, hidePromo: full || !!k.purpose, hideCompare: full, showInstall: full, showPanel: full, purposeLine: !!k.purpose && !full },
      pdp: { roomMatch: 'full', hideHistory: false, hideAr: sized, hideDecision: false },
      compareHide: [] };
    f.hideQuiz = id !== 'tv1' ? true : (sized || !!k.purpose);
    if (id === 'tv5') f.ai = { title: 'Chọn tivi cho nhà mình', sub: 'Em hỏi 2–3 câu rồi gợi ý 3 mẫu hợp nhất, đặt luôn trong trò chuyện.',
      chips: ['Tìm tivi cho phòng khách', 'Tìm tivi xem bóng đá', 'Tìm tivi cho phòng ngủ'], askSize: true };
    if (id === 'tv6') { f.ai = { title: 'Mừng mình quay lại', sub: 'Em còn giữ 3 mẫu tivi mình xem lần trước, so nhanh giúp mình nhé.',
      chips: ['So sánh các sản phẩm đã xem', 'Mẫu nào hợp phòng khách?'] }; f.home = { hideArticles: true }; }
  }
  return f;
}
export const initialKnown = (id) => { const S = byId(id); if (!S) return {}; const k = { ...((S.seed && S.seed.known) || {}) };
  const h = S.entry.replace(/^#/, ''), [path, qs] = h.split('?'), seg = path.split('/').filter(Boolean), query = {};
  new URLSearchParams(qs || '').forEach((v, key) => { query[key] = v; });
  return { ...k, ...signalsFromRoute({ name: seg[0], params: seg.slice(1), query }) }; };

// Ma trận hiện/ẩn cho tài liệu — tính từ đúng resolve() mà prototype dùng
export const FEATURES = [
  { id: 'needs', label: 'Ô nhu cầu', where: 'Listing' },
  { id: 'powerTool', label: 'Chọn công suất theo phòng + tiền điện', where: 'Listing', cate: 'may-lanh' },
  { id: 'sizeGroup', label: 'Nhóm lọc m² / khoảng cách ngồi', where: 'Listing' },
  { id: 'quiz', label: 'Quiz tư vấn tivi', where: 'Listing · Search', cate: 'tivi' },
  { id: 'valueSort', label: 'Sắp xếp "Đáng tiền nhất"', where: 'Listing' },
  { id: 'energy', label: 'Tiền điện ước tính', where: 'Thẻ SP' },
  { id: 'promo', label: 'Khuyến mãi', where: 'Thẻ SP' },
  { id: 'compare', label: 'Nút so sánh', where: 'Thẻ SP' },
  { id: 'install', label: 'Lắp nhanh / tồn kho gần', where: 'Thẻ SP' },
  { id: 'specLine', label: 'Công nghệ màn / thông số mục đích', where: 'Thẻ SP', cate: 'tivi' },
  { id: 'roomMatch', label: 'Khớp phòng', where: 'PDP', cate: 'may-lanh' },
  { id: 'history', label: 'Lịch sử giá', where: 'PDP' },
  { id: 'ar', label: 'Đo thử AR', where: 'PDP' },
  { id: 'resume', label: 'Tiếp tục đơn', where: 'Home' },
  { id: 'cartNotes', label: 'Giá đổi + gói còn thiếu', where: 'Giỏ' },
  { id: 'aiGreet', label: 'Lời chào theo kịch bản', where: 'Trợ lý' },
];
export function matrixCell(id, feat) {
  const S = byId(id), f = resolve(id, initialKnown(id)), c = f.byCate[S.cate];
  if (feat.cate && feat.cate !== S.cate) return 'na';
  const on = (b) => (b ? 'show' : 'hide');
  switch (feat.id) {
    case 'needs': return c.hideNeeds ? 'hide' : c.hideNeedKeys.length ? 'part' : 'show';
    case 'powerTool': return c.powerTool ? 'new' : 'hide';
    case 'sizeGroup': return on(!c.hideArea);
    case 'quiz': return on(!f.hideQuiz);
    case 'valueSort': return c.valueSort ? 'new' : 'hide';
    case 'energy': return c.card.hideEnergy ? 'hide' : id === 'ac2' ? 'new' : 'show';
    case 'promo': return on(!c.card.hidePromo);
    case 'compare': return on(!c.card.hideCompare);
    case 'install': return c.card.showInstall ? 'new' : 'hide';
    case 'specLine': return c.card.showPanel || c.card.purposeLine ? 'new' : 'hide';
    case 'roomMatch': return c.pdp.roomMatch === 'full' ? 'show' : c.pdp.roomMatch === 'line' ? 'part' : 'hide';
    case 'history': return on(!c.pdp.hideHistory);
    case 'ar': return on(!c.pdp.hideAr);
    case 'resume': return f.home && f.home.resume ? 'new' : 'hide';
    case 'cartNotes': return f.cart ? 'new' : 'hide';
    case 'aiGreet': return f.ai ? 'new' : 'hide';
  }
  return 'show';
}
