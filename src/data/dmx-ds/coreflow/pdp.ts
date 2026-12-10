/**
 * Dữ liệu khối PDP / Buybox port đợt 3 (2026-10-28). Chép NGUYÊN từ prototype DMX-AI-UI:
 * `dmx/addon-data.js` (khung treo + loa thanh — ảnh THẬT CDN tgdd, giá [Mock]) · `dmx/trust-data.js` (gói 1 đổi 1) ·
 * `dmx/catalog-data.js` (siêu thị trưng bày [Mock]) · `dmx/DMXPDPBuybox.dc.html` (4 nhóm sheet khuyến mãi, ưu đãi giao hàng — DỰNG).
 */
import type { CoreProduct } from '.';

export interface AddonItem {
  id: string;
  name: string;
  image?: string;
  price: number;
  original?: number;
  /** Dòng phù hợp (đã bỏ trên thẻ QC 2026-10-19, giữ cho aria / Trợ lý) */
  fit?: string;
}
export interface AddonGroup {
  /** `treo` = khung treo (thẻ trong khối dịch vụ) · `lt-{hãng}` loa thanh · `tn-{hãng}` tai nghe — mỗi nhóm = 1 chương trình KM của 1 hãng (QC 2026-11-16 #2) */
  id: string;
  title: string;
  /** true = chỉ chọn 1 món trong nhóm (radio) */
  single: boolean;
  items: AddonItem[];
}

const MOUNTS = [
  { id: 'kt-fix-s', image: 'https://cdn.tgdd.vn/Products/Images/5005/328440/khung-treo-tivi-19-43-inch-dmx43t_thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 26–43 inch', min: 26, max: 43, vesa: [200, 200], price: 190000, original: 290000 },
  { id: 'kt-fix-m', image: 'https://cdn.tgdd.vn/Products/Images/5005/328441/khung-treo-tivi-44-65-inch-dmx65t-thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 40–65 inch', min: 40, max: 65, vesa: [400, 400], price: 290000, original: 390000 },
  { id: 'kt-fix-l', image: 'https://cdn.tgdd.vn/Products/Images/5005/328442/khung-treo-tivi-66-85-inch-dmx85t-thumb-600x600.jpg', type: 'fix', name: 'Khung treo cố định sát tường 60–90 inch', min: 60, max: 90, vesa: [600, 400], price: 490000, original: 650000 },
  { id: 'kt-tilt-m', image: 'https://cdn.tgdd.vn/Products/Images/5005/113677/khung-treo-tivi-37-63-inch-nghieng-canh-phong-n6-4-avatar-600x600.jpg', type: 'tilt', name: 'Khung treo xoay nghiêng 32–55 inch', min: 32, max: 55, vesa: [400, 400], price: 590000, original: 790000 },
  { id: 'kt-tilt-l', image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/5005/330074/khung-treo-tivi-66-85-inch-xoay-dmx85x-thumb-638629661119375342-300x300.jpg', type: 'tilt', name: 'Khung treo xoay nghiêng 55–85 inch', min: 55, max: 85, vesa: [600, 400], price: 890000, original: 1190000 },
];
// Tên loa đã bỏ mã SP (S40T, HW-B550…) như prototype (QC 2026-10-20)
const SOUNDBARS = [
  { id: 'lt-lg-s40t', image: 'https://cdn.tgdd.vn/Products/Images/2162/325089/dan-loa-lg-s40t-thumb-600x600.jpg', brand: 'LG', name: 'Loa thanh LG 100W', price: 2490000, original: 3490000 },
  { id: 'lt-ss-b550', image: 'https://cdn.tgdd.vn/Products/Images/2162/273910/273910-1-600x600.jpg', brand: 'Samsung', name: 'Loa thanh Samsung 410W', price: 3990000, original: 5490000 },
  { id: 'lt-sony-s100f', image: 'https://cdn.tgdd.vn/Products/Images/2162/162920/162920-600x600.jpg', brand: 'Sony', name: 'Loa thanh Sony 2.0', price: 2290000, original: 3190000 },
];

const vesaFor = (inch: number) => (inch <= 32 ? [100, 100] : inch <= 43 ? [200, 200] : inch <= 55 ? [300, 300] : inch <= 65 ? [400, 300] : inch <= 75 ? [400, 400] : [600, 400]);

// QC 2026-11-09 (Popup mua kèm — Figma 11632:253618): tai nghe mua kèm tivi. Tên / ảnh / giá bán gốc = THẬT (dmx/data/ict-live.json, ngành tai-nghe);
// giá mua kèm + chương trình KM = DỰNG (giá bán × (1 − % giảm), làm tròn xuống nghìn). [id, tên, ảnh, giá bán THẬT] — chép addon-data.js `HP`
const HP: Record<string, [string, string, string, number][]> = {
  sony: [
    ['tn-sony-xm6', 'Tai nghe Chụp Tai Sony WH1000XM6', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/367787/tai-nghe-bluetooth-chup-tai-sony-wh1000xm6-imei-thumb2-639155817743796718-600x600.jpg', 9990000],
    ['tn-sony-ch730n', 'Tai nghe chụp tai Sony WH-CH730N', 'https://cdnv2.tgdd.vn/pim/cdn/images/202610/WH-CH730N-thumb-hong100956.jpg', 2990000],
    ['tn-sony-ch530', 'Tai nghe Bluetooth chụp tai Sony WH-CH530', 'https://cdnv2.tgdd.vn/pim/cdn/images/202610/WH-CH530-xanh-thumb101537.jpg', 1190000],
    ['tn-sony-lc900', 'Tai nghe OWS Sony Clip WF-LC900', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/362610/tai-nghe-bluetooth-true-wireless-sony-clip-wf-lc900-kem-1-639134851758432071.jpg', 4590000],
  ],
  jbl: [
    ['tn-jbl-780nc', 'Tai nghe Chụp Tai JBL Live 780NC', 'https://cdnv2.tgdd.vn/pim/cdn/images/202607/tai-nghe-bluetooth-chup-tai-jbl-live-780nc-cam-thumb115429.jpg', 4390000],
    ['tn-jbl-beam4', 'Tai nghe TWS JBL Live Beam 4', 'https://cdnv2.tgdd.vn/pim/cdn/images/202609/tai-nghe-bluetooth-true-wireless-jbl-live-beam-4-cam-thumb124705.jpg', 4990000],
    ['tn-jbl-520bt', 'Tai nghe Chụp Tai JBL Tune 520BT', 'https://cdnv2.tgdd.vn/pim/cdn/images/202607/tai-nghe-bluetooth-chup-tai-jbl-tune-520bt-den-thumb161621.jpg', 820000],
  ],
  ava: [['tn-ava-w30', 'Tai nghe TWS AVA+ FreeGo W30', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/344789/tai-nghe-bluetooth-true-wireless-ava-freego-w30-den-1-638953531065919031.jpg', 250000]],
  xiaomi: [
    ['tn-redmi-6play', 'Tai nghe TWS Xiaomi Redmi Buds 6 Play', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/329993/tai-nghe-bluetooth-true-wireless-xiaomi-redmi-buds-6-play-den-1-638627096017625880.jpg', 355000],
    ['tn-redmi-8lite', 'Tai nghe TWS Xiaomi Redmi Buds 8 Lite', 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/54/361413/tai-nghe-bluetooth-true-wireless-xiaomi-redmi-buds-8-lite-xanh-duong-1-639045041130668360.jpg', 750000],
  ],
};
const hpGroup = (id: string, key: string, pct: number): AddonGroup => ({
  id,
  title: 'Tai nghe',
  single: true,
  items: HP[key].map(([hid, name, image, pr]) => ({ id: hid, name, image, fit: `Mua kèm giảm ${pct}%`, price: Math.floor((pr * (100 - pct)) / 100 / 1000) * 1000, original: pr })),
});

/** Popup mua kèm — tab = [Ngành hàng] + [Hãng] + nhãn chương trình KM (DỰNG) — addon-data.js `GROUP_META` (QC 2026-11-16 #2: mỗi hãng 1 chương trình riêng) */
export const ADDON_META: Record<string, { tab: string; brand: string; promo: string }> = {
  'lt-lg': { tab: 'Loa thanh', brand: 'LG', promo: 'Giảm đến 30% · Loa thanh LG' },
  'lt-samsung': { tab: 'Loa thanh', brand: 'Samsung', promo: 'Giảm đến 30% · Loa thanh Samsung' },
  'lt-sony': { tab: 'Loa thanh', brand: 'Sony', promo: 'Giảm đến 30% · Loa thanh Sony' },
  'tn-sony': { tab: 'Tai nghe', brand: 'Sony', promo: 'Giảm 20% · Tai nghe Sony' },
  'tn-jbl': { tab: 'Tai nghe', brand: 'JBL', promo: 'Giảm thêm 15% · Tai nghe JBL' },
  'tn-xiaomi': { tab: 'Tai nghe', brand: 'Xiaomi', promo: 'Giảm 10% · Tai nghe Xiaomi' },
  'tn-ava': { tab: 'Tai nghe', brand: 'AVA+', promo: 'Giảm 10% · Tai nghe AVA+' },
};
/** Nhãn tab popup: "Loa thanh LG", "Tai nghe Sony"… (không có hãng → tên nhóm) */
export const addonTab = (g: AddonGroup) => (ADDON_META[g.id] ? `${ADDON_META[g.id].tab} ${ADDON_META[g.id].brand}` : g.title);
/** Số SP tối đa mua kèm theo NGÀNH — ngành hàng KHAI BÁO, không khai báo = 1. DỰNG: Tai nghe 2 để minh hoạ (QC 2026-11-09, addon-data.js `CATE_MAX`) */
const ADDON_CATE_MAX: Record<string, number> = { 'Loa thanh': 1, 'Tai nghe': 2 };
const addonCate = (g: AddonGroup) => ADDON_META[g.id]?.tab ?? g.title;
/** Lý do khoá 1 SP chưa chọn (rỗng = chọn được): (1) ngành đã đủ số lượng khai báo · (2) ưu đãi chỉ chọn 1 đã có SP — addon-data.js `lockReason`. KHÔNG tự đổi món (QC 2026-11-09) */
export function addonLock(groups: AddonGroup[], g: AddonGroup, isOn: (i: AddonItem) => boolean) {
  const c = addonCate(g);
  const max = ADDON_CATE_MAX[c] ?? 1;
  const n = groups.filter((x) => addonCate(x) === c).reduce((a, x) => a + x.items.filter(isOn).length, 0);
  if (n >= max) return `Đã chọn đủ ${max} ${c.toLowerCase()}`;
  return g.single && g.items.some(isOn) ? 'Ưu đãi này chỉ chọn 1 sản phẩm' : '';
}

/**
 * addon-data.js `groups` (nhánh tivi): khung treo hợp cỡ + VESA (cố định + xoay, chọn 1) · loa thanh 1 nhóm / 1 hãng (`lt-{hãng}`, 2 hãng, hãng trùng tivi lên trước — QC 2026-11-16 #2) ·
 * 4 nhóm tai nghe theo hãng (QC 2026-11-09, DỰNG). Mỗi chương trình KM chỉ chọn 1 SP. Không có món khớp → bỏ nhóm (BR-D-029)
 */
export function addonGroups(p: CoreProduct, sizeLabel?: string): AddonGroup[] {
  if (p.cate !== 'tivi') return [];
  const inch = Number((String(sizeLabel || p.specs.size || p.name).match(/(\d{2,3})\s*inch/i) || [])[1]);
  if (!inch) return [];
  const vs = vesaFor(inch);
  const fit = MOUNTS.filter((m) => inch >= m.min && inch <= m.max && m.vesa[0] >= vs[0] && m.vesa[1] >= vs[1]);
  const pick = ['fix', 'tilt'].map((t) => fit.find((m) => m.type === t)).filter((m) => m != null);
  const sb = [...SOUNDBARS].sort((a, b) => Number(b.brand === p.brand) - Number(a.brand === p.brand)).slice(0, 2);
  const out: AddonGroup[] = [];
  if (pick.length) out.push({ id: 'treo', title: 'Treo tường', single: true, items: pick.map((m) => ({ id: m.id, name: m.name, image: m.image, price: m.price, original: m.original, fit: `Hợp ${inch} inch · VESA ${vs[0]}×${vs[1]}` })) });
  sb.forEach((s) => out.push({ id: `lt-${s.brand.toLowerCase()}`, title: 'Âm thanh', single: true, items: [{ ...s, fit: s.brand === p.brand ? `Đồng bộ ${s.brand}` : 'HDMI ARC' }] }));
  const own = `tn-${String(p.brand || '').toLowerCase()}`;
  const hps = [hpGroup('tn-sony', 'sony', 20), hpGroup('tn-jbl', 'jbl', 15), hpGroup('tn-xiaomi', 'xiaomi', 10), hpGroup('tn-ava', 'ava', 10)];
  out.push(...hps.sort((a, b) => Number(b.id === own) - Number(a.id === own)));
  return out;
}

/** trust-data.js SWAP_PLAN — chênh giá gói 1 đổi 1 theo SP. Không có số → ẩn khối (BR-E-022) */
export const SWAP_PLAN: Record<string, { delta: number; years: number; src: string }> = {
  '3041094002226': { delta: 1225000, years: 2, src: '[Kiểm web] TSV F17 — mốc TCL 65 inch' },
  '3041094002175': { delta: 5250000, years: 2, src: '[Kiểm web] TSV F17 — LG OLED65C6PSA' },
  '1751098000225': { delta: 550000, years: 2, src: '[Mock] theo giá dịch vụ con PVI trong gói An tâm' },
  '1751098000073': { delta: 690000, years: 2, src: '[Mock] theo giá dịch vụ con PVI trong gói An tâm' },
};
/** trust-data.js SWAP_BENEFITS — trả thêm được gì (AC-F17.03) */
export const SWAP_BENEFITS = [
  { label: 'Lỗi nhà sản xuất', maker: true, plan: true },
  { label: 'Hỏng là đổi máy mới, không chờ sửa', maker: false, plan: true },
  { label: 'Hư do điện áp, cháy nổ', maker: false, plan: true },
  { label: 'Không giới hạn số lần đổi trong thời hạn gói', maker: false, plan: true },
  { label: 'Rơi vỡ do người dùng', maker: false, plan: false },
];

/** catalog-data.js `stores` [Mock] — chỉ siêu thị `display` mới vào khối "Siêu thị trưng bày gần bạn" */
export const CORE_STORES = [
  { name: 'DMX Nguyễn Văn Cừ', distance: 1.2, stock: 3, display: true },
  { name: 'DMX Võ Văn Ngân', distance: 2.8, stock: 1, display: false },
  { name: 'DMX Phan Văn Trị', distance: 4.5, stock: 0, display: true },
];
export type CoreStore = (typeof CORE_STORES)[number];

// ── Buybox · Siêu thị có hàng (QC 2026-11-05 theo mẫu TGDĐ · QC 2026-11-12) — chép `REGIONS` + `STORE_DIR` của catalog-data.js. DỰNG: chưa có API tồn kho theo siêu thị,
// tên phường theo đơn vị hành chính mới (2 cấp); tồn kho / khoảng cách băm theo mã SP + phiên bản (`storeRows`)
export const STORE_REGIONS = [
  { id: 'hcm', label: 'TP. Hồ Chí Minh' },
  { id: 'hn', label: 'Hà Nội' },
  { id: 'dn', label: 'Đà Nẵng' },
  { id: 'bd', label: 'Bình Dương' },
  { id: 'dnai', label: 'Đồng Nai' },
  { id: 'la', label: 'Long An' },
  { id: 'ct', label: 'Cần Thơ' },
  { id: 'kh', label: 'Khánh Hoà' },
  { id: 'dl', label: 'Đắk Lắk' },
];
type StoreDirRow = { name: string; ward: string; street: string; oldAddr: string; tvbh: boolean };
const sd = (ward: string, street: string, oldAddr: string, tvbh = false): StoreDirRow => ({ name: `Điện máy XANH ${street}`, ward, street, oldAddr, tvbh });
const STORE_DIR: Record<string, StoreDirRow[]> = {
  hcm: [
    sd('Tăng Nhơn Phú', '71 Lê Văn Việt', '71 Lê Văn Việt, P. Hiệp Phú, TP. Thủ Đức', true),
    sd('Tăng Nhơn Phú', '178 Lã Xuân Oai', '178 Lã Xuân Oai, P. Tăng Nhơn Phú A, TP. Thủ Đức'),
    sd('Thủ Đức', '359 Võ Văn Ngân', '359 Võ Văn Ngân, P. Linh Chiểu, TP. Thủ Đức', true),
    sd('Chợ Quán', '286 Nguyễn Văn Cừ', '286 Nguyễn Văn Cừ, P. 2, Q. 5', true),
    sd('Bình Thạnh', '120 Xô Viết Nghệ Tĩnh', '120 Xô Viết Nghệ Tĩnh, P. 21, Q. Bình Thạnh'),
    sd('Hạnh Thông', '600 Phan Văn Trị', '600 Phan Văn Trị, P. 7, Q. Gò Vấp', true),
  ],
  hn: [
    sd('Cầu Giấy', '128 Trần Duy Hưng', '128 Trần Duy Hưng, P. Trung Hoà, Q. Cầu Giấy', true),
    sd('Đống Đa', '312 Tây Sơn', '312 Tây Sơn, P. Ngã Tư Sở, Q. Đống Đa'),
    sd('Hà Đông', '66 Quang Trung', '66 Quang Trung, P. Quang Trung, Q. Hà Đông', true),
    sd('Long Biên', '455 Nguyễn Văn Cừ', '455 Nguyễn Văn Cừ, P. Gia Thuỵ, Q. Long Biên'),
  ],
  dn: [
    sd('Hải Châu', '255 Nguyễn Văn Linh', '255 Nguyễn Văn Linh, P. Thạc Gián, Q. Thanh Khê', true),
    sd('An Hải', '90 Ngô Quyền', '90 Ngô Quyền, P. An Hải Bắc, Q. Sơn Trà'),
    sd('Ngũ Hành Sơn', '35 Lê Văn Hiến', '35 Lê Văn Hiến, P. Khuê Mỹ, Q. Ngũ Hành Sơn', true),
  ],
  bd: [
    sd('Thủ Dầu Một', '518 Đại lộ Bình Dương', '518 Đại lộ Bình Dương, P. Hiệp Thành, TP. Thủ Dầu Một', true),
    sd('Dĩ An', '12 Nguyễn An Ninh', '12 Nguyễn An Ninh, P. Dĩ An, TP. Dĩ An'),
    sd('Thuận An', '205 Cách Mạng Tháng Tám', '205 Cách Mạng Tháng Tám, P. Lái Thiêu, TP. Thuận An'),
  ],
  dnai: [sd('Trấn Biên', '1020 Phạm Văn Thuận', '1020 Phạm Văn Thuận, P. Tân Mai, TP. Biên Hoà', true), sd('Long Bình', '88 Bùi Văn Hoà', '88 Bùi Văn Hoà, P. Long Bình, TP. Biên Hoà')],
  la: [sd('Tân An', '163 Hùng Vương', '163 Hùng Vương, P. 2, TP. Tân An', true), sd('Bến Lức', '45 Quốc lộ 1A', '45 Quốc lộ 1A, TT. Bến Lức, H. Bến Lức')],
  ct: [sd('Ninh Kiều', '209 Đường 30/4', '209 Đường 30/4, P. Xuân Khánh, Q. Ninh Kiều', true), sd('Cái Răng', '12 Trần Hưng Đạo', '12 Trần Hưng Đạo, P. Lê Bình, Q. Cái Răng')],
  kh: [sd('Nha Trang', '68 Lê Hồng Phong', '68 Lê Hồng Phong, P. Phước Hải, TP. Nha Trang', true), sd('Cam Ranh', '25 Hùng Vương', '25 Hùng Vương, P. Cam Lộc, TP. Cam Ranh')],
  dl: [sd('Buôn Ma Thuột', '150 Phan Bội Châu', '150 Phan Bội Châu, P. Thống Nhất, TP. Buôn Ma Thuột', true), sd('Buôn Hồ', '7 Hùng Vương', '7 Hùng Vương, P. An Lạc, TX. Buôn Hồ')],
};
export interface StoreRow {
  id: string;
  name: string;
  ward: string;
  addr: string;
  oldAddr: string;
  /** Có máy trưng bày */
  display: boolean;
  stock: number;
  /** km — chỉ có ở khu vực đang chọn (khu vực khác không tính quãng đường) */
  dist?: number;
  mapUrl: string;
}
const hh = (t: string) => [...t].reduce((x, c) => (x * 31 + c.charCodeAt(0)) >>> 0, 0);
/** Siêu thị 1 tỉnh / thành cho SP + phiên bản — prototype `mk`: tồn 0 (1/9) · 1–2 · 3–8, khoảng cách 0,8–12,7 km [Mock] */
export function storeRows(regionId: string, key: string, withDist: boolean): StoreRow[] {
  const P = STORE_REGIONS.find((r) => r.id === regionId)?.label ?? '';
  return (STORE_DIR[regionId] ?? []).map((s, i) => {
    const k = hh(key + s.name);
    const r = k % 9;
    return {
      id: `pdp-store-${regionId}-${i + 1}`,
      name: s.name,
      ward: s.ward,
      addr: `${s.street}, Phường ${s.ward}, ${P}`,
      oldAddr: s.oldAddr,
      display: s.tvbh,
      stock: r === 0 ? 0 : r < 3 ? r : 3 + (k % 6),
      dist: withDist ? ((k >>> 3) % 120) / 10 + 0.8 : undefined,
      mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${s.name}, ${s.street}, ${P}`)}`,
    };
  });
}

/** Sheet "Xem tất cả" — nhóm Giao hàng chọn 1 trong 2 (DỰNG QC 2026-10-27, chưa nối bảng phí) */
export const SHIP_PICKS: [string, string][] = [
  ['Giảm 100.000đ phí giao hàng', 'trừ vào phí giao khi thanh toán'],
  ['Miễn phí công lắp đặt', 'thợ ĐMX lắp tại nhà khi giao'],
];

/**
 * Nhóm bảng thông số theo ngành — rút từ `catalog-data.js › specGroups` (chỉ giữ nhãn có trong bảng THẬT `specList`).
 * `simple` = được lên ô bento đầu khối (tối đa 5). Nhãn không thuộc nhóm nào → nhóm "Khác".
 */
export const SPEC_GROUPS: Record<string, { id: string; label: string; keys: string[]; simple?: string[] }[]> = {
  tivi: [
    { id: 'overview', label: 'Tổng quan', keys: ['Kích thước màn hình', 'Loại sản phẩm', 'Độ phân giải', 'Thời gian ra mắt'], simple: ['Kích thước màn hình', 'Độ phân giải'] },
    { id: 'picture', label: 'Hình ảnh', keys: ['Tần số quét', 'Tấm nền', 'Đèn nền (Backlit)', 'Công nghệ hình ảnh', 'Bộ xử lý'], simple: ['Tần số quét'] },
    { id: 'sound', label: 'Âm thanh', keys: ['Tổng công suất loa', 'Công nghệ âm thanh', 'Âm thanh vòm', 'Chế độ lọc thoại'], simple: ['Tổng công suất loa'] },
    { id: 'smart', label: 'Tiện ích', keys: ['Hệ điều hành', 'Điều khiển bằng giọng nói', 'Remote thông minh', 'Điều khiển bằng điện thoại', 'Ứng dụng', 'Ứng dụng tương thích', 'Tiện ích', 'RAM', 'ROM'], simple: ['Hệ điều hành'] },
    { id: 'connect', label: 'Kết nối', keys: ['HDMI', 'HDMI eARC/ARC', 'ARC/eARC', 'USB A', 'Cổng Optical', 'Kết nối Internet', 'Kết nối không dây', 'Màn hình chiếu'] },
    { id: 'install', label: 'Lắp đặt', keys: ['Kích thước có chân', 'Kích thước không chân', 'Khối lượng có chân đế', 'Khối lượng không chân', 'Chất liệu đế', 'Chất liệu khung viền', 'Sản xuất tại'] },
  ],
  'may-lanh': [
    { id: 'overview', label: 'Tổng quan', keys: ['Loại máy', 'Phạm vi sử dụng', 'Loại Inverter', 'Dòng sản phẩm'], simple: ['Phạm vi sử dụng', 'Loại Inverter'] },
    { id: 'perf', label: 'Hiệu năng', keys: ['Nhãn năng lượng', 'Độ ồn', 'Công nghệ làm lạnh', 'Công nghệ tiết kiệm điện'], simple: ['Nhãn năng lượng', 'Độ ồn'] },
    { id: 'smart', label: 'Tiện ích', keys: ['Chế độ gió', 'Tiện ích'] },
    { id: 'connect', label: 'Kỹ thuật', keys: ['Loại Gas', 'Chất liệu dàn tản nhiệt', 'Kích thước ống đồng'] },
    { id: 'install', label: 'Lắp đặt & điện', keys: ['Điện năng tiêu thụ', 'Dòng điện hoạt động', 'Dòng điện vào', 'Cao lắp đặt', 'Sản xuất tại'], simple: ['Điện năng tiêu thụ'] },
  ],
};

/**
 * Ô bento "dễ hiểu" theo ngành — Y HỆT prototype (`DMXPDP.dc.html` simpleRows: `cate.specGroups` ô `simple` theo khoá DERIVE của `catalog-data.js`, nhãn `PLAIN`).
 * Đối chiếu song song 2026-11-17: tivi ra "Kích thước màn hình · Màn hình · Độ nét · Xem bóng đá, chơi game · Âm thanh" (trước: nhãn kỹ thuật của bảng thông số).
 */
const SIMPLE_BENTO: Record<string, (p: CoreProduct, byLabel: Map<string, string>) => { label: string; value: string }[]> = {
  tivi: (p, s) => {
    const n = p.name, res = s.get('Độ phân giải') ?? '', os = s.get('Hệ điều hành') ?? '';
    const spk = parseFloat(String(s.get('Tổng công suất loa') ?? '').replace(',', '.').match(/[\d.]+/)?.[0] ?? '');
    const rows: [string, string | null | undefined][] = [
      ['Kích thước màn hình', p.specs.size],
      ['Màn hình', p.specs.panel],
      ['Độ nét', /8K/i.test(res + n) ? '8K' : /4K|Ultra HD|3840/i.test(res + n) ? '4K' : /Full HD|FHD|1920/i.test(res + n) ? 'Full HD' : /HD/i.test(res) ? 'HD' : null],
      ['Xem bóng đá, chơi game', p.specs.refresh],
      ['Âm thanh', isNaN(spk) ? null : `${spk} W`],
      ['Kho ứng dụng', /google|android/i.test(os) ? 'Google TV' : /tizen/i.test(os) ? 'Tizen' : /webos/i.test(os) ? 'webOS' : /vidaa/i.test(os) ? 'VIDAA' : os || null],
    ];
    return rows.filter((r): r is [string, string] => !!r[1]).map(([label, value]) => ({ label, value }));
  },
};

export function specSections(p: CoreProduct) {
  const defs = SPEC_GROUPS[p.cate] ?? [];
  const byLabel = new Map(p.specList.map((r) => [r.label, r.value]));
  const used = new Set<string>();
  const groups = defs
    .map((g) => ({ id: g.id, label: g.label, rows: g.keys.filter((k) => byLabel.has(k)).map((k) => (used.add(k), { label: k, value: byLabel.get(k)! })) }))
    .filter((g) => g.rows.length);
  const rest = p.specList.filter((r) => !used.has(r.label));
  if (rest.length) groups.push({ id: 'other', label: defs.length ? 'Khác' : 'Thông số', rows: rest });
  const simple = SIMPLE_BENTO[p.cate]?.(p, byLabel) ?? defs.flatMap((g) => g.simple ?? []).filter((k) => byLabel.has(k)).map((k) => ({ label: k, value: byLabel.get(k)! }));
  // QC 2026-11-12 (#9): bento LUÔN đủ 5 ô — ô `simple` trước, thiếu thì lấy tiếp dòng bảng thông số (bỏ nhãn trùng + giá trị số trùng, như `bentoAdd` prototype)
  const bento: { label: string; value: string }[] = [];
  const seenV = new Set<string>();
  for (const r of [...simple, ...p.specList]) {
    if (bento.length >= 5) break;
    if (!r.label || !r.value || r.value === '—' || bento.some((b) => b.label === r.label)) continue;
    const v = r.value.split('\n')[0];
    const nv = v.toLowerCase().replace(/\s+/g, '');
    if (/\d/.test(nv) && seenV.has(nv)) continue;
    if (/\d/.test(nv)) seenV.add(nv);
    bento.push({ label: r.label, value: v });
  }
  return { groups, bento };
}

// ── Thông tin sản phẩm (DMXPDP infoDoc · fitText, 2026-10-28) ────────────────
// DỰNG: catalog chưa có bài viết thật → nội dung ghép từ tên, điểm nổi bật, bảng thông số, cam kết THẬT của SP (giống prototype)
export interface InfoSection {
  h: string;
  p?: string[];
  li?: string[];
}
export interface InfoDoc {
  short: InfoSection[];
  full: InfoSection[];
  intro: string;
  art: { id: string; title: string; paras: string[]; img: string }[];
  faq: { q: string; a: string[] }[];
}

// Tivi: diện tích phòng + khoảng cách ngồi theo cỡ màn hình (DMXPDP fitMap). Ngành khác prototype cần thông số SP mẫu chưa có → bỏ dòng "Phù hợp với ai"
const TV_ROOM: Record<number, string> = { 32: '6 – 10m²', 43: '10 – 18m²', 50: '12 – 20m²', 55: '15 – 25m²', 65: '20 – 35m²', 75: '28m² trở lên', 77: '28m² trở lên', 85: '35m² trở lên' };
export function fitText(p: CoreProduct): string | null {
  if (p.cate !== 'tivi') return null;
  const inch = parseInt(p.specs.size ?? '') || 65;
  return `Phòng ${TV_ROOM[inch] ?? TV_ROOM[65]} · ngồi cách ${(inch * 0.038).toFixed(1)} – ${(inch * 0.055).toFixed(1)}m`;
}

const SKIP_STRENGTH = /Năm ra mắt|Hãng|Sản xuất tại|Thời gian bảo hành|Khối lượng|Kích thước/i;
export function infoDoc(p: CoreProduct, cateLower: string): InfoDoc {
  const secs = specSections(p).groups;
  const fit = fitText(p);
  const name = p.shortName || p.name;
  const low = (t: string) => t.charAt(0).toLowerCase() + t.slice(1);
  const one = (v: string) => String(v).split('\n')[0].trim();
  const dot = (t: string) => (/[.!?]$/.test(t) ? t : t + '.');
  const rows = secs.flatMap((g) => g.rows).filter((r) => r.value && r.value !== '—');
  const hl = p.highlights.filter(Boolean);
  const cm = p.commitments.filter(Boolean);
  const top = rows.slice(0, 3).map((r) => low(r.label) + ' ' + one(r.value));
  const overview = `${p.name} là ${cateLower} ${p.brand}${p.year ? ' ra mắt năm ' + p.year : ''}.${top.length ? ' Máy có ' + top.join(', ') + '.' : ''}`;
  const strengths = (hl.length ? hl : rows.slice(3).filter((r) => !SKIP_STRENGTH.test(r.label)).map((r) => r.label + ': ' + one(r.value))).slice(0, 5).map(dot);
  const short: InfoSection[] = [{ h: 'Tổng quan', p: [overview] }];
  if (strengths.length) short.push({ h: 'Điểm mạnh', li: strengths });
  if (fit) short.push({ h: 'Phù hợp với ai', p: [dot(fit)] });
  const full: InfoSection[] = short.concat(
    secs.slice(0, 3).map((g) => ({ h: g.label, p: [dot(g.rows.filter((r) => r.value !== '—').slice(0, 4).map((r) => r.label + ': ' + one(r.value)).join('; '))] })),
    cm.length ? [{ h: 'Bảo hành và giao lắp', li: cm.map(dot) }] : [],
  );
  const imgs = (p.specImages.length ? p.specImages : p.gallery.slice(1)).filter(Boolean);
  const art = secs
    .slice(0, 6)
    .map((g, i) => {
      const rs = g.rows.filter((r) => r.value !== '—');
      const paras: string[] = [];
      for (let j = 0; j < rs.length; j += 4)
        paras.push((j ? 'Ngoài ra, máy còn có ' : 'Về ' + low(g.label) + ', ' + name + ' có ') + rs.slice(j, j + 4).map((r) => low(r.label) + ' ' + one(r.value)).join(', ') + '.');
      return { id: 'muc-' + (i + 1), title: g.label, paras, img: imgs[i] || '' };
    })
    .filter((x) => x.paras.length);
  const warranty = cm.find((x) => /bảo hành/i.test(x)) || '';
  const box = cm.find((x) => /thùng|bộ sản phẩm|hộp/i.test(x)) || '';
  const install = cm.find((x) => /lắp|giao/i.test(x) && x !== warranty) || '';
  const inst = p.installment;
  const faq = [
    warranty ? { q: name + ' được bảo hành bao lâu?', a: [dot(warranty)].concat(cm.filter((x) => x !== warranty && /đổi|hư/i.test(x)).map(dot)) } : null,
    box ? { q: 'Trong thùng ' + name + ' có những gì?', a: [dot(box)] } : null,
    install ? { q: 'Mua tại Điện Máy Xanh có được giao lắp không?', a: [dot(install)] } : null,
    inst ? { q: 'Có mua trả chậm 0% được không?', a: [dot(inst.description || inst.label || 'Có hỗ trợ trả chậm')].concat(inst.methods.map(dot)) } : null,
    fit ? { q: name + ' hợp với nhu cầu nào?', a: [dot(fit)] } : null,
  ].filter((x): x is { q: string; a: string[] } => !!x);
  return { short, full, art, faq, intro: overview + (hl[0] ? ' Điểm đáng chú ý: ' + dot(low(hl[0])) : '') };
}

// ── Đã qua sử dụng · Lưu ý · SP tương tự (DMXPDP usedCards / notes / related, QC 2026-11-05 → 11-16) ─────────────
// Dòng cam kết dạng "lưu ý" của SP (thùng máy có gì, không bảo hành…) — THẬT từ `commitments`
const NOTE_RE = /^(thùng|trong hộp|kèm theo máy|bộ bán hàng|bộ sản phẩm|không bảo hành|lưu ý|chỉ |không áp dụng|sản phẩm (dùng|không))/i;

/** Khối "Lưu ý" PDP: dòng cam kết THẬT dạng lưu ý + 1 dòng phí vật tư (DỰNG) khi SP có lắp đặt miễn phí. Rỗng → ẩn khối */
export function notesFor(p: CoreProduct): string[] {
  const cm = p.commitments ?? [];
  const notes = cm.map((t) => t.replace(/\s*\(?Xem (chi tiết|thêm)[^)]*\)?\.?/gi, '').trim()).filter((t) => NOTE_RE.test(t));
  if (cm.some((t) => /lắp đặt miễn phí/i.test(t))) notes.push('Miễn phí công lắp đặt, chỉ tính phí vật tư phát sinh.'); // DỰNG
  return notes;
}

export interface UsedCard {
  id: string;
  name: string;
  image: string;
  price: number;
  /** % giảm so với giá máy mới — tính lại từ giá đã làm tròn */
  pct: number;
}

/**
 * Máy đã qua sử dụng cùng model — DỰNG (chưa có nguồn máy cũ theo model). QC 2026-11-16 (#18): không có máy cũ → ẩn khối;
 * ~2/3 SP có máy cũ (băm theo id SP như prototype). QC 2026-11-09 (#25): giá rẻ hơn máy mới 30–40% (cố định theo id), làm tròn nghìn.
 */
export function usedFor(p: CoreProduct): UsedCard[] {
  const id = String(p.id);
  const hasUsed = [...id].reduce((a, c) => (a * 17 + c.charCodeAt(0)) >>> 0, 3) % 3 !== 0;
  if (!hasUsed || !p.price) return [];
  const off = 30 + ([...id].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 11);
  const price = Math.round((p.price * (100 - off)) / 100 / 1000) * 1000;
  return [{ id: 'pdp-used-card', name: `${p.shortName || p.name} (Cũ đẹp 99%)`, image: p.image, price, pct: Math.round((1 - price / p.price) * 100) }];
}

/** SP tương tự — QC 2026-11-16 (#17): cùng ngành, giá trong ±30% giá SP đang xem, tối đa 6. Rỗng → ẩn khối */
export function similarFor<T extends CoreProduct>(p: CoreProduct, pool: T[]): T[] {
  return pool.filter((x) => x.id !== p.id && x.cate === p.cate && p.price > 0 && Math.abs(x.price - p.price) / p.price <= 0.3).slice(0, 6);
}

// ── Buybox · chọn phiên bản / màu (QC 2026-11-12 / 11-16) ──
/** THẬT staging (`dmx/data/ict-staging.json` › `0131491004723` iPhone 17 Pro Max) — phiên bản dung lượng + màu [tên, hex]. Mẫu docs dải cuộn ngang + dải Màu sắc */
export const PDP_DEMO_IPHONE = {
  id: '0131491004723',
  label: 'Dung lượng',
  variants: [
    { label: '256 GB', price: 34990000, originalPrice: 37990000, inStock: true },
    { label: '512 GB', price: 44490000, originalPrice: 44490000, inStock: true },
    { label: '1 TB', price: 50990000, originalPrice: 50990000, inStock: true },
    { label: '2 TB', price: 63990000, originalPrice: 63990000, inStock: true },
  ],
  colors: [
    { name: 'Xanh Đậm', hex: '#191970' },
    { name: 'Cam Vũ Trụ', hex: '#fe441e' },
    { name: 'Bạc', hex: '#C0C0C0' },
  ],
};

// ── Buybox · Dịch vụ vượt trội (QC 2026-11-12 #11 · QC 2026-11-16 đợt 3 #1, #11–#15) ──
/** Dịch vụ con trong gói. `originalPrice` khai báo nếu có; không có thì giá gạch DỰNG (`svcOriginal`) */
export interface SvcItem {
  id: string;
  name: string;
  desc?: string;
  price: number;
  originalPrice?: number;
  /** Bắt buộc trong gói — luôn tick, không bỏ được */
  required?: boolean;
  /** Quyền lợi của dịch vụ — popup tuỳ chỉnh gói mở bằng "Xem quyền lợi" (QC UI 2026-11-17 #8). Bỏ trống = dòng mô tả */
  benefits?: string[];
}
export interface SvcPkg {
  id: string;
  name: string;
  desc: string;
  /** Giá nền gói (cộng thêm tổng dịch vụ con đang chọn) */
  price: number;
  /** Quyền lợi — popup ẨN khối "Quyền lợi của gói" từ QC 2026-11-16 (#14), giữ dữ liệu */
  benefits?: string[];
  items: SvcItem[];
}
/** Gói buybox tivi — dòng đầu catalog `pk` THẬT (65QNED70BSA: Bảo hành 1 đổi 1 1.575.000đ) + 3 dịch vụ tuỳ chọn DỰNG theo cấu trúc gói An tâm máy lạnh của prototype
 * (`PKG_SETS['may-lanh'].care` — QC 2026-11-12 #11 "mọi ngành cùng UI gói an tâm") */
export const PDP_SVC_PKGS: SvcPkg[] = [
  { id: 'standard', name: 'Gói tiêu chuẩn', desc: 'Bảo hành theo nhà sản xuất', price: 0, items: [] },
  {
    id: 'care',
    name: 'Gói an tâm sử dụng',
    desc: 'Bảo hành 1 đổi 1 bởi Điện Máy Xanh',
    price: 0,
    benefits: ['Bảo hiểm PVI cho hư hỏng do điện áp, cháy nổ', 'Gọi là có thợ trong 24h, không giới hạn địa bàn'],
    items: [
      { id: 'doimoi', name: 'Bảo hành 1 đổi 1 bởi Điện Máy Xanh', desc: 'Đổi máy mới khi lỗi phần cứng trong 12 tháng', price: 1575000, required: true, benefits: ['Đổi máy mới cùng model khi lỗi phần cứng do nhà sản xuất', 'Không cần chờ sửa, đổi ngay tại siêu thị hoặc tại nhà', 'Áp dụng cả khi đã hết bảo hành hãng trong thời hạn gói'] },
      { id: 'vesinh', name: 'Vệ sinh tận nhà 2 lần / 2 năm', desc: 'Vệ sinh màn hình, khe tản nhiệt', price: 390000, originalPrice: 490000, benefits: ['Vệ sinh màn hình, khe tản nhiệt, cổng kết nối', 'Đặt lịch qua tổng đài, thợ tới trong 48h'] },
      { id: 'bhmr', name: 'Bảo hành mở rộng bởi Thợ Điện máy XANH', desc: 'Sửa miễn phí sau bảo hành hãng', price: 690000, benefits: ['Sửa miễn phí linh kiện + công thợ sau khi hết bảo hành hãng', 'Thợ Điện máy XANH tới tận nhà, không giới hạn số lần'] }, // QC UI 2026-11-17 #7: đổi tên
      { id: 'pvi', name: 'Bảo hiểm rơi vỡ PVI 2 năm', desc: 'Đền đến 100% giá máy', price: 550000, originalPrice: 690000, benefits: ['Đền đến 100% giá máy khi rơi vỡ, vào nước', 'Bồi thường qua PVI, nhận tiền trong 7 ngày làm việc'] },
    ],
  },
];
/** Gói mẫu máy lạnh cho docs `BuyboxServicePackages` — DỰNG theo Figma ServiceBundle (cate "máy lạnh", 12571:111745, QC 2026-11-24):
 *  Gói chỉ giao hàng · Gói lắp đặt trọn bộ (PHỔ BIẾN) · Gói an tâm sử dụng (KHUYÊN DÙNG). Giá dịch vụ con DỰNG */
export const PDP_SVC_PKGS_AC: SvcPkg[] = [
  { id: 'standard', name: 'Gói chỉ giao hàng', desc: 'Chỉ giao hàng, không lắp đặt', price: 0, items: [] },
  {
    id: 'lapdat',
    name: 'Gói lắp đặt trọn bộ',
    desc: 'Lắp đặt trọn bộ',
    price: 0,
    items: [
      { id: 'hut', name: 'Hút chân không (Miễn phí công lắp đặt)', price: 0, originalPrice: 350000, required: true },
      { id: 'vattu', name: 'Bộ vật tư (5m ống đồng dày 0.7mm + dây điện đôi + ống nước mềm + băng keo + ốc vít)', price: 690000, originalPrice: 850000 },
      { id: 'eke', name: 'Cặp EKE sơn tĩnh điện 45cm nặng 1,8kg', price: 150000, originalPrice: 190000 },
    ],
  },
  {
    id: 'care',
    name: 'Gói an tâm sử dụng',
    desc: 'Bảo hành 1 đổi 1 bởi Thợ Điện Máy Xanh',
    price: 0,
    benefits: ['Bảo hiểm PVI cho hư hỏng do điện áp, cháy nổ'],
    items: [
      { id: 'bhmr', name: 'Bảo hành mở rộng thêm 4 năm bởi Thợ Điện Máy Xanh', desc: 'Tặng thêm 12 tháng bảo hành chính hãng, miễn phí sửa lỗi từ Nhà sản xuất.', price: 690000, required: true },
      { id: 'vesinh', name: 'Vệ sinh máy lạnh 4 tháng (tối đa 8 lần) bởi Thợ Điện Máy Xanh', desc: 'Thợ tháo dàn, rửa áp lực, khử mùi tại nhà.', price: 390000, originalPrice: 490000 },
      { id: 'doimoi', name: 'Bảo hành 1 đổi 1 bởi Thợ Điện Máy Xanh', desc: 'Đổi máy mới khi lỗi phần cứng trong 12 tháng.', price: 220000, originalPrice: 290000 },
    ],
  },
];
/**
 * Gói dịch vụ buybox THEO SP — Y HỆT `toPkgs` của prototype (`catalog-data.js`): gói = phụ phí THẬT staging (`pk`), chia vào dịch vụ con theo tỉ lệ giá lẻ
 * (dịch vụ staging bắt buộc, tick sẵn) + 2 dịch vụ DỰNG tuỳ chọn (rơi vỡ 12 tháng · bảo hành mở rộng). SP không có `pk` → `PDP_SVC_PKGS` (mẫu docs).
 * Đối chiếu song song 2026-11-17: 43QNED70BSA gói an tâm +875.000đ (trước gán cứng 1.575.000đ của 65QNED70BSA).
 */
export function svcPkgsFor(p?: CoreProduct): SvcPkg[] {
  if (!p?.pk?.length) return PDP_SVC_PKGS;
  return p.pk.map(([name, desc, extra, , def, type, svcs]) => {
    let items: SvcItem[] = svcs.map(([sn, grp, sd, price], i) => ({ id: 's' + i, name: sn, desc: sd || grp || '', price: 0, originalPrice: price || 0, required: true, benefits: [sd, grp].filter((x): x is string => !!x) }));
    let fee = extra || 0;
    if (fee > 0 && !(def && type === 1) && items.length) {
      const w = items.map((x) => x.originalPrice || 1), sw = w.reduce((a, b) => a + b, 0);
      let left = fee;
      items = items.map((x, i) => {
        const v = i === items.length - 1 ? left : Math.round((fee * w[i]) / sw / 1000) * 1000;
        left -= v;
        return { ...x, price: v, originalPrice: (x.originalPrice ?? 0) > v ? x.originalPrice : undefined };
      });
      items = items.concat([
        { id: 'roivo12', name: 'Bảo hành rơi vỡ trong 12 tháng bởi Thợ Điện Máy XANH', desc: 'Sửa / thay linh kiện khi rơi vỡ, va đập', price: 590000, originalPrice: 790000 }, // DỰNG (prototype)
        { id: 'morong', name: 'Bảo hành mở rộng bởi Thợ Điện Máy XANH', desc: 'Thêm 12 tháng sau bảo hành hãng', price: 790000 }, // DỰNG (prototype)
      ]);
      fee = 0;
    }
    return { id: def && type === 1 ? 'standard' : 'pk' + type, name, desc: desc || svcs.map((x) => x[0]).join(' · '), price: fee, benefits: svcs.map((x) => x[0]), items };
  });
}
/** Dịch vụ con tick sẵn khi vừa chọn gói: dòng bắt buộc, không có thì dòng đầu (prototype `defaultItems`, BR-07) */
export const svcDefault = (k: SvcPkg) => (k.items.some((i) => i.required) ? k.items.filter((i) => i.required).map((i) => i.id) : k.items.slice(0, 1).map((i) => i.id));
/** Giá gói = giá nền + dịch vụ con đang chọn (prototype `pkgPrice`) */
export const svcPrice = (k: SvcPkg, sel: string[]) => k.price + k.items.filter((i) => sel.includes(i.id)).reduce((a, i) => a + i.price, 0);
/** Giá gạch dịch vụ con (QC 2026-11-16 #11, #12): khai báo nếu > giá bán, chưa có thì DỰNG = giá × 1,25 làm tròn lên chục nghìn (chờ ngành khai báo giá niêm yết). Dịch vụ 0đ → 0 */
export const svcOriginal = (i: SvcItem) => (!(i.price > 0) ? 0 : (i.originalPrice ?? 0) > i.price ? (i.originalPrice as number) : Math.ceil((i.price * 1.25) / 10000) * 10000);
/** Giá gạch gói = tổng giá gạch dịch vụ đang chọn + giá nền (QC 2026-11-16 #12) */
export const svcPkgOriginal = (k: SvcPkg, sel: string[]) => k.items.filter((i) => sel.includes(i.id)).reduce((s, i) => s + (svcOriginal(i) || i.price), 0) + k.price;

/**
 * Thời hạn chọn được của 1 dịch vụ bảo hành (QC 2026-11-16 #13, prototype `termOf`): THÁNG 6 | 12 | 18 | 24 cho 1 đổi 1 / rơi vỡ / bảo hiểm · NĂM 1 | 2 | 3 | 4 cho bảo hành mở rộng / gas.
 * Mặc định = thời hạn ghi trong tên / mô tả ("trong 12 tháng", "2 năm" — gói tính tháng thì đổi ra tháng), không có thì 12 tháng / 1 năm. Không phải dịch vụ bảo hành → null.
 * DỰNG: giá chưa đổi theo thời hạn (chờ ngành khai báo bảng giá theo kỳ hạn).
 */
export function svcTerms(i: SvcItem): { labels: string[]; def: number } | null {
  const t = `${i.name} ${i.desc ?? ''}`;
  if (!/bảo hành|1 đổi 1|bảo hiểm/i.test(t)) return null;
  const yr = /mở rộng|\bgas\b/i.test(t);
  const list = yr ? [1, 2, 3, 4] : [6, 12, 18, 24];
  const m = t.match(yr ? /(\d+)\s*năm/i : /(\d+)\s*tháng/i);
  const my = !yr && !m ? t.match(/(\d+)\s*năm/i) : null;
  const def = Math.max(0, list.indexOf(m ? +m[1] : my ? +my[1] * 12 : list[yr ? 0 : 1]));
  return { labels: list.map((n) => `${n} ${yr ? 'năm' : 'tháng'}`), def };
}
