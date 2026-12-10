/**
 * Đoạn giới thiệu đầu trang + tab "Thành phần" của mục Cấu trúc (QC 2026-10-29) — MỌI component (Pattern + atom).
 * - `intro`: giới thiệu component cho người đọc — là gì, nằm ở đâu, làm việc gì. Thay JSDoc kỹ thuật ở đoạn dẫn
 *   (JSDoc vẫn nguyên văn trong Source cuối tab Code + `/llms.txt`).
 * - `parts`: component tổ hợp từ những vùng nào — Header (đầu) · Body (thân) · Footer (cuối) · Overlay (lớp bấm mở: popup, sheet, menu nổi).
 *   `part` trùng tên component có trang docs → tự thành link.
 * Viết tay từ source + `rules.ts`. Đổi bố cục component → sửa mục tương ứng ở đây.
 */
export type StructureZone = 'Header' | 'Body' | 'Footer' | 'Overlay';

export interface StructurePart {
  zone: StructureZone;
  /** Thành phần — tên component con (tự link) hoặc phần tử */
  part: string;
  desc: string;
}

export interface ComponentStructure {
  /** Bỏ trống ở atom — trang /components có đoạn dẫn viết tay */
  intro?: string;
  parts: StructurePart[];
}

import { CART_ZONES, CHECKOUT_ZONES, HOME_ZONES, LISTING_ZONES, ORDER_ZONES, PDP_ZONES, type TemplateZoneInfo } from '@/data/dmx-ds/coreflow/templates';
import { CART_STRUCTURE } from './structure-cart';
import { AUTH_STRUCTURE } from './structure-auth';

// Trang mẫu: thành phần = các vùng (id truyền vào `active`) — header → Header · chân trang / điều hướng → Footer · lớp nổi → Overlay · còn lại Body
const ZONE_OF: Record<string, StructureZone> = { header: 'Header', footer: 'Footer', 'bottom-nav': 'Footer', assistant: 'Overlay', live: 'Overlay', buybar: 'Overlay' };
const zoneParts = (zones: TemplateZoneInfo[]): StructurePart[] =>
  zones.map((z) => ({ zone: ZONE_OF[z.id] ?? 'Body', part: z.component || z.label, desc: `\`${z.id}\` · ${z.label} — ${z.desc}` }));

export const STRUCTURE: Record<string, ComponentStructure> = {
  // ── Popup · Bottom sheet dùng chung (QC 2026-11-05) ──
  BottomSheet: {
    intro: 'Lớp phủ trượt từ đáy màn hình để chọn, xem chi tiết hay điền form ngắn mà không rời trang — có thanh nắm kéo xuống để đóng. Bật `desktopPopup` thì trên desktop thành hộp giữa màn hình.',
    parts: [
      { zone: 'Overlay', part: 'Lớp nền', desc: 'Đen 45% phủ khung — bấm để đóng.' },
      { zone: 'Header', part: 'Thanh nắm + tiêu đề', desc: 'Thanh 40×4 (kéo xuống để đóng) · tiêu đề 18/600 · X · mô tả — dính, không cuộn.' },
      { zone: 'Body', part: 'Thân', desc: 'Nội dung truyền qua children, cuộn riêng.' },
      { zone: 'Footer', part: 'Đáy', desc: 'Nút hành động cố định ngoài vùng cuộn — nhiều nút chia đều 1 hàng.' },
    ],
  },
  Popup: {
    intro: 'Hộp thoại giữa màn hình (rộng 480) cho xác nhận hay nội dung ngắn — cùng khung với BottomSheet nhưng không thanh nắm, mở / đóng bằng hiệu ứng mờ dần.',
    parts: [
      { zone: 'Overlay', part: 'Lớp nền', desc: 'Đen 45% — bấm để đóng.' },
      { zone: 'Header', part: 'Tiêu đề', desc: 'Tiêu đề 18/600 · mô tả · X.' },
      { zone: 'Body', part: 'Thân (tuỳ chọn)', desc: 'Nội dung dài thì cuộn, header + đáy đứng yên.' },
      { zone: 'Footer', part: 'Đáy', desc: 'Nút chia đều 1 hàng (Huỷ | Xác nhận) hoặc 1 nút full ngang.' },
    ],
  },
  // ── Trang mẫu (QC 2026-10-29) ──
  HomeTemplate: {
    intro:
      'Trang chủ dựng sẵn đủ 15 section, header, chân trang, thanh điều hướng và Trợ lý — đúng bố cục #/home ở 1440 và 375. Mặc định cả trang đóng băng (nhìn y thật, không bấm được); truyền `active` để mở đúng khu vực của luồng cần làm, vd "Trang chủ > Máy cũ" → `active={[\'used\']}`.',
    parts: zoneParts(HOME_ZONES),
  },
  ListingTemplate: {
    intro:
      'Trang ngành tivi dựng sẵn: Sản phẩm nổi bật, banner, chính sách, bộ lọc, nhu cầu, Tư vấn nhanh, dòng SP, sắp xếp và lưới 98 tivi thật. Mặc định đóng băng; mở vùng nào thì vùng đó chạy thật (lọc, sắp xếp, nhu cầu đổi lưới SP), bấm SP gọi `onNavigate`.',
    parts: zoneParts(LISTING_ZONES),
  },
  PDPTemplate: {
    intro:
      'Trang chi tiết sản phẩm dựng sẵn: ảnh, tên, buybox đầy đủ, thông số, thông tin, đánh giá, SP tương tự và thanh mua dính đáy. Mặc định đóng băng; mở vùng cần cho luồng (vd buybox + thanh mua) để khách chọn quà / gói rồi bấm mua.',
    parts: zoneParts(PDP_ZONES),
  },
  CartTemplate: {
    intro: 'Trang Giỏ hàng dựng sẵn: header bước mua, hình thức nhận hàng, danh sách SP với khuyến mãi / quà / dịch vụ / mua kèm, ưu đãi đơn, mã giảm, điểm VIP và tổng tiền — đúng bố cục #/cart ở 1440 và 375. Mặc định đóng băng; mở vùng nào thì vùng đó chạy thật (tính lại tổng ngay).',
    parts: zoneParts(CART_ZONES),
  },
  CheckoutTemplate: {
    intro: 'Trang Thanh toán dựng sẵn: người nhận, từng lần giao với gói giao, ví voucher, yêu cầu khác, số tiền, phương thức, chi tiết thanh toán, đồng ý điều khoản và nút Thanh toán. Mặc định đóng băng; mở vùng nào thì vùng đó chạy thật.',
    parts: zoneParts(CHECKOUT_ZONES),
  },
  OrderTemplate: {
    intro: 'Trang kết quả đơn (Thankyou) dựng sẵn: trạng thái thanh toán, QR chuyển khoản, thông tin đơn, chi tiết giao hàng, khảo sát và về trang chủ. Prop `status` đổi 4 trạng thái.',
    parts: zoneParts(ORDER_ZONES),
  },

  // ── Card ──
  ProductCard: {
    intro:
      'Thẻ sản phẩm dùng chung mọi nơi liệt kê SP — trang chủ, trang ngành, PDP, khung chat Trợ lý. Gom giá, ưu đãi, đánh giá và giao hàng vào 1 thẻ để khách so nhanh rồi bấm sang trang sản phẩm. Có 3 dạng: lưới (grid), dòng ngang (row) và dòng gọn (mini).',
    parts: [
      { zone: 'Header', part: 'Ảnh sản phẩm', desc: 'Ảnh phóng theo khung vật thể · nhãn "Giảm x%" góc trên-trái · ô so sánh góc trên-phải (chỉ lưới listing) · label chương trình đè đáy ảnh (1 label dài hoặc chuỗi tối đa 3 chip).' },
      { zone: 'Body', part: 'Tag', desc: 'Tối đa 2 tag dưới ảnh: 1 Promo (Flash Sale ≤ 2 giờ · Quà · Deal HOT) + 1 Proof (Top 5 bán chạy · SP mới).' },
      { zone: 'Body', part: 'Tên sản phẩm', desc: 'Tối đa 2 dòng, luôn giữ chỗ đủ 2 dòng để giá các thẻ thẳng hàng.' },
      { zone: 'Body', part: 'Giá', desc: 'Giá bán + giá gạch khi có giảm.' },
      { zone: 'Footer', part: 'Đánh giá · đã bán', desc: 'Hàng ★ điểm · lượt đã bán.' },
      { zone: 'Footer', part: 'DeliveryBadge', desc: 'Badge giao 6h — luôn ở hàng riêng dưới hàng đánh giá (PO chốt 2026-10-07).' },
      { zone: 'Footer', part: 'Nút chữ "+ So sánh"', desc: 'Chỉ lưới listing — thay checkbox góc ảnh (QC 2026-11-10 / 11-16).' },
      { zone: 'Overlay', part: 'Tính năng nổi bật', desc: '`showFeats` — khối ngoài card trượt ra dưới mép, nền primary-50, tooltip thuật ngữ.' },
    ],

  },

  // ── Khung trang ──
  CoreHeader: {
    intro:
      'Đầu trang của mọi màn hình Core Flow. Hàng trên nền xanh có logo, ô tìm kiếm, giỏ hàng và tài khoản; hàng dưới (desktop) là 9 ngành hàng, rê vào mở mega menu. Mobile chỉ giữ hàng trên.',
    parts: [
      { zone: 'Header', part: 'Logo', desc: 'Desktop logo đầy đủ · mobile dấu tròn. Bấm về trang chủ.' },
      { zone: 'Body', part: 'Ô tìm kiếm', desc: 'Giãn hết chỗ còn lại, chữ gợi ý chạy; bấm chuyển sang trang Tìm kiếm.' },
      { zone: 'Body', part: 'Giỏ hàng · Tài khoản', desc: 'Nút giỏ (badge số SP) · chip tài khoản: chưa đăng nhập = nút "Đăng nhập", đã đăng nhập = voucher + tên + khu vực.' },
      { zone: 'Footer', part: 'Hàng 9 ngành', desc: 'Chỉ desktop, cao 40: icon + tên ngành + mũi tên.' },
      { zone: 'Overlay', part: 'Mega menu · Menu tài khoản', desc: 'Rê 1 ngành → bảng trắng nhiều cột + chip kênh · rê chip tài khoản → menu tài khoản.' },
    ],
  },
  CoreFooter: {
    intro: 'Chân trang của mọi màn hình Core Flow: số tổng đài gọi được, thông tin công ty, chính sách và dòng pháp lý.',
    parts: [
      { zone: 'Body', part: 'Tổng đài hỗ trợ', desc: 'Các số hotline, bấm gọi được.' },
      { zone: 'Body', part: 'Về công ty · Thông tin khác', desc: '2 cột link chính sách, tự xếp tối thiểu 200px / cột.' },
      { zone: 'Footer', part: 'Dòng pháp lý', desc: 'Thông tin doanh nghiệp, giấy phép.' },
    ],
  },
  CoreBottomNav: {
    intro: 'Thanh điều hướng nổi ở đáy màn hình mobile — 5 mục Trang chủ · Danh mục · Trợ lý · Thông báo · Tài khoản, mục đang chọn có nền xanh trượt theo.',
    parts: [
      { zone: 'Body', part: 'Vạch chọn', desc: 'Nền pill xanh trượt tới mục đang chọn.' },
      { zone: 'Body', part: '5 mục điều hướng', desc: 'Icon + chữ; Trợ lý chỉ có mascot 40px; Thông báo có badge số chưa đọc.' },
    ],
  },
  CoreQuiz: {
    intro:
      '"Tư vấn nhanh" cho khách chưa biết chọn tivi nào: trả lời 5 câu ngắn, hệ thống chấm điểm và đề xuất 3 model hợp nhất. Nằm ở trang ngành tivi, mở lại bằng nút "Tư vấn nhanh" ở thanh sắp xếp.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề · nút đóng', desc: 'Tên công cụ, thanh tiến độ 5 bước khi đang trả lời, "Bỏ qua" / "Làm lại" / đóng.' },
      { zone: 'Body', part: 'Câu hỏi', desc: 'Màn giới thiệu → mỗi bước 1 câu với các lựa chọn bấm nhanh.' },
      { zone: 'Body', part: 'ProductCard', desc: 'Kết quả: 3 model điểm cao nhất.' },
      { zone: 'Footer', part: 'Button', desc: '"Bắt đầu" ở màn giới thiệu · "So sánh 3 model" ở màn kết quả.' },
    ],
  },

  // ── Buybox ──
  PDPBuybox: {
    intro:
      'Thẻ mua hàng ở cột phải trang sản phẩm. Giúp khách chốt phiên bản, thấy đủ "Tổng dự kiến bạn trả" không phí ẩn, cùng mọi khuyến mãi, cam kết và gói dịch vụ trước khi bấm mua. Organism giữ state và tính tổng; từng khối là 1 molecule riêng.',
    parts: [
      { zone: 'Header', part: 'BuyboxVariantPicker', desc: 'Chọn phiên bản — chỉ khi SP có ≥ 2 phiên bản.' },
      { zone: 'Header', part: 'ScenarioPrice', desc: 'Tab Mua ngay | Trả chậm 0% (không nhãn "Tổng dự kiến" — QC 2026-11-16) + bảng phí + "Đã áp dụng ưu đãi"; giá đỏ chỉ khi Flash sale.' },
      { zone: 'Body', part: 'BuyboxVoucherChips', desc: 'Dòng chip phiếu "Giảm 1 triệu…" trên Khuyến mãi — bấm mở popup phiếu.' },
      { zone: 'Body', part: 'BuyboxPromoList', desc: 'Khuyến mãi tối đa 3 dòng: Chọn 1 → Quà đi kèm → PMH → May rủi (QC 2026-11-10).' },
      { zone: 'Body', part: 'BuyboxCondPromo', desc: '"Ưu đãi có điều kiện" — thu cũ / mua kèm / mua nhiều, chỉ hiển thị (QC 2026-11-10).' },
      { zone: 'Body', part: 'ScenarioDeliveryInfo', desc: 'Giao hàng 1 dòng — bấm xổ 2 hình thức (chỉ truyền thông, QC 2026-11-09).' },
      { zone: 'Body', part: 'BuyboxGuarantee', desc: 'Dải cam kết của SP — bấm mở popup "Cam kết khi mua tại Điện Máy Xanh".' },
      { zone: 'Footer', part: 'BuyboxPaymentPromos', desc: 'Ưu đãi thanh toán cuộn ngang.' },
      { zone: 'Footer', part: 'BuyboxServicePackages', desc: '"Dịch vụ vượt trội" — radio gói (tiêu chuẩn · Lắp đặt · An tâm, Figma QC 2026-11-24) + BuyboxAddons khung treo với tivi.' },
      { zone: 'Overlay', part: 'BuyboxPromoSheet', desc: 'Đủ khuyến mãi 4 nhóm, mở từ "Xem chi tiết" / dòng gom / "Xem thêm".' },
      { zone: 'Overlay', part: 'BuyboxBanner · BuyboxStores', desc: 'Khi bật `withAddons`: banner + siêu thị trưng bày ngay dưới thẻ. Khối "Mua kèm cho máy này" (BuyboxAddons part="context") GỠ — QC 2026-11-24 #3.' },
    ],
  },
  BuyboxVariantPicker: {
    intro: 'Dải chọn phiên bản (cỡ màn hình, dung lượng…) và màu ở đầu buybox — 1 hàng cuộn ngang. Đổi phiên bản là giá và tổng dự kiến đổi theo. Chỉ hiện khi SP có từ 2 phiên bản hoặc 2 màu.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề trục', desc: '"Kích thước" / "Dung lượng" 13/600 — không kèm phiên bản đang chọn (QC 2026-11-12).' },
      { zone: 'Body', part: 'Dải phiên bản', desc: '1 hàng cuộn ngang (vuốt / kéo chuột): ô tên + giá, đang chọn viền xanh 2px; hết hàng chữ mờ + badge "Hết hàng" đè viền trên thẻ.' },
      { zone: 'Body', part: 'Dải "Màu sắc"', desc: 'Chip bo tròn chấm màu 16 + tên — chỉ khi SP > 1 màu.' },
      { zone: 'Overlay', part: 'Chevron trái / phải', desc: 'Nút tròn 28 hai bên, chỉ hiện khi còn chỗ cuộn về phía đó.' },
    ],
  },
  BuyboxPrice: {
    intro: 'Khối giá đầu buybox — cho khách thấy số tiền thật phải trả và vì sao ra số đó: tổng dự kiến, giảm giá, voucher đã áp, bảng chi tiết phí và giờ giao dự kiến.',
    parts: [
      { zone: 'Header', part: 'Nhãn kịch bản', desc: '"Giá dự kiến" / "Mua giá thường" 12 đậm viết hoa — không kịch bản thì không nhãn (QC 2026-11-16 bỏ "Tổng dự kiến bạn trả").' },
      { zone: 'Body', part: 'Hàng giá', desc: 'Giá tổng (to hơn khi giảm > 20%, ĐỎ chỉ khi kịch bản còn hiệu lực — `red`) · giá gạch + % · nút chevron mở bảng phí · "Đã áp dụng ưu đãi" + icon Voucher.' },
      { zone: 'Footer', part: 'ScenarioDeliveryInfo', desc: 'Có `ship`: dòng giao 1 dòng (QC 2026-11-11, bỏ 2 thẻ). Không có: DeliveryBadge "6h" + "Dự kiến trước HH:MM hôm nay".' },
      { zone: 'Overlay', part: 'Bảng chi tiết giá', desc: 'Nổi dưới hàng giá: từng dòng phí + icon (i) mở tooltip giải thích · Tổng dự kiến (QC 2026-11-10, trước: Tạm tính).' },
    ],
  },
  BuyboxPromoList: {
    intro: 'Khung tóm tắt khuyến mãi trong buybox — tối đa 3 dải phiếu đánh số, xếp theo thứ tự ưu tiên, phần thừa cắt. Dải đầu "Chọn 1" cho khách đổi quà / giảm tiền ngay tại chỗ; mọi dải khác + link "Xem chi tiết" mở popup liệt kê đủ.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề "Khuyến mãi"', desc: 'Link "Xem chi tiết ›" góc phải — LUÔN hiện (QC 2026-11-16 #8).' },
      { zone: 'Body', part: 'Dải chọn 1', desc: 'CHỈ lựa chọn đang chọn (mặc định Giảm tiền, không kèm giá). Bấm mở danh sách chọn.' },
      { zone: 'Body', part: 'Dải chương trình', desc: 'Quà đi kèm → PMH (gom) → May rủi (gom) → Mua nhiều / Khác. Mọi dải là nút mở popup; chữ dài tự cuộn đồng bộ 30px/s. Không còn dòng "Xem thêm" (QC 2026-11-12).' },
      { zone: 'Footer', part: 'Dòng "Chọn quà khác"', desc: 'Dưới dải chọn 1, chỉ lần đầu vào PDP của SP đó.' },
      { zone: 'Overlay', part: 'Danh sách chọn 1', desc: 'Radio nổi rộng bằng dải, ảnh quà / icon phiếu; chọn xong / bấm ngoài / Esc thì đóng.' },
    ],
  },
  BuyboxVoucherChips: {
    intro: 'Dòng chip phiếu mua hàng SP này nhận được, ngay trên khối Khuyến mãi. Cả dòng là 1 nút mở popup danh sách phiếu.',
    parts: [
      { zone: 'Body', part: 'Chip "Giảm …"', desc: 'Đỏ nhạt viền đỏ, cao 24, bo 4 — khung cao 1 hàng, chip tràn bị ẩn.' },
      { zone: 'Body', part: 'Mũi tên ›', desc: 'Chỉ hiện khi có chip bị ẩn.' },
    ],
  },
  VoucherTicket: {
    intro: 'Một tấm vé phiếu mua hàng cao 80px — cuống icon, đường xé, rồi thân chữ với ô chọn.',
    parts: [
      { zone: 'Body', part: 'Cột 1 — cuống icon', desc: 'Nền đặc (xanh đủ điều kiện · xám chưa đủ), icon phiếu trắng 24.' },
      { zone: 'Body', part: 'Cột 2 — đường xé', desc: 'SVG 7×80 — khoét nửa tròn 2 mép + 8 lỗ tròn, cùng màu cuống.' },
      { zone: 'Body', part: 'Cột 3 — tiêu đề · mô tả', desc: 'Tiêu đề 1 dòng, mô tả 2 dòng — chưa đủ điều kiện thì lý do cam thay chỗ mô tả.' },
      { zone: 'Body', part: 'Cột 3 — ô chọn / nút Nhận', desc: 'Vòng tròn 16 (đã nhận) hoặc nút "Nhận" (chưa nhận).' },
      { zone: 'Body', part: 'Cột 3 — nút chi tiết', desc: 'Chevron ngay dưới ô chọn — mở panel điều kiện.' },
      { zone: 'Footer', part: 'Panel chi tiết phiếu', desc: 'Rộng hết vé · Hạn sử dụng · "Ưu đãi" + "Áp dụng cho sản phẩm" cùng hàng · Điều kiện sử dụng (bỏ hàng mã phiếu — QC 2026-11-12).' },
    ],
  },
  PDPVoucherSheet: {
    intro: 'Popup "Phiếu mua hàng của bạn" của PDP — danh sách vé chia 2 nhóm, dùng khung BottomSheet desktopPopup.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + mô tả', desc: '"Phiếu mua hàng của bạn" + "Phiếu mua hàng đã được tự động áp dụng với mức giảm cao nhất." (QC 2026-11-12).' },
      { zone: 'Body', part: 'Phiếu đang có (N)', desc: 'Vé đã nhận + đủ điều kiện, áp / bỏ được.' },
      { zone: 'Body', part: 'Chưa nhận hoặc chưa đủ điều kiện (N)', desc: 'Vé chưa nhận (nút "Nhận") và vé đã nhận nhưng chưa dùng được.' },
    ],
  },
  BuyboxBanner: {
    intro: 'Banner chiến dịch dạng dải trượt 3:1 trong cột mua PDP, ngay trên khối Mua kèm — tự chuyển, vuốt / kéo, chỉ trình bày.',
    parts: [
      { zone: 'Body', part: 'Dải ảnh', desc: '`pdp-buybox-banner-track` — cuộn ngang snap từng banner, ảnh object-cover.' },
      { zone: 'Overlay', part: 'Chấm vị trí', desc: '`pdp-buybox-banner-dots` — đáy giữa, không bấm.' },
    ],
  },
  BuyboxCondPromo: {
    intro: 'Khối ưu đãi có điều kiện ngay dưới khung Khuyến mãi: thu cũ đổi mới và (ngành ICT) ưu đãi Học sinh - Sinh viên — cần thêm điều kiện nên tách khỏi khung, không trừ vào giá. Mỗi dòng dẫn tới trang chương trình.',
    parts: [
      { zone: 'Body', part: 'Dòng thu cũ', desc: 'Link cả dòng nền xanh nhạt · minh hoạ hộp 24 · "Thu cũ - Đổi mới trợ giá đến <số tiền đỏ>" 14/20 đậm · chevron 14 xanh (QC 2026-12-01 đợt 22, Figma 9:1009).' },
      { zone: 'Body', part: 'Thẻ HSSV', desc: 'Thẻ riêng `pdp-edu-promo`, CHỈ ngành ICT (`edu`), dưới thu cũ · nền hồng nhạt · minh hoạ học sinh 24 · "Giảm thêm <500.000đ đỏ> cho Học sinh - Sinh viên" · chevron (QC 2026-12-01 đợt 22, Figma 9:1601).' },
    ],
  },
  BuyboxVoucherRow: {
    intro: 'Nút mời khách đăng nhập để nhận phiếu mua hàng. ĐANG ẨN trên PDP (QC 2026-11-10, PO duyệt) — giữ trong DS để bật lại.',
    parts: [{ zone: 'Body', part: 'Nút đăng nhập', desc: 'Nền xanh nhạt + vệt sáng nghiêng chạy ngang.' }],
  },
  BuyboxGuarantee: {
    intro: 'Dải "Cam kết Điện máy XANH" trong buybox — nhắc giao hàng, đổi trả, bảo hành, lắp đặt của chính SP ngay cạnh nút mua, cùng UI dải quyền lợi trang chủ (tự cuộn, rê xem chi tiết).',
    parts: [
      { zone: 'Body', part: 'PolicyStrip size="sm"', desc: 'Mỗi mục: icon đặc xanh 16 · tiêu đề xanh 12 đậm · mô tả xám 12 — 1 hàng tự cuộn, nhân đôi để vòng liền.' },
      { zone: 'Overlay', part: 'Tooltip', desc: 'Nền tối rộng 240 phía trên dải — nguyên văn cam kết (rê / focus).' },
      { zone: 'Overlay', part: 'Popup cam kết', desc: 'Bấm dải → xổ ngay dưới, liệt kê đủ cam kết (tiêu đề · mô tả · nguyên văn); bấm ngoài / Esc / X đóng.' },
    ],
  },
  BuyboxPaymentPromos: {
    intro: 'Khối "Ưu đãi thanh toán" trong buybox: ưu đãi theo ngân hàng, ví, thẻ — áp ở bước thanh toán nên tách riêng khỏi khuyến mãi sản phẩm.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề "Ưu đãi thanh toán (N)"', desc: 'Ngăn với khối trên bằng đường kẻ.' },
      { zone: 'Body', part: 'Dải thẻ ưu đãi', desc: 'Cuộn ngang, bắt điểm theo thẻ: logo 40px · tiêu đề 1 dòng · điều kiện 2 dòng · chevron.' },
    ],
  },
  BuyboxServicePackages: {
    intro: 'Khối "Dịch vụ vượt trội" ở cuối buybox — chọn gói an tâm, bật / tắt dịch vụ con; giá gói cộng thẳng vào tổng dự kiến. Với tivi, thẻ khung treo nằm ngay dưới các gói.',
    parts: [
      { zone: 'Body', part: 'Thẻ gói (ServiceType)', desc: 'Đầu: radio 20 · tên 14/600 · icon (Lắp đặt / An tâm) · giá "+X" + giá gạch dưới. 3 kiểu basic · install · care (QC 2026-11-24, Figma).' },
      { zone: 'Body', part: 'Nhãn gói (ServiceBadge)', desc: 'PHỔ BIẾN (gradient xanh) · KHUYÊN DÙNG (xám → đen, chữ vàng nhạt) — nhô lên 10px góc phải trên.' },
      { zone: 'Body', part: 'Dịch vụ con (ServiceList / ServiceCard)', desc: 'Chưa chọn: chấm · đang chọn: thẻ trắng ô chọn 16 · giá 12/18 + giá gạch 10/16; dòng bắt buộc mờ.' },
      { zone: 'Body', part: 'Nút "Xem quyền lợi và tùy chỉnh gói"', desc: 'Gói An tâm đang chọn — nền vàng Warning/100, chữ 14/600 — mở BuyboxServiceSheet.' },
      { zone: 'Footer', part: 'BuyboxAddons', desc: 'Thẻ khung treo (tivi) — truyền qua children.' },
    ],
  },
  BuyboxServiceSheet: {
    intro: 'Popup tuỳ chỉnh gói An tâm: bật / tắt từng dịch vụ, chọn thời hạn bảo hành, xem tiền dịch vụ đã chọn. Khung BottomSheet desktopPopup.',
    parts: [
      { zone: 'Header', part: 'Tên gói + mô tả', desc: 'Tiêu đề = tên gói. Khối "Quyền lợi của gói" ẩn (QC 2026-11-16 #14).' },
      { zone: 'Body', part: 'Thẻ dịch vụ', desc: 'Ô chọn · tên + "Bắt buộc" · mô tả · giá đỏ trên giá gạch (#15).' },
      { zone: 'Body', part: 'Chip thời hạn', desc: '4 chip cao 24 giữa tên và mô tả: 6 | 12 | 18 | 24 tháng hoặc 1 | 2 | 3 | 4 năm — chỉ dịch vụ bảo hành đang chọn (#13, QC UI 2026-11-17).' },
      { zone: 'Body', part: 'Xem quyền lợi', desc: 'Text button + chevron góc dưới phải mỗi thẻ, luôn hiện — mở / thu danh sách quyền lợi (`benefits`).' },
      { zone: 'Footer', part: 'Tiền dịch vụ + Xác nhận', desc: 'Tổng đỏ 18/600 · nút cao 48 bo 12.' },
    ],
  },
  BuyboxPromoSheet: {
    intro: 'Popup "Khuyến mãi được nhận" mở từ khung Khuyến mãi: liệt kê đủ khuyến mãi của SP theo đúng 4 nhóm của khung (QC 2026-11-10). Mobile trượt từ đáy, desktop hộp giữa (BottomSheet desktopPopup).',
    parts: [
      { zone: 'Header', part: 'Tiêu đề · nút đóng', desc: '"Khuyến mãi được nhận (N)" + mô tả · thanh nắm (mobile) + X. Dính khi cuộn.' },
      { zone: 'Body', part: 'Giảm ngay / Chọn quà', desc: 'Giảm thẳng · Chọn 1 trong N (radio, đổi luôn trên buybox) · Giao hàng chọn 1 trong 2.' },
      { zone: 'Body', part: 'Quà đi kèm · Phiếu mua hàng · Cơ hội trúng thưởng', desc: 'Mỗi nhóm 1 thẻ: icon màu nhóm · tiêu đề 15 · chip "N ưu đãi" · tick màu nhóm. PMH tách Liên quan sản phẩm / Ngành khác. Nhóm rỗng ẩn.' },
    ],
  },
  BuyboxWarrantyCompare: {
    intro: 'Bảng so sánh "Bảo hành hãng ↔ Gói 1 đổi 1" trả lời câu "trả thêm bao nhiêu thì được gì?". Nằm cuối danh sách Cam kết, chỉ hiện khi SP có giá gói 1 đổi 1.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + số tiền chênh', desc: 'Luôn nêu số tiền cụ thể.' },
      { zone: 'Body', part: 'Bảng so sánh', desc: '2 cột: Bảo hành hãng · Gói 1 đổi 1.' },
      { zone: 'Footer', part: 'Nút chọn gói', desc: 'Chọn gói 1 đổi 1 → cộng chênh vào tổng + bảng phí.' },
    ],
  },
  BuyboxAddons: {
    intro: 'Gợi ý mua kèm đúng ngữ cảnh sản phẩm: khung treo hợp cỡ + chuẩn VESA của tivi (thẻ dưới Gói dịch vụ), khối Mua kèm loa thanh cùng hãng. Món đã chọn cộng vào tổng với giá mua kèm.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề khối', desc: '"Mua kèm tiết kiệm đến X%" (desktop) / "Mua kèm sản phẩm giảm đến X%" (mobile), X đỏ.' },
      { zone: 'Body', part: 'Thẻ món mua kèm', desc: 'Danh sách phẳng tối đa 3 · ô chọn vuông · ảnh 56 · tên 2 dòng · giá + gạch + % · khoá khi ngành đủ số lượng / chương trình chọn 1 đã có SP.' },
      { zone: 'Footer', part: '"Xem thêm N sản phẩm ›"', desc: 'Text button khi còn SP ẩn — mở BuyboxAddonSheet.' },
    ],
  },
  BuyboxAddonSheet: {
    intro: 'Popup "Mua kèm khuyến mãi sốc": xem đủ SP mua kèm theo tab [Ngành] + [Hãng], mỗi hãng 1 chương trình chọn 1. Lựa chọn là nháp, "Chọn sản phẩm" mới áp.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề · nút đóng', desc: '"Mua kèm khuyến mãi sốc" — khung BottomSheet desktopPopup.' },
      { zone: 'Body', part: 'Tab ngành + hãng', desc: '"Loa thanh LG (1)", "Tai nghe Sony (4)"… — dính đầu thân, không tab Gợi ý (QC 2026-11-16).' },
      { zone: 'Body', part: 'Nhóm chương trình', desc: 'Tiêu đề 14/700 + chip "Chọn 1" / "Đã chọn 1/1" · tối đa 3 thẻ + "Xem thêm N sản phẩm".' },
      { zone: 'Footer', part: 'Đếm + "Chọn sản phẩm"', desc: '"Đã chọn: N sản phẩm" · nút cao 44 bo 12.' },
    ],
  },
  BuyboxStores: {
    intro: 'Khối "Siêu thị có hàng trưng bày": siêu thị gần nhất còn hàng để khách xem tận mắt / giữ hàng, kèm popup tra cứu theo phiên bản + tỉnh / phường (mẫu TGDĐ).',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + khu vực', desc: '"Siêu thị có hàng trưng bày" 14/20 không in hoa (QC 2026-11-12) · tên khu vực bên phải.' },
      { zone: 'Body', part: 'Thẻ siêu thị', desc: 'Tối đa 3 còn hàng: tên + "Có máy trưng bày" · địa chỉ + km · "Xem bản đồ" · "Đặt giữ hàng".' },
      { zone: 'Footer', part: 'Nút xem thêm', desc: '"Xem tất cả N siêu thị có hàng" / "… khu vực khác" — mở popup.' },
      { zone: 'Overlay', part: 'Popup tra cứu', desc: 'Chip phiên bản · dropdown tự dựng Tỉnh / Thành + Phường / Xã · đếm còn hàng · danh sách kèm địa chỉ cũ.' },
    ],
  },

  // ── Trợ lý ──
  CoreAssistant: {
    intro:
      'Trợ lý ĐMX có mặt trên mọi trang: nút nổi góc phải dưới mở khung chat hỏi đáp chọn sản phẩm, gợi SP ngay trong luồng chat (không mở sheet / modal). Desktop là khung 400px bên phải, mobile toàn màn hình.',
    parts: [
      { zone: 'Header', part: 'AssistantChatHeader', desc: 'Mascot + tên · lịch sử · mở rộng · đóng.' },
      { zone: 'Body', part: 'AssistantWelcome', desc: 'Màn chào + chip gợi ý khi chưa có tin nhắn.' },
      { zone: 'Body', part: 'AssistantMessage', desc: 'Luồng tin nhắn của khách và Trợ lý, kèm thẻ SP.' },
      { zone: 'Footer', part: 'AssistantComposer', desc: 'Ô nhập câu hỏi.' },
      { zone: 'Overlay', part: 'AssistantLauncher', desc: 'Nút nổi + bong bóng nhắc khi khung chat đóng.' },
    ],
  },
  AssistantLauncher: {
    intro: 'Lối vào Trợ lý ĐMX khi khung chat đang đóng: nút mascot nổi góc phải dưới kèm bong bóng gợi ý theo ngữ cảnh trang.',
    parts: [
      { zone: 'Body', part: 'Bong bóng gợi ý', desc: 'Câu nhắc (bấm mở chat) + X để tắt.' },
      { zone: 'Footer', part: 'Nút mascot', desc: 'Nút tròn 48px mở khung chat.' },
    ],
  },
  AssistantChatHeader: {
    intro: 'Thanh đầu khung chat Trợ lý: nhận diện Trợ lý ĐMX và các thao tác của khung (lịch sử, mở rộng, đóng).',
    parts: [
      { zone: 'Header', part: 'AiAvatar + tên', desc: 'Mascot nhìn phải + "Trợ lý ĐMX".' },
      { zone: 'Body', part: 'Lịch sử · Mở rộng', desc: 'Nút lịch sử trò chuyện · pill xám "Mở rộng".' },
      { zone: 'Footer', part: 'Nút đóng', desc: 'Đóng khung chat.' },
    ],
  },
  AssistantWelcome: {
    intro: 'Màn chào trong khung chat khi chưa có tin nhắn — lời chào và câu hỏi gợi ý để khách bắt đầu bằng 1 lần bấm.',
    parts: [
      { zone: 'Header', part: 'AiAvatar', desc: 'Mascot 48px.' },
      { zone: 'Body', part: 'Lời chào · chip gợi ý', desc: 'Bấm chip là gửi câu hỏi luôn.' },
      { zone: 'Footer', part: 'Ghi chú', desc: 'Thông tin lưu trò chuyện.' },
    ],
  },
  AssistantMessage: {
    intro: 'Một tin nhắn trong luồng chat Trợ lý — của khách (bong bóng xanh bên phải) hoặc của Trợ lý (chữ trả lời + điều kiện đã hiểu + thẻ SP + chip hỏi tiếp).',
    parts: [
      { zone: 'Header', part: 'Bong bóng tin nhắn', desc: 'Khách: bong bóng xanh · Trợ lý: chữ trả lời hoặc chấm "đang trả lời".' },
      { zone: 'Body', part: 'Chip "Em hiểu mình cần"', desc: 'Điều kiện Trợ lý đã hiểu (ngành, ngân sách…).' },
      { zone: 'Body', part: 'ProductCard', desc: 'Thẻ SP dòng gọn (mini) sinh ngay trong luồng chat.' },
      { zone: 'Footer', part: 'Chip hỏi tiếp', desc: 'Câu hỏi gợi ý tiếp theo.' },
    ],
  },
  AssistantComposer: {
    intro: 'Ô nhập câu hỏi ở đáy khung chat Trợ lý: đính kèm, gõ chữ tự giãn, micro và nút gửi. Enter gửi, Shift+Enter xuống dòng.',
    parts: [
      { zone: 'Body', part: 'Đính kèm · ô chữ · micro', desc: 'Nút + · ô chữ tự giãn · micro.' },
      { zone: 'Footer', part: 'Nút gửi', desc: 'Xám khi trống / đang trả lời, xanh khi có chữ.' },
    ],
  },

  // ── Trang chủ ──
  HomeWinterBanner: {
    intro: 'Banner đầu trang chủ theo mùa ("Mùa đông không lạnh") — lưới bento dẫn thẳng vào 5 ngành mùa lạnh.',
    parts: [{ zone: 'Body', part: 'Ô ngành', desc: 'Desktop 3 cột (Máy sưởi cao 2 hàng) · mobile 1 banner lớn + 4 ô 2×2. Bấm ô → trang ngành.' }],
  },
  HomeCategoryMenu: {
    intro: 'Khối Danh mục trang chủ: lưới ngành hàng cuộn ngang kèm ô livestream đang phát ở đầu (desktop). Chỉ 4 ngành lõi bấm được vào trang ngành.',
    parts: [
      { zone: 'Header', part: 'LiveStream', desc: 'Ô livestream (desktop, 1/6 bề ngang).' },
      { zone: 'Body', part: 'Lưới danh mục', desc: 'Desktop 2 × 8 cuộn ngang · mobile 2 × 4. Ảnh căn đáy theo kích thước thật.' },
      { zone: 'Footer', part: 'Chevron · thanh chỉ báo', desc: 'Chevron 2 bên (desktop) · thanh chỉ báo cuộn (mobile).' },
    ],
  },
  HomeFlashSale: {
    intro: 'Khối Flash Sale trang chủ — deal giờ vàng trong ngày với đồng hồ đếm ngược và thanh suất còn lại để tạo cảm giác khẩn cấp.',
    parts: [
      { zone: 'Header', part: 'Tab Flash Sale + đồng hồ', desc: 'Tab xanh kiểu folder · đồng hồ đếm tới 0h.' },
      { zone: 'Body', part: 'HomeRail', desc: 'Dải 12 thẻ Flash Sale tự cuộn: % giảm · tên · giá đỏ · thanh suất.' },
      { zone: 'Footer', part: 'Button', desc: 'Ô "Xem thêm" cuối dải + nút "Xem thêm" dưới khối.' },
    ],
  },
  HomeSeasonal: {
    intro: 'Khối SP theo mùa / xu hướng trang chủ — 3 tab folder đổi theo lịch mùa vụ, mỗi tab 1 dải ProductCard tự cuộn.',
    parts: [
      { zone: 'Header', part: 'HomeFolderTabs', desc: 'MÙA MƯA · HOT TREND · HÀNG MỚI VỀ.' },
      { zone: 'Body', part: 'HomeRail', desc: 'Dải ProductCard tự cuộn 1 thẻ / 5s.' },
      { zone: 'Footer', part: 'Ô "Xem thêm"', desc: 'Cuộn quá cuối → vòng tròn tiến trình, đủ 100% sang trang của tab.' },
    ],
  },
  HomeSuggest: {
    intro: '"Gợi ý cho bạn" — lưới sản phẩm lớn nhất trang chủ, lọc theo các ngành CE lớn bằng dải tab dính khi cuộn.',
    parts: [
      { zone: 'Header', part: 'HomeFolderTabs', desc: 'Sản phẩm nổi bật · Máy giặt · Máy lạnh · Tủ lạnh · Tivi — dính dưới header khi cuộn.' },
      { zone: 'Body', part: 'ProductCard', desc: 'Lưới desktop 6 cột · mobile 2 cột, lượt đầu 12 SP.' },
      { zone: 'Footer', part: 'Button', desc: '"Xem thêm" mở thêm tại chỗ; tab nổi bật hết SP thì ẩn · tab ngành đủ 24 thì "Xem tất cả {ngành}".' },
    ],
  },
  HomeHousehold: {
    intro: 'Khối "Đồ gia dụng" trang chủ — tab Nhà cửa | Nhà bếp, chọn ngành để xem ngay SP bán chạy, chip hãng dẫn sang listing lọc hãng.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + HomeFolderTabs', desc: '"Đồ gia dụng" · tab Nhà cửa | Nhà bếp.' },
      { zone: 'Body', part: 'Banner (desktop)', desc: 'Cột 240: tên nhóm · tiêu đề vàng · "Giảm đến X%" · "Khám phá ngay".' },
      { zone: 'Body', part: 'Dải ô ngành', desc: '"Sản phẩm nổi bật" · ≤ 8 ngành · "Xem thêm".' },
      { zone: 'Body', part: 'Chip hãng + "Xem tất cả"', desc: '≤ 10 hãng theo SP đang hiện; "Xem tất cả" link chữ (desktop) / chip (mobile).' },
      { zone: 'Body', part: 'HomeRail + ProductCard', desc: '≤ 15 SP, desktop 4,5 thẻ / màn · mobile 2,2.' },
    ],
  },
  HomeIct: {
    intro: 'Khối "Điện thoại, Laptop" trang chủ — lưới 11 ngành ICT, lối sang hàng công nghệ.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Điện thoại, Laptop" (không nút Xem tất cả).' },
      { zone: 'Body', part: 'Ô ngành', desc: 'Ô viền [ảnh] tên ngành — desktop 6 cột · mobile 3 cột.' },
      { zone: 'Footer', part: 'Ô "Xem tất cả"', desc: 'Ô cuối lưới → listing Điện thoại.' },
    ],
  },
  HomeDealStores: {
    intro: 'Khối "Gian hàng ưu đãi" trang chủ — 4 banner dọc dẫn sang các chiến dịch đang chạy trên dienmayxanh.com.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Gian hàng ưu đãi".' },
      { zone: 'Body', part: 'Banner gian hàng', desc: '`<a>` mở tab mới — desktop 4 cột · mobile cuộn 2,2 ô.' },
    ],
  },
  HomeBestSeller: {
    intro: 'Dải "Gia dụng giá rẻ dưới 1 triệu" trang chủ — SP giá dưới 1 triệu bán chạy ngoài nhóm CE lớn, mỗi ngành 1 SP, tự cuộn.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: 'Tiêu đề section IN HOA.' },
      { zone: 'Body', part: 'HomeRail + ProductCard', desc: '12 thẻ tự cuộn 3s, chevron trắng mờ; mọi thẻ mang nhãn cúp "Top 5 bán chạy trong tháng".' },
    ],
  },
  HomeUsed: {
    intro: 'Khối Máy cũ / Hàng trưng bày trang chủ — lối vào hàng giá tốt theo ngành, 2 tab folder.',
    parts: [
      { zone: 'Header', part: 'HomeFolderTabs', desc: 'Máy cũ · Hàng trưng bày.' },
      { zone: 'Body', part: 'Ô ngành', desc: 'Desktop 7 ngành (ảnh 96) · mobile 5 ngành (ảnh 72).' },
      { zone: 'Footer', part: 'Ô "Xem thêm"', desc: 'Mở trang máy đổi trả dienmayxanh.com tab mới.' },
    ],
  },
  HomeBrandBanner: {
    intro: 'Banner thương hiệu ĐMX trải hết bề ngang trang chủ — 1 ảnh chiến dịch, chỉ trình bày.',
    parts: [{ zone: 'Body', part: 'Ảnh banner', desc: 'Tỉ lệ 3:1, bo 24 desktop / 12 mobile.' }],
  },
  HomeSpecials: {
    intro: 'Khối Chuyên trang trang chủ — lối vào các dịch vụ thu cũ, trả chậm, doanh nghiệp, thợ qua lưới 4 banner.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + HomeTrustLine', desc: 'Tiêu đề + dải 3 cam kết.' },
      { zone: 'Body', part: 'Banner chuyên trang', desc: 'Lưới 2 × 2 banner 3:1.' },
    ],
  },
  HomeBrandMall: {
    intro: 'Khối "Fan club hãng" trang chủ — 20 hãng bán chạy, mỗi hãng 1 thẻ lớn dẫn thẳng vào các ngành của hãng.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + HomeTrustLine', desc: 'Tiêu đề + dải 3 cam kết.' },
      { zone: 'Body', part: 'HomeRail', desc: 'Dải thẻ hãng: ảnh cụm SP + logo · "Xem thế giới của {hãng}" · mô tả 3 dòng.' },
      { zone: 'Footer', part: 'Ngành của hãng', desc: 'Cuối mỗi thẻ: 3 ngành nhiều SP nhất, ngăn "|".' },
    ],
  },
  HomeSocial: {
    intro: 'Khối nội dung mạng xã hội của ĐMX trên trang chủ — bài YouTube, TikTok, Facebook giúp tạo tin cậy và giữ khách lâu hơn.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + tab nền tảng', desc: 'Tất cả · YouTube · TikTok · Facebook.' },
      { zone: 'Body', part: 'Thẻ bài đăng', desc: 'Dải cuộn: khung 16:9 · loại nội dung + nền tảng · tiêu đề 2 dòng · lượt xem · ngày.' },
    ],
  },
  HomeTagCloud: {
    intro: '"Mọi người cũng tìm kiếm" — cụm từ khoá xu hướng ở cuối trang chủ, bấm là sang trang Tìm kiếm.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: 'Tiêu đề section.' },
      { zone: 'Body', part: 'Chip từ khoá', desc: '12 chip = ngành + hãng bán chạy, xuống dòng tự do.' },
    ],
  },
  HomeRecentlyViewed: {
    intro: 'Dải "Sản phẩm đã xem" trang chủ — đưa khách quay lại SP vừa xem. Chỉ hiện khi có lịch sử xem.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + "Xóa tất cả"', desc: 'Xoá toàn bộ lịch sử.' },
      { zone: 'Body', part: 'ProductCard', desc: 'Dạng dòng ngang (row), mỗi thẻ có X bỏ khỏi danh sách.' },
    ],
  },
  LiveStream: {
    intro: 'Phiên livestream bán hàng đang phát, 2 dạng: ô trong khối Danh mục trang chủ (tile) và thẻ nổi góc dưới trái mọi trang (overlay) — thẻ nổi chỉ hiện khi có phiên.',
    parts: [
      { zone: 'Header', part: 'Nhãn LIVE + người xem', desc: 'Nhãn đỏ + số người xem trên lớp phủ tối.' },
      { zone: 'Body', part: 'Video', desc: 'Tự phát không tiếng, lặp. Không có phiên → ô gạch chéo (tile).' },
      { zone: 'Footer', part: 'Tên phiên', desc: 'Tối đa 2 dòng. Thẻ nổi có thêm nút X tắt.' },
    ],
  },
  PolicyStrip: {
    intro: 'Dải 7 quyền lợi / chính sách mua hàng chạy ngang liên tục (freeship, trả góp 0%, bảo hành…). Lặp nhiều vị trí trên trang chủ và đặt dưới banner trang ngành.',
    parts: [{ zone: 'Body', part: 'Mục quyền lợi', desc: 'Icon đặc xanh · tiêu đề xanh đậm · mô tả xám; cả hàng chạy 40s, rê / focus dừng.' }],
  },
  HomeFolderTabs: {
    intro: 'Dải tab kiểu folder dùng chung các khối trang chủ (Theo mùa, Gợi ý cho bạn, Máy cũ): tab đang chọn là folder trắng nối liền khung nội dung bên dưới.',
    parts: [
      { zone: 'Header', part: 'Tab', desc: 'Chữ IN HOA 15. Đang chọn: trắng, 2 cạnh cong chữ S · chưa chọn: xám nhạt.' },
      { zone: 'Body', part: 'Khung nội dung', desc: 'Do khối cha dựng; góc trên phía tab đầu / cuối đang chọn vuông (`folderPanelRadius`).' },
    ],
  },
  HomeRail: {
    intro: 'Dải cuộn ngang dùng chung các khối trang chủ (Flash Sale, Theo mùa, Gian hàng hãng): bắt điểm theo thẻ, chevron 2 mép và tuỳ chọn tự cuộn.',
    parts: [
      { zone: 'Body', part: 'Dải thẻ', desc: 'Nội dung truyền qua children; lưới cột do `railClassName` quyết định.' },
      { zone: 'Overlay', part: 'Chevron 2 mép', desc: 'Nút trắng 40 chồng mép, ẩn ở đầu / cuối dải.' },
    ],
  },
  HomeTrustLine: {
    intro: 'Dải 3 cam kết ngắn (Đổi trả 15 ngày · Chính hãng 100% · Miễn phí vận chuyển) đặt ở đầu khối Gian hàng hãng và Chuyên trang.',
    parts: [{ zone: 'Body', part: 'Mục cam kết', desc: 'Icon đặc + chữ xanh 13. Mobile chạy liên tục sang trái, desktop đứng yên.' }],
  },

  // ── PDP ──
  PDPGallery: {
    intro: 'Khối ảnh đầu trang sản phẩm: ảnh SP khung 3:2, xoay 360°, ảnh khách chụp thực tế và bình luận nổi bật chạy góc ảnh — giúp khách xem SP thật kỹ.',
    parts: [
      { zone: 'Header', part: 'Nhãn xếp hạng · bộ đếm', desc: 'Nhãn pill góc trên-trái (BRD) · bộ đếm ảnh.' },
      { zone: 'Body', part: 'Khung xem chính', desc: 'Video (tivi) / ảnh / xoay 360° / ảnh thực tế · chevron đi vòng · bình luận 4–5★ chạy góc dưới phải (chỉ khi > 3 bài tốt) + X 28px góc trên-trái.' },
      { zone: 'Footer', part: 'Dải thumb', desc: 'Thumb cuộn ngang (ô video có nút play) + ô "360°" + ô "Ảnh tại siêu thị".' },
    ],
  },
  PDPSpecs: {
    intro: 'Khối "Thông số kỹ thuật" trang sản phẩm: 5 thông số quan trọng nhất dạng bento trước, bảng đầy đủ theo nhóm trong popup khi cần.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: 'h2 "Thông số kỹ thuật".' },
      { zone: 'Body', part: 'Bento thông số', desc: 'Luôn đủ 5 ô thông số (desktop 3 cột · mobile 2 cột).' },
      { zone: 'Footer', part: 'Ô "Xem chi tiết"', desc: 'Nền trắng viền mảnh — mở bảng thông số đầy đủ.' },
      { zone: 'Footer', part: 'children (PDPInfo)', desc: 'Trang chi tiết lồng "Thông tin sản phẩm" cuối khối.' },
      { zone: 'Overlay', part: 'Popup bảng thông số', desc: 'Ảnh SP · tab nhóm dính đầu · bảng theo nhóm. Desktop popup giữa · mobile bottom sheet.' },
    ],
  },
  PDPInfo: {
    intro: 'Khối "Thông tin sản phẩm" trang sản phẩm: thẻ Điểm nổi bật tóm tắt bởi AI, mở ra bài viết đầy đủ có đọc to, mục lục và câu hỏi thường gặp.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: 'h2 cùng cấp "Thông số kỹ thuật".' },
      { zone: 'Body', part: 'Thẻ Điểm nổi bật', desc: 'Nền gradient + nhãn "tóm tắt bởi AI"; xem trước cao 150px mờ dần.' },
      { zone: 'Footer', part: '"Xem tất cả"', desc: 'Mở popup bài viết.' },
      { zone: 'Overlay', part: 'Popup bài viết', desc: 'Tóm tắt đọc to (Ngắn gọn / Đầy đủ, giọng Nam / Nữ) · mục lục · bài viết theo nhóm · FAQ.' },
    ],
  },
  PDPReviews: {
    intro: 'Khối "Đánh giá sản phẩm" trang sản phẩm: đánh giá thật của người mua, có cả bài chê, lọc theo hoàn cảnh giống nhà mình và xếp theo 3 cách.',
    parts: [
      { zone: 'Header', part: 'ReviewSummary', desc: 'Ô điểm + phân bố sao + dãy ảnh khách (AI tóm tắt khi bật).' },
      { zone: 'Header', part: 'ReviewToolbar', desc: 'Nút lọc · 3 cách xếp · chip lọc đang bật.' },
      { zone: 'Body', part: 'ReviewCard', desc: 'Danh sách bài — desktop 5 bài / trang, mobile 3 bài, Xem thêm +3.' },
      { zone: 'Footer', part: 'Nút "Xem thêm"', desc: 'Mở thêm 1 trang bài.' },
      { zone: 'Overlay', part: 'ReviewFilterSheet', desc: 'Lớp lọc theo hoàn cảnh xổ dưới hàng lọc.' },
    ],
  },
  ReviewSummary: {
    intro: 'Phần tóm tắt đầu khối Đánh giá: ô điểm, phân bố sao đọc từ kho bài và dãy ảnh khách chụp. Bật "AI tổng quan" thì thêm đoạn AI tóm tắt ý chung của người mua.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Đánh giá sản phẩm (N)" — kèm điểm/5 khi bật AI.' },
      { zone: 'Body', part: 'Ô điểm · dãy ảnh', desc: 'Cột trái: ★ điểm/5 + số đánh giá; dưới là tối đa 6 ô ảnh khách, ô cuối "+N".' },
      { zone: 'Body', part: 'Phân bố sao', desc: 'Cột phải: 5 thanh tỉ lệ theo số sao.' },
      { zone: 'Body', part: 'AiAvatar + tóm tắt AI', desc: 'Chỉ khi `aiOverview` — thẻ nền gradient cạnh phân bố (desktop).' },
    ],
  },
  ReviewToolbar: {
    intro: 'Thanh công cụ của khối Đánh giá: mở bộ lọc, chọn cách xếp (Mới nhất · Bài chê trước · Hữu ích nhất) và hiện các bộ lọc đang bật.',
    parts: [
      { zone: 'Body', part: 'Nút lọc · cách xếp', desc: 'Nút icon lọc + 3 nút xếp cuộn ngang.' },
      { zone: 'Footer', part: 'Chip bộ lọc', desc: 'Chip đang bật + "Bỏ lọc" — chỉ khi có lọc.' },
    ],
  },
  ReviewCard: {
    intro: 'Một bài đánh giá của người mua: người viết, số sao, nội dung, hoàn cảnh sử dụng và ảnh chụp (nếu có). Bài chê hiển thị đủ như bài khen.',
    parts: [
      { zone: 'Header', part: 'Người viết', desc: 'Chữ cái đầu · tên · nhãn "Đã mua tại ĐMX" (chỉ khi có đơn) · sao · ngày.' },
      { zone: 'Body', part: 'Nội dung · ảnh', desc: 'Nội dung bài · hàng ảnh khách chụp · hoàn cảnh sử dụng.' },
      { zone: 'Footer', part: 'Hữu ích · tim', desc: 'Lượt hữu ích + nút tim.' },
    ],
  },
  ReviewFilterSheet: {
    intro: 'Lớp lọc đánh giá theo hoàn cảnh giống nhà khách, xổ ngay dưới hàng lọc — đúng 3 trục: nhà mấy người, phòng bao nhiêu m², đã dùng bao lâu.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề · nút đóng', desc: 'X thường / bấm ngoài / Esc để đóng.' },
      { zone: 'Body', part: 'Nhóm lựa chọn', desc: '3 trục hoàn cảnh; bấm lại lựa chọn đang bật để bỏ.' },
      { zone: 'Footer', part: 'Nút "Xem N bài"', desc: 'Đếm theo bộ lọc.' },
    ],
  },
  PDPUsed: {
    intro: 'Khối "Sản phẩm đã qua sử dụng" trang chi tiết: máy cũ cùng model giá rẻ hơn, dẫn sang trang Máy đổi trả. Không có máy cũ thì ẩn.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề · Xem thêm', desc: 'Tiêu đề 16/22 + "Xem thêm ›" → dienmayxanh.com/may-doi-tra.' },
      { zone: 'Body', part: 'Thẻ máy cũ', desc: '256px: badge "Giảm x%" góc trái · ảnh 64 · tên · giá đỏ.' },
    ],
  },
  PDPNotes: {
    intro: 'Khối "Lưu ý" trang chi tiết: thùng máy có gì, điều kiện bảo hành, phí vật tư — đọc từ cam kết thật của SP.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Lưu ý" 16/22.' },
      { zone: 'Body', part: 'Danh sách lưu ý', desc: 'Chấm đầu dòng 13/18 chữ phụ.' },
    ],
  },
  PDPSimilar: {
    intro: 'Khối "{Ngành} tương tự" cuối trang chi tiết: tối đa 6 SP cùng ngành, giá trong ±30% — không có thì ẩn.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Tivi tương tự" 18/24.' },
      { zone: 'Body', part: 'ProductCard', desc: 'Desktop lưới 6 cột · mobile 1 hàng cuộn, 2 thẻ / màn.' },
      { zone: 'Footer', part: 'Mũi tên', desc: 'Mobile: nút tròn 36 trái / phải, ẩn ở đầu / cuối dải.' },
    ],
  },
  PDPTabBar: {
    intro:
 'Thanh tab dính đầu trang sản phẩm mobile — nhảy tới Hình ảnh, Giá/khuyến mãi, Thông số, Đánh giá.',
    parts: [{ zone: 'Body', part: '4 tab', desc: 'Bấm cuộn tới khối; tab sáng theo khối đang xem.' }],
  },
  PDPBuyBar: {
    intro: 'Thanh mua dính đáy màn hình trang sản phẩm — luôn có nút mua trong tầm tay khi cuộn. Desktop 1 hàng kèm ảnh + tên SP; mobile 2 dòng: tổng dự kiến, rồi 3 nút.',
    parts: [
      { zone: 'Header', part: 'SP đang xem', desc: 'Ảnh thumb + tên (chỉ desktop).' },
      { zone: 'Body', part: 'Tổng dự kiến', desc: 'Bằng số ở buybox; đỏ khi kịch bản còn hiệu lực (`red`, mặc định SP Flash sale).' },
      { zone: 'Footer', part: 'Nút giỏ · "Mua ngay" · "Trả chậm"', desc: 'Giỏ thêm vào giỏ, ở lại trang · Mua ngay (cam) sang giỏ · Trả chậm (xanh) mở popup chọn hình thức trả chậm.' },
    ],
  },

  // ── Trang ngành ──
  Breadcrumb: {
    intro: 'Đường dẫn vị trí ở đầu trang ngành và trang sản phẩm — cho khách biết đang ở đâu và quay lại cấp trên.',
    parts: [
      { zone: 'Body', part: 'Mục cấp trên', desc: 'Link xám, rê xanh, ngăn bằng ›.' },
      { zone: 'Footer', part: 'Mục hiện tại', desc: 'Chữ đậm, không link (aria-current="page").' },
    ],
  },
  ListingHero: {
    intro: 'Banner chiến dịch đầu trang ngành: dải trượt 3 banner 3:1 — desktop 2 banner / khung + chevron, mobile 1 banner + chấm, tự chuyển 4s.',
    parts: [
      { zone: 'Body', part: 'Dải banner', desc: '3 banner 3:1, desktop 2 cột bo 24 · mobile 1 cột bo 12.' },
      { zone: 'Overlay', part: 'Chevron trước / tiếp', desc: 'Chỉ desktop, tròn 40.' },
      { zone: 'Footer', part: 'Chấm vị trí', desc: 'Chỉ mobile: 3 chấm.' },
    ],
  },
  ListingNeedTabs: {
    intro: 'Hàng thẻ nhu cầu ở trang ngành (xem bóng đá, phòng khách…) — mỗi thẻ là 1 bộ lọc dựng sẵn, bấm là lưới SP lọc theo.',
    parts: [{ zone: 'Body', part: 'Thẻ nhu cầu', desc: 'Ảnh 112px + tên, rộng cố định 1/4. Chỉ chọn 1; đang chọn nền xanh nhạt viền 2px.' }],
  },
  ListingNeedDesc: {
    intro: 'Khối giải thích nhu cầu đang chọn cần tiêu chí gì — biến bộ lọc thành lời khuyên. Chỉ hiện khi có nhu cầu đang bật; chọn nhiều thì gộp 1 khối.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề', desc: '"Tiêu chí cho {nhu cầu}" (nhiều nhu cầu nối "+").' },
      { zone: 'Body', part: 'Danh sách tiêu chí', desc: 'Tiêu chí bỏ trùng.' },
    ],
  },
  ListingToolbar: {
    intro: 'Hàng tiêu đề trang ngành: h1 tên ngành bên trái, số sản phẩm khớp bộ lọc bên phải.',
    parts: [
      { zone: 'Body', part: 'Tiêu đề h1', desc: '"{Ngành} mới".' },
      { zone: 'Footer', part: 'Số sản phẩm', desc: '"{n} sản phẩm phù hợp", đọc lại khi đổi lọc.' },
    ],
  },
  ListingProductGrid: {
    intro: 'Lưới sản phẩm trang ngành: 20 SP đầu, "Xem thêm" mở thêm 4 hàng; hết SP báo dòng kết thúc.',
    parts: [
      { zone: 'Body', part: 'ProductCard', desc: 'Lưới listing (ô so sánh, giao 6h), cột tự xếp tối thiểu 160px.' },
      { zone: 'Footer', part: 'Nút "Xem thêm"', desc: 'Mở thêm 4 hàng; hết SP → "Bạn đã xem hết N sản phẩm".' },
    ],
  },
  ListingSortBar: {
    intro: 'Thanh sắp xếp trên lưới SP trang ngành: chọn cách xếp, menu giá, nút Tư vấn nhanh; mobile có thêm nút Lọc và chip xu hướng.',
    parts: [
      { zone: 'Header', part: 'Nút Lọc · chip xu hướng', desc: 'Chỉ mobile: nút "Lọc" (badge số bộ lọc) + chip cuộn ngang.' },
      { zone: 'Body', part: 'Cách xếp', desc: 'Bán chạy · Nổi bật · Khuyến mãi HOT · Mới nhất · "Giá ⌄".' },
      { zone: 'Header', part: 'Chip bộ lọc đã chọn', desc: 'Mobile, khi đã lọc — ListingActiveChips thay chip xu hướng.' },
      { zone: 'Footer', part: 'Công tắc "Xem điểm nổi bật"', desc: 'Bên phải; mobile chỉ công tắc. Tự bật khi có lọc.' },
      { zone: 'Overlay', part: 'Menu Giá', desc: 'Thấp → cao · Cao → thấp.' },
    ],
  },
  ListingFilterPanel: {
    intro:
      'Bộ lọc sản phẩm của trang ngành — giúp khách thu hẹp danh sách theo giá, hãng, kích thước và các tiêu chí thật của ngành. 1 component, 2 dạng: cột trái 280px dính khi cuộn trên desktop, bottom sheet mở từ nút "Lọc" trên mobile.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề "Bộ lọc"', desc: 'Kèm "Xoá N bộ lọc" khi đã chọn. Sheet có thêm nút đóng + dải tab nhảy tới nhóm.' },
      { zone: 'Body', part: 'Nhóm lọc', desc: 'Mỗi nhóm: tên + số mục đang chọn. Giá = thanh trượt 2 đầu; nhóm khác = chip chọn nhiều.' },
      { zone: 'Footer', part: 'Nút "Xem N kết quả"', desc: 'Chỉ bottom sheet: cao 48, đóng sheet.' },
    ],
  },
  ListingEmptyState: {
    intro: 'Màn hình khi bộ lọc ra 0 sản phẩm — thay lưới trống bằng gợi ý nới lọc để khách tìm tiếp.',
    parts: [
      { zone: 'Header', part: 'Icon + tiêu đề', desc: 'Icon lọc + thông báo không có SP.' },
      { zone: 'Body', part: 'Gợi ý nới lọc', desc: 'Nới giá / bỏ bớt lọc · dòng lý do (nếu có) · chip "Hoặc thử nới rộng".' },
      { zone: 'Footer', part: 'Nút "Xoá bộ lọc và xem tất cả"', desc: 'Primary, bỏ hết bộ lọc (biến thể install: tắt lọc Lắp).' },
    ],
  },
  ListingFeatured: {
    intro: 'Khối "Sản phẩm nổi bật" đầu trang ngành — 10 SP bán chạy nhất trong khung xanh kiểu Flash Sale, 1 hàng tự cuộn.',
    parts: [
      { zone: 'Header', part: 'Tab folder xanh', desc: '"SẢN PHẨM NỔI BẬT" in hoa trắng, cạnh cong chữ S.' },
      { zone: 'Body', part: 'Dải ProductCard', desc: 'Desktop 6 thẻ / khung · mobile 2,1; không ô so sánh.' },
      { zone: 'Overlay', part: 'Chevron', desc: 'Tròn 40 mọi cỡ màn, ẩn ở đầu / cuối dải.' },
    ],
  },
  ListingSeries: {
    intro: 'Cụm chip "Dòng sản phẩm" hiện khi đã chọn hãng — lọc tiếp theo dòng của hãng (LG QNED, LG OLED…).',
    parts: [{ zone: 'Body', part: 'Chip dòng SP', desc: 'Tên dòng + số SP, chọn nhiều.' }],
  },
  ListingActiveChips: {
    intro: 'Dải chip các bộ lọc đang áp dụng (mobile) — bấm chip để bỏ đúng bộ lọc đó.',
    parts: [{ zone: 'Body', part: 'Chip bộ lọc', desc: 'Nhãn + dấu ×, nền xanh nhạt viền xanh.' }],
  },

  // ── Atom (trang /components) ──
  Button: {
    parts: [
      { zone: 'Body', part: 'Icon (tuỳ chọn)', desc: 'Icon trước chữ, cỡ theo `size`.' },
      { zone: 'Body', part: 'Nhãn', desc: 'Chữ 1 dòng (hoặc nhiều dòng với `shape="block"`).' },
    ],
  },
  IconButton: {
    parts: [
      { zone: 'Body', part: 'Icon', desc: 'Glyph DS, `label` bắt buộc cho trình đọc màn hình.' },
    ],
  },
  Badge: {
    parts: [{ zone: 'Body', part: 'Nhãn', desc: 'Chữ 12px trên nền theo `tone`, bo 4px.' }],
  },
  DeliveryBadge: {
    parts: [
      { zone: 'Header', part: 'Đuôi cong + xe tải', desc: 'SVG đặc màu `delivery-from`.' },
      { zone: 'Body', part: 'Chữ', desc: 'Text thật trên nền gradient đỏ cam, co giãn theo độ dài chữ.' },
    ],
  },
  AiAvatar: {
    parts: [{ zone: 'Body', part: 'Ảnh mascot', desc: '`avt-mascot.svg` 24px, lật ngang với `facing="right"`.' }],
  },
  WireBox: {
    parts: [
      { zone: 'Body', part: 'Khung xám + 2 đường chéo', desc: 'SVG phủ kín khung.' },
      { zone: 'Footer', part: 'Nhãn (tuỳ chọn)', desc: 'Chữ 12 giữa khung, mô tả asset cần thay.' },
    ],
  },
  // ── Kịch bản bán hàng PDP (Figma New Core 2026, 2026-11-03)
  PDPScenario: {
    intro: 'Ghép các lớp buybox theo 1 kịch bản bán hàng (kịch bản thường, Flash sale / OL đếm suất, xả kho, trạng thái kinh doanh, combo, dịch vụ…) để duyệt ma trận hiển thị trước khi đưa vào Core Flow. Dữ liệu mẫu chép từ Figma New Core 2026 › "Giá - Kịch bản".',
    parts: [
      { zone: 'Header', part: 'ScenarioPriceTabs', desc: 'Chỉ hàng xả kho.' },
      { zone: 'Body', part: 'ScenarioPrice', desc: 'Khối giá + ScenarioCampaignBar khi có kịch bản.' },
      { zone: 'Body', part: 'ScenarioStatusNotice', desc: 'Thay khối giá khi SP không bán được.' },
      { zone: 'Body', part: 'ScenarioRestock', desc: 'Hàng sắp về.' },
      { zone: 'Body', part: 'ScenarioComboList', desc: 'SP combo.' },
      { zone: 'Body', part: 'ScenarioDeliveryInfo', desc: 'Dịch vụ: địa chỉ + giờ phục vụ · có tải giao: dòng giao 1 dòng (thay dòng giao của khối giá — QC 2026-11-11).' },
      { zone: 'Footer', part: 'ScenarioBuyBar', desc: 'Note + Tạm tính + nút theo kịch bản.' },
      { zone: 'Overlay', part: 'ScenarioRestockList', desc: 'Danh sách khách đã đăng ký hàng về.' },
    ],
  },
  ScenarioPrice: {
    intro: 'Khối giá đầu buybox theo kịch bản, lõi là BuyboxPrice của Core Flow (giá, giá gạch, bảng phí, voucher, giao 6h) + tab Mua ngay | Trả chậm 0%, khung trả góp và chữ trạng thái bán. Nền đổi theo kịch bản.',
    parts: [
      { zone: 'Header', part: 'BuyboxPrice', desc: 'Lõi giá Core Flow: nhãn · giá · gạch + % · chevron bảng phí · voucher · giao 6h.' },
      { zone: 'Body', part: 'ScenarioDeliveryInfo', desc: 'Chọn giao lồng trong khối giá (prop `ship` → `bare`): dòng giao 1 dòng (QC 2026-11-11, bỏ 2 thẻ `cards`).' },
      { zone: 'Body', part: 'Khung trả góp', desc: 'Nền xanh nhạt viền xanh, badge 0% đè viền trên · "Chỉ từ X/tháng" (ẩn khi không có gói).' },
      { zone: 'Body', part: 'ScenarioCampaignBar', desc: 'Truyền qua children.' },
      { zone: 'Footer', part: 'Trạng thái bán', desc: 'Chữ cam 18 đậm (tạm hết hàng, chỉ bán online…). Đặt trước = badge "Đặt trước" trên dòng giao — không còn dải riêng.' },
    ],
  },
  ScenarioInstallmentPrice: {
    intro: 'Khối giá của tab "Trả chậm 0%": giá góp mỗi tháng theo đúng bố cục khối giá Core Flow, mũi tên mở chi tiết dự kiến trả chậm (trả trước, lãi suất, kỳ hạn, tổng trả).',
    parts: [
      { zone: 'Header', part: 'Nhãn', desc: '"Trả chậm 0% · Trả trước 0đ" viết hoa 12.' },
      { zone: 'Body', part: 'Hàng giá', desc: 'Giá góp / tháng · × N tháng · chevron tròn.' },
      { zone: 'Overlay', part: 'Chi tiết dự kiến trả chậm', desc: 'Bảng 6 dòng + ghi chú đối tác, nổi dưới hàng giá.' },
    ],
  },
  ScenarioCampaignBar: {
    intro: 'Dải đỏ Flash Sale nhận diện kịch bản Flash sale / Ưu đãi online dưới giá, kèm đồng hồ hoặc ngày kết thúc và số suất còn lại. Cháy suất thì chuyển xám.',
    parts: [
      { zone: 'Body', part: 'Tên kịch bản', desc: 'Icon tia chớp + chữ trắng 16 đậm.' },
      { zone: 'Body', part: 'Mốc kết thúc', desc: 'Đồng hồ HH:MM:SS hoặc "Kết thúc sau {ngày}".' },
      { zone: 'Body', part: 'Pill suất', desc: '"Còn x/y suất" nền thanh suất · "Đã cháy suất" trắng.' },
    ],
  },
  ScenarioPriceTabs: {
    intro: 'Tab "Giá xả kho | Giá thường" của hàng xả kho — khách chọn mua giá xả kho (suất giới hạn) hay giá thường; nút ⓘ giải thích giá xả kho.',
    parts: [
      { zone: 'Body', part: '2 tab', desc: 'Segmented bo tròn; tab xả kho nền action khi chọn.' },
      { zone: 'Overlay', part: 'Tooltip', desc: '"Giá xả kho là gì?" nổi dưới tab.' },
    ],
  },
  ScenarioStatusNotice: {
    intro: 'Khối thay giá + nút mua khi SP Ngưng kinh doanh, Không kinh doanh, Tin đồn hoặc Mới ra mắt — chỉ còn thông tin bảo hành và hotline tư vấn.',
    parts: [
      { zone: 'Body', part: 'Tiêu đề trạng thái', desc: 'Đỏ 18 đậm.' },
      { zone: 'Footer', part: 'Bảo hành + hotline', desc: 'Bảo hành ẩn ở Mới ra mắt.' },
    ],
  },
  ScenarioRestock: {
    intro: 'Form "Đăng ký nhận thông tin khi hàng về" của SP hàng sắp về; gửi xong đổi thành thẻ cảm ơn. Nút gửi nằm ở thanh mua.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề nền xám', desc: '"Đăng ký nhận thông tin khi hàng về".' },
      { zone: 'Body', part: 'Trường nhập', desc: 'Anh / Chị · Họ tên · SĐT · Email · đồng ý chính sách.' },
      { zone: 'Footer', part: 'Số người đã đăng ký', desc: '"Xem danh sách" mở ScenarioRestockList.' },
    ],
  },
  ScenarioRestockList: {
    intro: 'Bottom sheet danh sách khách đã đăng ký nhận tin hàng về, tìm theo số điện thoại; số điện thoại che 3 số cuối.',
    parts: [
      { zone: 'Header', part: 'Ô tìm + nút Tìm', desc: 'Khớp đủ số điện thoại.' },
      { zone: 'Body', part: 'Bảng 2 cột', desc: 'Tối đa 8 dòng rồi cuộn.' },
    ],
  },
  ScenarioComboList: {
    intro: 'Khối "Sản phẩm thuộc Combo" liệt kê từng SKU con của combo kèm giá và quà.',
    parts: [
      { zone: 'Header', part: 'Tiêu đề nền xám', desc: '"Sản phẩm thuộc Combo".' },
      { zone: 'Body', part: 'Thẻ SKU', desc: 'Ảnh · tên · giá + gạch + % · quà.' },
    ],
  },
  ScenarioDeliveryInfo: {
    intro:
      'Khối giao / phục vụ dưới giá theo loại SP: "Thông tin dịch vụ" (SP dịch vụ — địa chỉ + khung giờ phục vụ) hoặc hình thức giao 1 dòng + giờ giao + overlay (SP có tải giao — QC 2026-11-11 chỉ còn biến thể này).',
    parts: [
      { zone: 'Header', part: 'Tiêu đề + địa chỉ (`service`)', desc: '"Thông tin dịch vụ" · "Phục vụ tại … - Đổi".' },
      { zone: 'Body', part: 'Hình thức phục vụ (`service`)', desc: '1 thẻ Giao tiết kiệm (chỉ hình thức tiết kiệm) — ⓘ tooltip giờ phục vụ / thợ lắp đặt.' },
      { zone: 'Body', part: 'Dòng đang chọn + giờ giao (`shipping`)', desc: '"Giao tiết kiệm:" · nhãn Miễn phí (hoặc badge 6h + phí) · cột phải icon 6h + chevron › (xoay ⌄ khi mở) · dòng giờ giao chữ 12 `text-secondary`.' },
      { zone: 'Overlay', part: 'Danh sách hình thức (`shipping`)', desc: '2 dòng cùng bố cục dòng chính, bo 12 · bóng `cf-menu` · chỉ truyền thông, không chọn.' },
    ],
  },
  ScenarioBuyBar: {
    intro: 'Thanh mua cuối buybox theo kịch bản — cùng thanh mua PDP của prototype: "Tổng dự kiến:" + giá và nhóm nút (giỏ · Mua ngay cam · Trả chậm 0% xanh đặc) hoặc 1 nút "Đăng kí nhận thông tin".',
    parts: [
      { zone: 'Body', part: '"Tổng dự kiến:"', desc: 'Hàng sắp về → "Giá dự kiến:". Giá đỏ chỉ khi kịch bản còn hiệu lực.' },
      { zone: 'Footer', part: 'Nhóm nút', desc: 'Theo `mode`.' },
    ],
  },
  ...CART_STRUCTURE,
  ...AUTH_STRUCTURE,
};
