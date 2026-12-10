// F40 — Tự sửa đơn thay vì hủy. Dữ liệu giả lập, không gọi API đơn thật (AC-F40.08).
// Ma trận trạng thái × trường là GIẢ ĐỊNH chờ SOM chốt (P-02) — frontend chỉ render theo bảng này (BR-P-002).
export const FIELDS = [
  { k: 'slot', label: 'Giờ giao', icon: 'IconClockLine', money: false },
  { k: 'phone', label: 'SĐT người nhận', icon: 'IconPhoneLine', money: false },
  { k: 'name', label: 'Tên người nhận', icon: 'IconUserCircleLine', money: false },
  { k: 'address', label: 'Địa chỉ giao', icon: 'IconMarkerPin01Line', money: true },
  { k: 'note', label: 'Ghi chú giao/lắp', icon: 'IconEdit02Line', money: false },
];
export const SOM = {
  pending: ['slot', 'phone', 'name', 'address', 'note'],
  confirmed: ['slot', 'phone', 'name', 'address', 'note'],
  packing: ['slot', 'phone'],
  shipped: [], delivering: [], delivered: [], cancelled: [],
};
export const STATUS = {
  pending: { label: 'Chờ xác nhận', theme: 'warning', step: 0 },
  confirmed: { label: 'Đã xác nhận', theme: 'info', step: 1 },
  packing: { label: 'Đang soạn hàng', theme: 'warning', step: 2 },
  shipped: { label: 'Đã xuất kho', theme: 'neutral', step: 3 },
  delivering: { label: 'Đang giao', theme: 'info', step: 4 },
  delivered: { label: 'Đã giao', theme: 'positive', step: 4 },
  cancelled: { label: 'Đã hủy', theme: 'negative', step: -1 },
};
export const STEPS = ['Đặt hàng', 'Xác nhận', 'Soạn hàng', 'Xuất kho', 'Giao & lắp'];
export const LOCK_REASON = {
  packing: 'Kho đang soạn hàng theo thông tin cũ. Lúc này chỉ đổi được giờ giao và SĐT người nhận.',
};
export const CANCEL_REASONS = [
  { id: 'info', label: 'Muốn đổi địa chỉ, SĐT hoặc giờ giao' },
  { id: 'mind', label: 'Đổi ý, không mua nữa' },
  { id: 'price', label: 'Tìm được giá tốt hơn' },
  { id: 'dup', label: 'Đặt trùng đơn' },
  { id: 'other', label: 'Lý do khác' },
];
// Địa chỉ đã lưu trong tài khoản — mỗi địa chỉ mang kết quả tính lại phí/KM để demo đủ nhánh (P-03 chưa chốt)
export const ADDRESSES = [
  { id: 'a1', text: '12 Nguyễn Trãi, P. Bến Thành, Quận 1, TP. Hồ Chí Minh', area: 'TP. Hồ Chí Minh', fee: 0 },
  { id: 'a2', text: '45 Lê Văn Việt, P. Hiệp Phú, TP. Thủ Đức, TP. Hồ Chí Minh', area: 'TP. Hồ Chí Minh', fee: 0 },
  { id: 'a3', text: '88 Đại lộ Bình Dương, P. Phú Hòa, TP. Thủ Dầu Một, Bình Dương', area: 'Bình Dương', fee: 150000 },
  { id: 'a4', text: '23 Trần Phú, P. Lộc Thọ, TP. Nha Trang, Khánh Hòa', area: 'Khánh Hòa', fee: 350000, noGift: true },
];
export const WINDOWS = ['8:00 – 10:00', '10:00 – 12:00', '13:00 – 15:00', '15:00 – 17:00'];
const WIN_START = [8, 10, 13, 15];
const DAY = 864e5, HOUR = 36e5;
const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
export const slotAt = (day, w) => day + WIN_START[w] * HOUR;
const startOf = (s) => (s.at != null ? s.at : slotAt(s.day, s.w));
export const DOW = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
export const dd = (t) => { const d = new Date(t); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };
export const hm = (t) => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
export const slotLabel = (s) => s.at != null ? DOW[new Date(s.at).getDay()] + ', ' + dd(s.at) + ' · ' + hm(s.at) + ' – ' + hm(s.at + 2 * HOUR) : DOW[new Date(s.day).getDay()] + ', ' + dd(s.day) + ' · ' + WINDOWS[s.w];
export const fmt = (n) => (n || 0).toLocaleString('vi-VN') + 'đ';
export const maskPhone = (p) => (p || '').replace(/\s/g, '').replace(/^(\d{4})\d{3}(\d{3})$/, '$1 ••• $2');

const AC = { name: 'Máy lạnh Daikin Inverter 1.5 HP FTKB35YVMV', variant: '1.5 HP · Trắng', qty: 1, price: 11490000, img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/2002/364295/daikin-inverter-15-hp-ftkm35avmv-thumb-639109155997740750-600x600.jpg' };
const TV = { name: 'Smart Tivi Samsung 4K 55 inch UA55DU7000', variant: '55 inch', qty: 1, price: 10990000, img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1942/366151/smart-tivi-mini-led-samsung-ai-4k-55-inch-ua55m77ha-thumb-639138821966455841-600x600.jpg' };
const AC2 = { name: 'Máy lạnh Panasonic Inverter 1 HP CU/CS-PU9AKH-8', variant: '1 HP · Trắng', qty: 1, price: 9290000, img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/2002/362462/panasonic-inverter-1-hp-cu-cs-pu9ckh-8d-1-639095988057163884.jpg' };
const PIPE = { name: 'Ống đồng lắp đặt (3m)', variant: 'Mua kèm', qty: 1, price: 450000 };
// Đơn đã giao — cùng 3 thiết bị với Sổ bảo hành (F44)
const DAIKIN = { name: 'Máy lạnh Daikin Inverter 1.5 HP ATKB35YVMV', variant: '1.5 HP · Trắng', qty: 1, price: 11490000, img: 'https://cdn.tgdd.vn/2026/09/timerseo/322937.jpg' };
const SS55 = { name: 'Smart Tivi Neo QLED Samsung AI 4K 55 inch QA55QN80F', variant: '55 inch', qty: 1, price: 18990000, img: 'https://cdn.tgdd.vn/2026/09/timerseo/337187-600x600-2.jpg' };
const PANA = { name: 'Máy lạnh Panasonic Inverter 1.5 HP CU/CS-PU12AKH-8', variant: '1.5 HP · Trắng', qty: 1, price: 12290000, img: 'https://cdn.tgdd.vn/2026/09/timerseo/321383.jpg' };
const FRIDGE = { name: 'Tủ lạnh Samsung Inverter 322 lít RT32CG5044B1SV', variant: '322 lít · Đen', qty: 1, price: 9990000, img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1943/225858/samsung-rb27n4010bu-sv-thumb1-639100813645170345-300x300.jpg' };
const WASHER = { name: 'Máy giặt LG AI DD Inverter 10 kg FV1410S4M1', variant: '10 kg', qty: 1, price: 8490000, img: 'https://cdnv2.tgdd.vn/pim/cdn/images/202608/may-giat-lg-dd-inverter-9-kg-fb1209s5o-thumb172844.jpg' };
const GIFT = 'Tặng gói vệ sinh máy lạnh 1 năm (áp dụng TP.HCM, Bình Dương)';

// Mốc thời gian tính theo lúc tạo dữ liệu mẫu để luật khóa 4 giờ luôn đúng khi mở demo
export function seedOrders(now = Date.now()) {
  const today = dayStart(now), d1 = today + DAY, d2 = today + 2 * DAY;
  const soonAt = Math.ceil((now + 2 * HOUR) / (30 * 60000)) * 30 * 60000, soon = { day: dayStart(soonAt), w: 0, at: soonAt };
  const rec = { name: 'Nguyễn Minh Khang', phone: '0912345678' };
  const mk = (o) => ({ addressId: 'a1', note: '', edits: [], ship: 0, install: 0, recipient: { ...rec }, ...o,
    history: [{ at: o.placedAt, text: 'Đặt hàng thành công' }, ...(o.history || [])] });
  const past = (y, mo, d, h) => new Date(y, mo - 1, d, h || 9).getTime();
  const done = (code, at, items, service, promo, gift, w) => mk({ code, placedAt: at, status: 'delivered', statusAt: at + 3 * DAY, items, service, promo, gift: gift || '', slot: { day: dayStart(at + 3 * DAY), w: w || 1 },
    history: [{ at: at + HOUR, text: 'ĐMX đã xác nhận đơn' }, { at: at + DAY, text: 'Kho bắt đầu soạn hàng' }, { at: at + 2 * DAY, text: 'Hàng đã xuất kho' }, { at: at + 3 * DAY, text: 'Đã giao & lắp đặt xong' }] });
  return [
    mk({ code: 'DMX26092619', placedAt: now - 25 * 60000, status: 'pending', statusAt: now - 25 * 60000, items: [FRIDGE],
      service: 'Giao tận nơi · miễn phí', promo: 400000, gift: '', slot: { day: d2, w: 1 }, addressId: 'a2', note: '' }),
    mk({ code: 'DMX26092604', placedAt: now - 3 * HOUR, status: 'confirmed', statusAt: now - 2 * HOUR, items: [AC, PIPE],
      service: 'Lắp đặt tiêu chuẩn · miễn phí', promo: 800000, gift: GIFT, slot: { day: d1, w: 0 }, note: 'Gọi trước 30 phút, nhà hẻm xe tải nhỏ vào được',
      history: [{ at: now - 2 * HOUR, text: 'ĐMX đã xác nhận đơn' }] }),
    mk({ code: 'DMX26092588', placedAt: now - 20 * HOUR, status: 'packing', statusAt: now - 1 * HOUR, items: [TV],
      service: 'Giao & treo tường · miễn phí', promo: 500000, gift: '', slot: { day: d2, w: 2 }, addressId: 'a2',
      history: [{ at: now - 18 * HOUR, text: 'ĐMX đã xác nhận đơn' }, { at: now - 1 * HOUR, text: 'Kho bắt đầu soạn hàng' }] }),
    mk({ code: 'DMX26092517', placedAt: now - 30 * HOUR, status: 'shipped', statusAt: now - 50 * 60000, items: [AC2],
      service: 'Lắp đặt tiêu chuẩn · miễn phí', promo: 300000, gift: GIFT, slot: { ...soon },
      history: [{ at: now - 28 * HOUR, text: 'ĐMX đã xác nhận đơn' }, { at: now - 3 * HOUR, text: 'Kho bắt đầu soạn hàng' }, { at: now - 50 * 60000, text: 'Hàng đã xuất kho, đang chờ giao' }] }),
    mk({ code: 'DMX26092561', placedAt: now - 26 * HOUR, status: 'confirmed', statusAt: now - 25 * HOUR, items: [TV],
      service: 'Giao & đặt kệ · miễn phí', promo: 500000, gift: '', slot: { ...soon },
      history: [{ at: now - 25 * HOUR, text: 'ĐMX đã xác nhận đơn' }] }),
    mk({ code: 'DMX26092433', placedAt: now - 2 * DAY, status: 'delivering', statusAt: now - 40 * 60000, items: [WASHER],
      service: 'Giao & lắp đặt · miễn phí', promo: 600000, gift: '', slot: { ...soon },
      history: [{ at: now - 2 * DAY + HOUR, text: 'ĐMX đã xác nhận đơn' }, { at: now - 6 * HOUR, text: 'Kho bắt đầu soạn hàng' }, { at: now - 2 * HOUR, text: 'Hàng đã xuất kho' }, { at: now - 40 * 60000, text: 'Tài xế đang trên đường giao' }] }),
    mk({ code: 'DMX26091872', placedAt: now - 8 * DAY, status: 'cancelled', statusAt: now - 8 * DAY + 2 * HOUR, items: [TV],
      service: 'Giao & đặt kệ · miễn phí', promo: 500000, gift: '', slot: { day: dayStart(now - 6 * DAY), w: 2 },
      history: [{ at: now - 8 * DAY + 2 * HOUR, text: 'Bạn đã hủy đơn · tìm được giá tốt hơn' }] }),
    done('DMX26031158', past(2026, 3, 11), [DAIKIN, PIPE], 'Lắp đặt tiêu chuẩn · miễn phí', 800000, GIFT),
    done('DMX25102047', past(2025, 10, 17), [SS55], 'Giao & treo tường · miễn phí', 1000000, '', 2),
    done('DMX24050533', past(2024, 5, 5), [PANA], 'Lắp đặt tiêu chuẩn · miễn phí', 500000, GIFT, 0),
  ];
}
export const subtotal = (o) => o.items.reduce((s, i) => s + i.price * i.qty, 0);
export const total = (o) => subtotal(o) + (o.ship || 0) + (o.install || 0) - (o.promo || 0);
export const address = (id) => ADDRESSES.find((a) => a.id === id) || ADDRESSES[0];

// Thứ tự ưu tiên: đã hủy/xuất kho > hết lượt sửa > quá hạn trước giờ giao
export function eligibility(o, now, opt = {}) {
  const limit = opt.limit ?? 1, lockH = opt.lockHours ?? 4;
  const start = startOf(o.slot), deadline = start - lockH * HOUR, left = Math.max(0, limit - o.edits.length);
  const base = { open: SOM[o.status] || [], deadline, left, limit, lockH };
  if (o.status === 'cancelled') return { ...base, can: false, kind: 'cancelled', open: [] };
  if (o.status === 'shipped') return { ...base, can: false, kind: 'shipped', open: [] };
  if (o.status === 'delivering' || o.status === 'delivered') return { ...base, can: false, kind: o.status, open: [] };
  if (!left) return { ...base, can: false, kind: 'limit', open: [] };
  if (now >= deadline) return { ...base, can: false, kind: 'time', open: [] };
  return { ...base, can: base.open.length > 0, kind: null };
}
// Tính lại khi đổi địa chỉ (BR-P-004): chỉ tăng — giảm không xảy ra vì phí giao/lắp nội thành miễn phí
export function recalc(o, draft) {
  const from = address(o.addressId), to = address(draft.addressId);
  if (from.id === to.id) return { delta: 0, promoLost: null, ship: o.ship };
  if (to.noGift && o.gift) return { delta: 0, promoLost: { gift: o.gift, area: to.area }, ship: o.ship };
  const ship = Math.max(o.ship || 0, to.fee);
  return { delta: ship - (o.ship || 0), promoLost: null, ship };
}
export function diff(o, d) {
  const out = [];
  if (d.slot.day !== o.slot.day || d.slot.w !== o.slot.w || (d.slot.at ?? null) !== (o.slot.at ?? null)) out.push({ k: 'slot', label: 'Giờ giao', from: slotLabel(o.slot), to: slotLabel(d.slot) });
  if (d.phone !== o.recipient.phone) out.push({ k: 'phone', label: 'SĐT người nhận', from: o.recipient.phone, to: d.phone });
  if (d.name.trim() !== o.recipient.name) out.push({ k: 'name', label: 'Tên người nhận', from: o.recipient.name, to: d.name.trim() });
  if (d.addressId !== o.addressId) out.push({ k: 'address', label: 'Địa chỉ giao', from: address(o.addressId).text, to: address(d.addressId).text });
  if (d.note.trim() !== (o.note || '').trim()) out.push({ k: 'note', label: 'Ghi chú giao/lắp', from: o.note || '—', to: d.note.trim() || '—' });
  return out;
}
export function slotChoices(now, lockH = 4) {
  const today = dayStart(now), out = [];
  for (let i = 0; i < 4; i++) { const day = today + i * DAY;
    const wins = WINDOWS.map((label, w) => ({ w, label, ok: slotAt(day, w) - lockH * HOUR > now })).filter((x) => x.ok);
    if (wins.length) out.push({ day, label: (i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : DOW[new Date(day).getDay()]) + ' ' + dd(day), wins }); }
  return out.slice(0, 3);
}
const KEY = 'dmx-orders-f40-v3';
// Dữ liệu mẫu cũ hơn 12 giờ thì dựng lại để mốc giờ giao/khóa sửa còn đúng
export function loadOrders() { try { const v = JSON.parse(localStorage.getItem(KEY)); if (v && Array.isArray(v.list) && v.list.length && Date.now() - v.at < 12 * HOUR) return v.list; } catch (e) {} return resetOrders(); }
export function saveOrders(list, at) { try { const cur = JSON.parse(localStorage.getItem(KEY) || 'null'); localStorage.setItem(KEY, JSON.stringify({ at: at || (cur && cur.at) || Date.now(), list })); } catch (e) {} }
export function resetOrders() { const s = seedOrders(); saveOrders(s, Date.now()); return s; }
export function track(event, params) { try { (window.dataLayer = window.dataLayer || []).push({ event, ...params }); } catch (e) {} }
