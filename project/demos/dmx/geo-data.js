// F08 — Dữ liệu GEO cho trợ lý AI ngoài site (BRD 01 §5 US-F08, §6 BR-GEO, §8.2).
// PDP demo nhúng jsonLd() thật vào <head>; trang kiểm tra DMXGeoInspector đọc lại chính chuỗi đó
// rồi đối chiếu với giá trị hiển thị cho người — lệch là lệch thật, không dàn dựng (BR-GEO-002).
// BR-GEO-003: tồn kho cho bot dùng mức mô tả, không bao giờ là số tuyệt đối.

export const STOCK_LEVELS = ['Còn hàng', 'Còn ít', 'Hết hàng'];
export const stockLevel = (n) => (n >= 3 ? 'Còn hàng' : n >= 1 ? 'Còn ít' : 'Hết hàng');
const SCHEMA_AVAIL = { 'Còn hàng': 'https://schema.org/InStock', 'Còn ít': 'https://schema.org/LimitedAvailability', 'Hết hàng': 'https://schema.org/OutOfStock' };

// Vận hành chưa chốt SLA lắp → không được viết con số phỏng đoán (guardrail BRD 01 §1.4, BRD 02 BR-E-023).
export const INSTALL_SLA = null;

export function geoFacts(D, p, regionId) {
  const region = D.REGIONS.find((r) => r.id === regionId) || D.REGIONS[0];
  const cate = D.CATE_MAP[p.cate];
  const v = p.variants[p.selected] || p.variants[0];
  const ship = D.SHIP_FEE[region.zone];
  const pkgs = D.pkgsOf(p);
  const defPkg = pkgs.find((k) => k.price === 0 && !k.items.length) || pkgs[0] || { id: null, name: '—', price: 0, items: [] };
  const install = D.pkgPrice(defPkg, D.defaultItems(defPkg));
  const stores = p.stores.map((s) => ({ name: s.name, distance: s.distance, stock: s.stock, level: stockLevel(s.stock) }));
  return {
    region, cate, variant: v, machinePrice: v.price, ship, install, installPkg: defPkg.name,
    total: v.price + ship + install, stores,
    returnPolicy: cate.trust.find((t) => /Đổi trả/i.test(t)) || null,
    installSla: INSTALL_SLA,
  };
}

// Cột "người thấy" — đúng các con số PDP đang render (D.fmt, gói mặc định, tồn theo siêu thị).
export function humanView(D, p, regionId) {
  const f = geoFacts(D, p, regionId);
  return {
    price_final: D.fmt(f.total),
    price_machine: D.fmt(f.machinePrice),
    ship_fee: D.fmt(f.ship),
    install_fee: D.fmt(f.install),
    store_availability: f.stores.map((s) => s.name + ' — ' + s.level).join(' · '),
    install_sla: f.installSla || 'Chưa có thông tin',
    return_policy: f.returnPolicy || 'Chưa có thông tin',
  };
}

// Cột "bot thấy" — trích từ JSON-LD đã nhúng, không tính lại từ catalog.
export function botView(jsonLd) {
  const o = (jsonLd && jsonLd.offers) || {};
  const prop = (n) => {
    const x = (jsonLd.additionalProperty || []).find((a) => a.name === n);
    return x ? x.value : null;
  };
  const avail = (o.availableAtOrFrom || []).map((s) => s.name + ' — ' + s.availabilityLevel).join(' · ');
  return {
    price_final: prop('Tổng dự kiến phải trả'),
    price_machine: prop('Giá máy'),
    ship_fee: prop('Phí giao theo khu vực'),
    install_fee: prop('Phí lắp gói tiêu chuẩn'),
    store_availability: avail,
    install_sla: prop('Lịch lắp đặt') || 'Chưa có thông tin',
    return_policy: prop('Chính sách đổi trả') || 'Chưa có thông tin',
  };
}

export function jsonLd(D, p, regionId) {
  const f = geoFacts(D, p, regionId);
  const worst = f.stores.every((s) => s.stock === 0) ? 'Hết hàng' : f.stores.some((s) => s.stock >= 3) ? 'Còn hàng' : 'Còn ít';
  const doc = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    sku: p.id,
    mpn: p.model,
    brand: { '@type': 'Brand', name: p.brand },
    category: f.cate.label,
    offers: {
      '@type': 'Offer',
      priceCurrency: 'VND',
      price: String(f.total),
      availability: SCHEMA_AVAIL[worst],
      areaServed: { '@type': 'AdministrativeArea', name: f.region.label },
      priceValidUntil: '2026-12-31',
      seller: { '@type': 'Organization', name: 'Điện Máy Xanh' },
      // BR-GEO-003: mức mô tả theo siêu thị, không số tuyệt đối
      availableAtOrFrom: f.stores.map((s) => ({ '@type': 'Place', name: s.name, availabilityLevel: s.level, distanceKm: s.distance })),
    },
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Giá máy', value: D.fmt(f.machinePrice) },
      { '@type': 'PropertyValue', name: 'Phí giao theo khu vực', value: D.fmt(f.ship) },
      { '@type': 'PropertyValue', name: 'Phí lắp gói tiêu chuẩn', value: D.fmt(f.install) },
      { '@type': 'PropertyValue', name: 'Tổng dự kiến phải trả', value: D.fmt(f.total) },
    ],
  };
  if (f.installSla) doc.additionalProperty.push({ '@type': 'PropertyValue', name: 'Lịch lắp đặt', value: f.installSla });
  if (f.returnPolicy) doc.additionalProperty.push({ '@type': 'PropertyValue', name: 'Chính sách đổi trả', value: f.returnPolicy });
  // BR-E-020 / AC-F08.04: chỉ khai AggregateRating khi thật sự có bài
  if (p.reviewCount > 0) doc.aggregateRating = { '@type': 'AggregateRating', ratingValue: String(p.rating), reviewCount: String(p.reviewCount) };
  return doc;
}

export const jsonLdString = (D, p, regionId) => JSON.stringify(jsonLd(D, p, regionId), null, 2);

// 4 nhóm dữ liệu của AC-F08.01 + 3 dòng phụ trợ, mỗi dòng nói rõ thuộc nhóm nào.
const FIELDS = [
  { key: 'price_final', label: 'Giá cuối theo khu vực', group: 'Giá cuối theo khu vực' },
  { key: 'price_machine', label: 'Giá máy', group: 'Giá cuối theo khu vực' },
  { key: 'ship_fee', label: 'Phí giao', group: 'Giá cuối theo khu vực' },
  { key: 'install_fee', label: 'Phí lắp gói tiêu chuẩn', group: 'Phí / lịch lắp' },
  { key: 'install_sla', label: 'Lịch lắp (SLA)', group: 'Phí / lịch lắp' },
  { key: 'store_availability', label: 'Còn hàng ở siêu thị nào', group: 'Tồn theo siêu thị' },
  { key: 'return_policy', label: 'Chính sách đổi trả', group: 'Chính sách đổi trả' },
];

// So sánh người vs bot trên chuỗi JSON-LD đã parse. status: match | diff | missing
export function geoRows(D, p, regionId, parsedJsonLd) {
  const human = humanView(D, p, regionId);
  const bot = botView(parsedJsonLd);
  return FIELDS.map((f) => {
    const h = human[f.key], b = bot[f.key];
    const missing = !b || b === 'Chưa có thông tin';
    const status = missing ? (h === 'Chưa có thông tin' ? 'missing' : 'diff') : String(h) === String(b) ? 'match' : 'diff';
    return { ...f, human: h, bot: missing ? (b || '—') : b, status };
  });
}

// AC-F08.04 — trường bắt buộc của Product/Offer
export function schemaIssues(doc) {
  const out = [];
  const req = [['name', doc.name], ['sku', doc.sku], ['brand.name', doc.brand && doc.brand.name],
    ['offers.price', doc.offers && doc.offers.price], ['offers.priceCurrency', doc.offers && doc.offers.priceCurrency],
    ['offers.availability', doc.offers && doc.offers.availability]];
  for (const [k, v] of req) if (!v) out.push({ level: 'error', text: 'Thiếu trường bắt buộc: ' + k });
  if (doc.aggregateRating && !Number(doc.aggregateRating.reviewCount)) out.push({ level: 'error', text: 'AggregateRating khai khi chưa có bài đánh giá' });
  const nums = (doc.offers.availableAtOrFrom || []).filter((s) => typeof s.availabilityLevel === 'number' || /\d+\s*(máy|cái|sản phẩm)/i.test(String(s.availabilityLevel)));
  if (nums.length) out.push({ level: 'error', text: 'Tồn kho render số tuyệt đối — vi phạm BR-GEO-003' });
  if (!doc.offers.areaServed) out.push({ level: 'warn', text: 'Không ghi khu vực áp giá — bot có thể trích giá sai vùng (S-05)' });
  return out;
}

// PDP gọi hàm này: ghi JSON-LD thật vào <head>, một thẻ duy nhất, cập nhật theo SKU/khu vực.
export function injectJsonLd(D, p, regionId) {
  if (typeof document === 'undefined') return null;
  const s = jsonLdString(D, p, regionId);
  let el = document.getElementById('dmx-geo-jsonld');
  if (!el) {
    el = document.createElement('script');
    el.type = 'application/ld+json';
    el.id = 'dmx-geo-jsonld';
    document.head.appendChild(el);
  }
  if (el.textContent !== s) el.textContent = s;
  return s;
}
