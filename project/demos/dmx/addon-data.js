// F35 — Mua kèm đúng ngữ cảnh (BRD 03 · phiên 26/09).
// Tivi: SKU phụ kiện (khung treo, loa thanh) — giá mua kèm chỉ áp khi mua cùng máy.
// Máy lạnh: không tạo SKU — gợi ý bật hạng mục trong "Gói lắp đặt trọn bộ" (ống đồng, giàn treo, aptomat).
// Mapping cỡ / VESA là dữ liệu dựng [Mock] — PE chưa xử lý mapping SP chính–phụ (D-17).

export const inchOf = (p, v) => {
  const s = (v && v.label) || (p && p.variantLabel) || (p && p.name) || '';
  const m = String(s).match(/(\d{2,3})\s*inch/i); return m ? +m[1] : null;
};
export const vesaFor = (inch) => (inch <= 32 ? [100, 100] : inch <= 43 ? [200, 200] : inch <= 55 ? [300, 300] : inch <= 65 ? [400, 300] : inch <= 75 ? [400, 400] : [600, 400]);
const vesaTxt = (v) => v[0] + '×' + v[1];

// QC 2026-10-19: image = ảnh THẬT crawl dienmayxanh.com/khung-treo-tivi (CDN tgdd) — mẫu khung gần nhất cùng loại/cỡ (DMX43T · DMX65T · DMX85T · Cảnh Phong N6-4 · DMX85X)
const MOUNTS = [
  { id: 'kt-fix-s', image: 'https://cdn.tgdd.vn/Products/Images/5005/328440/khung-treo-tivi-19-43-inch-dmx43t_thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 26–43 inch', min: 26, max: 43, vesa: [200, 200], price: 190000, original: 290000, note: 'Sát tường 2,5cm' },
  { id: 'kt-fix-m', image: 'https://cdn.tgdd.vn/Products/Images/5005/328441/khung-treo-tivi-44-65-inch-dmx65t-thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 40–65 inch', min: 40, max: 65, vesa: [400, 400], price: 290000, original: 390000, note: 'Sát tường 2,5cm, chịu 45kg' },
  { id: 'kt-fix-l', image: 'https://cdn.tgdd.vn/Products/Images/5005/328442/khung-treo-tivi-66-85-inch-dmx85t-thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 60–90 inch', min: 60, max: 90, vesa: [600, 400], price: 490000, original: 650000, note: 'Sát tường 3cm, chịu 70kg' },
  { id: 'kt-tilt-m', image: 'https://cdn.tgdd.vn/Products/Images/5005/113677/khung-treo-tivi-37-63-inch-nghieng-canh-phong-n6-4-avatar-600x600.jpg', type: 'tilt', name: 'Khung treo xoay nghiêng 32–55 inch', min: 32, max: 55, vesa: [400, 400], price: 590000, original: 790000, note: 'Xoay trái phải 90°, nghiêng 15°' },
  { id: 'kt-tilt-l', image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/5005/330074/khung-treo-tivi-66-85-inch-xoay-dmx85x-thumb-638629661119375342-300x300.jpg', type: 'tilt', name: 'Khung treo xoay nghiêng 55–85 inch', min: 55, max: 85, vesa: [600, 400], price: 890000, original: 1190000, note: 'Xoay trái phải 60°, nghiêng 12°' },
];
// QC 2026-10-20: image = ảnh THẬT tìm trên dienmayxanh.com (CDN tgdd) — để thẻ loa thanh cùng layout thẻ khung treo
const SOUNDBARS = [
  { id: 'lt-lg-s40t', image: 'https://cdn.tgdd.vn/Products/Images/2162/325089/dan-loa-lg-s40t-thumb-600x600.jpg', brand: 'LG', name: 'Loa thanh LG S40T 100W', price: 2490000, original: 3490000 },
  { id: 'lt-ss-b550', image: 'https://cdn.tgdd.vn/Products/Images/2162/273910/273910-1-600x600.jpg', brand: 'Samsung', name: 'Loa thanh Samsung HW-B550 410W', price: 3990000, original: 5490000 },
  { id: 'lt-sony-s100f', image: 'https://cdn.tgdd.vn/Products/Images/2162/162920/162920-600x600.jpg', brand: 'Sony', name: 'Loa thanh Sony HT-S100F 2.0', price: 2290000, original: 3190000 },
];
// QC 2026-11-09 (Popup mua kèm — Figma 11632:253618): tai nghe mua kèm tivi. Tên / ảnh / giá bán gốc = THẬT (dmx/data/ict-live.json, ngành tai-nghe);
// giá mua kèm + chương trình KM = DỰNG (giá bán × (1 − % giảm), làm tròn xuống nghìn). [id, tên, ảnh, giá bán THẬT]
const HP = {
  sony: [['tn-sony-xm6', 'Tai nghe Chụp Tai Sony WH1000XM6', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/367787/tai-nghe-bluetooth-chup-tai-sony-wh1000xm6-imei-thumb2-639155817743796718-600x600.jpg', 9990000],
    ['tn-sony-ch730n', 'Tai nghe chụp tai Sony WH-CH730N', 'https://cdnv2.tgdd.vn/pim/cdn/images/202610/WH-CH730N-thumb-hong100956.jpg', 2990000],
    ['tn-sony-ch530', 'Tai nghe Bluetooth chụp tai Sony WH-CH530', 'https://cdnv2.tgdd.vn/pim/cdn/images/202610/WH-CH530-xanh-thumb101537.jpg', 1190000],
    ['tn-sony-lc900', 'Tai nghe OWS Sony Clip WF-LC900', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/362610/tai-nghe-bluetooth-true-wireless-sony-clip-wf-lc900-kem-1-639134851758432071.jpg', 4590000]],
  jbl: [['tn-jbl-780nc', 'Tai nghe Chụp Tai JBL Live 780NC', 'https://cdnv2.tgdd.vn/pim/cdn/images/202607/tai-nghe-bluetooth-chup-tai-jbl-live-780nc-cam-thumb115429.jpg', 4390000],
    ['tn-jbl-beam4', 'Tai nghe TWS JBL Live Beam 4', 'https://cdnv2.tgdd.vn/pim/cdn/images/202609/tai-nghe-bluetooth-true-wireless-jbl-live-beam-4-cam-thumb124705.jpg', 4990000],
    ['tn-jbl-520bt', 'Tai nghe Chụp Tai JBL Tune 520BT', 'https://cdnv2.tgdd.vn/pim/cdn/images/202607/tai-nghe-bluetooth-chup-tai-jbl-tune-520bt-den-thumb161621.jpg', 820000]],
  ava: [['tn-ava-w30', 'Tai nghe TWS AVA+ FreeGo W30', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/344789/tai-nghe-bluetooth-true-wireless-ava-freego-w30-den-1-638953531065919031.jpg', 250000]],
  xiaomi: [['tn-redmi-6play', 'Tai nghe TWS Xiaomi Redmi Buds 6 Play', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/329993/tai-nghe-bluetooth-true-wireless-xiaomi-redmi-buds-6-play-den-1-638627096017625880.jpg', 355000],
    ['tn-redmi-8lite', 'Tai nghe TWS Xiaomi Redmi Buds 8 Lite', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/361413/tai-nghe-bluetooth-true-wireless-xiaomi-redmi-buds-8-lite-xanh-duong-1-639045041130668360.jpg', 750000]],
};
const hpGroup = (id, key, pct, promo) => ({ id, title: 'Tai nghe', single: true, items: HP[key].map(([hid, name, image, pr]) => ({ id: hid, kind: 'sku', name, image,
  desc: 'Giá mua kèm chỉ áp khi mua cùng tivi', fit: 'Mua kèm giảm ' + pct + '%', price: Math.floor(pr * (100 - pct) / 100 / 1000) * 1000, original: pr })) });
// QC 2026-11-09: thông tin hiển thị Popup mua kèm theo nhóm — tab ngành hàng + nhãn chương trình KM (DỰNG). Mỗi chương trình KM chỉ chọn 1 SP (single)
// QC 2026-11-16 (#2): mỗi hãng có chương trình riêng → mỗi nhóm = 1 chương trình của 1 HÃNG; tab popup = [Ngành hàng] + [Hãng] (tab: ngành · brand: hãng).
//   Loa thanh tách theo hãng (trước: 1 nhóm "Âm thanh" gồm nhiều hãng) · "Tai nghe TWS giá rẻ" (AVA+ lẫn Xiaomi) tách thành tai nghe Xiaomi + tai nghe AVA+
export const GROUP_META = {
  'lt-lg': { tab: 'Loa thanh', brand: 'LG', promo: 'Giảm đến 30% · Loa thanh LG' },
  'lt-samsung': { tab: 'Loa thanh', brand: 'Samsung', promo: 'Giảm đến 30% · Loa thanh Samsung' },
  'lt-sony': { tab: 'Loa thanh', brand: 'Sony', promo: 'Giảm đến 30% · Loa thanh Sony' },
  'tn-sony': { tab: 'Tai nghe', brand: 'Sony', promo: 'Giảm 20% · Tai nghe Sony' },
  'tn-jbl': { tab: 'Tai nghe', brand: 'JBL', promo: 'Giảm thêm 15% · Tai nghe JBL' },
  'tn-xiaomi': { tab: 'Tai nghe', brand: 'Xiaomi', promo: 'Giảm 10% · Tai nghe Xiaomi' },
  'tn-ava': { tab: 'Tai nghe', brand: 'AVA+', promo: 'Giảm 10% · Tai nghe AVA+' },
};
// Nhãn tab popup: "Loa thanh LG", "Tai nghe Sony"… (không có hãng → chỉ ngành)
export const tabOf = (g) => { const m = GROUP_META[g.id]; return m ? m.tab + (m.brand ? ' ' + m.brand : '') : g.title; };

// QC 2026-11-09 (rule note AI): số SP tối đa mua kèm theo NGÀNH (cate) — do ngành hàng KHAI BÁO, không khai báo = 1.
// DỰNG: Tai nghe khai báo 2 để minh hoạ ngành được mua thêm. Ngành = tab của GROUP_META (không có thì tên nhóm)
export const CATE_MAX = { 'Loa thanh': 1, 'Tai nghe': 2 };
export const cateOf = (g) => (GROUP_META[g.id] && GROUP_META[g.id].tab) || g.title;
// Lý do khoá 1 SP chưa chọn (rỗng = chọn được): (1) ngành đã đủ số lượng khai báo · (2) ưu đãi chỉ chọn 1 đã có SP
export function lockReason(groups, g, isOn) {
  const c = cateOf(g), max = CATE_MAX[c] || 1;
  const n = groups.filter((x) => cateOf(x) === c).reduce((a, x) => a + x.items.filter(isOn).length, 0);
  if (n >= max) return 'Đã chọn đủ ' + max + ' ' + c.toLowerCase(); // xét ngành trước — lý do dễ hiểu hơn khi ngành chỉ có 1 ưu đãi
  return g.single && g.items.some(isOn) ? 'Ưu đãi này chỉ chọn 1 sản phẩm' : '';
}

// Hạng mục máy lạnh = id dịch vụ con trong gói 'lapdat' (catalog-data PKG_SETS)
const AC_ITEMS = {
  ongday: { group: 'lap', fit: (hp) => 'Máy ' + hp + ' · dàn nóng xa hơn 3m hoặc nhà cao tầng' },
  gian: { group: 'lap', fit: () => 'Dàn nóng đặt ngoài ban công, không có sàn đỡ' },
  aptomat: { group: 'dien', fit: (hp) => 'Máy ' + hp + ' nên đi nguồn riêng, ngắt khi chạm chập' },
};
export const AC_PKG = 'lapdat';

export const REF = Object.fromEntries([...MOUNTS, ...SOUNDBARS].map((x) => [x.id, x]));
// QC 2026-11-09: tai nghe mua kèm cũng tra được theo id (giỏ hàng / đơn đọc REF)
Object.values(HP).flat().forEach(([id, name, image, price]) => { REF[id] = { id, name, image, price, original: price }; });

// QC 2026-12-07 (đợt 14, user "crawl data từng ngành hàng, từng loại bán kèm"): mua kèm TIVI + MÁY LẠNH = khối "Sản phẩm thường mua cùng" THẬT
// của dienmayxanh.com (API Product/GetProductBoughtTogether, crawl 07/12 — data/dmx-addon-pool.json). Mỗi loại (ngành phụ) = 1 nhóm, chỉ chọn 1;
// món của CHÍNH SP lên trước, còn lại theo số máy cùng ngành gợi ý món đó. Tên / ảnh / giá / giá gạch = THẬT. Khung treo lọc theo cỡ inch ghi trong tên.
// Chưa nạp kho → rơi về bộ DỰNG cũ bên dưới.
let BT = null;
export const setBought = (j) => { BT = j && j.cates ? j : null; };
const slug = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function boughtGroups(p, v) {
  const C = BT && BT.cates[p.cate]; if (!C) return null;
  const own = new Set((BT.byProduct || {})[p.id] || []), inch = p.cate === 'tivi' ? inchOf(p, v) : null, ofWhat = p.cate === 'tivi' ? 'tivi' : 'máy lạnh';
  const fitInch = (n) => { const m = /(\d{2,3})\s*-\s*(\d{2,3})\s*inch/i.exec(n); return !inch || !m || (inch >= +m[1] && inch <= +m[2]); };
  return C.groups.map((g) => {
    const id = 'bt-' + slug(g.cate);
    GROUP_META[id] = { tab: g.cate, promo: g.cate + ' thường mua cùng ' + ofWhat };
    const items = g.items.filter((q) => q.price > 0 && fitInch(q.name)).sort((a, b) => own.has(b.code) - own.has(a.code)).slice(0, 4).map((q) => {
      const it = { id: 'bt-' + q.code, kind: 'sku', keepName: true, name: q.name, image: q.image, desc: '', fit: q.pct ? 'Giảm ' + q.pct + '%' : '', price: q.price, original: q.sys && q.sys > q.price ? q.sys : q.price };
      REF[it.id] = { id: it.id, name: it.name, image: it.image, price: it.price, original: it.original }; return it; });
    return { id, title: g.cate, single: true, items };
  }).filter((g) => g.items.length);
}

// Nhóm gợi ý cho 1 SP chính · single = chỉ chọn 1 món trong nhóm. Không có món khớp → nhóm bị loại (BR-D-029).
export function groups(p, vi, pkgs) {
  if (!p) return [];
  const v = p.variants[vi == null ? p.selected : vi] || p.variants[0];
  if (p.cate === 'tivi' || p.cate === 'may-lanh') { const bg = boughtGroups(p, v); if (bg && bg.length) return bg; }
  if (p.cate === 'tivi') {
    const inch = inchOf(p, v); if (!inch) return [];
    const vs = vesaFor(inch);
    const fit = MOUNTS.filter((m) => inch >= m.min && inch <= m.max && m.vesa[0] >= vs[0] && m.vesa[1] >= vs[1]);
    const pick = ['fix', 'tilt'].map((t) => fit.find((m) => m.type === t)).filter(Boolean);
    const sb = SOUNDBARS.slice().sort((a, b) => (b.brand === p.brand) - (a.brand === p.brand)).slice(0, 2);
    const out = [];
    if (pick.length) out.push({ id: 'treo', title: 'Treo tường', single: true, items: pick.map((m) => ({ id: m.id, kind: 'sku', name: m.name, image: m.image, desc: m.note,
      fit: 'Hợp ' + inch + ' inch · VESA ' + vesaTxt(vs), price: m.price, original: m.original })) });
    // QC 2026-11-09 (Figma Popup mua kèm): mỗi chương trình KM chỉ chọn 1 SP → nhóm Âm thanh đổi sang single (trước: chọn nhiều)
    // QC 2026-11-16 (#2): loa thanh 1 nhóm / 1 hãng (id lt-{hãng}) — hãng trùng tivi lên trước, giữ 2 hãng như trước
    sb.forEach((s) => out.push({ id: 'lt-' + s.brand.toLowerCase(), title: 'Âm thanh', single: true, items: [{ id: s.id, kind: 'sku', name: s.name, image: s.image,
      desc: s.brand === p.brand ? 'Cùng hãng ' + s.brand + ', chỉnh âm lượng bằng remote tivi' : 'Cắm cổng HDMI ARC có sẵn trên máy',
      fit: s.brand === p.brand ? 'Đồng bộ ' + s.brand : 'HDMI ARC', price: s.price, original: s.original }] }));
    // QC 2026-11-09: thêm tai nghe mua kèm (DỰNG) — hãng trùng tivi lên trước
    const hps = [hpGroup('tn-sony', 'sony', 20), hpGroup('tn-jbl', 'jbl', 15), hpGroup('tn-xiaomi', 'xiaomi', 10), hpGroup('tn-ava', 'ava', 10)];
    out.push(...hps.sort((a, b) => (b.id === 'tn-' + String(p.brand || '').toLowerCase()) - (a.id === 'tn-' + String(p.brand || '').toLowerCase())));
    return out;
  }
  if (p.cate === 'dien-thoai') return phoneGroups(p);
  if (p.cate === 'may-lanh') {
    const pkg = (pkgs || []).find((k) => k.id === AC_PKG); if (!pkg) return [];
    const hp = (p.specs && p.specs.hp) || '';
    const mk = (gid) => pkg.items.filter((i) => AC_ITEMS[i.id] && AC_ITEMS[i.id].group === gid).map((i) => ({ id: i.id, kind: 'svc', name: i.name, desc: i.desc,
      fit: AC_ITEMS[i.id].fit(hp), price: i.price, original: i.originalPrice || 0 }));
    return [{ id: 'lap', title: 'Lắp đặt', single: false, items: mk('lap') }, { id: 'dien', title: 'Điện', single: false, items: mk('dien') }].filter((g) => g.items.length);
  }
  return [];
}

// QC 2026-12-07 (đợt 7, user "Dựng cho điện thoại"): mua kèm ĐIỆN THOẠI (kho TGDĐ ?brand=tgdd).
// Tên / ảnh / giá bán = THẬT (data/tgdd-catalog.json, crawl 25/11) · % giảm khi mua kèm + nhãn chương trình = DỰNG (giá bán × (1 − %), làm tròn xuống nghìn).
// Ốp lưng + miếng dán: chỉ lấy món ghi ĐÚNG dòng máy trong tên ("iPhone 18 Pro" không ăn "iPhone 18 Pro Max") — dòng máy không có món vừa thì bỏ nhóm đó.
// Sạc / pin dự phòng / tai nghe: món dùng chung, cùng hãng máy lên trước. Mỗi nhóm = 1 chương trình, tối đa 4 món, chỉ chọn 1
let POOL = [];
export const setPool = (list) => { POOL = list || []; };
const PHONE_META = [
  ['pk-op', 'Ốp lưng', 20, (q) => q.cate === 'op-lung-flipcover' && /^Ốp lưng/i.test(q.name), true],
  ['pk-dan', 'Miếng dán', 20, (q) => q.cate === 'mieng-dan-man-hinh', true],
  ['pk-sac', 'Sạc', 15, (q) => /^(Sạc nhanh|Adapter Sạc)/i.test(q.name) && !/xe hơi/i.test(q.name), false],
  ['pk-pin', 'Pin sạc dự phòng', 15, (q) => /^Pin sạc dự phòng/i.test(q.name), false],
  ['pk-tn', 'Tai nghe', 10, (q) => q.cate === 'tai-nghe', false],
];
PHONE_META.forEach(([id, tab, pct]) => { GROUP_META[id] = { tab, promo: 'Giảm ' + pct + '% · ' + tab + ' mua kèm điện thoại' }; });
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Dòng máy = tên bỏ cụm RAM/ROM + màu, bỏ "5G"/"4G", Samsung bỏ chữ hãng (ốp ghi "Galaxy A57"): "Samsung Galaxy A57 5G 12GB/256GB Xám" → "Galaxy A57"
export const modelOf = (p) => String(p.name || '').replace(/\u200b/g, '').split(/\s+(?=\d+\s*(GB|TB)\b)/i)[0].replace(/\s+[45]G$/i, '').replace(/^Samsung\s+/i, '').trim();
// Tên phụ kiện có ghi ĐÚNG dòng máy (không ăn dòng cao hơn: "18 Pro" ≠ "18 Pro Max") — dùng chung cho scripts/tgdd-addon-pool.mjs
export const fitsRe = (model) => new RegExp('(^|[\\s/])' + esc(model) + '(?![\\w+])(?!\\s+(Pro|Max|Plus|Ultra|FE|Air|Lite|Fold|Flip|e)\\b)', 'i');
function phoneGroups(p) {
  if (!POOL.length) return [];
  const model = modelOf(p), bk = (q) => (/iphone|ipad|apple|airpods/i.test(String(q.brand) + ' ' + q.name.split(' ')[0]) ? 'apple' : String(q.brand || '').toLowerCase().split(/\s/)[0]), brand = bk(p);
  const fits = fitsRe(model);
  const out = [];
  PHONE_META.forEach(([id, title, pct, is, byModel]) => {
    let list = POOL.filter((q) => q.id !== p.id && is(q) && q.variants && q.variants[0] && q.variants[0].price > 0);
    list = byModel ? list.filter((q) => fits.test(q.name)) : list.sort((a, b) => (bk(b) === brand) - (bk(a) === brand));
    const items = list.slice(0, 4).map((q) => { const pr = q.variants[0].price, it = { id: 'pk-' + q.id, kind: 'sku', keepName: true, name: q.name, image: q.imageCard || q.image,
      desc: 'Giá mua kèm chỉ áp khi mua cùng điện thoại', fit: 'Mua kèm giảm ' + pct + '%', price: Math.floor(pr * (100 - pct) / 100 / 1000) * 1000, original: pr };
      REF[it.id] = { id: it.id, name: it.name, image: it.image, price: it.price, original: pr }; return it; });
    if (items.length) out.push({ id, title, single: true, items });
  });
  return out;
}

// Bật/tắt 1 món SKU trong danh sách đã chọn [{id,name,price,original,on,group,fit}] — nhóm single thì bỏ món cùng nhóm.
export function toggle(list, gs, aid) {
  const g = gs.find((x) => x.items.some((i) => i.id === aid)); if (!g) return list || [];
  const it = g.items.find((i) => i.id === aid);
  const cur = (list || []).filter((a) => a.on);
  if (cur.some((a) => a.id === aid)) return cur.filter((a) => a.id !== aid);
  const kept = g.single ? cur.filter((a) => !g.items.some((i) => i.id === a.id)) : cur;
  return kept.concat([{ id: it.id, name: it.name, price: it.price, original: it.original || it.price, on: true, group: g.id, fit: it.fit }]);
}
export const isMount = (id) => /^kt-/.test(id);
