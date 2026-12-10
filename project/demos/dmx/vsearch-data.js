// F05B — Chụp hình tìm sản phẩm (BRD-F05B v0.1). Nhận diện GIẢ LẬP, tất định theo ảnh mẫu.
// Ảnh không rời trình duyệt, không lưu storage (BR-V-010). Ảnh khách tự tải → nhánh "Chưa nhận ra".

const label = (lines) => {
  const rows = lines.map((l, i) => `<text x="24" y="${70 + i * 34}" font-family="Arial,Helvetica,sans-serif" font-size="${i === 0 ? 22 : 19}" font-weight="${l.b ? 700 : 400}" fill="#111">${l.t}</text>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360"><rect width="360" height="360" fill="#CFD6DC"/><rect x="10" y="18" width="340" height="324" rx="6" fill="#F4F4EE" stroke="#9AA3AA" stroke-width="2"/><rect x="10" y="18" width="340" height="30" rx="6" fill="#1B3F7A"/><text x="24" y="39" font-family="Arial,sans-serif" font-size="15" font-weight="700" fill="#fff">ROOM AIR CONDITIONER · INDOOR UNIT</text>${rows}</svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
};

// Model đời cũ đã ngừng bán [Mock] — Phụ lục A #2
export const DISCONTINUED = {
  NISC09R2T29: { code: 'NIS-C09R2T29', brand: 'Nagakawa', cate: 'may-lanh', spec: { hp: '1 HP', type: 'Treo tường' }, specLabel: '1 HP treo tường', year: 2019 },
};

export const SAMPLES = [
  { id: 's1', title: 'Tem nhãn máy lạnh', sub: 'đang bán', img: label([{ t: 'Nagakawa', b: 1 }, { t: 'Model: NIS-C09R2T62', b: 1 }, { t: 'Cooling capacity: 9000 Btu/h' }, { t: 'Rated input: 900 W' }, { t: '220-240V ~ 50Hz · R32' }, { t: 'Made in Malaysia' }]), result: { mode: 'label', code: 'NIS-C09R2T62' } },
  { id: 's2', title: 'Tem nhãn máy cũ', sub: 'ngừng bán', img: label([{ t: 'Nagakawa', b: 1 }, { t: 'Model: NIS-C09R2T29', b: 1 }, { t: 'Cooling capacity: 9000 Btu/h' }, { t: 'Rated input: 820 W' }, { t: '220V ~ 50Hz · R410A' }, { t: 'MFG: 2019/05' }]), result: { mode: 'label', code: 'NIS-C09R2T29' } },
  { id: 's3', title: 'Tivi treo tường', sub: 'nhà người quen', pid: '3041094002205', result: { mode: 'shape', cate: 'tivi', lead: '3041094002205', spec: { size: '65 inch' }, specLabel: 'tivi 65 inch' } },
  { id: 's4', title: 'Dàn lạnh treo tường', sub: 'không thấy tem', pid: '1751098000073', result: { mode: 'shape', cate: 'may-lanh', lead: '1751098000073', spec: { hp: '1 HP' }, specLabel: 'máy lạnh treo tường 1 HP' } },
  { id: 's5', title: 'Ảnh bị mờ', sub: 'chụp rung tay', pid: '3041094002226', blur: true, result: { mode: 'bad', reason: 'blurry' } },
  { id: 's6', title: 'Tủ lạnh', sub: 'ngoài ngành demo', cate: 'tu-lanh', result: { mode: 'none' } },
];

export const BAD = { blurry: 'Ảnh hơi mờ. Giữ yên máy và chụp lại', dark: 'Ảnh hơi tối. Bật đèn hoặc ra chỗ sáng rồi chụp lại', small: 'Ảnh quá nhỏ. Chụp gần máy hơn rồi thử lại' };
export const STAGES = ['Đang đọc tem nhãn…', 'Đang so với máy đang bán…'];
export const PRIVACY = 'Ảnh chỉ dùng để tìm máy, không lưu lại.';
export const LABEL_TIP = 'Chụp tem nhãn trên máy để ra đúng model';

const norm = (s) => String(s || '').toUpperCase().replace(/[\s\-_.]/g, '');

export function sampleImg(s, D) {
  if (s.img) return s.img;
  const p = s.pid ? D.findProduct(s.pid) : s.cate && D.CATE_MAP[s.cate] ? D.CATE_MAP[s.cate].products[0] : null;
  return p ? p.image : '';
}

const specOf = (p, k, D) => (k === 'type' ? [(p.specs || {}).type] : D.facetValues ? D.facetValues(p, k) : [(p.specs || {})[k]]);
const has = (p, spec, D) => Object.entries(spec).every(([k, v]) => specOf(p, k, D).includes(v));
const bySold = (a, b) => (b.sold || 0) - (a.sold || 0);

// Trả về một trong: exact · discontinued · similar · none · bad · unknownCode (BR-V-001 → 005)
export function recognize(sample, D) {
  const r = sample ? sample.result : { mode: 'none' };
  if (r.mode === 'bad') return { kind: 'bad', text: BAD[r.reason] || BAD.blurry, reason: r.reason };
  if (r.mode === 'none') return { kind: 'none' };
  if (r.mode === 'label') {
    const key = norm(r.code);
    const hit = D.ALL_PRODUCTS.find((p) => norm(p.model) === key);
    if (hit) return { kind: 'exact', code: r.code, pid: hit.id, cate: hit.cate };
    const old = DISCONTINUED[key];
    if (old) {
      const cate = D.CATE_MAP[old.cate];
      const list = cate.products.filter((p) => has(p, old.spec, D)).sort(bySold);
      return { kind: 'discontinued', code: old.code, cate: old.cate, specLabel: old.specLabel, ids: list.slice(0, 3).map((p) => p.id), total: list.length,
        hash: '#/listing/' + old.cate + '?' + Object.entries(old.spec).filter(([k]) => cate.facets.some((f) => f.key === k)).map(([k, v]) => 'f_' + k + '=' + encodeURIComponent(v)).join('&') };
    }
    return { kind: 'unknownCode', code: r.code };
  }
  const cate = D.CATE_MAP[r.cate];
  const pool = cate.products.filter((p) => p.id !== r.lead && has(p, r.spec, D)).sort(bySold);
  const ids = [r.lead, ...pool.map((p) => p.id)].filter((id) => D.findProduct(id)).slice(0, 6); // BR-V-005: 3–6 thẻ
  return { kind: 'similar', cate: r.cate, specLabel: r.specLabel, ids,
    hash: '#/listing/' + r.cate + '?' + Object.entries(r.spec).map(([k, v]) => 'f_' + k + '=' + encodeURIComponent(v)).join('&') };
}

export function track(event, params) {
  const e = { event, ...(params || {}) };
  try { (window.dataLayer = window.dataLayer || []).push(e); } catch (x) {}
  console.log('[F05B]', event, params || {});
}
