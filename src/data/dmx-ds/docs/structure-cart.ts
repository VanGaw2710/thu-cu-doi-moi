/**
 * Đoạn dẫn + tab "Thành phần" — component Giỏ hàng · Thanh toán · Thankyou (2026-11-04). Ghép vào `STRUCTURE` (structure.ts).
 */
import type { ComponentStructure } from './structure';

export const CART_STRUCTURE: Record<string, ComponentStructure> = {
  CheckoutHeader: { intro: 'Header app của Giỏ hàng và Thanh toán — chỉ nút quay lại và tên bước, thay header site để khách tập trung chốt đơn.', parts: [
    { zone: 'Header', part: 'Nút quay lại', desc: 'Tròn 44, chevron trái 24.' },
    { zone: 'Header', part: 'Tiêu đề', desc: '16/600 — mobile căn giữa, desktop căn trái.' },
  ] },
  CouponRow: { intro: 'Hàng "Mã giảm" / "Ví voucher" mở popup mã giảm, hiện vé số tiền đang giảm.', parts: [
    { zone: 'Body', part: 'Nhãn', desc: 'Icon vé + "Mã giảm" (+ "(có N mã giảm đang chờ)" xanh) · dòng phụ khi chưa áp.' },
    { zone: 'Body', part: 'CouponTicket', desc: 'Vé viền xanh khuyết 2 bên "-500k" / "-1,45tr".' },
    { zone: 'Body', part: 'Chevron', desc: 'Mở CartVoucherSheet.' },
  ] },
  LoyaltyRow: { intro: 'Công tắc dùng điểm Quà Tặng VIP trừ vào đơn.', parts: [
    { zone: 'Body', part: 'Logo QTV', desc: '24×24.' },
    { zone: 'Body', part: 'Nhãn + số tiền', desc: '"Dùng điểm Quà Tặng VIP" · "-xxxđ" (desktop: dòng phụ).' },
    { zone: 'Body', part: 'Công tắc', desc: '44×24, role="switch".' },
  ] },
  CartGiftBox: { intro: 'Khung quà tặng cùng SP / cùng đơn — ảnh, tên, biến thể, SL, trạng thái; không hiện giá quà.', parts: [
    { zone: 'Header', part: 'Nhãn pill', desc: '"Quà tặng cùng sản phẩm | đơn hàng" đè viền trên.' },
    { zone: 'Body', part: 'Ô quà', desc: 'Ảnh 44 (đơn: icon phiếu 32) · tên 2 dòng + "Đổi ›" · biến thể + SL: 1 · trạng thái cam / đỏ.' },
  ] },
  CartServiceBox: { intro: 'Khung "Dịch vụ đi kèm" của 1 SP — tên gói, giá, xổ nội dung gói, đổi gói.', parts: [
    { zone: 'Header', part: 'Tiêu đề', desc: '"Dịch vụ đi kèm" nền xanh nhạt + "Đổi ›".' },
    { zone: 'Body', part: 'Dòng gói', desc: 'Tên gói ⌄ · giá / "Miễn phí".' },
    { zone: 'Body', part: 'Nội dung gói', desc: 'Mô tả + hạng mục tick xanh + giá (xổ tại chỗ).' },
  ] },
  CartVoucherSheet: { intro: 'Popup "Sử dụng mã giảm giá" — nhập mã, chọn mã trong ví, xem điều kiện, xác nhận.', parts: [
    { zone: 'Header', part: 'Tiêu đề + đóng', desc: 'Thanh kéo (mobile) · "Sử dụng mã giảm giá" · X.' },
    { zone: 'Body', part: 'Ô nhập mã', desc: 'Input + "Áp dụng" liền khối · lỗi đỏ dưới ô · "Hoặc Đăng nhập…".' },
    { zone: 'Body', part: 'Thẻ mã', desc: 'Logo · tiêu đề · điều kiện · "Điều kiện" xổ · HSD · nút tròn áp / bỏ.' },
    { zone: 'Body', part: 'Trạng thái trống', desc: 'Mascot + "Mã giảm giá trống".' },
    { zone: 'Footer', part: 'Đã giảm + Xác nhận', desc: 'Cố định ngoài vùng cuộn.' },
  ] },
  CartTotalBar: { intro: 'Tổng tiền và nút bước tiếp — thanh dính đáy ở mobile, thẻ "Tóm tắt đơn hàng" ở desktop.', parts: [
    { zone: 'Header', part: 'Hàng trên (`top`)', desc: 'Giỏ hàng: CouponRow "Mã giảm".' },
    { zone: 'Body', part: 'Các dòng phí (rail)', desc: 'Tiền hàng · dịch vụ · mua kèm · giảm (xanh).' },
    { zone: 'Footer', part: 'Tổng + nút', desc: 'Tổng đỏ ˄ · "Tiết kiệm" · nút Đặt mua / Thanh toán.' },
  ] },
  CartFulfillment: { intro: 'Chọn Giao tận nơi hoặc Nhận tại siêu thị và xem nơi nhận — đầu trang Giỏ hàng.', parts: [
    { zone: 'Header', part: 'Tab folder', desc: '2 tab radio cạnh cong chữ S (Curl của HomeFolderTabs).' },
    { zone: 'Body', part: 'Dòng người nhận', desc: 'Tên - SĐT · địa chỉ 1 dòng · chevron — hoặc dòng cam mời nhập.' },
    { zone: 'Body', part: 'Siêu thị', desc: 'Tên · địa chỉ · km · tình trạng hàng + Đổi.' },
  ] },
  CartLineItem: { intro: 'Một sản phẩm trong giỏ: chọn, số lượng, biến thể, Flash Sale, giá và các khối con khuyến mãi / quà / dịch vụ / mua kèm.', parts: [
    { zone: 'Header', part: 'Ô chọn tròn', desc: 'CartCheck 20 — dòng không giao được: ô xám.' },
    { zone: 'Body', part: 'Ảnh + bộ SL', desc: 'Ảnh 64 · − / SL / + (SL 1 → thùng rác).' },
    { zone: 'Body', part: 'Tên · biến thể · Flash Sale · giá', desc: 'Tên 1 dòng · chip biến thể › · tag đếm ngược + chính sách · giá đỏ ›.' },
    { zone: 'Body', part: 'CartServiceBox', desc: 'Dịch vụ đi kèm.' },
    { zone: 'Body', part: 'CartGiftBox', desc: 'Quà tặng cùng SP.' },
    { zone: 'Body', part: 'Chọn 1 trong N KM', desc: 'Radio, bắt buộc → viền cam + "Bắt buộc chọn".' },
    { zone: 'Body', part: 'N khuyến mãi', desc: 'Xổ danh sách chấm.' },
    { zone: 'Body', part: 'Mua kèm giảm sốc', desc: 'Chip cuộn ngang thêm / bỏ.' },
    { zone: 'Overlay', part: 'Chính sách Flash Sale', desc: 'Thả xuống nền xám dưới tag.' },
  ] },
  CartOrderPromo: { intro: 'Thẻ "Khuyến mãi trên đơn hàng" — số tiền giảm thêm và SP được áp dụng.', parts: [
    { zone: 'Body', part: 'Dòng giảm', desc: 'Số tiền xanh.' },
    { zone: 'Body', part: 'SP áp dụng', desc: 'Danh sách chấm tên · xSL (xổ tại chỗ).' },
    { zone: 'Footer', part: 'Nút xổ / thu', desc: '"Xem chi tiết | Thu gọn sản phẩm áp dụng".' },
  ] },
  CartEmpty: { intro: 'Trạng thái giỏ trống — mascot, thông báo, nút về trang chủ, hotline.', parts: [
    { zone: 'Body', part: 'Mascot + chữ', desc: '120 · "Giỏ hàng trống" · mô tả.' },
    { zone: 'Footer', part: 'Về trang chủ + hotline', desc: 'Nút rộng tối đa 343 · 2 số tổng đài.' },
  ] },
  CartSheet: { intro: 'Khung popup chung của Giỏ hàng / Thanh toán — bottom sheet ở mobile, hộp giữa màn hình ở desktop. Ghép từ BottomSheet (`desktopPopup`).', parts: [
    { zone: 'Header', part: 'Thanh kéo + tiêu đề', desc: 'Thanh kéo (mobile, kéo xuống để đóng) · tiêu đề 18/600 · mô tả · X.' },
    { zone: 'Body', part: 'Nội dung', desc: 'SheetRows · SheetRadioList · CartServicePicker · CartVariantPicker · CartShipInfoForm.' },
    { zone: 'Footer', part: 'SheetButton', desc: 'Xác nhận / Xong / Đóng — cố định ngoài vùng cuộn.' },
  ] },
  SheetRows: { intro: 'Bảng nhãn và số tiền trong popup: đơn giá, chi tiết thanh toán, cọc giữ hàng.', parts: [
    { zone: 'Body', part: 'Dòng', desc: 'Nhãn (+ dòng phụ) · số (+ xN) · vạch ngăn.' },
    { zone: 'Footer', part: 'Tổng + ghi chú', desc: 'Nhãn đậm · số đỏ 20 · ghi chú xám.' },
  ] },
  SheetRadioList: { intro: 'Danh sách thẻ radio trong popup — quà, siêu thị, khung giờ.', parts: [
    { zone: 'Body', part: 'Thẻ lựa chọn', desc: 'Chấm radio 20 · ảnh 40 (tuỳ) · tên + dòng phụ + ghi chú màu · cột phải.' },
  ] },
  CartServicePicker: { intro: 'Chọn gói dịch vụ đi kèm 1 SP và các hạng mục thêm của gói.', parts: [
    { zone: 'Body', part: 'Thẻ gói', desc: 'Radio · tên + "Khuyên dùng" · mô tả · giá.' },
    { zone: 'Body', part: 'Hạng mục', desc: 'Ô tick (bắt buộc khoá) · tên · giá — chỉ ở gói đang chọn.' },
  ] },
  CartVariantPicker: { intro: 'Chọn phiên bản khác của SP trong giỏ.', parts: [
    { zone: 'Header', part: 'Tên nhóm', desc: '"Kích thước màn hình".' },
    { zone: 'Body', part: 'Ô phiên bản', desc: 'Cao 40 · đang chọn góc tick · hết hàng xám.' },
    { zone: 'Footer', part: 'Ghi chú', desc: 'Giá, quà, dịch vụ tính lại theo SP mới.' },
  ] },
  CartShipInfoForm: { intro: 'Form nhập nhanh thông tin nhận hàng cho khách chưa đăng nhập.', parts: [
    { zone: 'Header', part: 'Mời đăng nhập', desc: 'Dải xanh nhạt + nút Đăng nhập.' },
    { zone: 'Body', part: 'Người đặt', desc: 'Anh | Chị · Họ tên · SĐT (báo lỗi).' },
    { zone: 'Body', part: 'Địa chỉ', desc: 'Tỉnh/Quận/Phường · Số nhà, tên đường.' },
  ] },
  CartDialog: { intro: 'Hộp thoại giữa màn hình: xác nhận xoá SP, báo giỏ vừa thay đổi khi đặt mua.', parts: [
    { zone: 'Header', part: 'Tiêu đề + mô tả', desc: '18/600 · mô tả xám.' },
    { zone: 'Body', part: 'Nội dung (tuỳ)', desc: 'ChangeList — danh sách thay đổi + mã đối chiếu.' },
    { zone: 'Footer', part: 'Nút', desc: 'Hủy | Xóa đỏ · Xem lại | Chấp nhận và tiếp tục.' },
  ] },
  CartBnplRow: { intro: 'Hàng "Mua trả chậm" mở 3 hình thức trả chậm. QC 2026-11-05: ĐÃ GỠ khỏi thẻ Ưu đãi của giỏ (CartTemplate) — trả chậm chọn ở Thanh toán / nút Trả chậm 0% PDP; molecule giữ để tham chiếu.', parts: [
    { zone: 'Body', part: 'Hàng', desc: 'Icon · "Mua trả chậm" + dòng phụ · chevron.' },
    { zone: 'Overlay', part: 'Dropdown', desc: '3 thẻ hình thức: icon · tiêu đề xanh · chú thích · chevron.' },
  ] },
  CheckoutRecipient: { intro: 'Thẻ người nhận và nơi nhận ở đầu trang Thanh toán (chỉ đọc).', parts: [
    { zone: 'Header', part: 'Hình thức', desc: '"Giao tận nơi | Nhận tại siêu thị" + vạch.' },
    { zone: 'Body', part: 'Người nhận', desc: 'Ghim · Tên - SĐT · địa chỉ.' },
    { zone: 'Footer', part: 'Ghi chú nhận tại siêu thị', desc: 'Mang CCCD + mã đơn.' },
  ] },
  CheckoutShipment: { intro: 'Một lần giao / lần nhận ở trang Thanh toán — gói giao, khung giờ, lắp đặt và các SP của lần đó.', parts: [
    { zone: 'Header', part: 'Nhãn Lần giao N', desc: 'Icon xe tải, trên vạch — chỉ khi tách đơn.' },
    { zone: 'Body', part: 'Thẻ gói giao', desc: 'Tên + "Trong 4h" · phí · Nhận từ giờ + Đổi · lắp đặt · không gọi giao sớm.' },
    { zone: 'Body', part: 'Thẻ siêu thị', desc: 'Nhận tại siêu thị: tên · địa chỉ · khung giờ + Đổi · giữ 24 giờ.' },
    { zone: 'Body', part: 'Ô SP', desc: 'Ảnh 56 · tên · Màu / SL · giá đỏ.' },
    { zone: 'Body', part: 'CartServiceBox · CartGiftBox', desc: 'Chỉ đọc.' },
  ] },
  CheckoutRequests: { intro: 'Thẻ thu gọn "Yêu cầu khác" — ô tick yêu cầu và ghi chú cho nhân viên giao - lắp.', parts: [
    { zone: 'Header', part: 'Tiêu đề ⌄', desc: 'Bấm mở / thu.' },
    { zone: 'Body', part: '4 ô tick', desc: 'SmallCheck 16 + nhãn (+ ghi chú chờ chốt).' },
    { zone: 'Footer', part: 'Ghi chú', desc: 'Textarea 300 ký tự + bộ đếm.' },
  ] },
  CheckoutPayAmount: { intro: 'Chọn trả toàn bộ đơn hay chỉ cọc tối thiểu để giữ hàng.', parts: [
    { zone: 'Header', part: 'Tiêu đề', desc: '"Chọn số tiền thanh toán".' },
    { zone: 'Body', part: '2 thẻ radio', desc: 'Nhãn (+ "- Chi tiết") · số tiền.' },
    { zone: 'Footer', part: 'Cảnh báo', desc: 'Còn lại trả khi nhận hàng (chỉ khi chọn tối thiểu).' },
  ] },
  CheckoutPayMethods: { intro: 'Danh sách phương thức thanh toán dạng radio, mặc định 3 phương thức chính.', parts: [
    { zone: 'Header', part: 'Tiêu đề', desc: '"Phương thức thanh toán".' },
    { zone: 'Body', part: 'Dòng phương thức', desc: 'Radio 16 · ô icon xanh 20×16 · tên (+ lý do đỏ).' },
    { zone: 'Footer', part: 'Xem thêm', desc: 'Mở / thu đủ danh sách.' },
  ] },
  CheckoutBreakdown: { intro: 'Chi tiết thanh toán — cộng phí, tổng giảm giá xổ được và tổng phải trả.', parts: [
    { zone: 'Body', part: 'Dòng cộng', desc: 'Tổng tiền hàng · dịch vụ · phí giao.' },
    { zone: 'Body', part: 'Tổng giảm giá', desc: 'Số xanh, xổ danh sách chấm nền xám.' },
    { zone: 'Footer', part: 'Tổng thanh toán', desc: 'Đỏ 16 (+ Cần thanh toán ngay / Còn lại).' },
  ] },
  CheckoutConsent: { intro: 'Ô đồng ý Chính sách xử lý dữ liệu cá nhân — bắt buộc trước khi thanh toán.', parts: [
    { zone: 'Body', part: 'Ô tick', desc: 'SmallCheck 16, viền đỏ khi lỗi.' },
    { zone: 'Body', part: 'Câu đồng ý', desc: 'Link chính sách gạch chân + "Xem chi tiết".' },
    { zone: 'Footer', part: 'Lỗi', desc: '"Vui lòng đồng ý để tiếp tục thanh toán".' },
  ] },
  OrderHero: { intro: 'Đầu trang Thankyou — mascot và trạng thái thanh toán (thành công / chờ / thất bại / chưa đủ).', parts: [
    { zone: 'Header', part: 'Mascot', desc: '88.' },
    { zone: 'Body', part: 'Tiêu đề + mô tả', desc: '22/700 theo màu trạng thái.' },
    { zone: 'Footer', part: 'Note / Thanh toán lại', desc: 'Note vàng (chưa đủ) · nút (thất bại).' },
  ] },
  OrderPayment: { intro: 'Khối trả nốt đơn ở Thankyou — QR chuyển khoản có hạn và lựa chọn phương thức khác.', parts: [
    { zone: 'Body', part: 'Thẻ QR', desc: 'Khung QR 200 · hết hạn mm:ss · cảnh báo · số tiền · kiểm tra lại.' },
    { zone: 'Body', part: 'Phương thức khác', desc: 'Thu gọn 6 icon + "+N" · mở radio + Xác nhận.' },
  ] },
  OrderSummary: { intro: 'Thẻ thông tin đơn — mã đơn copy được, người nhận, phương thức, điểm, hoá đơn, số tiền.', parts: [
    { zone: 'Header', part: 'Mã đơn + lối tắt', desc: 'Mã xanh copy · Quản lý đơn hàng · Hủy đơn.' },
    { zone: 'Body', part: 'Dòng thông tin', desc: 'Nhãn xám · giá trị phải · hoá đơn xổ.' },
    { zone: 'Footer', part: 'Số tiền', desc: '"Đã | Cần thanh toán" đỏ.' },
  ] },
  OrderShipments: { intro: 'Chi tiết giao hàng ở Thankyou — SP từng lần giao, giờ giao và người giao.', parts: [
    { zone: 'Header', part: 'Tiêu đề + nhãn Lần giao N', desc: 'Nhãn chỉ khi tách đơn.' },
    { zone: 'Body', part: 'Ô SP', desc: 'Ảnh 68 · tên · biến thể / SL.' },
    { zone: 'Footer', part: 'Giao vào · Giao bởi', desc: 'Giờ, thứ (ngày) · logo NV ĐMX / Thợ ĐMX + đồng kiểm (?).' },
  ] },
  OrderActions: { intro: 'Cuối trang Thankyou — chính sách hoàn tiền, khảo sát hài lòng, về trang chủ.', parts: [
    { zone: 'Body', part: 'Link hoàn tiền', desc: '"Xem chính sách hoàn tiền online".' },
    { zone: 'Body', part: 'Khảo sát', desc: 'Câu hỏi + 2 nút 72×64 + X.' },
    { zone: 'Footer', part: 'Về trang chủ', desc: 'Nút viền 48.' },
  ] },
};
