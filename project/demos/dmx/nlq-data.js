// F05 — Bộ phân giải câu tiếng Việt đời thường → bộ lọc (BRD 01 §5, §6, §8.1).
// TẤT ĐỊNH: mọi quy đổi tra bảng hằng số dưới đây, không suy luận, không nội suy (BR-S-002, BR-S-007).
// Toàn bộ bảng là [Mock] — Ngành hàng/Vận hành chưa cấp bản chính thức (câu hỏi mở S-01 / C-01).
// Mỗi con số suy ra từ bảng phải hiện kèm nhãn MOCK_NOTE ở UI (AC-F05 · nhãn "số minh hoạ").

export const MOCK_NOTE = 'số minh hoạ';
export const TABLE_OWNER = 'Bảng quy đổi [Mock] — chờ Ngành hàng cấp và ký (S-01)';

// ── Bảng hằng số ────────────────────────────────────────────────────────────
// Dải đọc theo quy ước: giá trị v thuộc band khi (v > lo hoặc band đầu và v >= lo) và v <= hi.
export const HP_TABLE = {
  id: 'area_to_hp', filterKey: 'hp', inputUnit: 'm²', min: 9, max: 40,
  limitLabel: 'phòng 9 – 40m²',
  bands: [
    { lo: 9, hi: 15, value: '1 HP', display: '1 HP', rangeLabel: 'phòng 9–15m²' },
    { lo: 15, hi: 20, value: '1.5 HP', display: '1,5 HP', rangeLabel: 'phòng 15–20m²' },
    { lo: 20, hi: 30, value: '2 HP', display: '2 HP', rangeLabel: 'phòng 20–30m²' },
    { lo: 30, hi: 40, value: '2.5 HP', display: '2,5 HP', rangeLabel: 'phòng 30–40m²' },
  ],
};
export const DIST_TABLE = {
  id: 'dist_to_inch', filterKey: 'size', inputUnit: 'm', min: 1.5, max: 4.5,
  limitLabel: 'ngồi cách 1,5 – 4,5m',
  bands: [
    { lo: 1.5, hi: 2.0, value: '43 inch', display: '43 inch', rangeLabel: 'ngồi cách 1,5–2m' },
    { lo: 2.0, hi: 2.5, value: '50 inch', display: '50 inch', rangeLabel: 'ngồi cách 2–2,5m' },
    { lo: 2.5, hi: 3.0, value: '55 inch', display: '55 inch', rangeLabel: 'ngồi cách 2,5–3m' },
    { lo: 3.0, hi: 3.5, value: '65 inch', display: '65 inch', rangeLabel: 'ngồi cách 3–3,5m' },
    { lo: 3.5, hi: 4.5, value: '75 inch', display: '75 inch', rangeLabel: 'ngồi cách 3,5–4,5m' },
  ],
};
export const TV_AREA_TABLE = {
  id: 'area_to_inch', filterKey: 'size', inputUnit: 'm²', min: 10, max: 40,
  limitLabel: 'phòng 10 – 40m²',
  bands: [
    { lo: 10, hi: 15, value: '43 inch', display: '43 inch', rangeLabel: 'phòng 10–15m²' },
    { lo: 15, hi: 20, value: '55 inch', display: '55 inch', rangeLabel: 'phòng 15–20m²' },
    { lo: 20, hi: 28, value: '65 inch', display: '65 inch', rangeLabel: 'phòng 20–28m²' },
    { lo: 28, hi: 40, value: '75 inch', display: '75 inch', rangeLabel: 'phòng 28–40m²' },
  ],
};
export const TABLES = [HP_TABLE, DIST_TABLE, TV_AREA_TABLE];
// Bảng diện tích phòng dùng cho nhóm lọc "Diện tích phòng" (D-11) — mỗi ngành một bảng
export const AREA_TABLE_BY_CATE = { 'may-lanh': HP_TABLE, tivi: TV_AREA_TABLE };
export function areaTableFor(cate) { return AREA_TABLE_BY_CATE[cate] || null; }
export const INCH_AVAILABLE = ['43 inch', '50 inch', '55 inch', '65 inch', '75 inch'];

// ── Chuẩn hoá ───────────────────────────────────────────────────────────────
const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();
const num = (s) => parseFloat(String(s).replace(',', '.'));
export const viNum = (n) => String(n).replace('.', ',');

const CATE_WORDS = [
  { cate: 'may-lanh', re: /\b(may lanh|dieu hoa|may dieu hoa|may lam mat khong khi)\b/ },
  { cate: 'tivi', re: /\b(tivi|ti vi|tv|television|smart tivi|google tivi)\b/ },
];
// Thuộc tính khách gõ thẳng → chip bình thường (của khách, không phải suy luận)
const ATTRS = {
  'may-lanh': [
    { re: /\b(inverter|tiet kiem dien|it ton dien|tiet kiem)\b/, key: 'inverter', value: 'Inverter', label: 'Inverter' },
    { re: /\btu dung\b/, key: 'type', value: 'Tủ đứng', label: 'Tủ đứng' },
    { re: /\bam tran\b/, key: 'type', value: 'Âm trần', label: 'Âm trần' },
    { re: /\btreo tuong\b/, key: 'type', value: 'Treo tường', label: 'Treo tường' },
  ],
  tivi: [
    { re: /\boled\b/, key: 'panel', value: 'OLED', label: 'OLED' },
    { re: /\bqled\b/, key: 'panel', value: 'QLED', label: 'QLED' },
    { re: /\bmini ?-? ?led\b/, key: 'panel', value: 'Mini-LED', label: 'Mini-LED' },
    { re: /\b8k\b/, key: 'resolution', value: '8K', label: '8K' },
    { re: /\b4k\b/, key: 'resolution', value: '4K', label: '4K' },
    { re: /\b(bong da|the thao|choi game|game)\b/, key: 'refresh', value: '120Hz', label: '120Hz (bóng đá, game)' },
  ],
};

function band(table, v) {
  for (let i = 0; i < table.bands.length; i++) {
    const b = table.bands[i];
    if (i === 0 ? v >= b.lo && v <= b.hi : v > b.lo && v <= b.hi) return b;
  }
  return null;
}
// Cùng một hàm dải cho mọi nơi đọc bảng — biên dải không được hiểu hai kiểu (BR-S-007)
export const bandOf = band;

const CLARIFY = {
  'may-lanh': {
    field: 'area', question: 'Phòng bạn khoảng bao nhiêu m²?',
    options: [{ label: 'Dưới 15m²', value: 12 }, { label: '15 – 20m²', value: 18 }, { label: '20 – 30m²', value: 25 }, { label: 'Trên 30m²', value: 35 }],
    append: (v) => ' phòng ' + v + 'm2',
  },
  tivi: {
    field: 'dist', question: 'Bạn ngồi cách tivi khoảng bao xa?',
    options: [{ label: 'Dưới 2m', value: 1.8 }, { label: '2 – 2,5m', value: 2.4 }, { label: '2,5 – 3m', value: 2.9 }, { label: 'Trên 3m', value: 3.4 }],
    append: (v) => ' ngồi cách ' + viNum(v) + 'm',
  },
};

export const SOURCE_LABEL = { area: (v) => 'phòng ' + viNum(v) + 'm²', dist: (v) => 'ngồi cách ' + viNum(v) + 'm' };

// ── Phân giải ───────────────────────────────────────────────────────────────
// Trả về: { status, cate, query, source[], derived[], captured[], filters{}, missing, outOfRange }
// status: full | partial | none | out_of_range  (BRD 01 §8.1 resolve_status)
export function parseQuery(raw) {
  const query = (raw || '').trim();
  const q = norm(query);
  const out = { status: 'none', cate: null, query, source: [], derived: [], captured: [], filters: {}, missing: null, outOfRange: null };
  if (!q) return out;

  const hit = CATE_WORDS.find((c) => c.re.test(q));
  if (!hit) return out; // BR-S-001: không khớp mẫu → rơi về tìm kiếm từ khoá thường, không báo lỗi
  out.cate = hit.cate;

  // Số + đơn vị
  const mArea = q.match(/(\d+(?:[.,]\d+)?)\s*(?:m2|m²|met vuong|met vuong)/);
  const mInch = q.match(/(\d+(?:[.,]\d+)?)\s*(?:inch|inc|")/);
  const rest = mArea ? q.replace(mArea[0], ' ') : q;
  const hasDistWord = /\b(ngoi|cach|xa|khoang cach)\b/.test(rest);
  const mDist = hasDistWord ? rest.match(/(\d+(?:[.,]\d+)?)\s*m(?![2²a-z])/) : null;
  const mPrice = q.match(/duoi (\d+(?:[.,]\d+)?)\s*trieu/);
  const cheap = /\b(gia re|gia tot|re nhat|binh dan)\b/.test(q);

  const add = (key, value) => { const cur = out.filters[key] || []; if (!cur.includes(value)) out.filters[key] = [...cur, value]; };

  // Thuộc tính khách gõ thẳng
  for (const a of ATTRS[out.cate]) {
    if (a.re.test(q) && !(a.key === 'resolution' && out.filters.resolution)) {
      add(a.key, a.value);
      out.captured.push({ filterKey: a.key, value: a.value, label: a.label });
    }
  }
  // Giá: "dưới X triệu" · "trên X triệu" · "từ A đến B triệu" · "X triệu"/"tầm X triệu" (khoảng ±15%, tối thiểu ±1,5 triệu)
  const TR = '\\s*(?:trieu|tr)\\b';
  const mRange = q.match(new RegExp('(?:tu )?(\\d+(?:[.,]\\d+)?)(?:' + TR + ')?\\s*(?:den|toi|-)\\s*(\\d+(?:[.,]\\d+)?)' + TR));
  const mAbove = !mPrice && q.match(new RegExp('(?:tren|hon|tu) (\\d+(?:[.,]\\d+)?)' + TR));
  const mAbout = !mPrice && !mRange && !mAbove && q.match(new RegExp('(\\d+(?:[.,]\\d+)?)' + TR));
  if (mPrice) { const hi = num(mPrice[1]) * 1e6; out.filters.price = [0, hi]; out.captured.push({ filterKey: 'price', value: hi, label: 'dưới ' + viNum(num(mPrice[1])) + ' triệu' }); }
  else if (mRange) { const lo = num(mRange[1]) * 1e6, hi = num(mRange[2]) * 1e6; out.filters.price = [Math.min(lo, hi), Math.max(lo, hi)]; out.captured.push({ filterKey: 'price', value: hi, label: viNum(num(mRange[1])) + ' – ' + viNum(num(mRange[2])) + ' triệu' }); }
  else if (mAbove) { const lo = num(mAbove[1]) * 1e6; out.filters.price = [lo, 1e9]; out.captured.push({ filterKey: 'price', value: lo, label: 'trên ' + viNum(num(mAbove[1])) + ' triệu' }); }
  else if (mAbout) { const x = num(mAbout[1]) * 1e6, d = Math.max(1.5e6, x * 0.15); out.filters.price = [Math.round((x - d) / 1e5) * 1e5, Math.round((x + d) / 1e5) * 1e5]; out.captured.push({ filterKey: 'price', value: x, label: 'khoảng ' + viNum(num(mAbout[1])) + ' triệu' }); }
  else if (cheap) { out.filters.price = [0, 8e6]; out.captured.push({ filterKey: 'price', value: 8e6, label: 'dưới 8 triệu' }); }

  const outOfRange = (table, field, v) => { out.status = 'out_of_range'; out.outOfRange = { field, value: v, table: table.id, limitLabel: table.limitLabel, inputUnit: table.inputUnit }; return out; };

  if (out.cate === 'may-lanh') {
    // Khách gõ thẳng công suất ("1,5hp", "1.5 HP", "2 ngựa") → chip của khách, không suy luận
    const mHp = q.match(/(\d+(?:[.,]\d+)?)\s*(?:hp|ngua)\b/);
    if (mHp) {
      const v = num(mHp[1]), b = HP_TABLE.bands.find((x) => num(x.value) === v);
      if (b) { add('hp', b.value); out.captured.push({ filterKey: 'hp', value: b.value, label: b.display }); }
    }
    if (mArea && !mHp) {
      const v = num(mArea[1]);
      if (v < HP_TABLE.min || v > HP_TABLE.max) return outOfRange(HP_TABLE, 'area', v);
      const b = band(HP_TABLE, v);
      if (!b) return outOfRange(HP_TABLE, 'area', v); // BR-S-005: ngoài dải → không ngoại suy
      out.source.push({ key: 'area', value: v, label: SOURCE_LABEL.area(v) });
      out.derived.push({ filterKey: 'hp', value: b.value, label: b.display, rangeLabel: b.rangeLabel, from: SOURCE_LABEL.area(v), table: HP_TABLE.id });
      add('hp', b.value);
    }
  } else if (out.cate === 'tivi') {
    if (mInch) {
      const v = num(mInch[1]), value = v + ' inch';
      if (!INCH_AVAILABLE.includes(value)) return outOfRange({ id: 'inch_catalog', limitLabel: 'kích thước 43 – 75 inch', inputUnit: 'inch' }, 'inch', v);
      add('size', value);
      out.captured.push({ filterKey: 'size', value, label: value });
    } else if (mDist) {
      const v = num(mDist[1]);
      if (v < DIST_TABLE.min || v > DIST_TABLE.max) return outOfRange(DIST_TABLE, 'dist', v);
      const b = band(DIST_TABLE, v);
      if (!b) return outOfRange(DIST_TABLE, 'dist', v);
      out.source.push({ key: 'dist', value: v, label: SOURCE_LABEL.dist(v) });
      out.derived.push({ filterKey: 'size', value: b.value, label: b.display, rangeLabel: b.rangeLabel, from: SOURCE_LABEL.dist(v), table: DIST_TABLE.id });
      add('size', b.value);
    } else if (mArea) {
      const v = num(mArea[1]);
      if (v < TV_AREA_TABLE.min || v > TV_AREA_TABLE.max) return outOfRange(TV_AREA_TABLE, 'area', v);
      const b = band(TV_AREA_TABLE, v);
      if (!b) return outOfRange(TV_AREA_TABLE, 'area', v);
      out.source.push({ key: 'area', value: v, label: SOURCE_LABEL.area(v) });
      out.derived.push({ filterKey: 'size', value: b.value, label: b.display, rangeLabel: b.rangeLabel, from: SOURCE_LABEL.area(v), table: TV_AREA_TABLE.id });
      add('size', b.value);
    }
  }

  const hasAny = out.derived.length || out.captured.length;
  if (!hasAny) { out.status = 'partial'; out.missing = CLARIFY[out.cate]; return out; } // BR-S-004: không tự đoán, hỏi lại 1 câu
  out.status = 'full';
  return out;
}

// ── URL ─────────────────────────────────────────────────────────────────────
// Điều kiện lọc nằm trong URL để chia sẻ lại được, và để quay lại từ PDP giữ nguyên chip (AC-F05.08).
export function buildListingHash(r) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(r.filters)) {
    if (!v || !v.length) continue;
    p.set('f_' + k, k === 'price' ? v.join('-') : v.join('|'));
  }
  if (r.query) p.set('nlq', r.query);
  if (r.source.length) p.set('nlq_src', r.source.map((s) => s.key + ':' + s.value).join('|'));
  if (r.derived.length) p.set('nlq_der', r.derived.map((d) => d.filterKey + ':' + d.value).join('|'));
  const s = p.toString();
  return '#/listing/' + r.cate + (s ? '?' + s : '');
}

// Đọc lại chip từ URL — cùng input cho ra cùng nhãn (AC-F05.07)
export function decodeNlq(query) {
  // Còn câu khách gõ là còn đọc được — kể cả khi hệ thống không suy ra điều kiện nào (chỉ có chip khách gõ thẳng)
  if (!query || (!query.nlq && !query.nlq_src && !query.nlq_der)) return null;
  const src = (query.nlq_src || '').split('|').filter(Boolean).map((s) => {
    const [key, v] = s.split(':'); const value = num(v);
    return { key, value, label: (SOURCE_LABEL[key] || ((x) => key + ' ' + x))(value) };
  });
  const der = (query.nlq_der || '').split('|').filter(Boolean).map((s) => {
    const i = s.indexOf(':'), filterKey = s.slice(0, i), value = s.slice(i + 1);
    const table = TABLES.find((t) => t.filterKey === filterKey && t.bands.some((b) => b.value === value));
    const b = table ? table.bands.find((x) => x.value === value) : null;
    // Chỉ quy cho câu khách gõ khi con số khách gõ rơi đúng vào dải này theo cùng hàm band() — dải khách tự chọn thêm thì không (BR-S-008)
    const own = b && table && src.find((s2) => band(table, s2.value) === b);
    const from = own ? own.label : null;
    return { filterKey, value, label: b ? b.display : value, rangeLabel: b ? b.rangeLabel : null, from, table: table ? table.id : null };
  });
  return { raw: query.nlq ? decodeURIComponent(query.nlq) : '', source: src, derived: der };
}

// Nhãn hiển thị của một giá trị lọc (1.5 HP → 1,5 HP) — giữ nguyên nhãn khi chip đổi chủ
export function displayValue(filterKey, value) {
  for (const t of TABLES) {
    if (t.filterKey !== filterKey) continue;
    const b = t.bands.find((x) => x.value === value);
    if (b) return b.display;
  }
  return value;
}

// Style của chip hệ suy ra — viền nét đứt, dùng cho prop `style` của Tag trong DS
export const DERIVED_TAG_PROPS = { style: { border: '1px dashed var(--zen-border-strong)', boxShadow: 'none', background: 'transparent' } };

// ── 20 cụm từ khoá mẫu [Mock] — PO sửa danh sách này (S-02) ─────────────────
// Cột "Kỳ vọng" là điều demo phải làm được, dùng làm checklist nghiệm thu (§1.3).
export const SAMPLE_QUERIES = [
  { q: 'máy lạnh phòng 20m2', expect: '1,5 HP · phòng 15–20m²', kind: 'full', seed: true },
  { q: 'máy lạnh phòng ngủ 12m2', expect: '1 HP · phòng 9–15m²', kind: 'full' },
  { q: 'máy lạnh cho phòng khách 28m2', expect: '2 HP · phòng 20–30m²', kind: 'full', seed: true },
  { q: 'điều hoà 35m2', expect: '2,5 HP · phòng 30–40m²', kind: 'full' },
  { q: 'máy lạnh tiết kiệm điện phòng 18m2', expect: '1,5 HP + Inverter', kind: 'full', seed: true },
  { q: 'máy lạnh phòng trọ 10m2 giá rẻ', expect: '1 HP + dưới 8 triệu', kind: 'full' },
  { q: 'máy lạnh inverter 22m2', expect: '2 HP + Inverter', kind: 'full' },
  { q: 'máy lạnh tủ đứng 30m2', expect: '2 HP + Tủ đứng', kind: 'full' },
  { q: 'máy lạnh tiết kiệm điện', expect: 'Inverter — không đoán công suất', kind: 'full' },
  { q: 'máy lạnh', expect: 'Hỏi lại 1 câu: phòng bao nhiêu m²', kind: 'partial', seed: true },
  { q: 'tivi cho phòng khách 22m2', expect: '65 inch · phòng 20–28m²', kind: 'full', seed: true },
  { q: 'tivi ngồi cách 3m', expect: '55 inch · ngồi cách 2,5–3m', kind: 'full', seed: true },
  { q: 'tivi ngồi xa 2,2m', expect: '50 inch · ngồi cách 2–2,5m', kind: 'full' },
  { q: 'tivi 65 inch xem bóng đá', expect: '65 inch + 120Hz — khách gõ thẳng, không suy luận', kind: 'full' },
  { q: 'tivi phòng ngủ 14m2', expect: '43 inch · phòng 10–15m²', kind: 'full' },
  { q: 'tivi oled 4k', expect: 'OLED + 4K — không cần con số', kind: 'full' },
  { q: 'tivi dưới 10 triệu', expect: 'dưới 10 triệu', kind: 'full' },
  { q: 'tivi', expect: 'Hỏi lại 1 câu: ngồi cách bao xa', kind: 'partial' },
  { q: 'máy lạnh phòng 200m2', expect: 'Nêu giới hạn bảng (9–40m²) + lối tư vấn', kind: 'out_of_range', seed: true },
  { q: 'tivi 100 inch', expect: 'Nêu giới hạn danh mục (43–75 inch) + lối tư vấn', kind: 'out_of_range' },
];
export const SEED_QUERIES = SAMPLE_QUERIES.filter((s) => s.seed).map((s) => s.q);

// ── Tracking ────────────────────────────────────────────────────────────────
// C-06 chưa chốt GA4 sandbox — đợt này log console (BRD 01 §10.1).
// RULE: không đẩy chuỗi khách gõ nguyên văn, chỉ đặc trưng đã trừu tượng hoá.
export function logEvent(name, params) {
  try { console.log('%c[GA4 demo] ' + name, 'color:#2A83E9;font-weight:600', params || {}); } catch (e) {}
}
export function submitParams(q, r) {
  return { query_len: (q || '').trim().length, has_number: /\d/.test(q || ''), category_guess: r.cate || 'none' };
}
export function parseParams(r) {
  return { resolve_status: r.status, chip_count: r.derived.length + r.captured.length, mapping_used: r.derived.map((d) => d.table).join(',') || 'none' };
}
