/**
 * Dữ liệu cho component Core Flow (viết lại TSX từ prototype `dmx/*.dc.html` của DMX-AI-UI, 2026-10-27).
 * products.json = mẫu THẬT từ catalog prototype (staging 02/10/2026) — sinh bằng `scripts/gen-coreflow-data.mjs`, KHÔNG sửa tay.
 * Hằng số menu / footer / navbar chép NGUYÊN từ `DMX Core Flow v-pre-AI.dc.html`.
 */
import data from './products.json';

export interface CoreProduct {
  id: string;
  cate: string;
  /** Tên đầy đủ (có mã SP) — dùng cho alt, aria, khung AI */
  name: string;
  /** Tên hiển thị trên card — bỏ mã SP (QC 2026-10-19) */
  shortName: string;
  brand: string;
  image: string;
  price: number;
  originalPrice: number;
  /** % giảm, 0 = không giảm */
  discount: number;
  rating: number;
  sold: number;
  /** Khung vật thể đã đo [cx, cy, cạnh] theo tỉ lệ ảnh — card phóng ảnh cho vật thể cùng cỡ (QC 2026-10-22) */
  imageFit: number[] | null;
  /** Thuộc 12 SP Flash Sale trang chủ */
  flash: boolean;
  /** Thông số rút gọn (DERIVE catalog-data.js) — tivi: size · panel · refresh · máy lạnh: hp · power (W) · inverter */
  specs: { size?: string | null; panel?: string; refresh?: string | null; hp?: string | null; power?: number | null; inverter?: string };
  /** Ảnh gallery THẬT (staging, tối đa 12) — SP không có thì chỉ [image] */
  gallery: string[];
  /** Bảng thông số đầy đủ THẬT (staging) — thứ tự như trang gốc */
  specList: { label: string; value: string }[];
  /** Số đánh giá THẬT (catalog `rc`, 2026-11-17) — SP ngoài products.json không có */
  reviewCount?: number;
  /** Gói dịch vụ THẬT staging (catalog `pk`: [tên, mô tả, phụ phí, nhãn, mặc định, loại, [[dịch vụ, nhóm, mô tả, giá lẻ]]]) — `svcPkgsFor` dựng gói buybox */
  pk?: [string, string | null, number, string | null, boolean, number, [string, string | null, string | null, number][]][];
  /** Năm ra mắt (catalog `y`) */
  year: number | null;
  /** Điểm nổi bật THẬT (detail `hl`) — nhiều SP rỗng */
  highlights: string[];
  /** Cam kết THẬT (detail `cm`): bảo hành, thùng máy có gì, lắp đặt */
  commitments: string[];
  /** Trả chậm THẬT (detail `in`) */
  installment: { label: string; description: string; methods: string[] } | null;
  /** Ảnh minh hoạ thông số THẬT (detail `si`) — rỗng thì bài viết lấy gallery từ ảnh 2 */
  specImages: string[];
  /** Ưu đãi thanh toán ngân hàng THẬT (detail `po` + payment-offers.json) — đứng trước cổng ví [Mock] (QC 2026-10-19) */
  paymentOffers: { gate: string; title: string; cond: string; logo: string }[];
  /** Nhãn xếp hạng catalog ("Top 5 bán chạy trong tháng"…) — chỉ SP trang chủ (`home.json`) có; truyền vào `ProductCard edge` */
  edge?: string | null;
}

export const CORE_PRODUCTS = data.products as CoreProduct[];
export const CORE_CATES: { slug: string; label: string }[] = data.cates;
export const CORE_SOURCE = data.source;

/** catalog-data.js `fmt` — 6.490.000đ */
export const fmtPrice = (n: number) => (n < 0 ? '-' : '') + Math.abs(Math.round(n)).toLocaleString('vi-VN') + 'đ';
/** catalog-data.js `soldFmt` — "46k+ đã bán" */
export const fmtSold = (n: number) => (n >= 1000 ? Math.floor(n / 1000) + 'k' + (n % 1000 ? '+' : '') : n) + ' đã bán';
/** Băm chuỗi → số cố định. Prototype dùng để chọn trạng thái [Mock] theo id SP (không nhảy giữa các lần render) */
export const hashIdx = (s: string) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
};

// ── Header (DMX Core Flow v-pre-AI.dc.html) — CORE_MEGA của header v1 đã gỡ 2026-10-28
/** Ô tìm kiếm gõ rồi xoá liên tục các cụm này — nhắc khách có thể nói tự nhiên (Core Flow › PHRASES) */
export const CORE_SEARCH_PHRASES = ['máy lạnh phòng 20m2', 'tủ lạnh cho nhà 4 người', 'máy giặt cửa trước dưới 10 triệu', 'tivi 55 inch xem bóng đá', 'máy lọc không khí phòng ngủ', 'nồi chiên không dầu cho 2 người'];

/** Menu tài khoản header (Core Flow › acctMenuItems — bỏ "Xem điểm trả góp" như QC 2026-10-21) */
export const CORE_ACCOUNT_MENU = [
  { id: 'info', label: 'Thông tin cá nhân' },
  { id: 'address', label: 'Sổ địa chỉ' },
  { id: 'qtv', label: 'Điểm QTV' },
  { id: 'voucher', label: 'Kho Voucher' },
  { id: 'orders', label: 'Lịch sử mua hàng' },
  { id: 'warranty', label: 'Sổ bảo hành' },
  { id: 'logout', label: 'Đăng xuất' },
] as const;
export type CoreAccountMenuId = (typeof CORE_ACCOUNT_MENU)[number]['id'];

/** Tài khoản demo khi đã đăng nhập — DỰNG (Core Flow) */
// navName: thanh điều hướng mobile rút gọn "A. Khang" (QC 2026-11-10, trước: Minh Khang) — prototype mặc định đã đăng nhập (QC 2026-10-23)
export const CORE_DEMO_USER = { name: 'Minh Khang', navName: 'A. Khang', phone: '0999 999 999', address: 'S901 Origami, Nguyễn Xiển, Quận 9, TP Hồ Chí Minh', region: 'TP. Hồ Chí Minh' };

// ── Footer (Core Flow › home-footer)
export const CORE_FOOTER = {
  hotlines: [
    { label: 'Gọi mua', phone: '1900 232 461', tel: '1900232461', hours: '8:00 - 21:30' },
    { label: 'Khiếu nại', phone: '1800.1063', tel: '18001063', hours: '8:00 - 21:30' },
    { label: 'Bảo hành', phone: '1900 232 465', tel: '1900232465', hours: '8:00 - 21:00' },
  ],
  columns: [
    { id: 'company', title: 'Về công ty', links: ['Giới thiệu công ty', 'Tuyển dụng', 'Gửi góp ý, khiếu nại', 'Tìm siêu thị (2989 shop)'] },
    { id: 'info', title: 'Thông tin khác', links: ['Chính sách bảo hành', 'Chính sách đổi trả', 'Giao hàng, lắp đặt', 'Tìm hiểu về mua trả chậm'] },
  ],
  legal: '© 2018. Công Ty Cổ Phần Đầu Tư Điện Máy Xanh. GPDKKD: 0303217354 do sở KH & ĐT TP.HCM cấp ngày 02/01/2007.',
};

// ── Thanh điều hướng mobile (Core Flow › navItems)
export const CORE_NAV_ITEMS = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'catalog', label: 'Danh mục' },
  { id: 'ai', label: 'Trợ lý' },
  { id: 'noti', label: 'Thông báo' },
  { id: 'profile', label: 'Tài khoản' },
] as const;
export type CoreNavId = (typeof CORE_NAV_ITEMS)[number]['id'];

// ── Buybox PDP (DMXPDPBuybox.dc.html · DMXPDP.dc.html · promo-data.js) — nội dung DỰNG của prototype, giống nhau mọi SP
/** Nhóm "Chọn 1 trong 3 ưu đãi" — dải KM số 1. QC 2026-10-27 (đợt 6): mặc định GIẢM TIỀN (đứng đầu).
 *  QC 2026-11-03: ảnh quà cho danh sách chọn — THẬT (CDN TGDĐ, cùng ảnh quà loa ở cart-data.js; chưa có ảnh riêng bản màu đỏ). Lựa chọn giảm tiền không ảnh → icon phiếu */
const MARSHALL_IMG = 'https://cdnv2.tgdd.vn/mwg-static/tgdd/Products/Images/2162/325334/loa-bluetooth-marshall-kilburn-ii-thumb-1-600x600.jpg';
export const CORE_PROMO_PICKS: { label: string; off: number; image?: string }[] = [
  { label: 'Giảm 200.000đ', off: 200000 },
  { label: 'Tặng Loa Bluetooth Marshall trị giá 500.000đ', off: 0, image: MARSHALL_IMG },
  { label: 'Tặng Loa Bluetooth Marshall màu đỏ trị giá 500.000đ', off: 0, image: MARSHALL_IMG },
];
/** Dải KM dưới nhóm chọn 1 → `CORE_PROMO_PROGS` + rule xếp / gom ở `promo.ts` (QC 2026-11-02, thay 2 dải Figma cố định) */
/** Toàn bộ ưu đãi trong sheet "Xem tất cả" — PROMO_POOL (bỏ trả chậm) */
export const CORE_PROMO_POOL: [string, string][] = [
  ['Tặng gói vệ sinh máy 1 lần trong 12 tháng', 'đăng ký qua tổng đài 1900 232 461'],
  ['Thu cũ đổi mới trợ giá đến 1.000.000đ', 'định giá máy cũ khi thợ tới giao'],
  ['Hoàn 200.000đ vào điểm Quà tặng VIP', 'cộng sau 7 ngày kể từ khi nhận hàng'],
  ['Phiếu mua hàng Máy lọc nước Sanaky 500.000đ', 'dùng trong 60 ngày tại siêu thị'],
  ['Giảm 5% cho đơn thứ hai trong 30 ngày', 'áp cho cùng số điện thoại'],
  ['Tặng 1 tháng FPT Play', 'kích hoạt bằng số điện thoại mua hàng'],
];
/** Cổng thanh toán [Mock] — sau ưu đãi ngân hàng THẬT của SP. Thẻ TD có logo Visa THẬT (CDN tgdd) */
export const CORE_PAY_PROMOS: { gate: string; title: string; cond: string; logo?: string }[] = [
  { gate: 'VNPAY', title: 'Giảm 2% tối đa 200.000đ', cond: 'Quét VNPAY-QR, đơn từ 3.000.000đ' },
  { gate: 'ZaloPay', title: 'Giảm 100.000đ', cond: 'Lần đầu thanh toán, đơn từ 2.000.000đ' },
  { gate: 'MoMo', title: 'Hoàn 50.000đ', cond: 'Liên kết thẻ trong ví, đơn từ 1.000.000đ' },
  { gate: 'Thẻ TD', title: 'Trả góp 0% qua thẻ tín dụng', cond: '25 ngân hàng, kỳ hạn 6–12 tháng', logo: 'https://cdnv2.tgdd.vn/pim/cdn/images/202502/visa095029.png' },
];
// CORE_GUARANTEES · CORE_GUARANTEE_ROTATE (hàng cam kết chữ xoay + popover) gỡ 2026-11-05 — BuyboxGuarantee dùng dải cam kết `policy.ts`
/** Gói dịch vụ mặc định (catalog-data.js › svc) — giá gói An tâm [Mock] */
export const CORE_SERVICE_PKGS = [
  { id: 'standard', name: 'Gói tiêu chuẩn', desc: 'Giao + lắp cơ bản tại nhà', price: 0 },
  { id: 'care', name: 'Gói An tâm sử dụng', desc: 'Bảo hành 1 đổi 1 trong 12 tháng · vệ sinh máy 1 lần', price: 390000 },
];
/** Phí lắp tham chiếu để gạch khi miễn phí (promo-data.js › INSTALL_REF) */
export const CORE_INSTALL_REF: Record<string, number> = { tivi: 200000, 'may-lanh': 350000, 'tu-lanh': 150000, 'may-giat': 200000, 'may-loc-nuoc': 250000, camera: 150000 };
export const CORE_SHIP_REF = 50000;

// ── Header v2 (Core Flow › HDR2, 2026-10-22) — bố cục thegioididong.com: hàng 2 cao 40 = icon 20 + chữ 14 + mũi tên, rê mở mega trắng nhiều cột.
// 9 ngành theo define-mapping-header-cate-dmx-2026-10-21.md (bỏ "Điện thoại, Laptop"). Chép NGUYÊN từ prototype — sửa 1 bên nhớ sửa bên kia.
// Phần tử 3: tên glyph DS (`Icon…`) hoặc path SVG vẽ tay (DS chưa có glyph máy giặt, tủ lạnh, máy lạnh, nước, nồi — QC 2026-10-22)
// [id, nhãn, icon, cột mega [tiêu đề, link[]][], kênh (chip cuối mega)[]]
export type CoreHeaderV2Cate = [string, string, string, [string, string[]][], string[]];
export const CORE_HEADER_V2: CoreHeaderV2Cate[] = [
      ['may-giat-say', 'Máy giặt, Sấy', 'M6 2.5h12a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM4 7h16M7.5 4.75h.01M10 4.75h.01M16 14a4 4 0 1 1-8 0a4 4 0 1 1 8 0Z', [['Máy giặt, máy sấy', ['Máy giặt', 'Máy sấy quần áo', 'Tủ sấy quần áo']], ['Giặt ủi, phơi đồ', ['Bàn ủi', 'Giá đỡ máy giặt']]], ['Máy giặt trưng bày', 'Vệ sinh máy giặt']],
      ['tu-lanh', 'Tủ lạnh', 'M7 2.5h10a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2ZM5 10h14M8.5 5.5v2M8.5 13v3', [['Tủ lạnh, tủ đông', ['Tủ lạnh', 'Tủ đông, tủ mát']]], ['Tủ lạnh trưng bày']],
      ['may-lanh-quat', 'Máy lạnh, Quạt', 'M4.5 4.5h15a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2ZM6.5 9.5h11M8 15.5v3.5M12 15.5v5M16 15.5v3.5', [['Máy lạnh', ['Máy lạnh']], ['Quạt, không khí, sưởi', ['Quạt', 'Máy lọc không khí', 'Máy hút ẩm', 'Quạt trần', 'Quạt sưởi', 'Quạt điều hoà', 'Quạt mini']]], ['Máy lạnh trưng bày', 'Vệ sinh máy lạnh']],
      ['tivi-loa', 'Tivi, Loa', 'IconMonitor01Line', [['Tivi, máy chiếu', ['Tivi', 'Máy chiếu']], ['Loa, karaoke', ['Loa', 'Micro']], ['Phụ kiện tivi', ['Khung treo tivi', 'Điều khiển tivi']]], ['Tivi trưng bày']],
      ['loc-nuoc-nuoc-nong', 'Lọc nước, Nước nóng', 'M12 2.75S5.5 9.9 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 9.9 12 2.75 12 2.75ZM9 15a3 3 0 0 0 3 3', [['Lọc nước', ['Máy lọc nước', 'Lõi máy lọc nước', 'Cây nước nóng lạnh', 'Lọc tổng đầu nguồn']], ['Máy nước nóng', ['Máy nước nóng']]], ['Máy lọc nước trưng bày', 'Thay lõi lọc nước']],
      ['nha-bep', 'Nhà bếp', 'M4 11h16v6a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4v-6ZM2 11h2M20 11h2M9 7.5c0-1.25 1-1.25 1-2.5M14 7.5c0-1.25 1-1.25 1-2.5', [['Nồi, bếp, lò', ['Nồi cơm điện', 'Bếp từ', 'Nồi chiên không dầu', 'Máy hút mùi', 'Bếp ga', 'Lò vi sóng', 'Lẩu điện', 'Lò nướng', 'Nồi áp suất', 'Bếp hồng ngoại']], ['Xay ép, ấm đun', ['Ấm đun siêu tốc', 'Máy xay sinh tố', 'Máy ép trái cây', 'Máy làm sữa hạt', 'Máy xay thịt', 'Máy pha cà phê', 'Máy vắt cam', 'Bình thủy điện', 'Máy nhồi bột, đánh trứng']], ['Dụng cụ bếp, bàn ăn', ['Bình, ly giữ nhiệt', 'Nồi', 'Chảo', 'Dao', 'Hộp đựng thực phẩm', 'Máy rửa chén', 'Thớt', 'Kéo', 'Bình đựng nước', 'Muỗng, đũa']]], []],
      ['nha-cua', 'Nhà cửa', 'IconHome02Line', [['Hút bụi, lau dọn', ['Máy hút bụi', 'Robot hút bụi', 'Phụ kiện hút bụi', 'Bộ lau nhà']], ['Điện, đèn, sửa chữa', ['Đèn năng lượng mặt trời', 'Pin tiểu', 'Thiết bị chống giật, ổn áp', 'Đèn điện, đèn sạc', 'Ổ cắm - Phích cắm', 'Đèn thông minh', 'Vợt muỗi', 'Bộ lưu điện', 'Bóng đèn led', 'Khay - kệ đựng đồ']], ['Camera, nhà thông minh', ['Camera giám sát', 'Thiết bị nhà thông minh', 'Cảm biến thông minh']], ['Xe đạp, đi lại', ['Xe đạp', 'Mũ bảo hiểm', 'Vali kéo']]], ['Dụng cụ cầm tay']],
      ['suc-khoe-lam-dep', 'Sức khỏe, Làm đẹp', 'IconActivityHeartLine', [['Sức khỏe, mẹ & bé', ['Máy massage cá nhân', 'Máy tạo ẩm', 'Ghế massage', 'Cân sức khoẻ']], ['Chăm sóc cá nhân', ['Bàn chải điện', 'Máy cạo râu', 'Máy tăm nước', 'Máy tỉa lông mũi']], ['Làm đẹp', ['Máy sấy tóc', 'Máy tạo kiểu tóc', 'Máy rửa mặt']]], []],
      ['may-cu-dich-vu', 'Máy cũ, Dịch vụ', 'IconTool01Line', [['Máy cũ', ['Máy trưng bày, đổi trả']], ['Dịch vụ', ['Thợ Điện máy XANH', 'Sim, thẻ cào', 'Trả góp', 'Bảo hiểm', 'Tra cứu bảo hành']]], []],
    ];
/** Thanh ngành header desktop (prototype `HDR2_BAR`, QC 2026-11-09): 7 ngành đầu của `CORE_HEADER_V2` + ô 8 "Máy cũ" (thay "Sức khỏe, Làm đẹp") + ô 9 "Dịch vụ/Tiện ích"
 * (thay "Máy cũ, Dịch vụ"). "Sức khỏe, Làm đẹp" vẫn ở trang Danh mục (`CORE_HEADER_V2` gốc). Lá "… cũ" / "… trưng bày" chưa có listing → tìm kiếm (DỰNG) */
export const CORE_HEADER_BAR: CoreHeaderV2Cate[] = CORE_HEADER_V2.slice(0, 7).concat([
  ['may-cu', 'Máy cũ', 'IconRefreshCw01Line', [['Đã qua sử dụng', ['Tivi cũ', 'Máy giặt cũ', 'Tủ lạnh cũ', 'Máy lạnh cũ']], ['Hàng trưng bày', ['Tivi trưng bày', 'Máy giặt trưng bày', 'Tủ lạnh trưng bày', 'Máy lạnh trưng bày', 'Máy lọc nước trưng bày']]], ['Máy trưng bày, đổi trả']],
  ['dich-vu-tien-ich', 'Dịch vụ/Tiện ích', 'IconTool01Line', [['Dịch vụ', ['Thợ Điện máy XANH', 'Trả góp', 'Bảo hiểm', 'Tra cứu bảo hành']], ['Tiện ích', ['Sim, thẻ cào']]], []],
]);

