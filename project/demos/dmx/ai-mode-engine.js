// Mô phỏng Orchestrator (RnD) cho prototype AI Mode & AI Panel — BRD v0.2.
// Chỉ đọc dữ liệu và chọn card; mọi thao tác ghi (giỏ, đơn) do UI gọi khi khách bấm (BR-GEN-17).
// Phần chữ của AI không bao giờ chứa số tiền (BR-GEN-06, OQ-12).

export const CATE_WORDS = [
  ['tivi', /\b(tivi|tv|smart tv|man hinh tivi)\b/],
  ['may-lanh', /(may lanh|dieu hoa|may dieu hoa)/],
  ['tu-lanh', /(tu lanh)/],
  ['may-giat', /(may giat)/],
  ['may-loc-nuoc', /(loc nuoc)/],
  ['camera', /\bcamera\b/],
  ['den-nang-luong', /(den nang luong|den nlmt|den mat troi)/],
];
export const CATE_CHIPS = ['Tìm tivi', 'Tìm máy lạnh', 'Tìm tủ lạnh', 'Tìm máy giặt', 'Tìm máy lọc nước'];
export const BUDGET_CHIPS = {
  tivi: ['Dưới 10 triệu', '10 - 20 triệu', 'Trên 20 triệu', 'Chưa rõ'],
  'may-lanh': ['Dưới 8 triệu', '8 - 12 triệu', 'Trên 12 triệu', 'Chưa rõ'],
  default: ['Dưới 8 triệu', '8 - 15 triệu', 'Trên 15 triệu', 'Chưa rõ'],
};
export const ADDONS = {
  tivi: { name: 'Khung treo tường xoay 32-75 inch', price: 590000 },
  'may-lanh': { name: 'Ống đồng nối dài thêm 3m', price: 450000 },
  'tu-lanh': { name: 'Ổn áp LiOA 1 kVA', price: 790000 },
  'may-giat': { name: 'Chân kê máy giặt đa năng', price: 290000 },
  'may-loc-nuoc': { name: 'Bộ lõi lọc thay thế 1 năm', price: 690000 },
};
export const MEANING = {
  panel: 'QLED, QNED, OLED cho màu rực và đen sâu hơn LED thường',
  refresh: '120Hz trở lên xem bóng đá, chơi game mượt, không bóng ma',
  resolution: '4K nét hơn rõ khi ngồi gần hoặc màn từ 55 inch',
  os: 'Hệ điều hành quyết định kho ứng dụng và giọng nói tiếng Việt',
  hdr: 'HDR giúp cảnh sáng tối rõ chi tiết hơn khi xem phim',
  speaker: 'Công suất loa cao thì đỡ phải mua loa thanh',
  hp: 'Công suất phải khớp diện tích phòng, thiếu thì lâu mát',
  area: 'Diện tích phòng máy làm lạnh hiệu quả',
  inverter: 'Inverter chạy êm, tiết kiệm điện khi bật lâu',
  year: 'Mẫu mới hơn thường có bộ xử lý và tính năng mới',
};
export const fmt = (n) => (n < 0 ? '-' : '') + Math.abs(Math.round(n)).toLocaleString('vi-VN') + 'đ';
export const trieuTxt = (n) => (n / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' triệu';

export function vouchersFor(p) {
  const out = [];
  if (p.price >= 15e6) out.push({ code: 'DMX500K', label: 'Giảm 500.000đ', amount: 500000 });
  if (['may-lanh', 'tu-lanh', 'may-giat'].includes(p.cate)) out.push({ code: 'DIENLANH200', label: 'Giảm 200.000đ điện lạnh', amount: 200000 });
  out.push({ code: 'DMX100K', label: 'Giảm 100.000đ', amount: 100000 });
  return out.slice(0, 2);
}
export const promoAmount = (p) => (p.promos && p.promos.length ? Math.round((p.price * 0.03) / 10000) * 10000 : 0);

function parseBudget(n) {
  let m = n.match(/(\d+)\s*-\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { min: +m[1] * 1e6, max: +m[2] * 1e6 };
  m = n.match(/(duoi|toi da|khong qua|len)\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { max: +m[2] * 1e6 };
  m = n.match(/(tren|tu)\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { min: +m[2] * 1e6 };
  m = n.match(/(\d+)\s*(trieu|tr)\b/);
  if (m) return { max: +m[1] * 1e6 };
  return null;
}
function critLabels(D, c) {
  const out = [];
  if (c.cate) out.push({ key: 'cate', label: D.CATE_MAP[c.cate].label });
  if (c.size) out.push({ key: 'size', label: c.size });
  if (c.min && c.max) out.push({ key: 'budget', label: trieuTxt(c.min) + ' - ' + trieuTxt(c.max) });
  else if (c.max) out.push({ key: 'budget', label: 'Dưới ' + trieuTxt(c.max) });
  else if (c.min) out.push({ key: 'budget', label: 'Trên ' + trieuTxt(c.min) });
  return out;
}
export function search(D, c, exclude = []) {
  let list = D.CATE_MAP[c.cate].products.filter((p) => p.variants[0].inStock !== false);
  if (c.max) list = list.filter((p) => p.price <= c.max);
  if (c.min) list = list.filter((p) => p.price >= c.min);
  if (c.size && c.cate === 'tivi') list = list.filter((p) => (p.variantLabel || '').startsWith(c.size));
  if (c.size && c.cate === 'may-lanh') list = list.filter((p) => (p.specs.hp || '').replace(',', '.') === c.size.replace(',', '.'));
  return list.filter((p) => !exclude.includes(p.id)).sort((a, b) => b.sold - a.sold);
}
export function compareRows(D, ids) {
  const ps = ids.map((id) => D.findProduct(id)).filter(Boolean);
  const cate = D.CATE_MAP[ps[0].cate];
  const specs = cate.specGroups.flatMap((g) => g.specs);
  const diff = specs.filter((s) => new Set(ps.map((p) => String(p.specs[s.key] ?? '—'))).size > 1);
  const pri = diff.sort((a, b) => (MEANING[b.key] ? 1 : 0) - (MEANING[a.key] ? 1 : 0));
  return { ps, rows: pri, all: specs };
}

// Kế hoạch cho 1 lượt: stages = nhãn trạng thái thật (bảng 8.7), text ≤ 3 câu, tối đa 1 card chính + 1 nhóm chip (BR-GEN-02)
export function plan(D, raw, ctx0, env) {
  const n = D.norm(raw);
  const ctx = { shown: [], fails: 0, ...ctx0 };
  let crit = { ...(ctx.crit || {}) };
  const S1 = 'Đang đọc nhu cầu của mình…';
  const S2 = 'Đang lọc sản phẩm còn hàng tại ' + env.region + '…';
  const S3 = 'Đang lấy giá theo khu vực…';
  const out = (o) => ({ stages: [S1], chips: [], cards: [], text: '', ...o, ctx: { ...ctx, crit, ...(o.ctx || {}) } });
  const P = (id) => D.findProduct(id);

  if (/nhan vien|tu van vien|nguoi that|tong dai/.test(n))
    return out({ text: 'Em kết nối mình với tư vấn viên ngay nhé.', cards: [{ kind: 'escalate' }], ctx: { fails: 0 } });
  if (/don hang|tra don|bao hanh|doi tra|huy don/.test(n))
    return out({ text: 'Việc này em chưa xử lý được trong trò chuyện. Mình xem ở trang bên dưới, hoặc gặp tư vấn viên để được hỗ trợ ngay.', cards: [{ kind: 'links', links: ['Lịch sử mua hàng', 'Tra cứu bảo hành', 'Chính sách đổi trả'] }, { kind: 'escalate' }] });
  if (/thoi tiet|ti so|chinh tri|chung khoan|lam tho|xo so/.test(n))
    return out({ text: 'Chuyện này em không rành. Em giỏi nhất là tư vấn điện máy, mình đang cần tìm sản phẩm nào của ' + window.dmxBrand.name + ' ạ?', chips: CATE_CHIPS });

  const named = (prefix) => { const name = raw.split(':').slice(1).join(':').trim(); return D.ALL_PRODUCTS.find((x) => x.name === name); };
  if (/^(xem lai|chon mau)/.test(n)) {
    const p = named();
    if (p) return out({ stages: [S1, S3], text: n.startsWith('chon') ? 'Mình chọn mẫu này nhé. Bấm Mua ngay để xem tổng tiền phải trả, hoặc thêm vào giỏ để cân nhắc tiếp.' : 'Đây là mẫu mình đã xem. Mình muốn em so với mẫu tương tự hay xem gói lắp đặt?', cards: [{ kind: 'products', ids: [p.id] }], chips: n.startsWith('chon') ? [] : ['So sánh với mẫu tương tự', 'Gói lắp đặt nào phù hợp?'], ctx: { focus: p.id, lastIds: [p.id], crit: { cate: p.cate } } });
  }
  // So sánh sản phẩm đã xem → AI tự lấy 3 mẫu cùng ngành xem gần nhất và so luôn, không hỏi lại (PM 25/09)
  if (/so sanh.*da xem/.test(n)) {
    const seen = env.viewed.map(P).filter(Boolean);
    const hp = env.hostProduct, cate = (hp && seen.some((p) => p.cate === hp.cate) ? hp.cate : null) || (seen[0] && seen[0].cate);
    let ids = seen.filter((p) => p.cate === cate).slice(0, 3).map((p) => p.id);
    if (ids.length < 3 && cate) {
      const base = P(ids[0]);
      ids = ids.concat(D.CATE_MAP[cate].products.filter((p) => !ids.includes(p.id)).sort((x, y) => Math.abs(x.price - base.price) - Math.abs(y.price - base.price)).slice(0, 3 - ids.length).map((p) => p.id));
    }
    if (ids.length >= 2) {
      const fromSeen = seen.filter((p) => p.cate === cate).length;
      return out({ stages: [S1, 'Đang lấy ' + ids.length + ' mẫu ' + (D.CATE_MAP[cate].label || '').toLowerCase() + ' mình xem gần nhất…', 'Đang đối chiếu thông số…'],
        text: (fromSeen >= 3 ? 'Em so 3 mẫu ' : 'Em so ' + fromSeen + ' mẫu mình đã xem, thêm ' + (ids.length - fromSeen) + ' mẫu cùng tầm giá cho đủ 3. ') + (fromSeen >= 3 ? D.CATE_MAP[cate].label.toLowerCase() + ' mình xem gần nhất. ' : '') + 'Em chỉ giữ những điểm khác nhau đáng chú ý, kèm ý nghĩa khi dùng hằng ngày.',
        cards: [{ kind: 'compare', ids }], chips: ['Mẫu nào hợp phòng mình nhất?', 'Chọn lại mẫu khác'], ctx: { lastIds: ids, crit: { cate } } });
    }
  }
  if (/so sanh/.test(n)) {
    let ids = ctx.lastIds || [];
    if (/tuong tu/.test(n) && ctx.focus) {
      const f = P(ctx.focus);
      const sim = D.CATE_MAP[f.cate].products.filter((p) => p.id !== f.id).sort((a, b) => Math.abs(a.price - f.price) - Math.abs(b.price - f.price)).slice(0, 2);
      ids = [f.id, ...sim.map((p) => p.id)];
    }
    if (ids.length >= 2) return out({ stages: [S1, 'Đang đối chiếu thông số…'], text: 'Em chỉ giữ những điểm khác nhau đáng chú ý, kèm ý nghĩa khi dùng hằng ngày.', cards: [{ kind: 'compare', ids: ids.slice(0, 3), household: !!ctx.household }], chips: ['Xem thêm lựa chọn', 'Gặp tư vấn viên'], ctx: { lastIds: ids.slice(0, 3) } });
    return out({ text: 'Mình cho em biết 2 - 3 mẫu muốn so nhé, hoặc tìm theo nhu cầu trước.', chips: CATE_CHIPS });
  }
  const host = env.hostProduct;
  if (/tom tat|san pham nay|tivi nay|mau nay/.test(n) && host)
    return out({ stages: [S1, 'Đang đọc thông số sản phẩm…', S3], text: 'Mẫu này màn ' + host.specs.panel + ' ' + host.specs.resolution + ', chạy ' + host.specs.os + ', hợp phòng khách ngồi cách 2,5 - 3m. Điểm mạnh là màu rực và kho ứng dụng tiếng Việt đầy đủ; tần số quét ' + host.specs.refresh + ' nên chơi game nhanh sẽ không mượt bằng mẫu 120Hz.', cards: [{ kind: 'products', ids: [host.id] }], chips: ['So sánh với mẫu tương tự', 'Gói lắp đặt nào phù hợp?', 'Hợp phòng 20m² không?'], ctx: { focus: host.id, lastIds: [host.id], crit: { cate: host.cate } } });
  if (/goi lap|lap dat|goi dich vu|treo tuong|tren ke|chua biet/.test(n)) {
    const f = P(ctx.focus || (host && host.id)) || null;
    if (f) return out({ text: f.cate === 'tivi' ? 'Nếu treo tường, mình chọn Gói treo tường: có khung và đi dây gọn. Để trên kệ thì Gói tiêu chuẩn là đủ. Bấm Mua ngay để xem phí từng gói trước khi đặt.' : 'Gói tiêu chuẩn đã gồm giao và lắp cơ bản. Gói An tâm thêm bảo hiểm cho máy. Bấm Mua ngay để xem phí từng gói.', cards: [{ kind: 'products', ids: [f.id] }], ctx: { focus: f.id } });
  }
  if (/(them|cho).*(vao )?gio/.test(n) && ctx.focus)
    return out({ text: 'Mình bấm "Thêm vào giỏ" trên thẻ để em thêm đúng cấu hình nhé.', cards: [{ kind: 'products', ids: [ctx.focus] }] });
  // Trả lời chip diện tích (sau câu hỏi "Phòng mình rộng khoảng bao nhiêu m²?") → kết luận thẳng cho mẫu đang xem
  const mA = n.match(/(duoi|tren)?\s*(\d+)\s*(?:[-–]\s*(\d+)\s*)?m(?:2|²)/);
  if (mA && host && (host.cate === 'may-lanh' || host.cate === 'tivi')) {
    const lo = +mA[2], hi = mA[3] ? +mA[3] : lo, a = mA[1] === 'duoi' ? lo - 1 : mA[1] === 'tren' ? lo + 1 : Math.round((lo + hi) / 2);
    const areaTxt = mA[1] === 'duoi' ? 'dưới ' + lo + 'm²' : mA[1] === 'tren' ? 'trên ' + lo + 'm²' : mA[3] ? lo + ' – ' + hi + 'm²' : lo + 'm²';
    if (host.cate === 'may-lanh') {
      const need = a < 15 ? '1 HP' : a <= 20 ? '1,5 HP' : a <= 30 ? '2 HP' : '2,5 HP', has = (host.specs.hp || '').replace('.', ',');
      const ok = has === need;
      return out({ text: ok ? 'Hợp ạ. Phòng ' + areaTxt + ' cần máy ' + need + ', đúng công suất của ' + host.name + '. Máy chạy êm, không phải gồng nên tiền điện ổn.'
        : 'Chưa hợp lắm ạ. Phòng ' + areaTxt + ' cần máy ' + need + ', còn mẫu này ' + has + (parseFloat(has.replace(',', '.')) < parseFloat(need.replace(',', '.')) ? ' — sẽ chạy liên tục mà vẫn không đủ lạnh.' : ' — dư công suất, tốn tiền hơn mức cần.'),
        chips: ok ? ['Gói lắp đặt nào phù hợp?', 'Tóm tắt sản phẩm này'] : ['Máy lạnh ' + need, 'So sánh với mẫu tương tự'] });
    }
    const need = a < 15 ? '43' : a <= 25 ? '55' : a <= 35 ? '65' : '75', has = parseInt(host.variantLabel || '', 10);
    return out({ text: 'Phòng ' + areaTxt + ' xem vừa mắt nhất là tivi khoảng ' + need + ' inch. ' + (has ? (String(has) === need ? 'Bản ' + has + ' inch mình đang xem là đúng cỡ.' : 'Bản đang xem là ' + has + ' inch, mình cân nhắc bản ' + need + ' inch nhé.') : ''),
      chips: ['Tivi ' + need + ' inch', 'Gói lắp đặt nào phù hợp?'] });
  }
  if (/(phong|m2|m²|nha minh|gia dinh|\d+ nguoi)/.test(n) && (crit.cate === 'tivi' || (!crit.cate && host && host.cate === 'tivi')))
    return out({ text: 'Phòng khoảng 20m², ngồi cách 2,5 - 3m thì 65 inch là vừa mắt. 55 inch hợp phòng ngủ hoặc khi ngồi gần dưới 2,5m.', chips: ['Tivi 65 inch', 'Tivi 55 inch', 'Giữ mẫu đang xem'], ctx: { household: true, crit: { cate: 'tivi', ...crit } } });

  // Nới tiêu chí từ NoResultRefineCard
  if (/^bo tieu chi/.test(n)) {
    if (/inch|hp/.test(n)) delete crit.size; else if (/trieu|ngan sach/.test(n)) { delete crit.min; delete crit.max; crit.budget = 'any'; } else if (!/tivi|may|tu|camera|den/.test(n)) {}
  }
  if (/gan nhat/.test(n)) { delete crit.size; delete crit.min; delete crit.max; crit.budget = 'any'; }

  let cate = null;
  for (const [slug, re] of CATE_WORDS) if (re.test(n)) { cate = slug; break; }
  if (cate && cate !== crit.cate) { crit = { cate }; ctx.shown = []; ctx.askedBudget = false; ctx.askedSize = false; }
  const b = parseBudget(n.replace(/lên/g, 'len'));
  if (b) { delete crit.min; delete crit.max; Object.assign(crit, b); }
  let m = n.match(/(\d{2})\s*inch/); if (m && (crit.cate || 'tivi') === 'tivi') { crit.cate = crit.cate || 'tivi'; crit.size = m[1] + ' inch'; }
  m = n.match(/\b(1|1[.,]5|2|2[.,]5)\s*hp\b/); if (m) { crit.cate = crit.cate || 'may-lanh'; crit.size = m[1].replace('.', ',') + ' HP'; }
  if (/chua ro|khong quan trong|bao nhieu cung duoc|giu mau/.test(n)) crit.budget = 'any';
  const more = /xem them/.test(n);

  if (!crit.cate) {
    const fails = (ctx.fails || 0) + 1;
    if (fails >= 2) return out({ text: 'Em chưa hiểu đúng ý mình, em nhờ tư vấn viên hỗ trợ mình nhé.', cards: [{ kind: 'escalate' }], ctx: { fails: 0 } });
    return out({ text: 'Mình đang tìm sản phẩm nào ạ? Đây là vài nhóm khách hay hỏi.', chips: CATE_CHIPS, ctx: { fails } });
  }
  const cl = D.CATE_MAP[crit.cate];
  if (!crit.min && !crit.max && crit.budget !== 'any' && !ctx.askedBudget)
    return out({ text: 'Mình định chi khoảng bao nhiêu cho ' + cl.lower + ' ạ?', chips: [...(BUDGET_CHIPS[crit.cate] || BUDGET_CHIPS.default), 'Khác'], ctx: { askedBudget: true, fails: 0 } });

  // Kịch bản TV5: hỏi thêm khoảng cách ngồi để chốt cỡ màn trước khi gợi ý
  if (env.askSize && crit.cate === 'tivi' && !crit.size && !ctx.askedSize && !more)
    return out({ text: 'Mình thường ngồi cách tivi khoảng bao xa ạ? Em chọn cỡ màn vừa mắt theo khoảng cách đó.', chips: ['Dưới 2m · 43 inch', '2 - 3m · 55 inch', 'Trên 3m · 65 inch', 'Chưa rõ'], ctx: { askedSize: true, fails: 0 } });
  const exclude = more ? ctx.shown : [];
  const res = search(D, crit, exclude);
  if (!res.length) {
    const chips = [];
    if (crit.max) {
      const alt = search(D, { ...crit, max: null, min: null }).map((p) => p.price).filter((x) => x > crit.max).sort((a, b) => a - b)[0];
      if (alt) chips.push('Tăng ngân sách lên ' + Math.ceil(alt / 1e6) + ' triệu');
    }
    if (crit.size) chips.push('Bỏ tiêu chí ' + crit.size);
    chips.push('Để AI gợi ý gần nhất');
    return out({ stages: [S1, S2], text: more ? 'Em đã đưa hết các mẫu khớp tiêu chí. Mình thử nới một chút nhé.' : 'Chưa có mẫu nào khớp đủ các tiêu chí này tại ' + env.region + '. Mình thử nới một chút nhé.', cards: [{ kind: 'noresult', chips }], ctx: { fails: 0 } });
  }
  const pick = res.slice(0, 3);
  const ids = pick.map((p) => p.id);
  const labels = critLabels(D, crit);
  const r2 = pick[1] ? ' Mẫu thứ hai được chấm ' + pick[1].rating + '/5 từ ' + pick[1].reviewCount.toLocaleString('vi-VN') + ' đánh giá.' : '';
  const text = (more ? 'Thêm ' : 'Đây là ') + ids.length + ' mẫu ' + cl.lower + (crit.size ? ' ' + crit.size : '') + ' còn hàng tại ' + env.region + '. Mẫu đầu bán chạy nhất nhóm này.' + r2;
  const cards = [];
  if (labels.length >= 2 && !more) cards.push({ kind: 'filter', labels });
  cards.push({ kind: 'products', ids });
  return out({ stages: [S1, S2, S3], text, cards, chips: ['So sánh ' + (ids.length > 1 ? ids.length + ' mẫu' : 'với mẫu tương tự'), 'Xem thêm lựa chọn', 'Gặp tư vấn viên'].filter((c) => !(ids.length < 2 && c.startsWith('So sánh ' + ids.length))), ctx: { shown: [...(ctx.shown || []), ...ids], lastIds: ids, focus: ids[0], fails: 0 } });
}

// Câu mở đầu nudge — mô phỏng RnD sinh theo hành vi (BR-NDG-04); lỗi thì dùng câu tĩnh theo loại trang
export function nudgeText(trigger, host) {
  if (trigger === 'toggle') return 'Phân vân gói lắp đặt? Em chỉ mình gói nào hợp cách đặt tivi nhé';
  if (trigger === 'specs') return 'Thông số nhiều quá? Em tóm lại 3 điểm đáng quan tâm của mẫu này';
  if (trigger === 'views') return 'Đang cân nhắc vài mẫu cùng loại? Em so nhanh giúp mình nhé';
  if (trigger === 'dwell') return 'Tivi ' + (host ? host.variantLabel : '') + ' này có hợp phòng nhà mình không? Hỏi em nhé';
  return 'Cần tư vấn sản phẩm này? Hỏi ' + window.dmxBrand.assistant + ' nhé';
}
export function nudgeOpener(trigger, host) {
  if (trigger === 'toggle') return { text: 'Em thấy mình đang cân nhắc gói lắp đặt. Mình định treo tường hay để trên kệ ạ?', chips: ['Treo tường', 'Để trên kệ', 'Chưa biết'] };
  if (trigger === 'specs') return { text: 'Em tóm tắt nhanh mẫu này cho mình nhé, hay mình muốn so với mẫu cùng tầm giá?', chips: ['Tóm tắt sản phẩm này', 'So sánh với mẫu tương tự'] };
  if (trigger === 'views') return { text: 'Em thấy mình vừa xem vài mẫu cùng loại. Em so những điểm khác nhau đáng chú ý giúp mình nhé?', chips: ['So sánh các sản phẩm đã xem', 'Tư vấn theo nhu cầu nhà mình'] };
  // Khách đã bấm nudge "hợp phòng" → hỏi thẳng diện tích, chip là các mức m² (PM 25/09)
  if (trigger === 'dwell') {
    const ac = host && host.cate === 'may-lanh';
    return { text: 'Phòng mình rộng khoảng bao nhiêu m² ạ? Em đối chiếu ngay ' + (ac ? 'công suất' : 'kích thước') + ' ' + (host ? host.name : 'mẫu này') + ' có hợp không.',
      chips: ac ? ['Dưới 15m²', '15 – 20m²', '20 – 30m²', 'Trên 30m²'] : ['Dưới 15m²', '15 – 25m²', '25 – 35m²', 'Trên 35m²'] };
  }
  return { text: 'Chào mình, em là ' + window.dmxBrand.assistant + '. Mình đang xem ' + (host ? host.name : 'sản phẩm này') + ', em giúp mình kiểm tra có hợp phòng không nhé?', chips: ['Hợp phòng 20m² không?', 'Tóm tắt sản phẩm này', 'Gói lắp đặt nào phù hợp?'] };
}
