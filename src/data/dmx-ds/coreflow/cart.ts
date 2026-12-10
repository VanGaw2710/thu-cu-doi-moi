/**
 * Dữ liệu Giỏ hàng · Thanh toán · Thankyou (2026-11-04) — chép từ `dmx/cart-data.js` của DMX-AI-UI (prototype `DMXCart` · `DMXCheckout` · `DMXOrderResult`).
 * SP lấy THẬT từ `products.json` (tivi LG QNED 65) + 2 SP THẬT của `dmx/data/catalog.json` chưa có trong products.json (máy lạnh LG · tủ lạnh Samsung — chép tay tên / giá / ảnh 2026-11-04).
 * Khách hàng, địa chỉ, siêu thị, khung giờ, mã giảm, quà, KM đơn, phương thức thanh toán, tách lần giao = DỰNG như prototype (mock, mã AC/BR ghi trong prototype).
 * Prototype còn SP `ezviz-c6n` nhưng catalog không có → giỏ prototype tự lọc bỏ; ở đây cũng bỏ.
 */
import { CORE_PRODUCTS, fmtPrice } from '@/data/dmx-ds/coreflow';

export const CART_HOTLINE = { sale: '1900.232.461', saleTel: '1900232461', alt: '028.3948.6789', altTel: '02839486789', hours: '8h00 - 21h30' };
export const CART_CUSTOMER = { name: 'Nguyễn Minh Khang', phone: '0912 345 678', salute: 'Anh Khang' };

export interface CartAddress { id: string; label: string; text: string; outer?: boolean }
export const CART_ADDRESSES: CartAddress[] = [
  { id: 'a1', label: 'Nhà riêng', text: '284 Nguyễn Văn Cừ, P. Cầu Kho, Quận 1, TP. Hồ Chí Minh' },
  { id: 'a2', label: 'Công ty', text: 'Tầng 12, 123 Võ Văn Tần, P. Xuân Hoà, TP. Hồ Chí Minh' },
  { id: 'a3', label: 'Nhà ba mẹ', text: '45 Lê Lợi, TP. Biên Hoà, Đồng Nai', outer: true },
];

export interface CartStore { id: string; name: string; addr: string; km: number; note: string }
export const CART_STORES: CartStore[] = [
  { id: 's1', name: 'ĐMX Nguyễn Văn Cừ', addr: '212 Nguyễn Văn Cừ, Quận 1', km: 1.2, note: 'Còn đủ hàng' },
  { id: 's2', name: 'ĐMX Võ Văn Ngân', addr: '58 Võ Văn Ngân, TP. Thủ Đức', km: 8.6, note: 'Còn 2/4 sản phẩm' },
  { id: 's3', name: 'ĐMX Phan Văn Trị', addr: '301 Phan Văn Trị, Gò Vấp', km: 11.4, note: 'Còn đủ hàng' },
];

export const CART_DELIVERY_SLOTS = ['Thứ 5, 18/09 · 08:00 - 12:00', 'Thứ 5, 18/09 · 13:00 - 17:00', 'Thứ 6, 19/09 · 08:00 - 12:00', 'Thứ 7, 20/09 · 13:00 - 17:00'];
export const CART_PICKUP_SLOTS = ['Hôm nay, 17/09 · 18:00 - 21:00', 'Mai, 18/09 · 08:00 - 12:00', 'Mai, 18/09 · 13:00 - 17:00'];

export const CART_REQUESTS = [
  { id: 'r1', label: 'Gọi trước 30 phút khi tới giao' },
  { id: 'r2', label: 'Xuất hoá đơn công ty' },
  { id: 'r3', label: 'Thực hiện vệ sinh máy cũ khi lắp máy mới', note: 'Wording chờ Service Ops chốt (OP-016)' },
  { id: 'r4', label: 'Thu hồi máy cũ khi giao' },
];

export type VoucherState = 'applied' | 'idle' | 'disabled';
export interface CartVoucher { id: string; code: string; title: string; desc: string; amount: number; expiry: string; state: VoucherState; reason?: string; detail: string }
export const CART_VOUCHERS: CartVoucher[] = [
  { id: 'v1', code: 'DMX500K', title: 'Giảm 500.000đ', desc: 'Đơn từ 15 triệu · Tối đa 1 lần/khách', amount: 500000, expiry: 'HSD: 30/11/2026', state: 'applied', detail: 'Áp dụng cho mọi ngành hàng, không cộng dồn với mã giảm khác.' },
  { id: 'v2', code: 'DIENLANH200', title: 'Giảm 200.000đ điện lạnh', desc: 'Áp cho máy lạnh, tủ lạnh, máy giặt', amount: 200000, expiry: 'HSD: 15/11/2026', state: 'idle', detail: 'Chỉ áp cho SP ngành điện lạnh trong đơn.' },
  { id: 'v3', code: 'DMX1TR', title: 'Giảm 1.000.000đ', desc: 'Đơn từ 30 triệu', amount: 1000000, expiry: 'HSD: 31/12/2026', state: 'disabled', reason: 'Đơn hàng chưa đạt 30.000.000đ', detail: 'Áp dụng cho đơn từ 30.000.000đ sau giảm giá sản phẩm.' },
  { id: 'v5', code: 'VIP3', title: 'Giảm 3% cho thành viên VIP', desc: 'Tối đa 900.000đ', amount: 900000, expiry: 'HSD: 31/12/2026', state: 'disabled', reason: 'Cần đăng nhập tài khoản thành viên', detail: 'Hạng VIP Vàng trở lên.' },
];

/** Điểm Quà Tặng VIP: 12.480 điểm × 10đ, trần 5% tiền hàng (prototype `LOYALTY`) */
export const CART_LOYALTY = { points: 12480, rate: 10, capPct: 0.05 };
export const loyaltyValue = (merchandise: number) => Math.min(CART_LOYALTY.points * CART_LOYALTY.rate, Math.floor((merchandise * CART_LOYALTY.capPct) / 1000) * 1000);

export const CART_ORDER_PROMO = { amount: 300000, minOrder: 20000000 };
export const CART_ORDER_GIFTS = [{ id: 'og1', name: 'Phiếu mua hàng Điện Máy Xanh 500.000đ', note: 'Áp dụng cho đơn từ 20 triệu, gửi qua Zalo sau khi giao' }];

/** Tag Flash Sale trên dòng giỏ — chính sách khi bấm (prototype `flashPolicy`, FLASH_LIMIT = 1) */
export const CART_FLASH_POLICY = [
  'Giá Flash Sale áp dụng 1 sản phẩm mỗi khách, sản phẩm thứ 2 trở đi tính giá thường.',
  'Kết thúc lúc 00:00 hôm nay, sau đó về giá thường.',
  'Chính sách bảo hành, đổi trả áp dụng như mua giá thường.',
  'Giao hàng nhanh chóng (tuỳ khu vực).',
];

export interface GiftOption { id: string; label: string; variant?: string; image?: string; value: number; /** Lựa chọn "Giảm tiền" (trừ thẳng giá) */ discount?: number }
export interface CartGift { id: string; name: string; variant?: string; image?: string; status?: 'ok' | 'late' | 'oos'; note?: string; canSwap?: boolean; /** Quà chọn được — popup Đổi quà */ options?: GiftOption[]; selected?: string }
export interface CartPromoGroup { id: string; title: string; required: boolean; selected?: string; options: { id: string; label: string; note?: string; discount?: number }[] }
export interface CartService { name: string; price: number; desc?: string; items: { name: string; price?: number }[] }
/** Gói dịch vụ đi kèm (catalog THẬT: tivi `pk` · máy lạnh `PKG_SETS`) — popup "Chọn dịch vụ đi kèm" */
export interface ServicePkg { id: string; name: string; desc?: string; price: number; recommended?: boolean; benefits?: string[]; items: { id: string; name: string; price: number; required?: boolean }[] }
/** Phiên bản cùng dòng SP (popup chọn biến thể) */
export interface CartVariant { id: string; label: string; price: number; inStock: boolean }
export interface CartAddon { id: string; name: string; pct: number; price: number; on?: boolean }

export interface CartLine {
  id: string;
  name: string;
  image: string;
  /** Nhãn biến thể ("65 inch", "1 HP") — bấm chip mở chọn biến thể */
  variant?: string;
  price: number;
  originalPrice: number;
  qty: number;
  selected: boolean;
  /** Không giao được tới địa chỉ (AC-CART-02.03) */
  blocked?: string;
  flash?: boolean;
  /** Nhóm lần giao (service trả về — UI không tự gộp, BR-CKO-005) */
  group: 1 | 2;
  /** Có lắp đặt → Thankyou "Giao bởi Thợ ĐMX" */
  install?: boolean;
  service?: CartService;
  /** Gói chọn được + gói / hạng mục đang chọn */
  pkgs?: ServicePkg[];
  serviceId?: string;
  serviceItems?: string[];
  /** Phiên bản cùng dòng (tivi theo cỡ) */
  variants?: CartVariant[];
  gifts: CartGift[];
  promoGroups: CartPromoGroup[];
  promos: string[];
  addons: CartAddon[];
}

/** Tivi — catalog `pk` THẬT của 65QNED70BSA */
export const PKGS_TIVI: ServicePkg[] = [
  { id: 'standard', name: 'Gói tiêu chuẩn', desc: 'Bảo hành theo nhà sản xuất', price: 0, items: [] },
  { id: 'care', name: 'Gói an tâm sử dụng', desc: 'Bảo hành 1 đổi 1 bởi Điện Máy Xanh', price: 0, recommended: true, items: [{ id: 'doi1', name: 'Bảo hành 1 đổi 1 bởi Điện Máy Xanh — thay thiết bị mới khi lỗi NSX', price: 1575000, required: true }] },
];
/** Máy lạnh — `PKG_SETS['may-lanh']` THẬT của catalog-data.js */
export const PKGS_AC: ServicePkg[] = [
  { id: 'standard', name: 'Gói tiêu chuẩn', desc: 'Lắp đặt + 3m ống đồng, thử máy tại nhà', price: 0, items: [],
    benefits: ['Thợ Điện Máy Xanh lắp đúng hẹn, không phụ phí giờ hành chính', 'Đủ 3m ống đồng 0,61mm + dây điện + bọc bảo ôn', 'Thử máy và hướng dẫn dùng remote trước khi thợ rời đi'] },
  { id: 'lapdat', name: 'Gói lắp đặt trọn bộ', desc: 'Cho nhà cao tầng, ống dài, cần vật tư tốt hơn', price: 250000, benefits: ['Vật tư chính hãng, bảo hành công lắp 12 tháng', 'Đi ống gọn theo nẹp, khoan xuyên tường miễn phí'], items: [
    { id: 'cong', name: 'Công lắp + vật tư cơ bản', price: 0, required: true },
    { id: 'ongday', name: 'Ống đồng dày 0,71mm — thêm 2m', price: 650000 },
    { id: 'gian', name: 'Giàn treo dàn nóng ban công', price: 450000 },
    { id: 'aptomat', name: 'Aptomat chống giật riêng', price: 320000 },
  ] },
  { id: 'care', name: 'Gói An tâm sử dụng', desc: 'Bảo hành 1 đổi 1 trong 2 năm', price: 0, recommended: true, benefits: ['Bảo hiểm PVI cho hư hỏng do điện áp, cháy nổ', 'Gọi là có thợ trong 24h, không giới hạn địa bàn'], items: [
    { id: 'vesinh', name: 'Vệ sinh tận nhà 4 lần / 2 năm', price: 890000 },
    { id: 'gas', name: 'Bảo hành gas 2 năm', price: 390000 },
    { id: 'pvi', name: 'Bảo hiểm rơi vỡ PVI 2 năm', price: 550000 },
  ] },
];
/** Hạng mục tick sẵn khi vừa chọn gói: dòng bắt buộc, không có thì dòng đầu (BR-07 — `defaultItems`) */
export const defaultItems = (k: ServicePkg) => (k.items.some((i) => i.required) ? k.items.filter((i) => i.required).map((i) => i.id) : k.items.slice(0, 1).map((i) => i.id));
export const pkgPrice = (k: ServicePkg, sel: string[]) => k.price + k.items.filter((i) => sel.includes(i.id)).reduce((a, i) => a + i.price, 0);
/** Gói đang chọn → khung `CartServiceBox` (quyền lợi + hạng mục đã chọn) */
export function serviceFromPkg(k: ServicePkg, sel: string[] = defaultItems(k)): CartService {
  return { name: k.name, price: pkgPrice(k, sel), desc: k.desc, items: [...(k.benefits ?? []).map((name) => ({ name })), ...k.items.filter((i) => sel.includes(i.id)).map((i) => ({ name: i.name, price: i.price }))] };
}

/** Giới hạn SP giá Flash Sale mỗi khách (prototype `FLASH_LIMIT`) — vượt thì phần dư tính giá thường */
export const CART_FLASH_LIMIT = 1;
export function lineTotal(l: CartLine) {
  if (!l.flash || l.qty <= CART_FLASH_LIMIT || l.originalPrice <= l.price) return l.price * l.qty;
  return l.price * CART_FLASH_LIMIT + l.originalPrice * (l.qty - CART_FLASH_LIMIT);
}
export type SheetRow = { label: string; sub?: string; value: string; qty?: string; tone?: 'price' | 'positive' | 'muted'; strong?: boolean } | 'divider';
/** Chi tiết đơn giá 1 dòng (prototype `unitRows`) — vượt giới hạn Flash Sale: Giá KM ×n / Giá thường ×n + Đơn giá trung bình (QC 2026-10-30 #7, Figma Giỏ 3319:100416) */
export function unitRows(l: CartLine): SheetRow[] {
  const f = (n: number) => fmtPrice(n);
  const total = lineTotal(l);
  if (l.flash && l.qty > CART_FLASH_LIMIT && l.originalPrice > l.price)
    return [
      { label: 'Số lượng đang mua', value: String(l.qty), strong: true },
      { label: 'Giá khuyến mãi', sub: `Giới hạn ${CART_FLASH_LIMIT} sản phẩm`, value: f(l.price), qty: `x${CART_FLASH_LIMIT}` },
      { label: 'Giá thường', sub: 'Số lượng vượt giới hạn', value: f(l.originalPrice), qty: `x${l.qty - CART_FLASH_LIMIT}` },
      'divider',
      { label: 'Đơn giá trung bình', sub: 'Hệ thống tự chia đều để tổng tiền không đổi', value: f(Math.round(total / l.qty)), tone: 'price', strong: true },
      { label: 'Thành tiền', value: f(total), tone: 'price', strong: true },
    ];
  const off = l.originalPrice > l.price;
  return [
    { label: 'Đơn giá', sub: l.flash && off ? `Giá Flash Sale · giới hạn ${CART_FLASH_LIMIT} sản phẩm` : undefined, value: f(l.price) },
    ...(off ? [{ label: 'Giá niêm yết', value: f(l.originalPrice), tone: 'muted' as const }, { label: 'Giảm', value: '-' + f(l.originalPrice - l.price), tone: 'positive' as const }] : []),
    { label: 'Số lượng', value: String(l.qty) },
    { label: 'Thành tiền', value: f(total), tone: 'price', strong: true },
  ];
}

/** Mua trả chậm — dropdown cột phải Giỏ desktop (Figma New Core 5526:172818, QC 2026-10-30). Chọn = sang Thanh toán, chọn sẵn phương thức */
export const CART_BNPL_OPTS = [
  { id: 'card', icon: 'card' as const, title: 'Qua thẻ tín dụng (0%)', note: 'Visa, Mastercard, JCB, Amex', method: 'inst0' },
  { id: 'finance', icon: 'finance' as const, title: 'Qua công ty tài chính (0%)', note: 'Duyệt đến 80%, trong 5 phút', method: 'hcredit' },
  { id: 'paylater', icon: 'wallet' as const, title: 'Mua trước trả sau (0%)', note: 'MWG Paylater, Kredivo, Home Paylater', method: 'hcredit' },
];
/** "Giỏ hàng vừa thay đổi" khi Đặt mua (AC-PAY-03.05 version conflict) — DỰNG như prototype `changeSet` */
export const CART_CHANGES = [
  { name: 'Smart Tivi QNED LG AI 4K 65 inch 65QNED70BSA', text: 'Giá tăng 300.000đ so với lúc bạn thêm vào giỏ (14.990.000đ → 15.290.000đ)', kind: 'price' as const },
  { name: 'Máy lạnh LG Inverter 1 HP IFC09M1', text: 'Khuyến mãi "Tặng quà 300.000đ" đã kết thúc lúc 12:00 hôm nay', kind: 'promo' as const },
];
/** Đồng ý xử lý dữ liệu (prototype `CONSENT`) — bản copy chờ Legal (OP-025) */
export const CART_CONSENT = {
  version: 'v2026.03-draft',
  text: 'Tôi đồng ý cho Điện Máy Xanh dùng số điện thoại này để xác thực đơn hàng (OTP) và liên hệ giao hàng, theo Chính sách xử lý dữ liệu cá nhân.',
  note: 'Bản copy đang chờ Legal duyệt (OP-025).',
};

const real = (id: string) => CORE_PRODUCTS.find((p) => p.id === id);
const tv = real('3041094002205');

/** Giỏ mẫu 3 SP — y `seedCart()` prototype (L1 tivi · L2 máy lạnh · L3 tủ lạnh) */
export const CART_SEED: CartLine[] = [
  {
    id: 'L1', name: tv?.name ?? 'Smart Tivi QNED LG AI 4K 65 inch 65QNED70BSA', image: tv?.image ?? '', variant: '65 inch',
    price: tv?.price ?? 14990000, originalPrice: tv?.originalPrice ?? 24400000, qty: 1, selected: true, group: 1, flash: true,
    service: serviceFromPkg(PKGS_TIVI[0]), pkgs: PKGS_TIVI, serviceId: 'standard', serviceItems: [],
    // Phiên bản THẬT cùng dòng 65QNED70 (products.json) — cỡ 85 inch DỰNG hết hàng để có trạng thái xám
    variants: [
      { id: '3041094002208', label: '43 inch', price: 12900000, inStock: true },
      { id: '3041094002207', label: '50 inch', price: 15900000, inStock: true },
      { id: '3041094002206', label: '55 inch', price: 18900000, inStock: true },
      { id: '3041094002205', label: '65 inch', price: 14990000, inStock: true },
      { id: '3041094002204', label: '75 inch', price: 34900000, inStock: true },
      { id: '3041094002203', label: '85 inch', price: 47400000, inStock: false },
    ],
    gifts: [{ id: 'gf1', name: 'Gói Ứng dụng Giải trí', variant: '12 tháng', status: 'ok' }],
    promoGroups: [{ id: 'g1', title: 'Chọn 1 trong 2 khuyến mãi', required: true, selected: 'p1', options: [
      { id: 'p1', label: 'Phiếu mua hàng Loa karaoke trị giá 1.000.000đ', note: 'Áp dụng khi mua kèm loa tại Điện Máy Xanh' },
      { id: 'p2', label: 'Giảm thêm 700.000đ vào giá sản phẩm', note: 'Không nhận phiếu mua hàng', discount: 700000 },
    ] }],
    promos: ['Thu cũ đổi mới trợ giá tới 1.000.000đ', 'Giảm thêm 3% khi mua kèm gói An tâm sử dụng'],
    addons: [
      { id: 'a1', name: 'Cáp HDMI 8K 2m Ugreen', pct: 32, price: 150000 },
      { id: 'a2', name: 'Ổ cắm điện Điện Quang 5 lỗ', pct: 26, price: 199000 },
    ],
  },
  {
    id: 'L2', name: 'Máy lạnh LG Inverter 1 HP IFC09M1', variant: '1 HP',
    image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/2002/361659/lg-inverter-1-hp-ifc09m2-1-639034262748136527.jpg',
    price: 8790000, originalPrice: 8790000, qty: 1, selected: true, group: 2, install: true,
    service: serviceFromPkg(PKGS_AC[0]), pkgs: PKGS_AC, serviceId: 'standard', serviceItems: [],
    gifts: [{ id: 'gf2', name: 'Nồi chiên không dầu Lock&Lock 3.2 lít', variant: 'Màu đen', status: 'ok', canSwap: true, selected: 'o1',
      image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/9418/340429/noi-chien-khong-dau-lock-lock-ejf161blk-3-2-lit-thumb-638889771763354537-300x300.png',
      // 3 lựa chọn cùng trị giá — ảnh THẬT (GIFT_REF prototype, QC 2026-10-30 #3)
      options: [
        { id: 'o1', label: 'Nồi chiên không dầu Lock&Lock 3.2 lít', variant: 'Màu đen', value: 390000, image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/9418/340429/noi-chien-khong-dau-lock-lock-ejf161blk-3-2-lit-thumb-638889771763354537-300x300.png' },
        { id: 'o2', label: 'Nồi chiên không dầu Kangaroo KG55AF1A', variant: 'Màu đen', value: 390000, image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/9418/217595/noi-chien-khong-dau-kangaroo-kg55af1a-thumb1-638933605332588471-600x600.jpg' },
        { id: 'o3', label: 'Bình đun siêu tốc Elmich 1.8 lít', variant: 'Màu trắng', value: 390000, image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1989/339939/binh-dun-sieu-toc-elmich-18-lit-kee-9147pg-thumb-638869669553414165-300x300.jpg' },
      ] }],
    promoGroups: [], promos: ['Trả chậm 0%, trả trước từ 0đ'], addons: [],
  },
  {
    id: 'L3', name: 'Tủ lạnh Samsung Inverter 236 lít RT22M4032BY/SV',
    image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1943/220325/samsung-rt22m4032by-sv-thumb1-639100808335867015-600x600.jpg',
    price: 6180000, originalPrice: 8030000, qty: 1, selected: true, group: 2,
    gifts: [{ id: 'gf3', name: 'Nồi cơm nắp rời Sharp 1.8 lít', variant: 'Màu đen', status: 'late', note: 'Quà nhận sau, dự kiến 25/09',
      image: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Products/Images/1922/340522/noi-com-nap-roi-sharp-1-8-lit-ksh-f188v-gb-thumb-639155570775591140-600x600.jpg' }],
    promoGroups: [], promos: ['Giảm thêm 200.000đ khi mua kèm máy lọc nước'], addons: [],
  },
];

/** Gói giao của từng lần giao (prototype `SHIP_META`) */
export interface ShipMethod { id: 'std' | 'fast'; name: string; fee: number; eta: string; badge?: string; slotable?: boolean; install?: string }
export const SHIP_METHODS: Record<1 | 2, ShipMethod[]> = {
  1: [
    { id: 'std', name: 'Giao tiêu chuẩn', fee: 0, eta: 'hôm nay, trước 21:00', slotable: true },
    { id: 'fast', name: 'Giao siêu nhanh', fee: 120000, eta: 'trong 4 giờ kể từ khi đặt', badge: 'Trong 4h' },
  ],
  2: [
    { id: 'std', name: 'Giao tiêu chuẩn', fee: 0, eta: 'thứ 5, 18/09', slotable: true, install: 'Lắp đặt sau 3 tiếng kể từ lúc giao' },
    { id: 'fast', name: 'Giao siêu nhanh', fee: 250000, eta: 'trong 4 giờ kể từ khi đặt', badge: 'Trong 4h', slotable: true, install: 'Lắp đặt sau 3 tiếng kể từ lúc giao' },
  ],
};
/** Cọc tối thiểu giữ hàng mỗi lần giao (OP-018 chờ Finance chốt) */
export const SHIP_DEPOSIT: Record<1 | 2, number> = { 1: 500000, 2: 1000000 };

export interface PayMethod { id: string; name: string; icon: 'bank' | 'cash' | 'card' | 'qr' | 'wallet' | 'later' | 'percent'; discount?: number; fee?: number; primary?: boolean; disabled?: string }
export const PAY_METHODS: PayMethod[] = [
  { id: 'bank', name: 'Chuyển khoản ngân hàng', icon: 'bank', primary: true, discount: 100000 },
  { id: 'cod', name: 'Tiền mặt khi nhận hàng', icon: 'cash', primary: true, fee: 11000 },
  { id: 'hcredit', name: 'Trả chậm', icon: 'later', primary: true },
  { id: 'atm', name: 'Thẻ ATM nội địa', icon: 'card' },
  { id: 'credit', name: 'Thẻ tín dụng / ghi nợ quốc tế', icon: 'card', discount: 200000 },
  { id: 'qr', name: 'VNPAY QR', icon: 'qr', discount: 100000 },
  { id: 'momo', name: 'Ví MoMo', icon: 'wallet' },
  { id: 'zalopay', name: 'ZaloPay', icon: 'wallet' },
  { id: 'inst0', name: 'Trả góp 0% qua thẻ tín dụng', icon: 'percent' },
  { id: 'mwg', name: 'Ví MWG', icon: 'wallet', disabled: 'Số dư ví không đủ cho số tiền cần thanh toán' },
];

export interface PriceRow { label: string; value: number; kind: 'plus' | 'minus'; zero?: string }
export interface CartPrice { count: number; merchandise: number; rows: PriceRow[]; total: number; saving: number; minimum: number }

/** Tính tiền giỏ / thanh toán — rút gọn `priceCart()` prototype (thứ tự dòng giữ nguyên). `ship` = phí giao (bước Thanh toán) · `payDiscount` = ưu đãi phương thức */
export function priceCart(lines: CartLine[], o: { coupon?: number; loyalty?: boolean; ship?: number; transferFee?: number; payDiscount?: number } = {}): CartPrice {
  const sel = lines.filter((l) => l.selected && !l.blocked);
  const list = sel.reduce((a, l) => a + l.originalPrice * l.qty, 0);
  const merchandise = sel.reduce((a, l) => a + lineTotal(l), 0);
  const pick = sel.reduce((a, l) => a + l.promoGroups.reduce((b, g) => b + (g.options.find((x) => x.id === g.selected)?.discount ?? 0), 0), 0);
  const addOn = sel.reduce((a, l) => a + l.addons.filter((x) => x.on).reduce((b, x) => b + x.price, 0), 0);
  const svc = sel.reduce((a, l) => a + (l.service?.price ?? 0), 0);
  const orderDiscount = merchandise >= CART_ORDER_PROMO.minOrder ? CART_ORDER_PROMO.amount : 0;
  const coupon = o.coupon ?? 0;
  const loyalty = o.loyalty ? loyaltyValue(merchandise) : 0;
  const rows: PriceRow[] = [
    { label: `Tiền hàng (${sel.length} sản phẩm)`, value: list, kind: 'plus' as const },
    { label: 'Dịch vụ giao - lắp', value: svc, kind: 'plus' as const },
    { label: 'Mua kèm', value: addOn, kind: 'plus' as const },
    ...(o.ship !== undefined ? [{ label: 'Phí giao hàng', value: o.ship, kind: 'plus' as const, zero: 'Miễn phí' }] : []),
    { label: 'Phí thu hộ', value: o.transferFee ?? 0, kind: 'plus' as const },
    { label: 'Giảm giá sản phẩm', value: list - merchandise + pick, kind: 'minus' as const },
    { label: 'Khuyến mãi trên đơn hàng', value: orderDiscount, kind: 'minus' as const },
    { label: 'Phiếu mua hàng', value: coupon, kind: 'minus' as const },
    { label: 'Điểm Quà Tặng VIP', value: loyalty, kind: 'minus' as const },
    { label: 'Ưu đãi phương thức thanh toán', value: o.payDiscount ?? 0, kind: 'minus' as const },
  ].filter((r) => r.value > 0 || r.zero !== undefined || r.label.startsWith('Tiền hàng'));
  const plus = rows.filter((r) => r.kind === 'plus').reduce((a, r) => a + r.value, 0);
  const saving = rows.filter((r) => r.kind === 'minus').reduce((a, r) => a + r.value, 0);
  const groups = [...new Set(sel.map((l) => l.group))];
  return { count: sel.length, merchandise, rows, total: Math.max(0, plus - saving), saving, minimum: groups.reduce((a, g) => a + SHIP_DEPOSIT[g], 0) };
}

/** Vé số tiền kiểu Figma: dưới 1 triệu ghi "k", từ 1 triệu ghi "tr" — KHÔNG làm tròn lên (QC UI 2026-10-30 #7) */
export const shortMoney = (n: number) => (n >= 1e6 ? (Math.floor(n / 1e4) / 100).toLocaleString('vi-VN') + 'tr' : Math.floor(n / 1000) + 'k');

/** Kết quả đơn (Thankyou) — 3 trạng thái hero theo `DMXOrderResult` */
export type OrderStatus = 'success' | 'pending' | 'failed' | 'partial';
export const ORDER_DEMO = { code: 'DMX482915', points: 2970, method: 'Chuyển khoản ngân hàng', bank: 'VNPAY', expire: [14, 59] as const };
