// Thu cũ lên đời từ PDP — dữ liệu DỰNG (2026-12-10), theo PRD project/docs/prd-thu-cu-doi-moi.md v0.1 (Draft).
// Giá thu: mốc "máy đẹp trầy nhẹ" của bảng FPT Shop (research 10/12, project/docs/research-fpt-bang-gia-iphone.csv) lấy làm Loại 1,
// các bậc khác nhân hệ số DỰNG suy từ chênh lệch CellphoneS (research-gia-iphone13-theo-loai.csv). KHÔNG phải giá Tận Tâm (PRD Q1 chưa chốt).
// Bậc tình trạng: "Loại 1–5, loại 1 cao nhất" (QC 2026-12-15, trước: "Như mới + Loại 1–4" theo Figma v3) — PRD Q3 chưa ghi chốt.
// Siêu thị + tồn kho: DỰNG (PRD Q9 chưa có API tồn kho tới màu). Chỉ tham khảo, không giữ hàng (REQ-010).

// Ngành nhận thu (REQ-002): điện thoại + máy tính bảng
export const CATES = ['dien-thoai', 'may-tinh-bang'];

// [tên, ngành, [[dung lượng, giá Loại 1]], ảnh]
const M = [
  ['iPhone 17 Pro Max', 'dien-thoai', [['256GB', 24350000], ['512GB', 25650000], ['1TB', 26650000]]],
  ['iPhone 17 Pro', 'dien-thoai', [['256GB', 20740000], ['512GB', 22550000], ['1TB', 23550000]]],
  ['iPhone 17', 'dien-thoai', [['256GB', 15480000], ['512GB', 17180000]]],
  ['iPhone 16 Pro Max', 'dien-thoai', [['256GB', 18140000], ['512GB', 19440000], ['1TB', 20440000]]],
  ['iPhone 16 Pro', 'dien-thoai', [['128GB', 14430000], ['256GB', 15630000], ['512GB', 16630000]]],
  ['iPhone 16', 'dien-thoai', [['128GB', 10920000], ['256GB', 11920000], ['512GB', 12930000]]],
  ['iPhone 15 Pro Max', 'dien-thoai', [['256GB', 14580000], ['512GB', 15580000], ['1TB', 16180000]]],
  ['iPhone 15', 'dien-thoai', [['128GB', 8570000], ['256GB', 9570000], ['512GB', 9800000]]],
  ['iPhone 14', 'dien-thoai', [['128GB', 6900000], ['256GB', 7600000]]],
  ['iPhone 13', 'dien-thoai', [['128GB', 5200000], ['256GB', 5800000]]],
  ['Samsung Galaxy S25 Ultra', 'dien-thoai', [['256GB', 16200000], ['512GB', 17600000]]],
  ['Samsung Galaxy S24', 'dien-thoai', [['256GB', 8400000], ['512GB', 9100000]]],
  ['Samsung Galaxy Z Flip6', 'dien-thoai', [['256GB', 9300000], ['512GB', 10100000]]],
  ['OPPO Find X8', 'dien-thoai', [['256GB', 8800000]]],
  ['iPad Air 11 M2', 'may-tinh-bang', [['128GB', 9200000], ['256GB', 10400000]]],
  ['iPad 10', 'may-tinh-bang', [['64GB', 4600000], ['256GB', 5900000]]],
];
// QC 2026-12-11: ảnh model máy cũ — ảnh THẬT TGDĐ: og:image trang sản phẩm thegioididong.com (cào 11/12/2026); iPhone 17 Pro Max lấy thumb data/tgdd-catalog.json (trang trả 502 lúc cào)
const TG = 'https://cdn.tgdd.vn/Products/Images/';
const IMG = {
  'iPhone 17 Pro Max': TG + '42/342679/iphone-17-pro-max-xanh-duong-thumb.jpg',
  'iPhone 17 Pro': TG + '42/342676/iphone-17-pro-xanh-duong-thumb.jpg',
  'iPhone 17': TG + '42/342667/iphone-17-tim-thumb-0.jpg',
  'iPhone 16 Pro Max': TG + '42/329149/iphone-16-pro-max-titan-trang-thumb.png',
  'iPhone 16 Pro': TG + '42/329143/iphone-16-pro-titan-trang.png',
  'iPhone 16': TG + '42/329135/iphone-16-white.png',
  'iPhone 15 Pro Max': TG + '42/305658/iphone-15-pro-max-black-thumbnew-600x600.jpg',
  'iPhone 15': TG + '42/281570/iphone-15-xanh-thumb.jpg',
  'iPhone 14': TG + '42/240259/iPhone-14-plus-thumb-xanh-600x600.jpg',
  'iPhone 13': TG + '42/223602/iphone-13-midnight-2-600x600.jpg',
  'Samsung Galaxy S25 Ultra': TG + '42/333347/samsung-galaxy-s25-ultra-blue-thumbai.jpg',
  'Samsung Galaxy S24': TG + '42/307171/samsung-galaxy-s24-gold-thumb-600x600.jpg',
  'Samsung Galaxy Z Flip6': TG + '42/320722/samsung-galaxy-z-flip6-thumb-1-600x600.jpg',
  'OPPO Find X8': TG + '42/322128/oppo-find-x8-thumb-600x600.jpg',
  'iPad Air 11 M2': TG + '522/325501/ipad-air-11-inch-m2-wifi-kem-thumb.jpg',
  'iPad 10': TG + '522/293543/iPad-Gen-10-Pink-thumb.jpg',
};
export const MODELS = M.map(([name, cate, caps], i) => ({ id: 'm' + i, name, cate, img: IMG[name] || '', caps: caps.map(([cap, base]) => ({ cap, base })) }));
// "Model phổ biến" — 6 ô đầu bước 1 (Figma v3 01)
export const POPULAR = ['iPhone 16 Pro Max', 'iPhone 15', 'iPhone 13', 'iPhone 17 Pro', 'Samsung Galaxy S25 Ultra', 'Samsung Galaxy S24'];

// Bậc tình trạng — tên + mô tả do Tận Tâm cấu hình (REQ-003). k = hệ số so với Loại 1 (DỰNG)
// QC 2026-12-15 (đợt 1 #1): 5 bậc «Loại 1–5, loại 1 cao nhất» + mô tả theo ghi chú PO (trước: Như mới + Loại 1–4). Hệ số k vẫn DỰNG
export const TIERS = [
  { id: 't1', name: 'Loại 1', desc: 'Máy Việt Nam, màn chính hãng. Các chức năng hoạt động tốt. Thân, màn không trầy xước', k: 1 },
  { id: 't2', name: 'Loại 2', desc: 'Máy Việt Nam, màn chính hãng, không lỗi hiển thị, đầy đủ chức năng, có 1-2 vết trầy ≤1 cm, sờ không gợn', k: 0.88 },
  { id: 't3', name: 'Loại 3', desc: 'Máy Việt Nam, màn chính hãng, không lỗi hiển thị, đầy đủ chức năng, trầy xước từ 3 vết trở lên hoặc dài > 1cm, sờ có gợn hoặc có cấn móp, tróc sơn, oxy hóa', k: 0.74 },
  { id: 't4', name: 'Loại 4', desc: 'Máy Việt Nam, màn chính hãng, không lỗi hiển thị, có lỗi chức năng hoặc có nứt mẻ màn, vỡ thân máy, cấn/móp', k: 0.45 },
  { id: 't5', name: 'Loại 5', desc: 'Máy Việt Nam, máy có lỗi màn hình hoặc màn không chính hãng, ngoại hình xấu, có lỗi chức năng. Bị nứt/vỡ/cấn/móp, ám ảnh, ám màn, đốm mờ, điểm chết, sọc màn,...', k: 0.3 },
];
export const BATTERY_NOTE = 'Áp dụng pin từ 90%. Giá tham khảo, chốt khi kiểm máy tại siêu thị';

const r100 = (n) => Math.round(n / 100000) * 100000;
// Khoảng giá thu (REQ-001 / REQ-005): [thấp, cao]
export function range(base, tier) { const hi = r100(base * tier.k); return [r100(hi * 0.92), hi]; }

// Ngành không nhận thu (REQ-002 AC 3)
export const NOT_ACCEPTED = /macbook|laptop|máy tính xách tay|pc\b|máy tính bàn|imac/i;
export function search(q) {
  const s = String(q || '').trim().toLowerCase().replace(/\s+/g, ' ');
  if (!s) return [];
  const words = s.split(' ');
  return MODELS.filter((m) => { const n = m.name.toLowerCase(); return words.every((w) => n.includes(w)); });
}

// "Bù chỉ từ X" ở PDP (REQ-007): X = giá mới − giá thu CAO NHẤT của bậc cao nhất − trợ giá.
// Máy cũ tham chiếu: PRD Q4 CHƯA CHỐT → DỰNG lấy máy có giá thu cao nhất trong bảng (cùng ngành)
export function fromPrice(newPrice, subsidy, cate) {
  let best = 0;
  MODELS.filter((m) => m.cate === cate).forEach((m) => m.caps.forEach((c) => { best = Math.max(best, range(c.base, TIERS[0])[1]); }));
  return Math.max(0, newPrice - best - subsidy);
}
// Tiền bù (REQ-006): [thấp, cao] = [mới − thu cao − trợ giá, mới − thu thấp − trợ giá], âm → 0 (phần dư: Q6 chưa chốt)
export function topUp(newPrice, [lo, hi], subsidy) { return [Math.max(0, newPrice - hi - subsidy), Math.max(0, newPrice - lo - subsidy)]; }

// Khu vực + siêu thị (REQ-010) — DỰNG. stock: 'in' còn hàng sẵn · 'move' chuyển hàng tới · 'out' không có
export const PROVINCES = [
  { id: 'hcm', name: 'TP. Hồ Chí Minh', dists: [{ id: 'q1', name: 'Quận 1' }, { id: 'q3', name: 'Quận 3' }, { id: 'bt', name: 'Quận Bình Thạnh' }, { id: 'td', name: 'TP. Thủ Đức' }] },
  { id: 'hn', name: 'Hà Nội', dists: [{ id: 'cg', name: 'Quận Cầu Giấy' }, { id: 'dd', name: 'Quận Đống Đa' }] },
  { id: 'dn', name: 'Đà Nẵng', dists: [{ id: 'hc', name: 'Quận Hải Châu' }] },
];
export const STORES = [
  { id: 's1', dist: 'q1', name: 'Siêu thị 284 Nguyễn Văn Cừ', addr: '284 Nguyễn Văn Cừ, P. Cầu Kho, Q. 1, TP.HCM', km: 1.2, stock: 'in' },
  { id: 's2', dist: 'q1', name: 'Siêu thị 18 Nguyễn Thị Minh Khai', addr: '18 Nguyễn Thị Minh Khai, P. Đa Kao, Q. 1, TP.HCM', km: 2.1, stock: 'move' },
  { id: 's3', dist: 'q3', name: 'Siêu thị 312 Võ Văn Tần', addr: '312 Võ Văn Tần, P. 5, Q. 3, TP.HCM', km: 3.4, stock: 'in' },
  { id: 's4', dist: 'bt', name: 'Siêu thị 179 Xô Viết Nghệ Tĩnh', addr: '179 Xô Viết Nghệ Tĩnh, P. 17, Q. Bình Thạnh, TP.HCM', km: 4.8, stock: 'in' },
  { id: 's5', dist: 'td', name: 'Siêu thị 58 Võ Văn Ngân', addr: '58 Võ Văn Ngân, P. Bình Thọ, TP. Thủ Đức', km: 9.6, stock: 'move' },
  { id: 's6', dist: 'cg', name: 'Siêu thị 120 Xuân Thủy', addr: '120 Xuân Thủy, P. Dịch Vọng Hậu, Q. Cầu Giấy, Hà Nội', km: 1.5, stock: 'in' },
  { id: 's7', dist: 'dd', name: 'Siêu thị 66 Thái Hà', addr: '66 Thái Hà, P. Trung Liệt, Q. Đống Đa, Hà Nội', km: 2.7, stock: 'move' },
  // Hải Châu (Đà Nẵng) cố ý không có siêu thị còn hàng — để xem trạng thái "không có" (REQ-010 AC 4)
];
// Tồn theo màu: DỰNG — màu thứ 2 trong danh sách hết hàng sẵn, chỉ "chuyển hàng" (để xem cả 2 nhãn)
export function storesFor(distId, colorIdx, colorCount) {
  return STORES.filter((s) => s.dist === distId).map((s) => ({ ...s, stock: colorCount > 1 && colorIdx === 1 && s.stock === 'in' ? 'move' : s.stock }));
}

// SĐT Việt Nam 10 số, đầu 0 (REQ-011 AC 2)
export const phoneOk = (s) => /^0\d{9}$/.test(String(s || '').replace(/[\s.]/g, ''));
// Mã yêu cầu (REQ-011 AC 4) — DỰNG
export function requestCode() { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return 'TC-' + String(d.getFullYear()).slice(2) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + String(Math.floor(1000 + Math.random() * 9000)); }

export const fmt = (n) => Number(n).toLocaleString('vi-VN') + 'đ';
export const fmtRange = ([a, b]) => (a === b ? fmt(a) : Number(a).toLocaleString('vi-VN') + ' – ' + fmt(b));
