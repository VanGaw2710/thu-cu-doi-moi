// Hằng số & công thức cho BRD 02 — Bước 3 Đánh giá lựa chọn (F09, F10 trước; F11/F14/F15/F17/F20/F21/F22 bổ sung sau).
// Nguyên tắc gốc (§1.4 · BR-E-001, BR-E-005): mọi con số khách sẽ tin đều TRA BẢNG, không để mô hình tự suy.
// Bảng nào chưa có chủ ký thì mang nhãn [Mock] + MOCK_NOTE và không được dùng để ra quyết định kinh doanh.

import { HP_TABLE, TV_AREA_TABLE, DIST_TABLE, bandOf, MOCK_NOTE, logEvent } from './nlq-data.js';
export { HP_TABLE, TV_AREA_TABLE, DIST_TABLE, bandOf, MOCK_NOTE, logEvent };

export const TABLE_OWNER = 'Bảng quy đổi [Mock] — chờ Ngành hàng cấp và ký (E-01)';
export const TARIFF_OWNER = 'Giá điện EVN bậc thang [Mock] — chờ Vận hành cấp bảng (E-02)';

// ── F09 · Khớp phòng ────────────────────────────────────────────────────────
// Ngành nào có bảng quy đổi thì mới bật công cụ; ngành chưa khai báo thì ẩn (BR-E-012).
const TABLE_BY_CATE = { 'may-lanh': HP_TABLE };
export function tableFor(cate) { return TABLE_BY_CATE[cate] || null; }

export const CEILING = { def: 2.8, options: [2.6, 2.8, 3.2], note: 'giả định trần cao chuẩn 2,8 m' };
// Hệ số hướng nắng [Mock] — cùng chủ với bảng m² → HP (E-01).
export const SUN_DIRS = [
  { id: 'unknown', label: 'Chưa rõ', short: 'chưa rõ', f: 1 },
  { id: 'bac', label: 'Bắc', short: 'Bắc', f: 1 },
  { id: 'nam', label: 'Nam', short: 'Nam', f: 1 },
  { id: 'dong', label: 'Đông (nắng sáng)', short: 'Đông', f: 1.05 },
  { id: 'tay', label: 'Tây (nắng chiều)', short: 'Tây', f: 1.15 },
];
export function sunOf(id) { return SUN_DIRS.find((x) => x.id === id) || SUN_DIRS[0]; }

// Cùng input → cùng output, không phụ thuộc mô hình (AC-F09.06 · BR-E-005).
export function roomMatch(cate, input) {
  const table = tableFor(cate);
  if (!table) return { status: 'off' };
  const area = Number(input && input.area);
  if (!(area > 0)) return { status: 'empty', table };
  const sun = sunOf(input.sun);
  const ceil = Number(input.ceil) || CEILING.def;
  const eff = Math.round(area * Math.max(1, ceil / CEILING.def) * sun.f * 10) / 10;
  const band = eff < table.min || eff > table.max ? null : bandOf(table, eff);
  // Ngoài dải bảng thì nêu giới hạn đã biết và mở lối tư vấn, không ngoại suy (AC-F09.05).
  if (!band) return { status: 'out', table, area, eff, sun, ceil, limitLabel: table.limitLabel };
  return { status: 'ok', table, area, eff, sun, ceil, band };
}

// Giá trị công suất/kích thước của SKU đang xem, để đối chiếu với dải gợi ý.
export function skuValueOf(p, cate) {
  if (cate === 'may-lanh') return p.specs.hp;
  if (cate === 'tivi') return (p.variants[p.selected] || p.variants[0]).label;
  return null;
}
// fit · under · over · unknown → quyết định câu xác nhận hay cảnh báo (§8.1 fit.verdict).
export function verdictOf(match, skuValue) {
  if (!match || match.status !== 'ok' || !skuValue) return null;
  const vals = match.table.bands.map((b) => b.value);
  const i = vals.indexOf(skuValue), j = vals.indexOf(match.band.value);
  if (i < 0 || j < 0) return { kind: 'unknown', need: match.band };
  return { kind: i === j ? 'fit' : i < j ? 'under' : 'over', need: match.band, gap: j - i };
}

// ── F10 · Tiền điện mỗi tháng ───────────────────────────────────────────────
// Bậc thang EVN [Mock]. Chỉ dùng để ước tính, luôn đi kèm chữ "ước tính" (BR-E-008).
export const TARIFF = [[50, 1984], [50, 2050], [100, 2380], [100, 2998], [100, 3350], [Infinity, 3460]];
export const BASE_KWH = 150; // giả định nền của hộ gia đình, hiện cùng con số (BR-E-007)
// Hệ số tải trung bình [Mock] — máy Inverter chạy non tải phần lớn thời gian.
export const DUTY = { inverter: 0.6, mono: 0.85 };

export function bill(kwh) {
  let sum = 0, left = kwh;
  for (const [q, price] of TARIFF) { const u = Math.min(left, q); if (u <= 0) break; sum += u * price; left -= u; }
  return sum;
}
// Thiếu công suất tiêu thụ chuẩn trong PIM thì trả null → UI ẩn khối, không hiện số đoán (BR-E-006 · AC-F10.05).
export function energyMonth(powerW, hours, inverter) {
  const w = Number(powerW);
  if (!(w > 0) || !(hours > 0)) return null;
  const duty = inverter === 'Inverter' ? DUTY.inverter : DUTY.mono;
  const kwh = w * duty * hours * 30 / 1000;
  return { kwh, duty, cost: Math.round((bill(BASE_KWH + kwh) - bill(BASE_KWH)) / 1000) * 1000 };
}
export function assumeLine(hours, inverter) {
  const duty = inverter === 'Inverter' ? DUTY.inverter : DUTY.mono;
  return MOCK_NOTE + ' · ước tính theo ' + hours + ' giờ/ngày · hệ số tải ' + String(duty).replace('.', ',')
    + (inverter === 'Inverter' ? ' của máy Inverter' : ' của máy cơ') + ' · nhà đang dùng ' + BASE_KWH + ' kWh/tháng · ' + TARIFF_OWNER;
}
// Mốc so phải nêu rõ là máy nào, không có mốc thì ẩn câu so sánh (BR-E-009 · AC-F10.04).
export const MONO_REF_POWER = { '1 HP': 1100, '1.5 HP': 1600, '2 HP': 2100, '2.5 HP': 2600 };
export function inverterSaving(p, hours) {
  if (p.specs.inverter !== 'Inverter') return null;
  const ref = MONO_REF_POWER[p.specs.hp];
  if (!ref) return null;
  const mine = energyMonth(p.specs.power, hours, 'Inverter'), base = energyMonth(ref, hours, 'Mono');
  if (!mine || !base || base.cost <= mine.cost) return null;
  return { save: Math.round((base.cost - mine.cost) / 1000) * 1000, refLabel: 'máy cơ ' + String(p.specs.hp).replace('.', ',') + ' cùng dải (bảng tham chiếu [Mock])' };
}

// ── Tổng chi gồm lắp (F09 · AC-F09.01) ──────────────────────────────────────
// Bảng phí lắp & vật tư [Mock] — Vận hành + CSG cấp (C-02). Chưa có bảng thì chỉ hiện giá máy.
export const INSTALL_FEE = {
  'may-lanh': { labor: 0, laborNote: 'tặng công lắp', material: 450000, materialNote: 'ống đồng 3 m + vật tư chuẩn' },
};
export function ownTotal(p, cate, ship) {
  const f = INSTALL_FEE[cate];
  const price = (p.variants[p.selected] || p.variants[0]).price;
  if (!f) return { total: price + (ship || 0), rows: [], note: '' };
  return {
    total: price + f.labor + f.material + (ship || 0),
    rows: [{ label: 'Giá máy', value: price }, { label: 'Vật tư lắp (' + f.materialNote + ')', value: f.material },
      { label: 'Công lắp', value: f.labor, note: f.laborNote }, { label: 'Phí giao theo vùng', value: ship || 0 }],
    note: 'gồm vật tư lắp, ' + f.laborNote,
  };
}

export const fmt = (n) => Math.round(n).toLocaleString('vi-VN') + 'đ';

// ── F11 · Bộ lọc nói bằng đời sống (US-F11 · BR-E-010 → BR-E-012) ───────────
// Chỉ biến đời sống nào ánh xạ 1–1 sang thuộc tính kỹ thuật ĐÃ KHAI BÁO mới được bật.
// Biến chưa có bảng thì ẩn khỏi bộ lọc và nói rõ lý do — không tự chế ánh xạ (BR-E-010).
export const LIFE_INTRO = 'Chọn theo nhà bạn — hệ tra bảng hằng số rồi lọc theo đúng thông số kỹ thuật.';
const LIFE_VARS = {
  'may-lanh': [
    { id: 'area', label: 'Phòng rộng bao nhiêu?', unit: 'm²', table: HP_TABLE, tech: 'Công suất làm lạnh' },
    { id: 'people', label: 'Nhà mấy người?', missing: 'Chưa có bảng ánh xạ số người → công suất cho máy lạnh, nên biến này tạm ẩn (BR-E-010).' },
  ],
  tivi: [
    { id: 'area', label: 'Phòng rộng bao nhiêu?', unit: 'm²', table: TV_AREA_TABLE, tech: 'Kích thước màn hình' },
    { id: 'dist', label: 'Ngồi xem cách bao xa?', unit: 'm', table: DIST_TABLE, tech: 'Kích thước màn hình' },
  ],
};
export function lifeVarsFor(cate) { return LIFE_VARS[cate] || []; }

// Giải thích thuộc tính khó — ĐÚNG 1 DÒNG, lấy từ nguồn nội dung.
// Thuộc tính không có dòng trong bảng này thì hiện trần, demo không tự sinh giải thích (BR-E-011).
const ATTR_EXPLAIN = {
  'may-lanh': {
    inverter: { Inverter: 'Máy chạy non tải phần lớn thời gian nên tiền điện thấp hơn máy cơ, nhiệt độ cũng ổn định hơn.',
      'Mono (Không Inverter)': 'Máy lạnh mono (không inverter) sử dụng máy nén thường, làm lạnh nhanh và giá thành thấp. Phù hợp phòng nhỏ, nhu cầu ít sử dụng hoặc người muốn tiết kiệm chi phí ban đầu.' },
    mode: { '2 chiều (có sưởi ấm)': 'Mùa lạnh bật sưởi được — chỉ đáng tiền nếu nhà bạn ở vùng có mùa đông.' },
    gas: { 'R-32': 'Gas thế hệ mới, nạp bù rẻ hơn và ít hại tầng ozone hơn R-22.' },
    // QC 2026-12-07 (đợt 18): THẬT — tooltip "?" trong popup lọc dienmayxanh.com/may-lanh (crawl 07/12/2026). Tooltip dài (âm trần, tủ đứng)
    //   chỉ lấy đoạn định nghĩa đầu, bỏ phần "Lưu ý khi lắp đặt". Khoá a-… = nhóm lọc THẬT (liveFacets, catalog-data.js)
    'a-cong-suat-lam-lanh': { 'Trên 2.5 HP': 'Máy lạnh trên 2.5 HP là dòng máy lạnh có công suất lớn: 3HP, 4HP, 5HP... phù hợp làm mát hiệu quả cho các không gian rộng như phòng khách lớn, phòng họp, cửa hàng hoặc văn phòng. Công suất cao giúp máy nhanh chóng đạt nhiệt độ mong muốn và duy trì khả năng làm lạnh ổn định.' },
    'a-kieu-dang': {
      'Máy lạnh treo tường': 'Là máy lạnh được lắp đặt trực tiếp trên tường nhà, có khả năng thay đổi nhiệt độ, độ ẩm và điều chỉnh chất lượng không khí trong phòng.',
      'Máy lạnh âm trần': 'Điều hòa âm trần (điều hòa cassette) là loại có dàn lạnh được thiết kế vuông hoặc tròn và giấu hoàn toàn vào trần, đảm bảo tính thẩm mỹ cho căn phòng của bạn. Điều hòa âm trần tỏa gió qua 4 hướng thổi hoặc thổi tròn 360 độ giúp làm lạnh nhanh, tạo không khí mát lạnh dễ chịu khắp căn phòng.',
      'Máy lạnh tủ đứng': 'Máy lạnh tủ đứng (máy lạnh cây hay điều hòa tủ đứng) là máy lạnh có dàn lạnh được thiết kế dạng tủ và đặt trực tiếp trên sàn nhà, công suất lớn dành cho văn phòng, nhà hàng. Có ưu điểm thổi gió mạnh, lưu thông tốt và hoạt động ổn định, thẩm mỹ cao nhờ khả năng giấu ống, phù hợp với nhiều thương hiệu.' },
  },
  // QC 2026-12-07 (đợt 18): THẬT — tooltip "?" trong popup lọc thegioididong.com/laptop (crawl 07/12/2026) — web chỉ có 1 chip có "?" (Gaming).
  //   Khoá lp-need = nhóm "Nhu cầu sử dụng" (LAPTOP_PRD, catalog-data.js)
  laptop: {
    'lp-need': { Gaming: 'Laptop Gaming là dòng máy rất mạnh về cấu hình, cụ thể là CPU (i5, i7 dòng HQ...) và card đồ hoạ rời (AMD, Nvidia) đặc biệt là thiết kế góc cạnh rất hầm hố. Ngoài ra, còn có các bộ phận đặc biệt hỗ trợ như tản nhiệt tốt, màn hình lớn sắc nét, tần số quét cao, đèn bàn phím màu sắc, âm thanh to rõ để chiến game.' },
  },
  tivi: {
    panel: { OLED: 'Từng điểm ảnh tự tắt nên màu đen sâu — hợp phim tối, phòng ít nắng.',
      'Mini-LED': 'Đèn nền chia nhiều vùng nhỏ, sáng khoẻ khi phòng nhiều nắng.',
      QLED: 'Chấm lượng tử cho màu rực, sáng tốt hơn LED thường.' },
    refresh: { '120Hz': 'Bóng đá và game đỡ nhoè khi khung hình chuyển nhanh.',
      '60Hz': 'Đủ cho phim và truyền hình; cảnh chuyển nhanh sẽ thấy nhoè nhẹ.' },
    resolution: { '4K': 'Nét gấp 4 lần Full HD — ngồi gần màn lớn vẫn không thấy rỗ.',
      // DỰNG (QC 2026-11-16, tooltip chip bộ lọc) — chờ ONLINE / Ngành hàng duyệt câu chữ
      'Full HD': '1920×1080 điểm ảnh — đủ nét cho tivi 32–43 inch, xem ở khoảng cách 1,5m trở lên.',
      'HD': '1366×768 điểm ảnh — hợp tivi nhỏ 32 inch đặt phòng ngủ, bếp.',
      '8K': 'Nét gấp 4 lần 4K — chỉ thấy khác biệt rõ trên màn từ 75 inch, nội dung 8K còn ít.' },
  },
};
export function explainFor(cate, facetKey, options) {
  const m = (ATTR_EXPLAIN[cate] || {})[facetKey];
  if (!m) return [];
  return (options || []).filter((o) => m[o]).map((o) => ({ label: o, text: m[o] }));
}

// Họp SEO 2026-11-10: icon "i" ở tiêu chí bộ lọc + KSP trên ô sản phẩm — hover giải thích thuật ngữ.
// Định nghĩa nhóm là DỰNG (2026-11-10) — chờ ONLINE / Ngành hàng duyệt câu chữ. Nhóm không có dòng ở đây → không hiện icon "i".
const GROUP_DEF = {
  tivi: {
    resolution: 'Số điểm ảnh trên màn hình — càng nhiều điểm ảnh, hình càng nét.',
    refresh: 'Số lần màn hình làm mới hình trong 1 giây (Hz) — càng cao, chuyển động càng mượt.',
    panel: 'Công nghệ tấm nền — quyết định độ sáng, độ rực màu và độ đen của hình.',
    os: 'Phần mềm điều khiển tivi — quyết định kho ứng dụng và cách dùng điều khiển, giọng nói.',
  },
  'may-lanh': {
    hp: 'Công suất làm lạnh (HP) — chọn theo diện tích phòng: 1 HP hợp phòng dưới 15m².',
    inverter: 'Máy nén biến tần tự giảm tốc khi phòng đủ lạnh — tiết kiệm điện hơn máy thường.',
    mode: '1 chiều chỉ làm lạnh; 2 chiều làm lạnh và sưởi ấm.',
    gas: 'Loại môi chất làm lạnh máy dùng — ảnh hưởng hiệu quả làm lạnh và chi phí nạp gas.',
  },
  'tu-lanh': { inverter: 'Máy nén biến tần chạy êm, tiết kiệm điện khi tủ chạy 24/7.' },
  'may-giat': { inverter: 'Động cơ biến tần quay êm, bền và tiết kiệm điện, nước hơn động cơ thường.' },
};
export function filterTip(cate, facetKey, options) {
  const def = (GROUP_DEF[cate] || {})[facetKey] || '';
  const ex = explainFor(cate, facetKey, options).map((e) => e.label + ': ' + e.text);
  return [def, ...ex].filter(Boolean).join(' · ');
}
// KSP trên ô sản phẩm ("Độ phân giải: 4K", "Tần số quét 120Hz"…) → câu giải thích của giá trị đầu tiên khớp (bảng ATTR_EXPLAIN)
// Thuật ngữ thêm cho KSP trên ô (không phải giá trị bộ lọc) — DỰNG 2026-11-10, chờ ONLINE duyệt
const TERM_EXTRA = {
  tivi: { os: { webOS: 'Hệ điều hành tivi LG — giao diện thẻ, có điều khiển giọng nói tiếng Việt.',
    'Google TV': 'Hệ điều hành của Google — kho ứng dụng Google Play, tìm nội dung bằng giọng nói.',
    Tizen: 'Hệ điều hành tivi Samsung — kho ứng dụng Samsung, kết nối nhanh điện thoại Galaxy.' } },
};
export function termTip(cate, text) {
  const t = String(text || '').replace(/(\d)\s+(Hz|K)\b/gi, '$1$2'); // "60 Hz" → "60Hz"
  const m = { ...(ATTR_EXPLAIN[cate] || {}), ...(TERM_EXTRA[cate] || {}) };
  for (const k of Object.keys(m)) for (const o of Object.keys(m[k])) {
    const esc = o.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp('(^|[^0-9A-Za-z])' + esc + '([^0-9A-Za-z]|$)', 'i').test(t)) return o + ': ' + m[k][o];
  }
  return '';
}
