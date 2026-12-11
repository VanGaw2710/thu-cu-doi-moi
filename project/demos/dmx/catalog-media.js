// Phần nặng của trang chi tiết — gallery, khuyến mãi, ưu đãi thanh toán, trả chậm, cam kết, thông số đầy đủ.
// Nguồn: staging.dienmayxanh.com 02/10/2026 (data/detail/NN-slug.json, nối bằng id). Nạp song song theo ngành rồi gắn vào SP.
import { MLN_LIVE, ICT_LIVE, ICT_STG, CATE_MAP } from './catalog-data.js';
const DIR = new URL('./data/', import.meta.url);
const dataUrl = (f) => (typeof window !== 'undefined' && window.dmxData ? window.dmxData(f) : new URL(f, DIR)); // ?v= khi /proto gắn phiên bản
const PAD = (n) => String(n).padStart(2, '0');
let OFFERS = null;

function patch(p, d) {
  if (!d) return;
  if (d.g && d.g.length) p.gallery = d.g;
  p.gallerySource = d.gs || 'staging';
  p.highlights = d.hl || [];
  p.url = d.u || '';
  p.brandLogo = d.bl || null;
  p.specList = (d.sp || []).map(([label, value]) => ({ label, value }));
  for (const [label, value] of d.sp || []) if (p.specs[label] == null && value) p.specs[label] = value; // đủ bảng thông số cho PDP/So sánh
  p.specImages = d.si || [];
  const pr = d.pr;
  p.promoTitle = pr ? pr.title || '' : '';
  p.promoValidText = pr ? pr.valid_until_text || '' : '';
  // 2026-11-05: KM thật hiện ở PDP 3 ngành mở rộng — staging ghi tiền "1,500,000đ" (phẩy ngăn nghìn) → "1.500.000đ"; bỏ đuôi link "Xem chi tiết (tại đây)"
  const promoText = (t) => String(t || '').replace(/\d{1,3}(?:,\d{3})+(?=\s*đ)/g, (m) => m.replace(/,/g, '.')).replace(/\s*\(?Xem chi tiết[^)]*\)?\.?\s*$/i, '').trim();
  p.promoItems = pr && pr.items ? pr.items.map((i) => ({ text: promoText(i.text), group: i.group, kind: i.kind, onlineOnly: !!i.online_only, value: i.value })) : [];
  // 3 ngành mở rộng (2026-11-05): ưu đãi thanh toán mới chưa có trong payment-offers.json → điều kiện lấy từ o.condition (THẬT, staging)
  p.paymentOffers = (d.po || []).map((o) => ({ ...o, terms: OFFERS && OFFERS[o.id] ? OFFERS[o.id] : o.condition ? { condition: o.condition } : null }));
  p.installment = d.in || null;
  p.commitments = d.cm || [];
  p.warranty = (d.cm || []).find((x) => /bảo hành/i.test(x)) || '';
  p.deal = d.dl || null;
  p.regularPrice = d.rg || null;
}

// 2026-12-11 (tăng tốc PDP): `first` = ngành đang mở (PDP) — nạp ngành đó TRƯỚC, xong mới nạp các ngành còn lại
// (trước: 28 file ~7MB tải cùng lúc, PDP chờ file chậm nhất mới có gallery / khuyến mãi). Không có `first` → như cũ, tải song song hết.
export function attach(products, onUpdate, first) {
  const byCate = {};
  for (const p of products) (byCate[p.cate] = byCate[p.cate] || []).push(p);
  const offers = fetch(dataUrl('payment-offers.json')).then((r) => r.text()).then((t) => JSON.parse(t.replace(/₫/g, 'đ'))) // Rule DS 2026-10-30: không hiện ₫
    .then((j) => { OFFERS = Object.fromEntries(j.offers.map((o) => [o.id, { condition: o.condition, bank: o.bank, cards: o.cards, gateway: o.gateway, validTo: o.valid_to, terms: o.terms }])); })
    .catch(() => {});
  const ICT = new Set(ICT_LIVE.cates.map((c) => c.slug));
  // 2026-11-24 (tăng tốc): file detail từng ngành tải SONG SONG với payment-offers (trước: chờ offers xong mới bắt đầu) — chỉ bước gắn vào SP chờ offers
  // 2026-11-25: ngành TGDĐ (?brand=tgdd, src 'tgdd') — chi tiết THẬT ở data/tgdd-detail/<slug>.json (scripts/tgdd-to-catalog.py)
  const tgdd = (cate, ps) => Promise.all([fetch(dataUrl('tgdd-detail/' + cate + '.json')).then((r) => r.text()).then((t) => JSON.parse(t.replace(/₫/g, 'đ'))), offers])
    .then(([j]) => { for (const p of ps) patch(p, j.products[p.id]); if (onUpdate) onUpdate(cate); })
    // QC 2026-12-07 (đợt 9 #16): iPhone — bài "Mô tả" THẬT (ảnh + đoạn chữ, crawl thegioididong.com 07/12) → p.desc, PDP mở tab Mô tả mặc định
    .then(() => cate === 'dien-thoai' && ps.some((p) => /iphone/i.test(p.name || '')) && fetch(dataUrl('tgdd-desc-iphone.json')).then((r) => r.json())
      .then((j) => { for (const p of ps) { const x = j.products[p.id]; if (x && x.blocks.length) p.desc = x.blocks; } if (onUpdate) onUpdate(cate); }))
    .catch((e) => console.error('catalog-media', cate, e));
  const load = ([cate, ps]) => (CATE_MAP[cate] || {}).src === 'tgdd' ? tgdd(cate, ps) : ICT.has(cate)
    // QC 2026-11-05: ngành ICT không có file detail/NN — chi tiết nằm sẵn trong data/ict-live.json
    // 2026-11-05: SP trùng mã staging → khuyến mãi / ưu đãi thanh toán / cam kết (+ gallery khi TGDĐ ≤ 1 ảnh) THẬT staging đè lên (data/ict-staging.json)
    ? offers.then(() => { for (const p of ps) patch(p, ICT_LIVE.detail[p.id] && { ...ICT_LIVE.detail[p.id], ...(ICT_STG.detail[p.id] || {}) }); if (onUpdate) onUpdate(cate); })
    : Promise.all([fetch(dataUrl('detail/' + PAD(ps[0].cateNo) + '-' + cate + '.json'))
      .then((r) => r.text()).then((t) => JSON.parse(t.replace(/₫/g, 'đ'))), offers]) // Rule DS 2026-10-30: không hiện ₫
    .then(([j]) => { if (cate === 'may-loc-nuoc') Object.assign(j.products, MLN_LIVE.detail); for (const p of ps) patch(p, j.products[p.id]); if (onUpdate) onUpdate(cate); }) // QC 2026-11-05: chi tiết 48 SP crawl live đè bản staging
    .catch((e) => console.error('catalog-media', cate, e));
  const all = Object.entries(byCate);
  const head = first && byCate[first] ? all.filter(([c]) => c === first) : [];
  if (!head.length) return Promise.all(all.map(load));
  // Ngành còn lại chờ thêm 1,5s: để các khối PDP (buybox, thẻ SP, dữ liệu phụ) tải trước — trình duyệt chỉ mở ~6 kết nối / máy chủ,
  // 27 file chi tiết chen vào cùng lúc thì buybox bị xếp hàng sau chúng (đo local: giá + khuyến mãi hiện ở 3,4s)
  const rest = () => new Promise((r) => setTimeout(r, 1500)).then(() => Promise.all(all.filter(([c]) => c !== first).map(load)));
  return Promise.all(head.map(load)).then(rest);
}
