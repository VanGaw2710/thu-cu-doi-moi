// Dữ liệu sản phẩm thật từ staging.dienmayxanh.com (02/10/2026) — 1.681 SP · 28 ngành, nguồn duy nhất cho Home/Explore/Listing/PDP/Compare/Search.
// + 2026-11-05: 3 ngành ICT (Điện thoại · Tai nghe · Camera giám sát) = data/ict-live.json (crawl thegioididong.com) + ict-staging.json (KM / màu staging cho SP trùng mã) — xem EXTRA_PRODUCTS
// data/catalog.json = phần ô SP + thông số rút gọn (nạp ngay) · data/detail/NN-slug.json = gallery, khuyến mãi, ưu đãi thanh toán (catalog-media.js gắn sau).
// Field null/[] = staging không có → ẩn khối UI, không bịa số liệu.

export * as F35 from './addon-data.js';
import { setPool, setBought } from './addon-data.js';
// QC 2026-12-07 (đợt 10, user chốt): SP dùng ảnh THUMB (r.ic, THẬT staging) thay ảnh gallery (r.im) cho ô SP — Smart Tivi QLED Toshiba 40V37SP
const THUMB_IDS = new Set(['3041094002225']);
export const ELECTRIC_RATE = 2204;
const kFmt = (n) => n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' triệu' : Math.round(n / 1000) + 'k'; // đ/kWh — Quyết định EVN, hiển thị nguồn trên màn (file 08 câu 8, phương án A)

export const REGIONS = [
  { id: 'hcm', label: 'TP. Hồ Chí Minh', zone: 'inner' },
  { id: 'hn', label: 'Hà Nội', zone: 'inner' },
  { id: 'dn', label: 'Đà Nẵng', zone: 'inner' },
  { id: 'bd', label: 'Bình Dương', zone: 'outer' },
  { id: 'dnai', label: 'Đồng Nai', zone: 'outer' },
  { id: 'la', label: 'Long An', zone: 'outer' },
  { id: 'ct', label: 'Cần Thơ', zone: 'province' },
  { id: 'kh', label: 'Khánh Hoà', zone: 'province' },
  { id: 'dl', label: 'Đắk Lắk', zone: 'province' },
];
export const SHIP_FEE = { inner: 0, outer: 50000, province: 150000 };

// QC 2026-11-05: danh bạ siêu thị theo khu vực cho khối / popup "Xem siêu thị có hàng" (theo mẫu TGDĐ: Tỉnh / Thành → Phường / Xã → danh sách
// siêu thị: tên · tình trạng hàng · địa chỉ mới + địa chỉ cũ · Xem bản đồ · Đặt giữ hàng). DỰNG — chưa có API tồn kho theo siêu thị;
// tên phường theo đơn vị hành chính mới (2 cấp), tồn kho / khoảng cách sinh theo mã SP ở buybox.
const st = (ward, street, oldAddr, tvbh) => ({ name: 'Điện máy XANH ' + street, ward, street, oldAddr, tvbh: !!tvbh });
export const STORE_DIR = {
  hcm: [st('Tăng Nhơn Phú', '71 Lê Văn Việt', '71 Lê Văn Việt, P. Hiệp Phú, TP. Thủ Đức', 1), st('Tăng Nhơn Phú', '178 Lã Xuân Oai', '178 Lã Xuân Oai, P. Tăng Nhơn Phú A, TP. Thủ Đức'),
    st('Thủ Đức', '359 Võ Văn Ngân', '359 Võ Văn Ngân, P. Linh Chiểu, TP. Thủ Đức', 1), st('Chợ Quán', '286 Nguyễn Văn Cừ', '286 Nguyễn Văn Cừ, P. 2, Q. 5', 1),
    st('Bình Thạnh', '120 Xô Viết Nghệ Tĩnh', '120 Xô Viết Nghệ Tĩnh, P. 21, Q. Bình Thạnh'), st('Hạnh Thông', '600 Phan Văn Trị', '600 Phan Văn Trị, P. 7, Q. Gò Vấp', 1)],
  hn: [st('Cầu Giấy', '128 Trần Duy Hưng', '128 Trần Duy Hưng, P. Trung Hoà, Q. Cầu Giấy', 1), st('Đống Đa', '312 Tây Sơn', '312 Tây Sơn, P. Ngã Tư Sở, Q. Đống Đa'),
    st('Hà Đông', '66 Quang Trung', '66 Quang Trung, P. Quang Trung, Q. Hà Đông', 1), st('Long Biên', '455 Nguyễn Văn Cừ', '455 Nguyễn Văn Cừ, P. Gia Thuỵ, Q. Long Biên')],
  dn: [st('Hải Châu', '255 Nguyễn Văn Linh', '255 Nguyễn Văn Linh, P. Thạc Gián, Q. Thanh Khê', 1), st('An Hải', '90 Ngô Quyền', '90 Ngô Quyền, P. An Hải Bắc, Q. Sơn Trà'),
    st('Ngũ Hành Sơn', '35 Lê Văn Hiến', '35 Lê Văn Hiến, P. Khuê Mỹ, Q. Ngũ Hành Sơn', 1)],
  bd: [st('Thủ Dầu Một', '518 Đại lộ Bình Dương', '518 Đại lộ Bình Dương, P. Hiệp Thành, TP. Thủ Dầu Một', 1), st('Dĩ An', '12 Nguyễn An Ninh', '12 Nguyễn An Ninh, P. Dĩ An, TP. Dĩ An'),
    st('Thuận An', '205 Cách Mạng Tháng Tám', '205 Cách Mạng Tháng Tám, P. Lái Thiêu, TP. Thuận An')],
  dnai: [st('Trấn Biên', '1020 Phạm Văn Thuận', '1020 Phạm Văn Thuận, P. Tân Mai, TP. Biên Hoà', 1), st('Long Bình', '88 Bùi Văn Hoà', '88 Bùi Văn Hoà, P. Long Bình, TP. Biên Hoà')],
  la: [st('Tân An', '163 Hùng Vương', '163 Hùng Vương, P. 2, TP. Tân An', 1), st('Bến Lức', '45 Quốc lộ 1A', '45 Quốc lộ 1A, TT. Bến Lức, H. Bến Lức')],
  ct: [st('Ninh Kiều', '209 Đường 30/4', '209 Đường 30/4, P. Xuân Khánh, Q. Ninh Kiều', 1), st('Cái Răng', '12 Trần Hưng Đạo', '12 Trần Hưng Đạo, P. Lê Bình, Q. Cái Răng')],
  kh: [st('Nha Trang', '68 Lê Hồng Phong', '68 Lê Hồng Phong, P. Phước Hải, TP. Nha Trang', 1), st('Cam Ranh', '25 Hùng Vương', '25 Hùng Vương, P. Cam Lộc, TP. Cam Ranh')],
  dl: [st('Buôn Ma Thuột', '150 Phan Bội Châu', '150 Phan Bội Châu, P. Thống Nhất, TP. Buôn Ma Thuột', 1), st('Buôn Hồ', '7 Hùng Vương', '7 Hùng Vương, P. An Lạc, TX. Buôn Hồ')],
};
export const ZONE_LABEL = { inner: 'Nội thành', outer: 'Ngoại thành', province: 'Tỉnh' };

const svc = (a, b, c) => [
  { id: 'deliver', name: 'Chỉ giao, không lắp', desc: 'Giao tận cửa, bạn tự lắp', price: a },
  { id: 'standard', name: 'Gói tiêu chuẩn', desc: 'Giao + lắp cơ bản tại nhà', price: 0 },
  { id: 'care', name: 'Gói An tâm sử dụng', desc: c, price: b },
];

const stores = (n) => [
  { name: 'DMX ' + n[0], distance: 1.2, stock: 3, display: true },
  { name: 'DMX ' + n[1], distance: 2.8, stock: 1, display: false },
  { name: 'DMX ' + n[2], distance: 4.5, stock: 0, display: true },
];

// Rule DS 2026-10-30: UI KHÔNG hiện ký tự ₫ — data crawl staging ghi "Quà 650.000₫" → đổi sang "đ" lúc nạp (KHÔNG sửa JSON)
const noDong = (t) => JSON.parse(t.replace(/₫/g, 'đ'));
// 2026-11-24 (tăng tốc): 4 file nạp SONG SONG (trước: 4 lượt await nối đuôi). dmxData() = link có ?v= khi trang được /proto gắn phiên bản (cache lâu dài)
const dataUrl = (f) => (typeof window !== 'undefined' && window.dmxData ? window.dmxData(f) : new URL('./data/' + f, import.meta.url));
// 2026-11-25: ?brand=tgdd → nạp thêm kho TGDĐ THẬT 52 ngành (data/tgdd-catalog.json — scripts/tgdd-to-catalog.py từ crawl 25/11)
export const IS_TGDD = (globalThis.dmxBrand || {}).id === 'tgdd';
// QC 2026-11-25 (mục 9 "check lại toàn bộ bộ lọc cả 2 site"): filters-live.json = nhóm lọc THẬT dienmayxanh.com / thegioididong.com + SP thuộc tuỳ chọn nào (scripts/listing-filters.py)
const [RAW, MLN_RAW, ICT_RAW, STG_RAW, FL_RAW, TG_RAW, TG_POOL] = await Promise.all(['catalog.json', 'may-loc-nuoc-live.json', 'ict-live.json', 'ict-staging.json', 'filters-live.json'].concat(IS_TGDD ? ['tgdd-catalog.json', 'tgdd-addon-pool.json' /* QC 2026-12-07 (đợt 8): ốp lưng + miếng dán khớp dòng máy, crawl đủ ngành */] : [])
  .map((f) => fetch(dataUrl(f)).then((r) => r.text()).then(noDong)));
// QC 2026-11-05: máy lọc nước = 48 SP crawl THẬT từ dienmayxanh.com (05/11/2026, data/may-loc-nuoc-live.json) thay 99 SP staging cũ.
// ks = 3 key selling point (Tính năng nổi bật) DỰNG từ thông số thật · gói / khuyến mãi giữ của SP staging cùng mã, SP mới mượn SP mẫu (DỰNG)
export const MLN_LIVE = MLN_RAW;
RAW.products = RAW.products.filter((r) => r.c !== 'may-loc-nuoc').concat(MLN_LIVE.products);
// QC 2026-11-05: 3 ngành ICT crawl THẬT từ thegioididong.com (05/11/2026, data/ict-live.json) — Điện thoại · Tai nghe · Camera giám sát (20 SP / ngành)
export const ICT_LIVE = ICT_RAW;
// 2026-11-05 (PO chọn data TGDĐ cho 3 ngành): SP trùng mã với bản crawl staging.dienmayxanh.com → lấy thêm phiên bản (khi giá khớp) + màu THẬT staging (data/ict-staging.json)
export const ICT_STG = STG_RAW;
for (const r of ICT_LIVE.products) Object.assign(r, ICT_STG.products[r.id] || {});
RAW.cates = RAW.cates.concat(ICT_LIVE.cates);
RAW.products = RAW.products.concat(ICT_LIVE.products);
// 2026-11-25 (TGDĐ): ngành TGDĐ trùng slug (dien-thoai · tai-nghe · camera · phan-mem · quat-suoi) thay bản cũ. Ngành TGDĐ: group 'ict' (KM / nhu cầu THẬT như 3 ngành ICT cũ) + src 'tgdd'
export const TGDD_LIVE = TG_RAW || null;
if (TG_RAW) { const tg = new Set(TG_RAW.cates.map((c) => c.slug));
  RAW.cates = RAW.cates.filter((c) => !tg.has(c.slug)).concat(TG_RAW.cates); RAW.products = RAW.products.filter((r) => !tg.has(r.c)).concat(TG_RAW.products); }
export const CRAWLED_AT = RAW.crawled_at;
// QC 2026-11-25 (đợt 5): tiền tố loại cho tên PDP TGDĐ — đối chiếu h1 thegioididong.com 25/11 (ngành có tên SP thiếu loại)
const TG_SET = new Set(TG_RAW ? TG_RAW.cates.map((c) => c.slug) : []);
const TG_PFX = { 'dien-thoai': 'Điện thoại', 'may-tinh-bang': 'Máy tính bảng', laptop: 'Laptop', 'dong-ho-deo-tay': 'Đồng hồ', 'sac-dtdd': 'Pin sạc dự phòng', 'man-hinh-may-tinh': 'Màn hình', 'may-tinh-de-ban': 'PC' };
const num = (s) => { const m = String(s || '').replace(',', '.').match(/[\d.]+/); return m ? parseFloat(m[0]) : NaN; };
const has = (s, re) => re.test(String(s || ''));

// Khoá suy ra từ thông số thật — dùng cho bộ lọc, so sánh, ước tính điện (giữ nguyên tên khoá cũ để màn hình không đổi)
const DERIVE = {
  tivi: (s, n) => {
    const inch = (String(s['Kích thước màn hình'] || '').match(/(\d+)\s*inch/) || n.match(/(\d+)\s*inch/i) || [])[1];
    const res = s['Độ phân giải'] || '', hz = String(s['Tần số quét'] || '').match(/(\d+)\s*Hz/);
    return { size: inch ? inch + ' inch' : null,
      panel: /OLED/i.test(n) ? 'OLED' : /mini\s*-?\s*led|miniled|uled|micro/i.test(n) ? 'Mini-LED' : /QNED/i.test(n) ? 'QNED' : /QLED/i.test(n) ? 'QLED' : 'LED',
      resolution: /8K/i.test(res + n) ? '8K' : /4K|Ultra HD|3840/i.test(res + n) ? '4K' : /Full HD|FHD|1920/i.test(res + n) ? 'Full HD' : /HD/i.test(res) ? 'HD' : null,
      refresh: hz ? hz[1] + 'Hz' : null,
      os: has(s['Hệ điều hành'], /google|android/i) ? 'Google TV' : has(s['Hệ điều hành'], /tizen/i) ? 'Tizen' : has(s['Hệ điều hành'], /webos/i) ? 'webOS' : has(s['Hệ điều hành'], /vidaa/i) ? 'VIDAA' : s['Hệ điều hành'] || null,
      speaker: isNaN(num(s['Tổng công suất loa'])) ? null : String(num(s['Tổng công suất loa'])) };
  },
  'may-lanh': (s, n) => {
    const hp = (String(s['Năng suất làm lạnh'] || '').match(/([\d.]+)\s*HP/) || n.match(/([\d.,]+)\s*HP/i) || [])[1];
    const kw = num(s['Điện năng tiêu thụ']), area = String(s['Phạm vi sử dụng'] || '').match(/(\d+)\s*-\s*(\d+)\s*m/);
    return { hp: hp ? hp.replace(',', '.') + ' HP' : null, inverter: has(s['Loại Inverter'], /Không/) || (!s['Loại Inverter'] && !/inverter/i.test(n)) ? 'Thường' : 'Inverter',
      area: area ? area[1] + ' - ' + area[2] : null, power: isNaN(kw) ? null : String(Math.round(kw < 20 ? kw * 1000 : kw)),
      mode: has(s['Loại máy'], /2 chiều/) ? '2 chiều (có sưởi ấm)' : '1 chiều (chỉ làm lạnh)', gas: s['Loại Gas'] || null };
  },
  'tu-lanh': (s, n) => {
    const l = (n.match(/(\d+)\s*lít/i) || [])[1], kwh = num(s['Công suất tiêu thụ công bố theo TCVN']);
    return { liters: l || null, type: /side by side/i.test(n) ? 'Side by Side' : /multi door|nhiều cửa|4 cửa|french door|bespoke/i.test(n) ? 'Multi Door' : /ngăn đá dưới|bottom/i.test(n) ? 'Ngăn đá dưới' : /mini/i.test(n) ? 'Mini' : 'Ngăn đá trên',
      inverter: /inverter/i.test(n) || has(s['Công nghệ tiết kiệm điện'], /inverter/i) ? 'Inverter' : 'Thường',
      kwh: isNaN(kwh) ? null : String(kwh), power: isNaN(kwh) ? null : String(Math.round(kwh * 1000 / 8760)),
      ice: has(s['Tiện ích'], /làm đá tự động/i) ? 'Có' : 'Không', water: has(s['Lấy nước ngoài'], /^Có/) ? 'Có' : 'Không' };
  },
  'may-giat': (s, n) => {
    const kg = (String(s['Khối lượng tải chính'] || '').match(/([\d.]+)\s*Kg/i) || n.match(/([\d.,]+)\s*kg/i) || [])[1];
    const k = kg ? parseFloat(kg.replace(',', '.')) : NaN, whkg = num(s['Điện năng tiêu thụ']);
    return { kgv: isNaN(k) ? null : String(k), door: has(s['Lồng giặt'], /đứng/i) || has(s['Loại sản phẩm'], /cửa trên/i) ? 'Cửa trên' : 'Cửa trước',
      dryv: has(s['Loại sản phẩm'], /sấy/i) || has(s['Khối lượng tải chính'], /sấy/i) ? 'Có' : 'Không',
      inverter: s['Loại Inverter'] && !has(s['Loại Inverter'], /Không/) ? 'Inverter' : 'Thường',
      whkg: isNaN(whkg) ? null : String(whkg), power: isNaN(whkg) || isNaN(k) ? null : String(Math.round(whkg * k)),
      dims: s['Cao'] && s['Ngang'] && s['Sâu'] ? [s['Cao'], s['Ngang'], s['Sâu']].map((x) => num(x)).join(' × ') : null };
  },
  'may-loc-nuoc': (s, n) => {
    const c = parseInt(s['Số lõi lọc']);
    return { coresv: isNaN(c) ? null : String(c), hot: /nóng.{0,8}lạnh/i.test(n) ? 'Nóng - lạnh' : /nóng nguội/i.test(n) ? 'Nóng - nguội' : 'Chỉ lọc',
      // QC 2026-11-05: data live có 'Kiểu lắp đặt' (Lắp âm / Để bàn / Tủ đứng) → ưu tiên thông số, tên SP chỉ là dự phòng
      type: /âm|tủ bếp/i.test(s['Kiểu lắp đặt'] || n) ? 'Âm tủ' : /để bàn|để gầm|đặt bàn|để quầy/i.test(s['Kiểu lắp đặt'] || n) ? 'Để bàn' : 'Tủ đứng',
      hydro: /hydrogen|điện giải|ion kiềm/i.test(n) ? 'Có' : 'Không',
      dims: s['Cao'] && s['Ngang'] && s['Sâu'] ? [s['Cao'], s['Ngang'], s['Sâu']].map((x) => num(x)).join(' × ') : null };
  },
  // 2026-11-05: 3 ngành mở rộng — khoá bộ lọc suy từ thông số / tên THẬT (staging 05/11). Bộ lọc nhiều giá trị (dung lượng, RAM, độ phân giải, tính năng) ở facetValues
  'dien-thoai': (s) => ({ osv: /ios/i.test(s['Hệ điều hành'] || '') ? 'iOS' : /series 30/i.test(s['Hệ điều hành'] || '') ? null : s['Hệ điều hành'] ? 'Android' : null }),
  'camera': (s, n) => ({ place: /ngoài trời/i.test((s['Vị trí lắp đặt'] || '') + ' ' + n) ? 'Ngoài trời' : 'Trong nhà' }), // tên staging luôn ghi "Ngoài trời" cho mẫu ngoài trời
  // tên SP TGDĐ ghi kiểu: "TWS" · "Chụp tai" · "OWS / Open-Ear" (AirPods = TWS)
  'tai-nghe': (s, n) => ({ tnType: /chụp tai/i.test(n) ? 'Chụp tai' : /\bOWS\b|open-ear/i.test(n) ? 'Tai nghe mở (OWS)' : /có dây|earpods/i.test(n) ? 'Có dây' : /\bTWS\b|true wireless|airpods/i.test(n) ? 'True Wireless' : null }),
};
const VARIANT_KEY = { tivi: ['size', ''], 'may-lanh': ['hp', ''], 'tu-lanh': ['liters', ' lít'], 'may-giat': ['kgv', ' kg'], 'may-loc-nuoc': ['coresv', ' lõi'] };

// Gói dịch vụ thật của từng SP (staging) → cấu trúc gói/dịch vụ con của BRD v0.2; dịch vụ con đã gồm trong giá gói nên khoá sẵn
const toPkgs = (pk) => pk.map(([name, desc, extra, badge, def, type, svcs]) => {
  // Giá gói = phụ phí thật của staging; dịch vụ con đã gồm trong giá gói (price 0 · originalPrice = giá lẻ để tham chiếu)
  // QC 2026-11-17 (#7): tên dịch vụ theo mẫu "[Tên dịch vụ] bởi [đơn vị] - [thời hạn]" — tên staging chưa có thời hạn → nối " - 12 tháng" (DỰNG, chờ ngành khai báo)
  const svcName = (n) => (/ - \d+ (tháng|năm)$/.test(n) ? n : n.replace(/bởi Điện Máy Xanh$/i, 'bởi Điện Máy XANH') + (/^bảo hành|^bảo hiểm/i.test(n) ? ' - 12 tháng' : ''));
  let items = svcs.map(([sn, grp, sd, price], i) => ({ id: 's' + i, name: svcName(sn), desc: sd || grp || '', price: 0, originalPrice: price || 0, required: true }));
  let pkgFee = extra || 0;
  // QC 2026-10-21: gói trả phí — giá thẻ = TỔNG dịch vụ con đang chọn. Chia phụ phí thật của staging vào các dịch vụ con (theo tỉ lệ giá lẻ, không có thì chia đều;
  // tổng vẫn đúng bằng phụ phí cũ) + 2 dịch vụ DỰNG tuỳ chọn (chưa tick sẵn). Trước: thẻ ghi +phụ phí nhưng từng dòng bên trong ghi 0đ
  if (pkgFee > 0 && !(def && type === 1) && items.length) {
    const w = items.map((x) => x.originalPrice || 1), sw = w.reduce((a, b) => a + b, 0); let left = pkgFee;
    items = items.map((x, i) => { const v = i === items.length - 1 ? left : Math.round(pkgFee * w[i] / sw / 1000) * 1000; left -= v; return { ...x, price: v, originalPrice: x.originalPrice > v ? x.originalPrice : 0 }; });
    items = items.concat([
      { id: 'roivo12', name: 'Bảo hành rơi vỡ bởi Thợ Điện Máy XANH - 12 tháng', desc: 'Sửa / thay linh kiện khi rơi vỡ, va đập', price: 590000, originalPrice: 790000 },
      { id: 'morong', name: 'Bảo hành mở rộng bởi Thợ Điện Máy XANH - 1 năm', desc: 'Thêm 12 tháng sau bảo hành hãng', price: 790000 },
    ]);
    pkgFee = 0;
  }
  return { id: def && type === 1 ? 'standard' : 'pk' + type, name, desc: desc || svcs.map((x) => x[0]).join(' · '), price: pkgFee, badge: badge || null, benefits: svcs.map((x) => x[0]), items, isDefault: !!def };
});

const fromRaw = (r) => {
  const s = { ...r.sp }, d = (DERIVE[r.c] || (() => ({})))(s, r.n);
  for (const [k, v] of Object.entries(d)) if (v != null) s[k] = v;
  const vk = VARIANT_KEY[r.c], vl = r.v || (vk && s[vk[0]] ? s[vk[0]] + vk[1] : '');
  const model = (r.n.match(/([A-Z0-9][A-Z0-9.\-\/]{3,})\s*(\(.*\))?$/) || [])[1] || '';
  // QC 2026-10-19: tên hiển thị trên card bỏ mã sản phẩm (T2313DX5N, AR70H10D1BWNSV, 55QNED81BSA, AQR-T380FA(SL)…);
  // tivi chưa ghi "inch" trong tên → thêm kích thước từ thông số. Tên gốc (name) giữ nguyên cho tìm kiếm / PDP / giỏ.
  // QC 2026-11-25 (đợt 5): dung lượng RAM/ROM (4GB/64GB, 256GB, 1TB) là phiên bản, KHÔNG phải mã → giữ trên card (trước: realme C01 4GB/64GB Đen → "realme C01 Đen")
  const UNIT = /^([\d.,]+(W|kW|Hz|K|HP|BTU|kg|lít|ml|inch|cm|mm|m²|lõi|cánh|mAh|GB|TB)|\d+(GB|TB)(\/\d+(GB|TB))+)$/i;
  const isCode = (t) => !UNIT.test(t) && (/^\(.*\)$/.test(t) || (t.length >= 5 && /\d/.test(t) && /[A-Za-z]/.test(t)) || (/[-\/]/.test(t) && /\d/.test(t) && /[A-Za-z]/.test(t)));
  let shortName = r.n.replace(/\u200b/g, '').split(/\s+/).filter((t) => t && !isCode(t)).join(' ');
  if (r.c === 'tivi' && !/\d+\s*inch/i.test(shortName) && s.size) shortName += ' ' + s.size;
  // QC 2026-11-25 (đợt 5): tên đầy đủ trên PDP TGDĐ = loại + tên (THẬT: h1 thegioididong.com "Điện thoại OPPO A6x 4GB/64GB") — ngành phụ kiện tên đã có loại
  const pfx = TG_PFX[r.c], title = pfx && TG_SET.has(r.c) && r.n.toLowerCase().indexOf(pfx.toLowerCase()) !== 0 ? pfx + ' ' + r.n : r.n;
  return { id: r.id, rank: r.r, sku: r.id, brand: r.b, name: r.n, title, shortName, cardName: r.cn, model, year: r.y || 0,
    sold: r.sn, soldText: r.so, rating: r.ra || 0, reviewCount: r.rc, image: THUMB_IDS.has(r.id) && r.ic ? r.ic : r.im, imageCard: r.ic, imageFit: r.fb && !THUMB_IDS.has(r.id) ? { src: r.im, box: r.fb } : null, // QC 2026-10-22: khung vật thể đo bằng scripts/measure-card-fit.mjs
   
    promos: r.bd && [...new Set(r.bd)] /* 2026-11-05: crawl ngành mở rộng có cả "Quà 90.000₫" lẫn "Quà 90.000đ" → sau noDong trùng nhau */, labels: r.oo ? ['Chỉ bán online'] : [], onlineOnly: r.oo, hasDeal: r.dl,
    discountText: r.dp ? '-' + r.dp + '%' : null,
    gallery: [], highlights: [], desc: '', warranty: '', url: '', promoTitle: '', promoItems: [], promoValidText: '', paymentOffers: [], installment: null, commitments: [], specList: [], deal: null,
    stores: stores(['Nguyễn Văn Cừ', 'Võ Văn Ngân', 'Phan Văn Trị']), specs: s, pkgs: r.pk ? toPkgs(r.pk) : null,
    // 3 ngành ICT (data/ict-live.json TGDĐ + ict-staging.json): r.vs = phiên bản [nhãn, giá, đang xem] — THẬT staging, chỉ khi giá khớp TGDĐ
    // r.cl = màu [tên, hex, đang xem] — THẬT staging. Ảnh gallery theo phiên bản, không theo màu → đổi màu không đổi ảnh
    variants: r.vs ? r.vs.map(([label, price, on]) => ({ label, price, originalPrice: on && r.op ? r.op : price, inStock: true })) : [{ label: vl, price: r.pr, originalPrice: r.op || r.pr, inStock: true }],
    selected: r.vs ? Math.max(0, r.vs.findIndex((x) => x[2])) : 0,
    colors: r.cl ? r.cl.map(([name, hex, on]) => ({ name, hex: hex || '#D0D5DD', on: !!on })) : null,
    ksp: r.ks || null, sellChips: r.kc || [] };
};

// Bộ lọc & nhóm thông số tự dựng từ dữ liệu thật cho ngành không có cấu hình riêng
const optsOf = (ps, key) => { const c = {}; for (const p of ps) { const v = p.specs[key]; if (v) c[v] = (c[v] || 0) + 1; } return Object.keys(c).sort((a, b) => (parseFloat(a) - parseFloat(b)) || (c[b] - c[a])); };
const priceFacet = (ps) => { const pr = ps.map((p) => p.variants[0].price), mx = Math.max(...pr), mn = Math.min(...pr), st = mx > 20e6 ? 1e6 : mx > 5e6 ? 5e5 : 1e5;
  return { key: 'price', label: 'Khoảng giá', type: 'range', min: Math.floor(mn / st) * st || Math.floor(mn / 1e5) * 1e5 /* 2026-11-05: rẻ hơn 1 bước giá → không hiện "0 triệu" */, max: Math.ceil(mx / st) * st, step: st }; };
// QC 2026-12-01: mọi ngành theo cấu trúc bộ lọc Laptop — ẩn "Ưu tiên phổ biến" + "Khuyến mãi" khỏi cột lọc (?f_popular / ?f_promo cũ vẫn lọc được)
const POPULAR = { key: 'popular', label: 'Ưu tiên phổ biến', options: ['Giảm sâu', 'Bán chạy', 'Mới 2026'], hidden: true };
// QC 2026-11-30 (đợt 21): Laptop + Điện thoại bỏ nhóm "Ưu tiên phổ biến" khỏi cột lọc (TGDĐ thật không có) — ẩn, ?f_popular cũ vẫn lọc được
const popularOf = () => POPULAR;
// QC 2026-11-25 (mục 9): bộ lọc theo site THẬT — nhóm / tuỳ chọn / thứ tự lấy y trang ngành dienmayxanh.com (ngành ĐMX) · thegioididong.com (ngành TGDĐ),
// SP thuộc tuỳ chọn nào = thuộc tính lọc trên PDP thật. Tuỳ chọn không có SP nào trong kho prototype → ẩn. Thương hiệu + thanh kéo giá tự dựng từ SP như cũ.
// Khoá cũ (size, hp, refresh…) vẫn lọc được nhưng ẩn khỏi cột lọc — thẻ nhu cầu, NLQ, Trợ lý ĐMX còn dùng.
const LIVE_VALS = new Map(); // mã SP → { khoá nhóm: [tuỳ chọn] }
const slugKey = (t) => 'a-' + String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
// Icon "i" (Họp SEO 2026-11-10) đang khai theo khoá cũ → nhóm thật cùng nghĩa mượn lại câu giải thích
const TIP_KEY = { tivi: { 'Độ phân giải': 'resolution', 'Hệ điều hành': 'os' }, 'may-lanh': { 'Công nghệ Inverter': 'inverter', 'Loại máy': 'mode' }, 'tu-lanh': { 'Công nghệ Inverter': 'inverter' } };
function liveFacets(m) {
  const fl = (FL_RAW[m.src === 'tgdd' ? 'tgdd' : 'dmx'] || {})[m.slug];
  if (!fl || !fl.g.length) return null;
  const keys = fl.g.map(([label, type]) => (type === 'price' ? 'pband' : slugKey(label))), lab = (o) => (Array.isArray(o) ? o[0] : o); // price: [nhãn, từ, đến]
  for (const [pid, hits] of Object.entries(fl.m)) { const o = LIVE_VALS.get(pid) || {}; LIVE_VALS.set(pid, o);
    for (const [gi, oi] of hits) (o[keys[gi]] = o[keys[gi]] || []).push(lab(fl.g[gi][2][oi])); }
  return fl.g.map(([label, , opts], gi) => ({ key: keys[gi], label, tipKey: (TIP_KEY[m.slug] || {})[label], options: opts.map(lab) }));
}
// 2026-11-30 — PRD "Bộ lọc 2 cấp trang Laptop" (~/SEO-Filter/docs/prd-bo-loc-laptop.md, Phụ lục A · nguồn ~/SEO-Filter src/data/filter-rules.ts PLAN2_GROUPS).
//   Thay các nhóm lọc as-is của web (Chọn theo dòng, Loại sản phẩm, 5 nhóm CPU…) bằng 11 nhóm thuộc tính PRD (+ Thương hiệu dựng ở listing).
//   Tag: nhóm số đo / CPU / card / độ phân giải… SUY RA từ thông số THẬT (tag web crawl thiếu + sai — PRD Risk 1, vd "Ryzen AI Max 300" gắn 8 máy không có chip đó);
//   Nhu cầu + Tiện ích + OLED / sRGB lấy tag THẬT của web (không có trong thông số). "Văn phòng" / "Học sinh, sinh viên" DỰNG: web gắn chung 1 tập
//   "Học tập, văn phòng" (demo SEO: cùng 333 máy) nhưng crawl không ra máy nào → coi là máy không thuộc Gaming / Đồ hoạ / Kỹ thuật.
//   tree = chip ▾ (children = khung xổ cấp 2). SP mang cả tag cha lẫn tag con → chọn cha lọc mọi máy của cụm (kể cả máy không thuộc dòng con nào).
//   Giá trị 0 máy trong kho prototype → ẩn (PRD REQ-003 AC2, luật D4).
const LAPTOP_PRD = [
  ['lp-need', 'Nhu cầu sử dụng', ['Gaming', 'Văn phòng', 'Học sinh, sinh viên', 'Mỏng nhẹ', 'Đồ hoạ', 'Kỹ thuật', 'Laptop AI', 'Cao cấp']],
  ['lp-screen', 'Kích thước màn hình', ['Dưới 14 inch', 'Từ 14 - 15 inch', 'Từ 15 - 16 inch', 'Trên 16 inch']],
  ['lp-cpu', 'CPU', [['AMD', ['Ryzen 5', 'Ryzen 7', 'Ryzen 9', 'AMD khác']], ['Intel', ['Core i3', 'Core i5', 'Core i7', 'Core i9', 'Ultra 5', 'Ultra 7', 'Ultra 9', 'Intel khác']],
    ['Qualcomm', ['Snapdragon X', 'Snapdragon X Elite', 'Snapdragon X Plus']], 'RTX Spark']],
  ['lp-gpu', 'Card đồ hoạ', [['Card rời', ['RTX 3050', 'RTX 4050', 'RTX 4060', 'RTX 5050', 'RTX 5060', 'RTX 5070']], 'Card tích hợp']],
  ['lp-feat', 'Tiện ích', ['Cảm ứng', 'Gập 360 độ', 'Có đèn bàn phím', ['Tiện ích khác', ['Có bàn phím số', 'Bảo mật vân tay', 'Bảo mật khuôn mặt']]]],
  ['lp-ram', 'RAM', ['8 GB', '12 GB', '16 GB', '24 GB', '32 GB', 'Trên 32 GB']],
  ['lp-res', 'Độ phân giải', ['Full HD', '2K - 3K', '4K']],
  ['lp-ssd', 'Ổ cứng', ['SSD 256 GB', 'SSD 512 GB', 'SSD 1 TB', 'Trên 1 TB']],
  ['lp-display', 'Công nghệ màn hình', ['Màn hình OLED', '100% sRGB', 'Chống chói']],
  ['lp-hz', 'Tần số quét', ['Dưới 90 Hz', '90 - 120 Hz', '144 - 180 Hz', 'Trên 180 Hz']],
];
function laptopTags(p) {
  const s = p.specs, live = LIVE_VALS.get(String(p.id)) || {}, lv = (k) => live[k] || [];
  const cpu = String(s['Công nghệ CPU'] || ''), gpu = String(s['Card màn hình'] || ''), res = String(s['Độ phân giải'] || '');
  const need = lv('a-loai-san-pham').filter((x) => x !== 'Học tập, văn phòng');
  if (lv('a-loai-san-pham').includes('Học tập, văn phòng') || !need.some((x) => ['Gaming', 'Đồ hoạ', 'Kỹ thuật'].includes(x))) need.push('Văn phòng', 'Học sinh, sinh viên');
  const inch = parseFloat(s['Kích thước màn hình']);
  const screen = isNaN(inch) ? [] : [inch < 14 ? 'Dưới 14 inch' : inch < 15 ? 'Từ 14 - 15 inch' : inch <= 16 ? 'Từ 15 - 16 inch' : 'Trên 16 inch'];
  const c = [];
  if (/\bAMD\b|Ryzen/i.test(cpu)) { const m = cpu.match(/Ryzen\s+([579])\b/); c.push('AMD', m ? 'Ryzen ' + m[1] : 'AMD khác'); } // Ryzen 3 · Ryzen AI · AI Max → AMD khác (luật D1)
  else if (/Intel/i.test(cpu)) { c.push('Intel'); const u = cpu.match(/Ultra\s+(X?)(\d)/i), k = cpu.match(/Core\s+i?([3579])\b/i); // Core 5 = Core i5 (luật B1)
    if (u) c.push(u[1] ? 'Intel khác' : 'Ultra ' + u[2]); else if (k) c.push('Core i' + k[1]); }
  else if (/Snapdragon/i.test(cpu)) c.push('Qualcomm', /Elite/i.test(cpu) ? 'Snapdragon X Elite' : /Plus/i.test(cpu) ? 'Snapdragon X Plus' : 'Snapdragon X');
  else if (/RTX Spark|GB10/i.test(cpu)) c.push('RTX Spark'); // Apple M… chưa có giá trị CPU (PRD Risk 2)
  const g = /^Card rời/i.test(gpu) ? ['Card rời'].concat((gpu.match(/RTX\s*(\d{4})/i) || [])[1] ? ['RTX ' + gpu.match(/RTX\s*(\d{4})/i)[1]] : []) : gpu ? ['Card tích hợp'] : [];
  const feat = lv('a-tien-ich').filter((x) => ['Cảm ứng', 'Gập 360 độ', 'Có đèn bàn phím', 'Có bàn phím số', 'Bảo mật vân tay', 'Bảo mật khuôn mặt'].includes(x));
  if (feat.some((x) => ['Có bàn phím số', 'Bảo mật vân tay', 'Bảo mật khuôn mặt'].includes(x))) feat.push('Tiện ích khác');
  const ram = parseInt(s.RAM), ramT = isNaN(ram) ? [] : [ram > 32 ? 'Trên 32 GB' : ram + ' GB'];
  const sm = String(s['Ổ cứng'] || '').match(/(\d+)\s*(GB|TB)\s*SSD|SSD\s*(\d+)\s*(GB|TB)/i), gb = sm ? (+(sm[1] || sm[3])) * (/TB/i.test(sm[2] || sm[4]) ? 1024 : 1) : 0;
  const ssd = !gb ? [] : [gb > 1024 ? 'Trên 1 TB' : gb === 1024 ? 'SSD 1 TB' : 'SSD ' + gb + ' GB'];
  const w = +((res.match(/(\d{3,4})\s*x\s*\d{3,4}/) || [])[1] || 0); // Full HD gộp HD · 2K - 3K gộp 2K + Retina (luật B1)
  const resT = /4K|UHD|3840/i.test(res) || w >= 3800 ? ['4K'] : w >= 2400 || /2K|3K|Retina/i.test(res) ? ['2K - 3K'] : w ? ['Full HD'] : [];
  const disp = [(/OLED/i.test(res) || lv('a-tien-ich').includes('Màn hình OLED')) && 'Màn hình OLED', lv('a-tien-ich').includes('100% sRGB') && '100% sRGB',
    /chống chói|anti[\s-]?glare/i.test(String(s['Công nghệ màn hình'] || '')) && 'Chống chói'].filter(Boolean);
  const hz = parseInt(String(s['Tần số quét'] || '').replace(/^\D+/, '')); // "Hãng không công bố" → không gắn
  const hzT = isNaN(hz) ? [] : [hz < 90 ? 'Dưới 90 Hz' : hz <= 120 ? '90 - 120 Hz' : hz <= 180 ? '144 - 180 Hz' : 'Trên 180 Hz'];
  return { 'lp-need': need, 'lp-screen': screen, 'lp-cpu': c, 'lp-gpu': g, 'lp-feat': feat, 'lp-ram': ramT, 'lp-res': resT, 'lp-ssd': ssd, 'lp-display': disp, 'lp-hz': hzT };
}
const LP_VALS = new Map(); // mã SP → tag theo PRD
function laptopFacets(products) {
  products.forEach((p) => LP_VALS.set(String(p.id), laptopTags(p)));
  const n = (k, v) => products.filter((p) => LP_VALS.get(String(p.id))[k].includes(v)).length;
  return LAPTOP_PRD.map(([key, label, vals]) => {
    const tree = vals.map((v) => (Array.isArray(v) ? { id: v[0], label: v[0], children: v[1].filter((c) => n(key, c)) } : { id: v, label: v }))
      .filter((x) => n(key, x.id)).map((x) => (x.children && !x.children.length ? { id: x.id, label: x.label } : x));
    return { key, label, tree, options: tree.flatMap((x) => [x.id].concat(x.children || [])) };
  });
}
// PRD REQ-008: Thương hiệu theo mức đầu tư của hãng (NH Laptop chốt 26/11), không theo lượt tìm
export const BRAND_ORDER = { laptop: ['hp', 'asus', 'dell', 'lenovo', 'macbook', 'acer', 'msi', 'gigabyte', 'singpc', 'thunderobot'] };
const PROMO = { key: 'promo', label: 'Khuyến mãi', options: ['Có quà tặng', 'Trả chậm 0%'], hidden: true }; // QC 2026-12-01: ẩn ở mọi ngành
// QC 2026-11-30 (đợt 22): Laptop + Điện thoại bỏ nhóm "Khuyến mãi" khỏi cột lọc (PO chốt — TGDĐ thật không có) — ẩn, ?f_promo cũ vẫn lọc được
const promoOf = () => PROMO;
function autoFacets(ps, labels) {
  const out = [];
  for (const k of labels) {
    if (/Thời gian|Sản xuất tại|Năm|Cao|Ngang|Sâu|Dài|Khối lượng|Kích thước/.test(k)) continue;
    const o = optsOf(ps, k), cov = ps.filter((p) => p.specs[k]).length / ps.length;
    if (o.length >= 2 && o.length <= 8 && cov >= 0.6 && o.every((x) => x.length <= 32)) out.push({ key: k, label: k, options: o });
    if (out.length >= 3) break;
  }
  return out;
}
const autoGroups = (labels) => [
  { id: 'overview', label: 'Thông số chính', specs: labels.slice(0, 6).map((k) => ({ key: k, label: k, better: null, simple: true })) },
  ...(labels.length > 6 ? [{ id: 'detail', label: 'Chi tiết', specs: labels.slice(6).map((k) => ({ key: k, label: k, better: null })) }] : []),
];
const lbl = (k, label, extra) => ({ key: k, label: label || k, better: null, ...extra });

// Cấu hình trình bày riêng cho 5 ngành lõi (hero, nhu cầu, bộ lọc) — số liệu sản phẩm vẫn lấy từ data
const CONF = {
  tivi: {
    lower: 'tivi', icon: 'IconMonitor01Line', heroTitle: 'Tivi và Rạp chiếu phim tại gia', heroSubtitle: 'Khám phá hàng trăm Tivi từ các thương hiệu hàng đầu',
    variantLabel: 'Kích thước', defaultHours: 6, hourRange: [1, 12], relatedTabs: [],
    needTabs: [
      { slug: 'bong-da', title: 'Tivi xem bóng đá', label: 'Xem bóng đá mượt, không bóng ma', cta: 'Xem tivi 120Hz', filter: { key: 'refresh', value: '120Hz' } },
      { slug: 'phong-khach', title: 'Tivi cho phòng khách', label: 'Phòng khách 20m² — chọn 65 inch', cta: 'Xem tivi 65 inch', filter: { key: 'size', value: '65 inch' } },
      { slug: 'gia-re', title: 'Tivi cho phòng trọ', label: 'Phòng trọ, ngân sách dưới 8 triệu', cta: 'Xem tivi giá tốt', filter: { key: 'price', value: [0, 8000000] } },
      { slug: 'oled', title: 'Tivi xem phim tối', label: 'Màu đen sâu cho phim tối', cta: 'Xem OLED', filter: { key: 'panel', value: 'OLED' } },
    ],
    facetKeys: [['size', 'Kích thước'], ['os', 'Hệ điều hành'], ['panel', 'Loại màn hình'], ['resolution', 'Độ phân giải'], ['refresh', 'Tần số quét']],
    specGroups: [
      { id: 'overview', label: 'Tổng quan', specs: [lbl('size', 'Kích thước màn hình', { simple: true }), lbl('panel', 'Loại màn hình', { simple: true }), lbl('resolution', 'Độ phân giải', { simple: true }), lbl('Thời gian ra mắt', 'Năm ra mắt')] },
      { id: 'picture', label: 'Hình ảnh', specs: [lbl('refresh', 'Tần số quét', { better: 'higher', simple: true, hint: (v) => parseInt(v) >= 100 ? 'Bóng đá, game mượt, không bóng ma' : 'Đủ cho phim và truyền hình' }), lbl('Tấm nền'), lbl('Công nghệ hình ảnh'), lbl('Bộ xử lý')] },
      { id: 'sound', label: 'Âm thanh', specs: [lbl('speaker', 'Tổng công suất loa', { unit: 'W', better: 'higher', simple: true }), lbl('Công nghệ âm thanh')] },
      { id: 'smart', label: 'Tiện ích', specs: [lbl('os', 'Hệ điều hành', { simple: true }), lbl('Điều khiển bằng giọng nói'), lbl('Ứng dụng')] },
      { id: 'connect', label: 'Kết nối', specs: [lbl('HDMI', 'Cổng HDMI'), lbl('USB A', 'Cổng USB'), lbl('Kết nối Internet')] },
      { id: 'install', label: 'Lắp đặt', specs: [lbl('Kích thước có chân'), lbl('Khối lượng có chân đế'), lbl('Sản xuất tại')] },
    ],
  },
  'may-lanh': {
    lower: 'máy lạnh', icon: 'IconCloudLine', heroTitle: 'Máy lạnh cho mọi không gian', heroSubtitle: 'Chọn đúng công suất theo diện tích phòng — kèm ước tính tiền điện',
    variantLabel: 'Công suất', defaultHours: 8, hourRange: [4, 16], relatedTabs: [],
    needTabs: [
      { slug: 'phong-ngu', label: 'Phòng ngủ 15m²: 1 HP là đủ, ngủ êm', cta: 'Xem máy 1 HP', filter: { key: 'hp', value: '1 HP' } },
      { slug: 'tiet-kiem', label: 'Chạy 8 giờ/đêm — Inverter tiết kiệm điện', cta: 'Xem Inverter', filter: { key: 'inverter', value: 'Inverter' } },
      { slug: 'phong-khach', label: 'Phòng khách 25m² cần 2 HP', cta: 'Xem máy 2 HP', filter: { key: 'hp', value: '2 HP' } },
      { slug: 'gia-re', label: 'Dưới 8 triệu, lắp ngay hôm nay', cta: 'Xem máy giá tốt', filter: { key: 'price', value: [0, 8000000] } },
    ],
    facetKeys: [['hp', 'Công suất'], ['inverter', 'Công nghệ'], ['mode', 'Loại máy'], ['gas', 'Loại gas']],
    specGroups: [
      { id: 'overview', label: 'Tổng quan', specs: [lbl('hp', 'Công suất làm lạnh', { simple: true }), lbl('area', 'Phòng phù hợp', { unit: 'm²', simple: true }), lbl('inverter', 'Công nghệ', { simple: true, hint: (v) => v === 'Inverter' ? 'Tiết kiệm điện, giữ nhiệt độ ổn định' : 'Máy cơ, giá rẻ nhưng tốn điện hơn' })] },
      { id: 'perf', label: 'Hiệu năng', specs: [lbl('Nhãn năng lượng'), lbl('Độ ồn', null, { simple: true }), lbl('Công nghệ làm lạnh'), lbl('Công nghệ tiết kiệm điện')] },
      { id: 'smart', label: 'Tiện ích', specs: [lbl('Chế độ gió'), lbl('Tiện ích')] },
      { id: 'connect', label: 'Kỹ thuật', specs: [lbl('gas', 'Loại gas'), lbl('mode', 'Loại máy'), lbl('Chất liệu dàn tản nhiệt')] },
      { id: 'install', label: 'Lắp đặt & điện', specs: [lbl('power', 'Công suất tiêu thụ', { unit: 'W', better: 'lower', simple: true, hint: (v) => '≈ ' + kFmt(parseInt(v) * 8 * 365 / 1000 * ELECTRIC_RATE) + ' tiền điện/năm (8 giờ/ngày)' }), lbl('Bảo hành linh kiện'), lbl('Sản xuất tại')] },
    ],
  },
  'tu-lanh': {
    lower: 'tủ lạnh', icon: 'IconBoxLine', heroTitle: 'Tủ lạnh cho mọi kích cỡ gia đình', heroSubtitle: 'Từ tủ mini cho phòng trọ đến Multi Door cho đại gia đình',
    variantLabel: 'Dung tích', defaultHours: 24, hourRange: [24, 24], relatedTabs: [],
    needTabs: [
      { slug: 'nho', label: 'Căn hộ nhỏ, 2 - 3 người: chọn dung tích vừa đủ, đỡ tốn điện', cta: 'Xem tủ 250 - 400 lít', filter: { key: 'capacity', value: '250 - 400 lít' } },
      { slug: 'lon', label: 'Gia đình 5 người trở lên, trữ đồ cả tuần', cta: 'Xem tủ trên 500 lít', filter: { key: 'capacity', value: 'Trên 500 lít' } },
      { slug: 'inverter', label: 'Tủ chạy 24/7 — Inverter tiết kiệm nhất', cta: 'Xem Inverter', filter: { key: 'inverter', value: 'Inverter' } },
      { slug: 'sbs', label: 'Bếp rộng, muốn tủ 2 cánh sang trọng', cta: 'Xem Side by Side', filter: { key: 'type', value: 'Side by Side' } },
    ],
    facetKeys: [['capacity', 'Dung tích', ['Dưới 250 lít', '250 - 400 lít', '400 - 500 lít', 'Trên 500 lít']], ['type', 'Kiểu tủ'], ['inverter', 'Công nghệ'], ['ice', 'Tiện ích', ['Làm đá tự động', 'Lấy nước ngoài']]],
    specGroups: [
      { id: 'overview', label: 'Tổng quan', specs: [lbl('liters', 'Dung tích tổng', { unit: 'lít', better: 'higher', simple: true, hint: (v) => 'Đủ cho gia đình ' + Math.max(2, Math.round(parseInt(v) / 90)) + ' người cả tuần' }), lbl('type', 'Kiểu tủ', { simple: true }), lbl('inverter', 'Công nghệ')] },
      { id: 'cool', label: 'Làm lạnh', specs: [lbl('Công nghệ làm lạnh'), lbl('Công nghệ tiết kiệm điện')] },
      { id: 'fresh', label: 'Bảo quản', specs: [lbl('Công nghệ bảo quản thực phẩm'), lbl('Công nghệ kháng khuẩn, khử mùi')] },
      { id: 'smart', label: 'Tiện ích', specs: [lbl('ice', 'Làm đá tự động', { better: 'yes' }), lbl('water', 'Lấy nước ngoài', { better: 'yes' })] },
      { id: 'install', label: 'Điện năng', specs: [lbl('power', 'Công suất tiêu thụ trung bình', { unit: 'W', better: 'lower', simple: true, hint: (v) => '≈ ' + kFmt(parseInt(v) * 24 * 365 / 1000 * ELECTRIC_RATE) + ' tiền điện/năm (chạy liên tục)' }), lbl('kwh', 'Điện năng công bố (TCVN)', { unit: 'kWh/năm', better: 'lower' })] },
    ],
  },
  'may-giat': {
    lower: 'máy giặt', icon: 'IconRefreshCw01Line', heroTitle: 'Máy giặt — sạch hơn, tiết kiệm hơn', heroSubtitle: 'Cửa trên gọn nhẹ hay cửa trước giặt kỹ, có cả bản tích hợp sấy',
    variantLabel: 'Khối lượng giặt', defaultHours: 1, hourRange: [1, 3], relatedTabs: [{ label: 'Máy sấy quần áo', slug: 'may-say-quan-ao' }],
    needTabs: [
      { slug: 'say', label: 'Mùa mưa không phơi được? Chọn máy giặt kèm sấy', cta: 'Xem máy có sấy', filter: { key: 'dry', value: 'Có sấy' } },
      { slug: 'gia-dinh', label: 'Nhà 4 người, 2 ngày giặt 1 lần: 9 - 10 kg', cta: 'Xem máy 9 - 10 kg', filter: { key: 'kg', value: '9 - 10 kg' } },
      { slug: 'cua-tren', label: 'Ban công hẹp, cần máy gọn cửa trên', cta: 'Xem cửa trên', filter: { key: 'door', value: 'Cửa trên' } },
      { slug: 'inverter', label: 'Giặt đêm không ồn, tiết kiệm điện', cta: 'Xem Inverter', filter: { key: 'inverter', value: 'Inverter' } },
    ],
    facetKeys: [['kg', 'Khối lượng giặt', ['Dưới 9 kg', '9 - 10 kg', 'Trên 10 kg']], ['door', 'Kiểu cửa'], ['inverter', 'Công nghệ'], ['dry', 'Sấy', ['Có sấy', 'Không sấy']]],
    specGroups: [
      { id: 'overview', label: 'Tổng quan', specs: [lbl('kgv', 'Khối lượng giặt', { unit: 'kg', better: 'higher', simple: true, hint: (v) => 'Đủ cho gia đình ' + Math.round(parseFloat(v) / 2) + ' người, giặt 2 ngày/lần' }), lbl('door', 'Kiểu cửa', { simple: true }), lbl('Số người sử dụng', null, { simple: true }), lbl('inverter', 'Công nghệ')] },
      { id: 'wash', label: 'Giặt', specs: [lbl('Tốc độ quay vắt tối đa', 'Tốc độ vắt tối đa', { better: 'higher' }), lbl('Động cơ'), lbl('Loại Inverter')] },
      { id: 'dry', label: 'Sấy', specs: [lbl('dryv', 'Có sấy', { better: 'yes', simple: true }), lbl('Công nghệ sấy')] },
      { id: 'connect', label: 'Kích thước', specs: [lbl('dims', 'Cao × Ngang × Sâu', { unit: 'cm', simple: true }), lbl('Lồng giặt'), lbl('Chất liệu thân vỏ')] },
      { id: 'install', label: 'Lắp đặt & điện', specs: [lbl('power', 'Điện năng mỗi mẻ giặt', { unit: 'Wh', better: 'lower', simple: true, hint: (v) => '≈ ' + kFmt(parseInt(v) * 15 * 12 / 1000 * ELECTRIC_RATE) + ' tiền điện/năm (15 mẻ/tháng)' }), lbl('whkg', 'Hiệu suất điện', { unit: 'Wh/kg', better: 'lower' }), lbl('Bảo hành động cơ'), lbl('Sản xuất tại')] },
    ],
  },
  // 2026-11-05: 3 ngành mở rộng — bộ lọc riêng thay bộ lọc tự sinh (tự sinh ra rác: RAM "Hãng không công bố", "48 MB", nguồn điện 5V…).
  // Giá trị lọc suy từ data THẬT (DERIVE + facetValues); câu chữ thẻ nhu cầu là DỰNG. Không có banner riêng → ẩn banner chung (DMXListing heroOn)
  'dien-thoai': {
    needTabs: [
      { slug: 'iphone', label: 'Dùng hệ sinh thái Apple', cta: 'Xem iPhone', filter: { key: 'osv', value: 'iOS' } },
      { slug: 'gia-re', label: 'Ngân sách vừa phải — dưới 10 triệu', cta: 'Xem máy dưới 10 triệu', filter: { key: 'price', value: [0, 10000000] } }, // data TGDĐ: máy rẻ nhất 5,79 triệu
      { slug: 'sac-nhanh', label: 'Dùng nhiều trong ngày, cần sạc nhanh', cta: 'Xem máy sạc từ 40W', filter: { key: 'feat', value: 'Sạc nhanh từ 40W' } },
      { slug: 'bo-nho', label: 'Chụp ảnh, quay video nhiều — bộ nhớ 256 GB', cta: 'Xem máy 256 GB', filter: { key: 'storage', value: '256 GB' } },
    ],
    facetKeys: [['osv', 'Hệ điều hành', ['iOS', 'Android']], ['storage', 'Dung lượng', ['64 GB', '128 GB', '256 GB', '512 GB', '1 TB trở lên']], ['ram', 'RAM', ['4 GB', '6 GB', '8 GB', '12 GB']],
      ['feat', 'Tính năng', ['Sạc nhanh từ 40W', 'Kháng nước IP68']]],
  },
  'camera': {
    variantLabel: 'Độ phân giải',
    needTabs: [
      { slug: 'trong-nha', label: 'Trông trẻ nhỏ, người già, thú cưng', cta: 'Xem camera trong nhà', filter: { key: 'place', value: 'Trong nhà' } },
      { slug: 'ngoai-troi', label: 'Giám sát cổng, sân, vườn', cta: 'Xem camera ngoài trời', filter: { key: 'place', value: 'Ngoài trời' } },
      { slug: '4g', label: 'Nơi không có Wi-Fi: rẫy, kho, công trình', cta: 'Xem camera 4G', filter: { key: 'feat', value: 'Dùng 4G' } },
      { slug: 'net', label: 'Nhìn rõ khuôn mặt, biển số', cta: 'Xem camera 5 MP', filter: { key: 'res', value: '5 MP' } },
    ],
    facetKeys: [['place', 'Vị trí lắp đặt', ['Trong nhà', 'Ngoài trời']], ['res', 'Độ phân giải', ['2 MP', '3 MP', '4 MP', '5 MP']],
      ['feat', 'Tính năng', ['Xoay 360°', 'Dùng 4G', 'Dùng pin, năng lượng mặt trời', 'Wi-Fi 5 GHz']]],
  },
  'tai-nghe': {
    needTabs: [
      { slug: 'tws', label: 'Gọn nhẹ, không vướng dây khi đi lại', cta: 'Xem True Wireless', filter: { key: 'tnType', value: 'True Wireless' } },
      { slug: 'chong-on', label: 'Đi xe buýt, làm việc nơi ồn ào', cta: 'Xem tai nghe chống ồn', filter: { key: 'feat', value: 'Chống ồn' } },
      { slug: 'gia-re', label: 'Cho học sinh — dưới 1 triệu', cta: 'Xem tai nghe giá tốt', filter: { key: 'price', value: [0, 1000000] } },
      { slug: 'chup-tai', label: 'Nghe nhạc lâu, đắm chìm, không đau tai', cta: 'Xem tai nghe chụp tai', filter: { key: 'tnType', value: 'Chụp tai' } }, // data TGDĐ không có tai nghe có dây
    ],
    facetKeys: [['tnType', 'Kiểu tai nghe', ['True Wireless', 'Chụp tai', 'Tai nghe mở (OWS)']], ['feat', 'Tính năng', ['Chống ồn', 'Chống nước', 'Kết nối 2 thiết bị', 'Sạc không dây']]],
  },
  'may-loc-nuoc': {
    lower: 'máy lọc nước', icon: 'IconCloudRaining01Line', heroTitle: 'Máy lọc nước cho gia đình', heroSubtitle: 'RO, điện giải, nóng - nguội - lạnh trong một máy',
    variantLabel: 'Số lõi', defaultHours: 24, hourRange: [24, 24], relatedTabs: [],
    needTabs: [
      { slug: 'am-tu', label: 'Bếp chật? Máy âm tủ giấu gọn dưới bồn rửa', cta: 'Xem máy âm tủ', filter: { key: 'type', value: 'Âm tủ' } },
      { slug: 'nong-lanh', label: 'Pha sữa, pha trà — cần nóng lạnh ngay', cta: 'Xem máy nóng lạnh', filter: { key: 'hot', value: 'Nóng - lạnh' } },
      { slug: 'gia-re', label: 'Chỉ cần lọc sạch, dưới 5 triệu', cta: 'Xem máy giá tốt', filter: { key: 'price', value: [0, 5000000] } },
      { slug: 'hydro', label: 'Nước điện giải, Hydrogen cho người lớn tuổi', cta: 'Xem máy điện giải', filter: { key: 'hydro', value: 'Có' } },
    ],
    facetKeys: [['cores', 'Số lõi lọc', ['Dưới 8 lõi', '8 - 10 lõi', 'Trên 10 lõi']], ['type', 'Kiểu lắp'], ['hot', 'Nóng lạnh'], ['hydro', 'Điện giải / Hydrogen', ['Có', 'Không']]],
    specGroups: [
      { id: 'overview', label: 'Tổng quan', specs: [lbl('coresv', 'Số lõi lọc', { better: 'higher', simple: true }), lbl('Loại sản phẩm', null, { simple: true }), lbl('hot', 'Nóng lạnh', { simple: true }), lbl('type', 'Kiểu lắp đặt')] },
      { id: 'filter', label: 'Lọc', specs: [lbl('Lõi RO/Nano/UF'), lbl('Công suất đầu ra', 'Công suất lọc', { better: 'higher' }), lbl('Tỷ lệ lọc - thải')] },
      { id: 'smart', label: 'Tiện ích', specs: [lbl('Kháng khuẩn'), lbl('Chỉ số Hydrogen')] },
      { id: 'connect', label: 'Kích thước', specs: [lbl('dims', 'Cao × Ngang × Sâu', { unit: 'cm', simple: true })] },
    ],
  },
};

export const CATES = RAW.cates.map((m) => {
  const products = RAW.products.filter((r) => r.c === m.slug).sort((a, b) => a.r - b.r).map(fromRaw);
  const cf = CONF[m.slug], live = liveFacets(m);
  const legacy = cf ? cf.facetKeys.map(([k, l, o]) => ({ key: k, label: l, options: o || optsOf(products, k) })) : [];
  // QC 2026-11-25 (mục 9): có bộ lọc THẬT → thứ tự như site (Thương hiệu · Khoảng giá · nhóm thuộc tính) + thanh kéo "Mức giá phù hợp" (PriceJump của site)
  // 2026-11-30 (PRD bộ lọc Laptop): Laptop TGDĐ → Khoảng giá (thật) + 10 nhóm PRD; nhóm as-is còn lại ẩn (thẻ nhu cầu / NLQ còn tham chiếu khoá cũ)
  const lp = m.slug === 'laptop' && live ? laptopFacets(products) : null;
  const liveShown = lp ? [...live.filter((g) => g.key === 'pband'), ...lp, ...live.filter((g) => g.key !== 'pband').map((g) => ({ ...g, hidden: true }))] : live;
  const facets = live
    ? [popularOf(m.slug), { key: 'brand', label: 'Thương hiệu' }, ...liveShown,{ ...priceFacet(products), label: live.some((g) => g.key === 'pband') ? 'Mức giá phù hợp' : 'Khoảng giá' }, promoOf(m.slug),
       ...legacy.map((g) => ({ ...g, hidden: true }))]
    : cf
    ? [POPULAR, ...legacy.slice(0, 1), { key: 'brand', label: 'Thương hiệu' }, ...legacy.slice(1), priceFacet(products), PROMO]
    : [POPULAR, { key: 'brand', label: 'Thương hiệu' }, ...autoFacets(products, m.labels), priceFacet(products), PROMO];
  const { facetKeys, ...rest } = cf || {};
  return { slug: m.slug, no: m.no, group: m.group, src: m.src || null, label: m.name, lower: m.name.toLowerCase(), icon: 'IconPackageLine',
    heroTitle: m.name, heroSubtitle: products.length + ' sản phẩm · giá và khuyến mãi cập nhật ' + (m.src === 'tgdd' ? '25/11/2026' : m.group === 'ict' ? '05/11/2026' : '02/10/2026'), variantLabel: 'Phiên bản',
    powerKey: 'power', defaultHours: 2, hourRange: [1, 8], relatedTabs: [], needTabs: [], services: [], trust: m.trust,
    specGroups: autoGroups(m.labels), ...rest, facets, products };
});
export const CATE_MAP = Object.fromEntries(CATES.map((c) => [c.slug, c]));

// ── ĐA GIÁ · DỊCH VỤ GIAO LẮP (BRD v0.2) ──────────────────────────────────
// Gói phân cấp Tiêu chuẩn → Lắp đặt → An tâm, mỗi gói có dịch vụ con.
// items[].required = tick sẵn + khoá (BR-07) · price gói = base + Σ dịch vụ con đã tick
// BR-02: bộ gói theo ngành hàng. Máy lạnh: staging không có gói → giữ bộ gói dựng của BRD. Ngành khác: gói thật của SP đầu tiên có gói (đại diện ngành).
const PKG_SETS = {
  'may-lanh': [
    // QC 2026-12-03 (pitch-dmx #13 #14, PO — thay QC 2026-12-01 đợt 6 + đợt 7): bỏ Gói tiêu chuẩn. Gói lắp đặt trọn bộ 0đ, mọi vật tư đã gồm (tick sẵn + khoá),
    //   đứng ĐẦU danh sách nên là gói mặc định (defPkg rơi về pkgs[0]). Chỉ giao hàng = trừ 1.000.000đ khỏi tổng (giá DỰNG, chờ bảng giá thật).
    { id: 'lapdat', name: 'Gói lắp đặt trọn bộ', desc: 'Lắp đặt kèm đủ vật tư, thử máy tại nhà', price: 0,
      benefits: ['Vật tư chính hãng, bảo hành công lắp 12 tháng', 'Đi ống gọn theo nẹp, khoan xuyên tường miễn phí'],
      items: [
        { id: 'cong', name: 'Công lắp + vật tư cơ bản', desc: 'Đã gồm trong gói', price: 0, required: true },
        { id: 'mienphi', name: 'Miễn phí công lắp đặt', desc: 'Đã gồm trong gói', price: 0, required: true }, // QC 2026-12-07 (đợt 15 #5) DỰNG
        { id: 'ongday', name: 'Ống đồng dày 0,71mm — thêm 2m', desc: 'Đã gồm trong gói', price: 0, originalPrice: 790000, required: true },
        { id: 'gian', name: 'Giàn treo dàn nóng ban công', desc: 'Đã gồm trong gói', price: 0, originalPrice: 450000, required: true },
        { id: 'aptomat', name: 'Aptomat chống giật riêng', desc: 'Đã gồm trong gói', price: 0, originalPrice: 320000, required: true },
      ] },
    { id: 'deliver', name: 'Chỉ giao hàng', desc: 'Chỉ giao hàng, không lắp đặt', price: -1000000, items: [] }, // QC 2026-12-07 (đợt 15 #6): trước 'Giao tận nhà, không lắp đặt — bạn tự lắp'
    // QC 2026-11-12 (#11): cùng cấu trúc gói an tâm PDP tivi — dòng đầu bắt buộc "Bảo hành 1 đổi 1 bởi Điện Máy Xanh" (giá DỰNG 590.000đ), dịch vụ còn lại tuỳ chọn
    { id: 'care', name: 'Gói an tâm sử dụng', desc: 'Bảo hành 1 đổi 1 bởi Điện Máy Xanh', price: 0, pvi: true,
      benefits: ['Bảo hiểm PVI cho hư hỏng do điện áp, cháy nổ', 'Gọi là có thợ trong 24h, không giới hạn địa bàn'],
      items: [
        { id: 'doimoi', name: 'Bảo hành 1 đổi 1 bởi Điện Máy XANH - 12 tháng', desc: 'Đổi máy mới khi lỗi phần cứng trong 12 tháng', price: 590000, required: true },
        { id: 'vesinh', name: 'Vệ sinh tận nhà 4 lần bởi Thợ Điện Máy XANH - 2 năm', desc: 'Tháo dàn, rửa áp lực, khử mùi', price: 890000, originalPrice: 1190000 },
        { id: 'gas', name: 'Bảo hành gas bởi Thợ Điện Máy XANH - 2 năm', desc: 'Nạp bù gas miễn phí khi thiếu', price: 390000 },
        { id: 'pvi', name: 'Bảo hiểm rơi vỡ bởi PVI - 24 tháng', desc: 'Đền đến 100% giá máy', price: 550000, originalPrice: 690000 },
      ] },
  ],
};
export const SERVICE_PKGS = Object.fromEntries(CATES.map((c) => [c.slug, PKG_SETS[c.slug] || (c.products.find((p) => p.pkgs) || {}).pkgs || []]));
// Gói của đúng SP (giá gói thật thay đổi theo giá máy); ngành không có gói → []
const pkgsBase = (p) => (p && (PKG_SETS[p.cate] || p.pkgs || SERVICE_PKGS[p.cate])) || [];
// QC 2026-11-12 (PO): gói "Gói an tâm sử dụng · Bảo hành 365 bởi Điện Máy XANH" CHỈ cho sản phẩm Apple — thay gói An tâm 1 đổi 1 (id 'care') nếu có.
//  Ngành / hãng khác giữ nguyên gói An tâm bảo hành 1 đổi 1 bởi Điện Máy XANH.
//  Giá [Mock] DỰNG = 3% giá máy, làm tròn 10.000đ, tối thiểu 190.000đ — chờ bảng giá gói thật. Mảng nhớ theo SP để giữ nguyên tham chiếu giữa các lần render
const PKG_365 = new Map();
export const pkgsOf = (p) => { const base = pkgsBase(p); if (!p || !/\bapple\b/i.test(p.brand || '')) return base; /* hãng data dạng "iPhone (Apple)", "iPad (Apple)", "Apple" */ // Apple: luôn có gói 365, kể cả SP chưa có gói nào
  const key = p.id + '|' + p.price; if (!PKG_365.has(key)) PKG_365.set(key, (base.some((k) => k.id === 'standard') ? [] : [{ id: 'standard', name: 'Gói tiêu chuẩn', desc: '', price: 0, items: [] }]) /* SP chưa có gói → thêm gói mặc định miễn phí (buybox ẩn) để bật / tắt gói 365 */
    .concat(base.filter((k) => k.id !== 'care')).concat([{ id: 'care365', name: 'Gói an tâm sử dụng', desc: 'Bảo hành 365 bởi Điện Máy XANH',
    price: Math.max(190000, Math.round(p.price * 0.03 / 10000) * 10000), benefits: [], items: [] }]));
  return PKG_365.get(key); };
// Dịch vụ con tick sẵn khi gói vừa được chọn: các dòng bắt buộc, không có dòng nào bắt buộc thì lấy dòng đầu (BR-07)
export function defaultItems(pkg) {
  if (!pkg || !pkg.items || !pkg.items.length) return [];
  const req = pkg.items.filter((i) => i.required).map((i) => i.id);
  return req.length ? req : [pkg.items[0].id];
}
export function pkgPrice(pkg, selected) {
  if (!pkg) return 0;
  return (pkg.price || 0) + (pkg.items || []).filter((i) => selected.includes(i.id)).reduce((a, i) => a + i.price, 0);
}

// Enrich: gắn cate vào product, đọc biến thể đang chọn
for (const c of CATES) for (const p of c.products) {
  p.cate = c.slug;
  // PM 05/10: mọi ô SP phải có giá gạch + % giảm cho đều layout — SP staging không giảm thì dựng 5–25% từ id [Mock]
  for (const v of p.variants) if (!(v.originalPrice > v.price) && v.price > 0) {
    let h = 0; for (const ch of String(p.id) + (v.label || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    v.originalPrice = Math.ceil(v.price / (1 - (5 + (h % 21)) / 100) / 10000) * 10000; v.mockOriginal = true; p.mockDiscount = true;
  }
  const v = p.variants[p.selected] || p.variants[0];
  p.price = v.price; p.originalPrice = v.originalPrice; p.variantLabel = v.label;
  p.discount = v.originalPrice > v.price ? Math.round((1 - v.price / v.originalPrice) * 100) : 0;
  p.cateNo = c.no;
}
// BRD Nhãn xếp hạng (edge) — tối đa 1 nhãn/SP, xếp trong từng ngành: Vừa ra mắt → Top bán chạy → Top KM HOT (BR-01..03)
// "Vừa ra mắt" do ngành hàng chỉ định; demo chưa có danh sách cấu hình nên lấy 1 SP đời mới nhất mỗi ngành [Mock]
export const TOP_COUNT = 5;
export const EDGE = { launch: 'Sản phẩm vừa ra mắt', best: 'Top 5 bán chạy trong tháng', promo: 'Top 5 khuyến mãi HOT' };
export const LAUNCH_IDS = {};
for (const c of CATES) {
  const left = [...c.products], take = (kind, n, by) => { left.sort(by).slice(0, n).forEach((p) => { p.edge = EDGE[kind]; p.edgeKind = kind; left.splice(left.indexOf(p), 1); }); };
  const maxY = Math.max(0, ...left.map((p) => p.year || 0));
  if (maxY) { const p = left.find((x) => x.year === maxY); LAUNCH_IDS[c.slug] = [p.id]; take('launch', 1, (a, b) => (b === p) - (a === p)); }
  take('best', Math.min(TOP_COUNT, left.filter((p) => p.sold > 0).length), (a, b) => (b.sold || 0) - (a.sold || 0));
  take('promo', Math.min(TOP_COUNT, left.filter((p) => p.discount > 0).length), (a, b) => (b.discount || 0) - (a.discount || 0));
}
// 2026-11-05: 3 ngành ICT (group 'ict': Điện thoại · Tai nghe · Camera giám sát — data/ict-live.json) mở PDP / listing / tìm kiếm.
// KHÔNG gộp vào ALL_PRODUCTS → Flash Sale, gợi ý, ô ngành trang chủ giữ nguyên bộ 28 ngành đã QC. Tìm kiếm có cả 3 ngành (searchProducts, 2026-11-05)
// 2026-11-25 (PO): ?brand=tgdd → kho SP = 52 ngành TGDĐ THẬT (data/tgdd-catalog.json, thứ tự menu TGDĐ); ngành CE / GD chỉ còn mở được bằng link thẳng
export const TGDD_CATES = IS_TGDD ? TG_RAW.cates.map((c) => c.slug) : [];
export const ALL_PRODUCTS = IS_TGDD ? CATES.filter((c) => c.src === 'tgdd').flatMap((c) => c.products) : CATES.filter((c) => c.group !== 'ict').flatMap((c) => c.products);

export const EXTRA_PRODUCTS = IS_TGDD ? [] : CATES.filter((c) => c.group === 'ict').flatMap((c) => c.products);
const BY_ID = new Map(ALL_PRODUCTS.concat(EXTRA_PRODUCTS).map((p) => [p.id, p]));
// ALIAS: id SP demo cũ (đã xoá) → SP thật cùng model/ngành, để link & giỏ hàng đã lưu không gãy
export const ALIAS = RAW.alias;
export const findProduct = (id) => BY_ID.get(id) || BY_ID.get(ALIAS[id]);
// QC 2026-12-07 (đợt 14): mua kèm tivi + máy lạnh THẬT — "Sản phẩm thường mua cùng" dienmayxanh.com (addon-data.js › boughtGroups)
setBought(await fetch(dataUrl('dmx-addon-pool.json')).then((r) => (r.ok ? r.json() : null)).catch(() => null));
// QC 2026-12-07 (đợt 7): kho phụ kiện TGDĐ THẬT cho mua kèm điện thoại (addon-data.js › phoneGroups)
// QC 2026-12-07 (đợt 8): + data/tgdd-addon-pool.json (scripts/tgdd-addon-pool.mjs) — ốp lưng / miếng dán đủ ngành, chỉ để mua kèm, KHÔNG vào listing
setPool(ALL_PRODUCTS.concat(((TG_POOL && TG_POOL.products) || []).filter((r) => !BY_ID.has(r.id))
  .map((r) => ({ id: r.id, cate: r.c, name: r.n, brand: r.b, image: r.im, imageCard: r.im, variants: [{ label: '', price: r.pr, originalPrice: r.op || r.pr, inStock: true }] }))));

// Facet value của sản phẩm — suy tại thời điểm chạy (BRD 04 BR-02)
// QC 2026-11-10: dòng sản phẩm (series) của hãng — DỰNG, suy từ tên SP THẬT (chưa có trường series trong data staging).
// Tivi: công nghệ đứng trước tên hãng ("Smart Tivi QNED LG …" → "LG QNED", không có → "UHD"). Ngành khác: từ đầu tiên sau tên hãng
// bỏ qua thông số (Inverter, số, đơn vị); gặp mã model thì coi như không có dòng. Giá trị = "Hãng Dòng" để lọc được khi chọn nhiều hãng
// QC 2026-11-12: ngành khác tivi — chỉ lấy TÊN DÒNG viết hoa trong tên SP THẬT (UltimateCare 700 · Ecobubble · Wind-Free · X9 · InstaView · Japandi…),
// 1 chữ tên dòng (+ số đời); bỏ thông số, chữ thường (cánh, giặt…), kiểu cửa tủ lạnh (Multi Door / Side By Side — đã có nhóm "Kiểu tủ") và mã model
// (chữ + số dài > 4 ký tự, hoặc cụm chữ hoa đứng trước mã số: "LTL 09MV00"). Không đoán được → '' (listing không hiện cụm dòng SP). Hãng dạng mảng → lấy phần tử đầu
const SERIES_CASE = new Map();
export function seriesOf(p) {
  const n = p.name || '', b = String(Array.isArray(p.brand) ? p.brand[0] || '' : p.brand || ''); if (!b) return '';
  const i = n.toLowerCase().indexOf(b.toLowerCase()); if (i < 0) return '';
  if (p.cate === 'tivi') { const t = n.slice(0, i).replace(/^(Smart|Google)\s+tivi\s*/i, '').replace(/Khung Tranh\s*/i, '').trim(); return b + ' ' + (t || 'UHD'); }
  const SPEC = /^(Inverter|có|giặt|sấy|-|[\d.,]+|[\d.,]+\s*(kg|l|lít|w|hp|inch)|kg|lít|lit|inch|HP|W|cm|lõi|5G|4G|\d+GB(\/\d+[GT]B)?)$/i;
  const DOOR = /^(Multi|Door|Side|By|Cross)$/i, hasNum = (t) => /\d/.test(t);
  const isModel = (t, nx) => (hasNum(t) && (t.length > 4 || /[-\/(]/.test(t))) || (/^[A-Z]{2,}$/.test(t) && nx && hasNum(nx) && !SPEC.test(nx));
  // Lấy 1 chữ tên dòng (+ số đời ngay sau: "UltimateCare 700") — không gom cả cụm, tránh mỗi SP 1 dòng ("X60 Ultra Extreme" → "X60")
  const tk = n.slice(i + b.length).trim().split(/\s+/).filter(Boolean); let s = '';
  for (let k = 0; k < tk.length; k++) {
    const t = tk[k], nx = tk[k + 1];
    if (DOOR.test(t) || /^AI$/.test(t) || SPEC.test(t)) continue;
    if (isModel(t, nx)) break;
    if (/^(Pro|Max|Ultra|Plus|Lite|EU|VN|Smart|New)$/.test(t)) break; // chữ chung chung, không phải tên dòng
    if (/^[A-Z][A-Za-z+&-]*\d{0,2}[A-Za-z]?$/.test(t)) { s = t + (nx && /^\d{2,4}$/.test(nx) && /[a-z]/.test(t) && !/\d/.test(t) && !(tk[k + 2] && SPEC.test(tk[k + 2]) && !/^Inverter$/i.test(tk[k + 2])) ? ' ' + nx : ''); break; }
    if (hasNum(t)) break; // mã / số đời không theo mẫu tên dòng
  }
  if (!s) return '';
  const key = (b + ' ' + s).toLowerCase(); if (!SERIES_CASE.has(key)) SERIES_CASE.set(key, b + ' ' + s); // gộp khác hoa/thường (Qrevo · QRevo)
  return SERIES_CASE.get(key);
}

export function facetValues(p, key) {
  if (key === 'pband' || key.startsWith('a-')) return (LIVE_VALS.get(String(p.id)) || {})[key] || []; // QC 2026-11-25 (mục 9): bộ lọc THẬT
  if (key.startsWith('lp-')) return (LP_VALS.get(String(p.id)) || {})[key] || []; // 2026-11-30: bộ lọc Laptop theo PRD
  const c = CATE_MAP[p.cate];
  switch (key) {
    case 'series': { const v = seriesOf(p); return v ? [v] : []; }
    case 'popular': return [p.discount >= 25 && 'Giảm sâu', p.sold >= 2000 && 'Bán chạy', p.year >= 2026 && 'Mới 2026'].filter(Boolean);
    case 'brand': return [p.brand];
    case 'promo': return [p.promos.some((x) => /Tặng|Quà|Thu cũ/.test(x)) && 'Có quà tặng', p.promos.some((x) => /Trả chậm/.test(x)) && 'Trả chậm 0%'].filter(Boolean);
    case 'size': return p.variants.map((v) => v.label);
    case 'hp': return p.variants.map((v) => v.label);
    case 'capacity': { const l = parseInt(p.specs.liters); return [l < 250 ? 'Dưới 250 lít' : l < 400 ? '250 - 400 lít' : l < 500 ? '400 - 500 lít' : 'Trên 500 lít']; }
    case 'kg': { const k = parseFloat(p.specs.kgv); return [k < 9 ? 'Dưới 9 kg' : k <= 10 ? '9 - 10 kg' : 'Trên 10 kg']; }
    case 'dry': return [p.specs.dryv === 'Có' ? 'Có sấy' : 'Không sấy'];
    case 'cores': { const n = parseInt(p.specs.coresv); return [n < 8 ? 'Dưới 8 lõi' : n <= 10 ? '8 - 10 lõi' : 'Trên 10 lõi']; }
    case 'ice': return [p.specs.ice === 'Có' && 'Làm đá tự động', p.specs.water === 'Có' && 'Lấy nước ngoài'].filter(Boolean);
    // 2026-11-05 — 3 ngành mở rộng (THẬT: phiên bản staging + thông số + tên)
    case 'storage': { const gb = (t) => { const m = String(t || '').match(/(\d+(?:[.,]\d+)?)\s*(GB|TB)\s*$/i); return m ? parseFloat(m[1]) * (/tb/i.test(m[2]) ? 1024 : 1) : 0; };
      const all = p.variants.map((v) => gb(String(v.label).split('/').pop())).concat(gb(p.specs['Dung lượng lưu trữ'])).filter((x) => x >= 32); // < 32 GB = RAM / MB, bỏ
      return [...new Set(all.map((x) => (x >= 1024 ? '1 TB trở lên' : x + ' GB')))]; }
    case 'ram': { const all = p.variants.map((v) => (String(v.label).match(/^(\d+)\s*GB\s*(\/|$)/i) || [])[1]).concat((String(p.specs.RAM || '').match(/^(\d+)\s*GB$/i) || [])[1]);
      return [...new Set(all.filter((x) => x && +x <= 24).map((x) => x + ' GB'))]; }
    case 'res': { const all = p.variants.map((v) => (String(v.label).match(/^(\d+)\s*MP/i) || [])[1]).concat((String(p.specs['Độ phân giải'] || '').match(/^(\d+)\s*MP/i) || [])[1], (p.name.match(/(\d+)\s*MP/i) || [])[1]);
      return [...new Set(all.filter(Boolean).map((x) => x + ' MP'))]; }
    case 'feat': { const sp = p.specs, txt = (k) => String(sp[k] || '');
      if (p.cate === 'dien-thoai') return [parseFloat(txt('Hỗ trợ sạc tối đa')) >= 40 && 'Sạc nhanh từ 40W', /IP68/.test(txt('Kháng nước, bụi')) && 'Kháng nước IP68'].filter(Boolean);
      if (p.cate === 'camera') { const all = [p.name, txt('Góc nhìn'), txt('Kết nối'), txt('Băng tần WiFi'), (p.ksp || []).join(' ')].join(' ');
        return [/360/.test(all) && 'Xoay 360°', /\b4G\b/.test(all) && 'Dùng 4G', /dùng pin|năng lượng/i.test(all) && 'Dùng pin, năng lượng mặt trời', /5\s*GHz/i.test(all) && 'Wi-Fi 5 GHz'].filter(Boolean); }
      if (p.cate === 'tai-nghe') { const u = txt('Tiện ích') + ' ' + p.name;
        return [/chống ồn|khử (tiếng )?ồn|\bANC\b|\bNC\b/i.test(u) && 'Chống ồn', /chống nước/i.test(u) && 'Chống nước', txt('Kết nối cùng lúc') === '2 thiết bị' && 'Kết nối 2 thiết bị', /sạc không dây/i.test(u) && 'Sạc không dây'].filter(Boolean); }
      return []; }
    default: return p.specs[key] ? [p.specs[key]] : [];
  }
}

// AND giữa nhóm, OR trong nhóm (BR-12); range là [min,max]
export function applyFilters(products, filters) {
  return products.filter((p) => Object.entries(filters).every(([key, sel]) => {
    if (!sel || (Array.isArray(sel) && sel.length === 0)) return true;
    if (key === 'price') return p.price >= sel[0] && p.price <= sel[1];
    const vals = facetValues(p, key);
    return sel.some((s) => vals.includes(s));
  }));
}

export const SORTS = [
  { key: 'relevance', label: 'Nổi bật' }, { key: 'priceAsc', label: 'Giá thấp → cao' }, { key: 'priceDesc', label: 'Giá cao → thấp' },
  { key: 'discount', label: 'Giảm giá' }, { key: 'bestsell', label: 'Bán chạy' }, { key: 'rating', label: 'Đánh giá cao' }, { key: 'newest', label: 'Mới nhất' },
];
export function sortProducts(list, key) {
  const a = [...list];
  const f = { priceAsc: (x, y) => x.price - y.price, priceDesc: (x, y) => y.price - x.price, discount: (x, y) => y.discount - x.discount,
    bestsell: (x, y) => y.sold - x.sold, rating: (x, y) => y.rating - x.rating || y.reviewCount - x.reviewCount, newest: (x, y) => (y.edgeKind === 'launch') - (x.edgeKind === 'launch') || y.year - x.year }[key]; // BR-07: SP vừa ra mắt lên đầu
  return f ? a.sort(f) : a;
}

export const fmt = (n) => (n < 0 ? '-' : '') + Math.abs(Math.round(n)).toLocaleString('vi-VN') + 'đ';
export const trieu = (n) => (n / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + ' triệu';
// QC 2026-10-21 (đợt 6): không hiện số thập phân — lẻ nghìn thì làm tròn xuống + "+" (1.400 → "1k+", 46.600 → "46k+"), chẵn nghìn giữ "2k"
export const soldFmt = (n) => (n >= 1000 ? Math.floor(n / 1000) + 'k' + (n % 1000 && n < 100000 ? '+' : '') : n) + ' đã bán'; // QC 2026-11-30: số k 3 chữ số (≥ 100k) bỏ dấu + — 193.400 → "193k"

// Breadcrumb duy nhất toàn site (BR-01/02)
export function breadcrumbTrail(cate, productName, level) {
  const c = CATE_MAP[cate] || CATES[0];
  const items = [{ label: 'Trang chủ', href: '#/home' }, { label: 'Khám phá ' + c.label, href: '#/explore/' + cate }];
  if (level === 'explore') return items;
  items.pop(); // QC 2026-11-04 / 11-05: ẩn "Khám phá {ngành}" ở listing + PDP — trang Khám phá là trang riêng, không phải cấp cha (Trang chủ › Ngành › SP). Trang Khám phá vẫn còn
  items.push({ label: c.label, href: '#/listing/' + cate });
  if (level === 'listing') return items;
  items.push({ label: productName });
  return items;
}

// Search: chuẩn hoá tiếng Việt + từ đồng nghĩa + Levenshtein
export const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
const SYN = { tv: 'tivi', television: 'tivi', 'dieu hoa': 'may lanh', 'tu dong': 'tu lanh', 'ban la': 'ban ui', inch: 'inch' };
export function expandQuery(q) { let n = norm(q); for (const [k, v] of Object.entries(SYN)) n = n.replace(new RegExp('\\b' + k + '\\b', 'g'), v); return n; }
export function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
// Gợi ý tìm kiếm dựng từ dữ liệu thật — "Ngành + thương hiệu" phổ biến nhất, mỗi từ khoá đều trả về ít nhất 1 sản phẩm.
const topBrands = (c, n) => { const k = {}; for (const p of c.products) if (p.brand) k[p.brand] = (k[p.brand] || 0) + 1; return Object.keys(k).sort((a, b) => k[b] - k[a]).slice(0, n); };
export const KEYWORDS = (IS_TGDD ? CATES.filter((c) => TGDD_CATES.includes(c.slug)) : CATES.filter((c) => c.group !== 'ict')).flatMap((c) => topBrands(c, c.group === 'main' ? 2 : 1).map((b) => c.label + ' ' + b));
export const TRENDING = IS_TGDD ? TGDD_CATES.flatMap((s) => topBrands(CATE_MAP[s], 2).map((b) => CATE_MAP[s].label + ' ' + b)).slice(0, 5)
  : ['tivi', 'may-lanh', 'tu-lanh', 'may-giat', 'noi-chien-khong-dau'].map((s) => CATE_MAP[s].label + ' ' + topBrands(CATE_MAP[s], 1)[0]);
export function searchProducts(q) {
  const nq = expandQuery(q); if (!nq) return [];
  const toks = nq.split(' ').filter(Boolean);
  return ALL_PRODUCTS.concat(EXTRA_PRODUCTS).map((p) => { // 2026-11-05: tìm được Điện thoại · Camera giám sát · Tai nghe (lối vào listing / PDP 3 ngành mở rộng)
    // Chỉ khớp trên tên · thương hiệu · mã · ngành · nhãn biến thể — không quét cả bảng thông số,
    // vì thông số thật dài dòng sẽ khớp bừa (1.681 SKU thật, "inverter" nằm trong gần nửa bảng).
    const hay = norm([p.name, p.brand, p.model, CATE_MAP[p.cate].label, p.variants[0].label].join(' '));
    const words = hay.split(' ');
    let score = 0;
    for (const t of toks) {
      if (hay.includes(t)) score += 3;
      else if (t.length >= 4 && words.some((w) => lev(w, t) <= (t.length > 6 ? 2 : 1))) score += 1.5;
    }
    return { p, score };
  }).filter((x) => x.score >= Math.max(3, toks.length * 2.5)).sort((a, b) => b.score - a.score).map((x) => x.p);
}
export function suggestKeywords(q) {
  const nq = expandQuery(q); if (!nq) return [];
  const out = KEYWORDS.filter((k) => norm(k).includes(nq));
  if (/^\d{2}$/.test(nq)) out.unshift(`Tivi ${nq} inch`);
  for (const k of KEYWORDS) if (out.length < 5 && !out.includes(k) && norm(k).split(' ').some((w) => lev(w, nq) <= 2 && nq.length >= 4)) out.push(k);
  return out.slice(0, 5);
}
export function alternativeQueries(q) {
  const nq = expandQuery(q); const toks = nq.split(' ');
  const scored = KEYWORDS.map((k) => { const kw = norm(k).split(' '); const d = Math.min(...toks.map((t) => Math.min(...kw.map((w) => lev(w, t))))); return { k, d }; })
    .sort((a, b) => a.d - b.d);
  return scored.slice(0, 3).map((x) => x.k);
}

// Đánh giá & hỏi đáp mẫu (che tên theo BR-21)
export const maskName = (n) => { const w = n.trim().split(' '); return w.length === 1 ? w[0][0] + '***' : w[0][0] + '***' + w[w.length - 1]; };
export const REVIEWS = [
  { name: 'Nguyễn Văn Nhật', stars: 5, date: '02/09/2026', used: 'Đã dùng 2 tháng', text: 'Giao nhanh, thợ lắp gọn gàng, hướng dẫn kỹ. Máy chạy êm hơn cái cũ nhiều.' },
  { name: 'Trần Thu Hà', stars: 4, date: '28/08/2026', used: 'Đã dùng 1 tháng', text: 'Đúng như mô tả, giá tạm tính lúc chọn gói đúng bằng lúc thanh toán, không phát sinh.' },
  { name: 'Lê Minh', stars: 5, date: '15/08/2026', used: 'Đã dùng 3 tháng', text: 'Gia đình 4 người dùng vừa đủ. Tiền điện tháng đầu đúng như calculator ước tính.' },
  { name: 'Phạm Quốc Bảo', stars: 3, date: '01/08/2026', used: 'Đã dùng 1 tuần', text: 'Sản phẩm tốt nhưng lịch lắp trễ 1 ngày so với hẹn.' },
];
export const QA = [
  { q: 'Có lắp đặt tận nhà ở tỉnh không?', a: 'Có. Thợ ĐMX phủ 63 tỉnh thành, phí vận chuyển theo vùng hiển thị ngay trong bảng giá all-in.', by: 'DMX', date: '05/09/2026' },
  { q: 'Thu cũ đổi mới định giá thế nào?', a: 'Nhân viên khảo sát máy cũ lúc giao, trợ giá tối đa theo khuyến mãi đang chạy của sản phẩm.', by: 'DMX', date: '20/08/2026' },
  { q: 'Trả chậm 0% cần giấy tờ gì?', a: 'CMND/CCCD và số điện thoại chính chủ. Duyệt trong 15 phút tại siêu thị hoặc online.', by: 'DMX', date: '12/08/2026' },
];

export const HOME_CATEGORIES = (IS_TGDD ? TGDD_CATES.map((s) => CATE_MAP[s]) : CATES.filter((c) => c.group !== 'ict')).map((c) => ({ label: c.label, slug: c.slug, icon: c.icon }));
export const HOME_TAGS = KEYWORDS.slice(0, 12).map((k) => k.toLowerCase());
export const HOME_ARTICLES = [
  { tab: 'Tư vấn chọn mua', title: 'Cách chọn kích thước tivi theo khoảng cách ngồi xem', excerpt: 'Ngồi 2,5m nên chọn 55 inch hay 65 inch — bảng quy đổi nhanh theo từng khoảng cách kê sofa.', date: '12/09/2026', read: '5 phút đọc', views: '18,4K lượt xem' },
  { tab: 'Tư vấn chọn mua', title: 'Máy lạnh 1 HP hay 1.5 HP cho phòng 15m²?', excerpt: 'Chọn công suất theo diện tích, hướng nắng và số người trong phòng, kèm mức điện thực tế mỗi tháng.', date: '10/09/2026', read: '4 phút đọc', views: '12,1K lượt xem' },
  { tab: 'Tư vấn chọn mua', title: 'Tủ lạnh bao nhiêu lít là đủ cho gia đình 4 người?', excerpt: 'Quy tắc 100 lít cho người đầu tiên và 60 lít cho mỗi người tiếp theo — và khi nào nên bỏ qua quy tắc đó.', date: '07/09/2026', read: '6 phút đọc', views: '9,8K lượt xem' },
  { tab: '24h công nghệ', title: 'OLED, QLED hay Mini-LED: công nghệ màn hình nào hợp bạn?', excerpt: 'Ba công nghệ, ba kiểu phòng. So sánh độ sáng, độ tương phản và giá bán ở cùng kích thước 65 inch.', date: '14/09/2026', read: '7 phút đọc', views: '24,6K lượt xem' },
  { tab: '24h công nghệ', title: 'Máy giặt AI Inverter tiết kiệm điện tới mức nào?', excerpt: 'Đo thực tế 30 lần giặt trên ba model phổ biến để xem con số trên tem năng lượng đúng được bao nhiêu.', date: '11/09/2026', read: '5 phút đọc', views: '7,3K lượt xem' },
  { tab: '24h công nghệ', title: 'Robot hút bụi 2026: có nên trả thêm cho chức năng tự giặt khăn?', excerpt: 'Khác biệt giữa dock tự giặt và dock chỉ sạc, và kiểu nhà nào thực sự cần tới nó.', date: '05/09/2026', read: '4 phút đọc', views: '6,1K lượt xem' },
  { tab: 'Vào bếp', title: 'Tủ lạnh ngăn đông mềm giữ thịt cá tươi 7 ngày thế nào?', excerpt: 'Ngăn đông mềm giữ ở -3°C nên thịt cắt được ngay mà không cần rã đông — mẹo xếp thực phẩm đúng tầng.', date: '13/09/2026', read: '4 phút đọc', views: '15,2K lượt xem' },
  { tab: 'Vào bếp', title: 'Nồi chiên không dầu: 5 món làm nhanh cho bữa tối đi làm về', excerpt: 'Thời gian và nhiệt độ cho từng món, kèm cách vệ sinh giỏ chiên không làm bong lớp chống dính.', date: '09/09/2026', read: '6 phút đọc', views: '11,7K lượt xem' },
  { tab: 'Vào bếp', title: 'Bếp từ đơn hay bếp từ đôi cho căn hộ nhỏ?', excerpt: 'Cân nhắc mặt bếp, công suất tổng và ổ điện sẵn có trước khi chọn số vùng nấu.', date: '04/09/2026', read: '3 phút đọc', views: '5,4K lượt xem' },
  { tab: 'Tư vấn chọn mua', title: 'Máy giặt cửa trên hay cửa trước cho nhà có trẻ nhỏ?', excerpt: 'So sánh mức nước, thời gian giặt và độ bền lồng giặt ở cùng tầm giá 10 triệu.', date: '02/09/2026', read: '5 phút đọc', views: '8,6K lượt xem' },
  { tab: '24h công nghệ', title: 'Tivi 100 inch về Việt Nam: phòng bao nhiêu m² thì kê được?', excerpt: 'Kích thước thực tế, khoảng cách tối thiểu và cách tính tải trọng khung treo.', date: '01/09/2026', read: '4 phút đọc', views: '13,9K lượt xem' },
  { tab: 'Vào bếp', title: 'Máy lọc nước nóng lạnh: chọn công suất nào cho quán nhỏ?', excerpt: 'Số lít nóng mỗi giờ và kiểu lõi phù hợp khi phục vụ 30-50 khách một ngày.', date: '30/08/2026', read: '4 phút đọc', views: '4,8K lượt xem' },
];
export const QUIZ = [
  { q: 'Bạn mua tivi cho phòng nào?', opts: ['Phòng khách', 'Phòng ngủ', 'Phòng trọ'] },
  { q: 'Khoảng cách ngồi xem?', opts: ['Dưới 2m', '2 - 3m', 'Trên 3m'] },
  { q: 'Xem gì nhiều nhất?', opts: ['Phim', 'Bóng đá', 'Game'] },
  { q: 'Phòng có nhiều nắng không?', opts: ['Nhiều nắng', 'Vừa', 'Rèm kín'] },
  { q: 'Ngân sách?', opts: ['Dưới 10 triệu', '10 - 20 triệu', 'Trên 20 triệu'] },
];
export function quizResult(answers) {
  const [room, dist, content, light, budget] = answers;
  let list = tivi.products.filter((p) => budget === 'Dưới 10 triệu' ? p.price < 10e6 : budget === '10 - 20 triệu' ? p.price >= 10e6 && p.price <= 20e6 : p.price > 20e6);
  if (list.length < 3) list = tivi.products;
  const score = (p) => (content === 'Bóng đá' || content === 'Game' ? (parseInt(p.specs.refresh) >= 120 ? 3 : 0) : (p.specs.panel === 'OLED' ? 3 : 0))
    // Phòng nhiều nắng → ưu tiên tấm nền sáng (Mini-LED, QLED, QNED); site không công bố độ sáng nit nên chấm theo loại tấm nền
    + (light === 'Nhiều nắng' ? ({ 'Mini-LED': 3, QLED: 2.5, QNED: 2.5, ULED: 2, LED: 1, OLED: 0.5 }[p.specs.panel] || 1) : 0) + (dist === 'Dưới 2m' ? (parseInt(p.variantLabel) <= 55 ? 2 : 0) : dist === 'Trên 3m' ? (parseInt(p.variantLabel) >= 65 ? 2 : 0) : 1) + p.rating;
  return [...list].sort((a, b) => score(b) - score(a)).slice(0, 3);
}
