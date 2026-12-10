/**
 * Danh sách vùng của 3 trang mẫu (QC 2026-10-29) — id truyền vào prop `active` của HomeTemplate · ListingTemplate · PDPTemplate.
 * Thứ tự = thứ tự trên trang prototype `DMX Core Flow v-pre-AI.dc.html` (#/home · #/listing/tivi · #/pdp/3041094002208).
 * `component` = component dựng vùng đó (trang docs tự link).
 */
export interface TemplateZoneInfo {
  id: string;
  label: string;
  component: string;
  /** Mở vùng này thì tương tác được gì */
  desc: string;
}

// Vùng khung trang — 3 trang dùng chung id
const SHELL_TOP: TemplateZoneInfo[] = [{ id: 'header', label: 'Header', component: 'CoreHeader', desc: 'Logo, ô tìm kiếm (→ #/search), giỏ hàng, tài khoản, 9 ngành + mega menu.' }];
const SHELL_BOTTOM: TemplateZoneInfo[] = [
  { id: 'footer', label: 'Chân trang', component: 'CoreFooter', desc: 'Link chính sách, số tổng đài.' },
  { id: 'bottom-nav', label: 'Thanh điều hướng (mobile)', component: 'CoreBottomNav', desc: '5 mục → #/home · #/catalog · #/ai · #/noti · #/profile.' },
  { id: 'assistant', label: 'Trợ lý ĐMX', component: 'CoreAssistant', desc: 'Nút nổi, bong bóng nhắc, khung chat hỏi đáp + thẻ SP.' },
];
const LIVE: TemplateZoneInfo = { id: 'live', label: 'Livestream nổi', component: 'LiveStream', desc: 'Thẻ nổi góc dưới trái: bấm vào phòng live, X để tắt.' };

export const HOME_ZONES: TemplateZoneInfo[] = [
  ...SHELL_TOP,
  { id: 'winter', label: 'Banner mùa đông', component: 'HomeWinterBanner', desc: 'Bấm ô → #/listing/{ngành}.' },
  { id: 'benefits-1', label: 'Quyền lợi (1)', component: 'PolicyStrip', desc: 'Rê dừng dải chạy + tooltip; bấm dải mở popup / sheet chính sách.' },
  { id: 'category', label: 'Danh mục + Livestream', component: 'HomeCategoryMenu', desc: 'Cuộn danh mục, bấm ngành lõi → #/listing/{ngành}, ô live → #/live, ô cuối "Xem tất cả danh mục" → #/danh-muc.' },
  { id: 'recently-viewed', label: 'Sản phẩm đã xem', component: 'HomeRecentlyViewed', desc: 'Bấm SP → #/pdp/{id}, X bỏ SP, Xoá tất cả.' },
  { id: 'flash-sale', label: 'Flash Sale', component: 'HomeFlashSale', desc: 'Cuộn dải, bấm SP → #/pdp/{id}, Xem thêm → #/flash-sale.' },
  { id: 'seasonal', label: 'Theo mùa', component: 'HomeSeasonal', desc: 'Đổi tab, cuộn dải, bấm SP, Xem thêm → #/seasonal/{tab}.' },
  { id: 'benefits-3', label: 'Quyền lợi (3)', component: 'PolicyStrip', desc: 'Rê dừng dải chạy + tooltip; bấm dải mở popup / sheet chính sách.' },
  { id: 'suggest', label: 'Gợi ý cho bạn', component: 'HomeSuggest', desc: 'Đổi tab, Xem thêm tại chỗ (tab nổi bật tới hết · tab ngành tới 24), bấm SP, "Xem tất cả {ngành}" → #/listing/{ngành}.' },
  { id: 'household', label: 'Đồ gia dụng', component: 'HomeHousehold', desc: 'Tab Nhà cửa | Nhà bếp, ô ngành lọc dải SP, bấm SP → #/pdp/{id}; chip hãng → #/listing/{ngành}?brand={hãng}; Xem tất cả → #/listing/{ngành}?focus=brand · #/hub/gia-dung.' },
  { id: 'ict', label: 'Điện thoại, Laptop', component: 'HomeIct', desc: 'Bấm ngành → #/listing/{ngành} (đã có listing) · #/search?q={ngành}; Xem tất cả → #/listing/dien-thoai.' },
  { id: 'best-seller', label: 'Gia dụng giá rẻ dưới 1 triệu', component: 'HomeBestSeller', desc: 'Tự cuộn 3s, chevron, bấm SP → #/pdp/{id}.' },
  { id: 'benefits-2', label: 'Quyền lợi (2)', component: 'PolicyStrip', desc: 'Rê dừng dải chạy + tooltip; bấm dải mở popup / sheet chính sách.' },
  { id: 'brand-mall', label: 'Fan club hãng', component: 'HomeBrandMall', desc: 'Cuộn thẻ hãng, bấm → #/listing/{ngành}?brand={hãng}.' },
  { id: 'used', label: 'Máy cũ / Hàng trưng bày', component: 'HomeUsed', desc: 'Đổi tab, bấm ngành → #/may-cu/{ngành} · #/trung-bay/{ngành}, Xem thêm (link ngoài).' },
  { id: 'specials', label: 'Chuyên trang', component: 'HomeSpecials', desc: 'Bấm banner → #/special/{id}.' },
  { id: 'brand-banner', label: 'Banner thương hiệu', component: 'HomeBrandBanner', desc: 'Chỉ trình bày.' },
  { id: 'deal-stores', label: 'Gian hàng ưu đãi', component: 'HomeDealStores', desc: 'Bấm banner → trang dienmayxanh.com (link ngoài).' },
  { id: 'benefits-4', label: 'Quyền lợi (4)', component: 'PolicyStrip', desc: 'Rê dừng dải chạy + tooltip; bấm dải mở popup / sheet chính sách.' },
  { id: 'social', label: 'Mạng xã hội', component: 'HomeSocial', desc: 'Đổi tab nền tảng, bấm bài → #/social/{id}.' },
  { id: 'tag-cloud', label: 'Mọi người cũng tìm kiếm', component: 'HomeTagCloud', desc: 'Bấm từ khoá → #/search?q={từ khoá}.' },
  ...SHELL_BOTTOM,
];

export const LISTING_ZONES: TemplateZoneInfo[] = [
  ...SHELL_TOP,
  { id: 'breadcrumb', label: 'Breadcrumb', component: 'Breadcrumb', desc: 'Trang chủ › Tivi (QC 2026-11-04/05: bỏ "Khám phá Tivi"). Bấm "Trang chủ" → #/home.' },
  { id: 'featured', label: 'Sản phẩm nổi bật', component: 'ListingFeatured', desc: 'Dải 10 SP bán chạy tự cuộn, chevron, bấm SP → #/pdp/{id}. Ẩn ở ngành ICT. (thêm 2026-11-16)' },
  { id: 'hero', label: 'Banner', component: 'ListingHero', desc: 'Dải trượt 2 banner / khung (desktop chevron · mobile vuốt + chấm), tự chuyển 4s. Ẩn ở ngành ICT.' },
  { id: 'policy', label: 'Chính sách', component: 'PolicyStrip', desc: 'Rê dừng dải chạy.' },
  { id: 'filter', label: 'Bộ lọc', component: 'ListingFilterPanel', desc: 'Desktop cột trái · mobile nút "Lọc" + chip xu hướng / bộ lọc đã chọn mở sheet. Lọc thật trên 98 tivi.' },
  { id: 'needs', label: 'Nhu cầu', component: 'ListingNeedTabs', desc: 'Chọn 1 nhu cầu → lọc lưới SP + hiện khối tiêu chí; bấm lại để bỏ.' },
  { id: 'quiz', label: 'Tư vấn nhanh', component: 'CoreQuiz', desc: '5 câu → 3 model, bấm SP → #/pdp/{id}, So sánh → #/compare.' },
  { id: 'series', label: 'Dòng sản phẩm', component: 'ListingSeries', desc: 'Chỉ hiện khi đã chọn hãng: lọc theo dòng SP của hãng. (thêm 2026-11-16)' },
  { id: 'sort', label: 'Sắp xếp', component: 'ListingSortBar', desc: 'Đổi cách xếp, menu Giá, công tắc "Xem điểm nổi bật". Mobile: hàng này chứa nút "Lọc" nên mở khi bật `sort` hoặc `filter`.' },
  { id: 'products', label: 'Lưới sản phẩm', component: 'ListingProductGrid', desc: 'Bấm SP → #/pdp/{id}, ô so sánh, cuộn tới đáy tự nạp thêm.' },
  LIVE,
  ...SHELL_BOTTOM,
];

export const PDP_ZONES: TemplateZoneInfo[] = [
  ...SHELL_TOP,
  { id: 'breadcrumb', label: 'Breadcrumb', component: 'Breadcrumb', desc: 'Trang chủ › Tivi › tên SP (bỏ "Khám phá Tivi" như prototype). Bấm cấp trên → #/home · #/listing/tivi.' },
  { id: 'gallery', label: 'Ảnh sản phẩm', component: 'PDPGallery', desc: 'Chuyển ảnh, xoay 360°, ảnh thực tế; bình luận → cuộn tới Đánh giá.' },
  { id: 'title', label: 'Tên sản phẩm', component: '', desc: 'Link "N đánh giá" cuộn tới Đánh giá.' },
  { id: 'buybox', label: 'Buybox', component: 'PDPBuybox', desc: 'Chọn quà, cam kết, bảng phí, gói dịch vụ, khung treo, mua kèm; đăng nhập → #/dang-nhap.' },
  { id: 'specs', label: 'Thông số kỹ thuật', component: 'PDPSpecs', desc: 'Mở popup bảng thông số.' },
  { id: 'info', label: 'Thông tin sản phẩm', component: 'PDPInfo', desc: 'Nằm trong khối Thông số. Mở popup bài viết, đọc to, mục lục, FAQ.' },
  { id: 'reviews', label: 'Đánh giá', component: 'PDPReviews', desc: 'Lọc theo hoàn cảnh (lớp xổ), đổi cách xếp, Xem thêm, tim.' },
  // 2026-11-16: thêm 2 vùng — khối Đã qua sử dụng (trước nằm trong 'used' gộp tab Lưu ý) + Lưu ý tách riêng. Id cũ giữ nguyên
  { id: 'used', label: 'Sản phẩm đã qua sử dụng', component: 'PDPUsed', desc: '"Xem thêm" → dienmayxanh.com/may-doi-tra (tab mới). Không có máy cũ thì ẩn.' },
  { id: 'notes', label: 'Lưu ý', component: 'PDPNotes', desc: 'Chỉ đọc. Mobile dưới Thông số, desktop cạnh Đã qua sử dụng.' },
  { id: 'stores', label: 'Siêu thị trưng bày (mobile)', component: 'BuyboxStores', desc: 'Mobile: ngoài buybox, dưới hàng Đã qua SD. Desktop nằm trong vùng Buybox.' },
  { id: 'related', label: 'Sản phẩm tương tự', component: 'PDPSimilar', desc: 'Bấm SP → #/pdp/{id}; mobile mũi tên cuộn dải.' },

  { id: 'buybar', label: 'Thanh mua', component: 'PDPBuyBar', desc: 'Thêm giỏ (ở lại trang) · Mua ngay → #/cart.' },
  LIVE,
  ...SHELL_BOTTOM.filter((z) => z.id !== 'bottom-nav'),
];

// ── Bước mua (2026-11-04): Giỏ hàng · Thanh toán · Thankyou — site header / bottom nav ẩn như prototype, thay bằng header app `CheckoutHeader`
const STEP_HEADER: TemplateZoneInfo = { id: 'header', label: 'Header bước mua', component: 'CheckoutHeader', desc: 'Nút quay lại → #/back (Giỏ) · #/cart (Thanh toán).' };

export const CART_ZONES: TemplateZoneInfo[] = [
  STEP_HEADER,
  { id: 'fulfillment', label: 'Hình thức nhận hàng', component: 'CartFulfillment', desc: 'Đổi Giao tận nơi | Nhận tại siêu thị; bấm dòng người nhận → #/cart/address, Đổi siêu thị → #/cart/store.' },
  { id: 'lines', label: 'Sản phẩm', component: 'CartLineItem', desc: 'Chọn / bỏ chọn, SL, xoá, chọn KM bắt buộc, mua kèm, xổ khuyến mãi / gói, chính sách Flash Sale; ảnh / tên → #/pdp/{id}; chip biến thể / giá / Đổi gói / Đổi quà mở popup tại chỗ, xoá hỏi xác nhận. Giỏ trống: Về trang chủ → #/home.' },
  { id: 'order-offers', label: 'Ưu đãi đơn hàng', component: 'CartOrderPromo', desc: 'Quà cùng đơn, KM trên đơn (xổ SP áp dụng), mobile thêm Dùng điểm VIP.' },
  { id: 'coupon', label: 'Mã giảm + điểm VIP', component: 'CouponRow', desc: 'Mở popup mã giảm (CartVoucherSheet) — nhập mã, áp / bỏ mã, Xác nhận cập nhật tổng. Desktop: thẻ "Ưu đãi của bạn" + Mua trả chậm (3 hình thức → #/checkout?pay={phương thức}).' },
  { id: 'total', label: 'Tổng tiền + Đặt mua', component: 'CartTotalBar', desc: 'Đặt mua → #/checkout (thiếu KM bắt buộc thì cuộn tới); mobile bấm tổng ˄ mở Chi tiết thanh toán; `conflict` → hộp "Giỏ hàng vừa thay đổi".' },
];

export const CHECKOUT_ZONES: TemplateZoneInfo[] = [
  STEP_HEADER,
  { id: 'recipient', label: 'Khách nhận', component: 'CheckoutRecipient', desc: 'Chỉ trình bày (đổi địa chỉ ở Giỏ hàng).' },
  { id: 'shipments', label: 'Chi tiết giao hàng', component: 'CheckoutShipment', desc: 'Chọn gói giao từng lần giao (cộng phí vào tổng), "không gọi giao sớm", Đổi khung giờ mở popup.' },
  { id: 'benefits', label: 'Ví voucher + điểm VIP', component: 'CouponRow', desc: 'Mở popup mã giảm, bật / tắt điểm.' },
  { id: 'requests', label: 'Yêu cầu khác', component: 'CheckoutRequests', desc: 'Mở thẻ, tick yêu cầu, ghi chú 300 ký tự.' },
  { id: 'amount', label: 'Số tiền thanh toán', component: 'CheckoutPayAmount', desc: 'Toàn bộ | tối thiểu giữ hàng (đổi tổng ở thanh dính); Chi tiết mở popup cọc từng lần giao.' },
  { id: 'payment', label: 'Phương thức thanh toán', component: 'CheckoutPayMethods', desc: 'Chọn phương thức (ưu đãi / phí thu hộ vào tổng), Xem thêm.' },
  { id: 'breakdown', label: 'Chi tiết thanh toán', component: 'CheckoutBreakdown', desc: 'Xổ / thu Tổng giảm giá.' },
  { id: 'consent', label: 'Đồng ý điều khoản', component: 'CheckoutConsent', desc: 'Tick đồng ý; link chính sách mở popup.' },
  { id: 'total', label: 'Thanh toán', component: 'CartTotalBar', desc: 'Chưa đồng ý → báo lỗi + cuộn tới; xong → #/order?status=pending (tiền mặt: success).' },
];

export const ORDER_ZONES: TemplateZoneInfo[] = [
  { id: 'hero', label: 'Trạng thái đơn', component: 'OrderHero', desc: 'Thất bại: Thanh toán lại → #/checkout.' },
  { id: 'payment', label: 'Thanh toán chuyển khoản', component: 'OrderPayment', desc: 'Đồng hồ hết hạn QR, kiểm tra lại → #/order?status=success, đổi phương thức → #/order?pay={id}.' },
  { id: 'summary', label: 'Thông tin đơn', component: 'OrderSummary', desc: 'Copy mã đơn, xổ thông tin hoá đơn; Quản lý đơn → #/don-hang, Hủy đơn → #/don-hang/{mã}/huy.' },
  { id: 'shipments', label: 'Chi tiết giao hàng', component: 'OrderShipments', desc: 'Chỉ trình bày (+ nút ? đồng kiểm).' },
  { id: 'actions', label: 'Khảo sát + Về trang chủ', component: 'OrderActions', desc: 'Chọn hài lòng / không, đóng khảo sát; Về trang chủ → #/home, chính sách hoàn tiền → #/chinh-sach/hoan-tien.' },
];
