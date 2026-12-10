/**
 * Tab Rule — component Giỏ hàng · Thanh toán · Thankyou (2026-11-04). Nguồn: comment QC trong `dmx/DMXCart.dc.html` · `DMXCheckout.dc.html` · `DMXOrderResult.dc.html` + `cart-data.js` (DMX-AI-UI).
 * Ghép vào `RULES` (rules.ts). Mã AC / BR / OP chép nguyên từ prototype.
 */
import type { ComponentRule } from './rules';

const R = (purpose: string, usedOn: string[], items: string[], sections?: Record<string, string[]>): ComponentRule => ({ purpose, usedOn, groups: [{ title: 'Hiển thị', items }], sections });

const CART = 'Giỏ hàng #/cart';
const CKO = 'Thanh toán #/checkout';
const ORD = 'Thankyou #/order';

export const CART_RULES: Record<string, ComponentRule> = {
  CheckoutHeader: R('Header app của bước mua thay header site — chỉ còn nút quay lại + tên bước, để khách tập trung chốt đơn.', [`${CART} · ${CKO}`], [
    'Site header + thanh điều hướng mobile ẨN ở Giỏ hàng / Thanh toán / Thankyou (prototype).',
    'Mobile: nền trắng tràn mép, dính đỉnh, tiêu đề 16/600 căn giữa — KHÔNG đếm số SP (Figma 1031:37631, QC 2026-10-29).',
    'Desktop: tiêu đề căn trái cạnh nút back, không nền (QC 2026-10-29 đợt 3 #2 #3). Nút "Kịch bản" demo đã bỏ.',
    'Nút back tròn 44 (nút icon — giữ tròn).',
  ]),
  CouponRow: R('Lối vào popup mã giảm / phiếu mua hàng + cho thấy số tiền đang giảm.', [`${CART}: hàng trên cùng thanh dính (mobile), thẻ "Ưu đãi của bạn" (desktop)`, `${CKO}: thẻ "Ví voucher" (mobile + cột phải)`], [
    '3 trạng thái (QC 2026-10-30 #11, Figma Giỏ 426:202041): đã áp → vé xanh "-xxxk" · đăng nhập + có mã dùng được chưa áp → chữ xanh "(có N mã giảm đang chờ)" · khách → dòng phụ mời đăng nhập.',
    'Vé: viền xanh liền, khuyết bán nguyệt 2 bên, nền xanh lá nhạt (Figma 1031:37659, QC 2026-10-29 đợt 2 #13).',
    'Số tiền vé: dưới 1 triệu ghi "k", từ 1 triệu ghi "tr" tối đa 2 số lẻ — CẮT XUỐNG, không làm tròn lên (1.450.000 → "1,45tr", QC UI 2026-10-30 #7).',
    'Cả hàng là 1 nút, cao ≥ 48.',
  ]),
  LoyaltyRow: R('Cho khách trừ điểm Quà Tặng VIP vào đơn bằng 1 công tắc.', [`${CART}: thẻ dưới KM đơn (mobile) · thẻ "Ưu đãi của bạn" (desktop)`, `${CKO}: thẻ Ví voucher + VIP`], [
    'Logo QTV 24 từ Figma QTV 2781:83380 (QC 2026-10-29 đợt 3 #12 #14) — không cắt từ tgdd.png.',
    'Quy đổi: điểm × 10đ, trần 5% tiền hàng, làm tròn xuống nghìn (prototype `LOYALTY`).',
    'Mobile: số tiền "-xxxđ" cạnh công tắc · desktop cột phải Giỏ: tiêu đề đậm + dòng phụ thay số tiền.',
    'Bỏ dòng "Có N điểm khả dụng" (QC 2026-10-29 #22 – #24).',
  ]),
  CartGiftBox: R('Liệt kê quà đi kèm SP / đơn để khách thấy mình nhận gì, đổi quà nếu được chọn.', [`${CART}: dưới dịch vụ của mỗi dòng SP · "Quà tặng cùng đơn hàng" sau danh sách SP`, `${CKO}: dưới mỗi SP trong lần giao`], [
    'Nhãn pill "Quà tặng cùng sản phẩm | đơn hàng" đè viền trên khung (QC 2026-10-29 đợt 2 #7).',
    'Ô quà như ô SP: ảnh 44 (quà không có ảnh SP → icon), tên tối đa 2 dòng, biến thể + "SL: 1". KHÔNG hiện giá quà (QC 2026-10-29 đợt 2 #8).',
    '"Đổi ›" chỉ ở quà chọn được (mode selectable, còn ≥ 2 lựa chọn, không hết) và chỉ ở Giỏ hàng — Thanh toán chỉ đọc.',
    'Trạng thái: nhận sau → chữ cam (dự kiến ngày) · hết quà → chữ đỏ + phương án hoàn tiền / nợ quà (AC-CART-04.05).',
    'Quà tặng cùng đơn: CHỈ khi đơn đạt mức tối thiểu (20 triệu — DỰNG), icon phiếu thay ảnh.',
  ]),
  CartServiceBox: R('Gói dịch vụ giao - lắp đi kèm từng SP, đổi gói và xem gói gồm gì.', [`${CART}: khối con đầu tiên của mỗi dòng SP`, `${CKO}: dưới SP trong lần giao`], [
    'Tiêu đề "Dịch vụ đi kèm" nền xanh nhạt + "Đổi ›" (mở popup đổi gói — CHƯA port).',
    'Bấm tên gói → xổ nội dung gói NGAY trong khung (tick xanh + hạng mục + giá), không popup (QC 2026-10-29 đợt 3 #9 #10).',
    'Giá 0 → "Miễn phí" xanh · có phí → "+xxxđ".',
    'Thanh toán: chỉ đọc (không Đổi, không xổ).',
  ]),
  CartVoucherSheet: R('Chọn / nhập mã giảm và phiếu mua hàng cho đơn.', [`${CART}: bấm "Mã giảm"`, `${CKO}: bấm "Ví voucher"`], [
    'Mobile bottom sheet (thanh kéo, bo 28) · desktop hộp giữa rộng 480, bo 24, không thanh kéo (QC 2026-10-29 đợt 3 #6).',
    'Ô nhập + nút "Áp dụng" liền khối; nút xám khi ô trống. Nhập sai → viền đỏ + chữ đỏ dưới ô (QC 2026-10-30 #10).',
    'Thẻ mã: cột logo ĐMX nền xanh nhạt · tiêu đề · điều kiện · "Điều kiện" xổ chi tiết + HSD · nút tròn 28 (đang áp: nền xanh + tick · chưa: viền xanh + dấu +).',
    'Không đủ điều kiện: mờ 60%, không nút, lý do cam trong "Điều kiện".',
    'Khách / không có mã → mascot + "Mã giảm giá trống" (Figma 426:201772).',
    'Đáy ngoài vùng cuộn: "Đã giảm" xanh + "Xác nhận" (QC 2026-10-30 #12). Esc / nền / X để đóng.',
  ]),
  CartTotalBar: R('Chốt tổng tiền + nút bước tiếp theo, luôn trong tầm tay.', [`${CART}: thanh dính đáy (mobile) · "Tóm tắt đơn hàng" cột phải (desktop)`, `${CKO}: thanh dính đáy (mobile)`], [
    'Thanh dính mobile: bo 16 2 góc trên, bóng; hàng Mã giảm trên cùng (Giỏ) → tổng đỏ + ˄ + "Tiết kiệm -X" căn phải cạnh nút (Figma 1031:37631 đáy).',
    'Bấm tổng ˄ → bottom sheet "Chi tiết thanh toán" (CHƯA port).',
    'Thẻ desktop: dòng phí / giảm (giảm xanh, có "- ") → vạch → "Tổng tạm tính" đỏ 22 → "Tiết kiệm" xanh căn phải → nút full ngang.',
    'Không chọn SP nào → nút mờ (AC-CART-02.02). Bỏ ghi chú "Giá, tồn kho và ưu đãi được kiểm tra lại…" (QC 2026-10-30 #15).',
    'Nút có chữ cao 44 bo 12 (không pill — rule nút Core Flow).',
  ]),
  CartFulfillment: R('Chọn giao tận nơi hay nhận tại siêu thị + xác nhận nơi nhận ngay đầu giỏ.', [`${CART}: đầu trang (mobile) · đầu cột phải (desktop)`], [
    '2 tab radio dạng folder cùng hình tab folder trang chủ (cạnh cong chữ S) — tab chọn trắng liền thân thẻ, tab kia xám đặc (QC 2026-10-29 đợt 2 #11).',
    'Desktop đồng bộ mobile — bỏ Segmented + tiêu đề (QC 2026-10-30).',
    'Giao tận nơi: cả dòng bấm được · "Tên - SĐT" đậm · địa chỉ 1 dòng cắt … · chevron xanh (Figma 1031:37637, QC đợt 2 #10).',
    'Khách chưa có thông tin → dòng cam "Vui lòng cung cấp thông tin nhận hàng" mở form nhập nhanh / Đăng nhập (QC 2026-10-30 #13 — form CHƯA port).',
    'Nhận tại siêu thị: tên · địa chỉ · km · tình trạng hàng xanh + "Đổi ›".',
  ]),
  CartLineItem: R('1 SP trong giỏ với mọi thứ khách có thể chỉnh trước khi đặt: chọn, SL, biến thể, KM, quà, dịch vụ, mua kèm.', [`${CART}: thẻ "Sản phẩm" (Chọn tất cả + các dòng, ngăn vạch mảnh — Figma 1031:37638)`], [
    'Ô chọn TRÒN có tick (Figma "check box", QC đợt 2 #3) — không dùng checkbox vuông.',
    'Ảnh 64 + bộ SL 76×28 dưới ảnh · SL = 1 → nút − thành thùng rác, bấm hỏi xác nhận (Figma 389:45751) · tối đa 5.',
    'Tên 1 dòng cắt … · chip biến thể › (mở chọn biến thể — QC 2026-10-30 #5) · giá đỏ › (mở đơn giá — QC #7).',
    'SP Flash Sale: tag đỏ chuông + đếm ngược tới 0h như card + chevron → chính sách thả xuống nền xám (QC 2026-10-30 #4, Figma UI kit 11953:7679). Tag KHÔNG ghi chữ "Flash Sale" (QC 2026-11-05: thừa) — tên đọc qua aria-label. Giới hạn 1 SP giá Flash Sale / khách.',
    'Khối con thụt theo cột ảnh, thứ tự Figma: Dịch vụ đi kèm → Quà tặng cùng SP → Chọn 1 trong N KM → "N khuyến mãi" → KM mua kèm giảm sốc.',
    'KM bắt buộc chưa chọn: viền cam 2px + nhãn "Bắt buộc chọn"; Đặt mua cuộn tới khối + báo (AC-CART-04.02).',
    '"N khuyến mãi": danh sách chấm 12/16 (Figma 1031:37650). KM giảm tiền khách chọn từ nhóm "Chọn 1" nằm ở đây kèm "Đổi" (QC 2026-10-30 #2).',
    'Mua kèm: chip "Tên giảm X%" cuộn ngang (Figma 1857:50912), bấm thêm / bỏ — cộng vào "Mua kèm".',
    'Không giao được tới địa chỉ: mờ 50%, ô chọn xám, lý do đỏ + "Đổi địa chỉ" · "Xoá khỏi giỏ", ẩn khối con (AC-CART-02.03).',
    'Giá đỏ ›: desktop xổ dropdown "Chi tiết giá sản phẩm" neo dưới giá; mobile mở bottom sheet (QC 2026-10-29 đợt 3 #8).',
    'CHƯA port: vuốt trái lộ nút Xoá đỏ 88 (mobile, QC 2026-10-30 #6).',
  ]),
  CartOrderPromo: R('Báo khách đơn đang được giảm thêm và áp cho SP nào.', [`${CART}: sau danh sách SP / quà cùng đơn`], [
    'Chỉ hiện khi đơn đạt mức (20 triệu — DỰNG `ORDER_PROMO`). Số tiền xanh.',
    'Mở rộng TẠI CHỖ: danh sách chấm tên 1 dòng · xSL + "Thu gọn sản phẩm áp dụng ⌃" (Figma 914:33998, QC 2026-10-30).',
  ]),
  CartEmpty: R('Giỏ không còn SP — đưa khách về mua tiếp.', [`${CART} khi giỏ trống (AC-CART-01.01)`], [
    'Mascot 120 (ảnh minh hoạ Figma 35:51077 chưa có trong repo → avt-mascot.svg) · "Giỏ hàng trống" 16/600 · 1 dòng mô tả 12.',
    'Nút "Về trang chủ" rộng tối đa 343 · dòng hotline 2 số + giờ (8h00 - 21h30).',
  ]),
  CartSheet: R('Khung popup chung của bước mua — mọi lựa chọn phụ (đơn giá, biến thể, gói, quà, siêu thị, khung giờ, cọc, chính sách) mở trong 1 kiểu duy nhất.', [`${CART} · ${CKO}`], [
    'Mobile bottom sheet: thanh kéo, bo 28 2 góc trên, cao tối đa 85% · desktop hộp giữa rộng 480 bo 24, KHÔNG thanh kéo (QC 2026-10-29 đợt 3 #6).',
    'Header dính (tiêu đề 18/600 + mô tả xám + X) · thân cuộn · đáy cố định ngoài vùng cuộn (BottomSheet dùng chung — QC 2026-11-03). Từ 2026-11-05 CartSheet = `BottomSheet desktopPopup` (khung chung BottomSheet + Popup) — sửa khung ở BottomSheet.',
    'Đáy: 1 nút cao 44 bo 12 — "Xác nhận" (biến thể, thông tin nhận) · "Xong" (đơn giá) · "Đóng" viền (còn lại). Nút giảm large → medium (QC đợt 3 #7).',
    'Chọn trong danh sách (quà, siêu thị, khung giờ) → áp ngay + đóng popup. Đổi gói dịch vụ áp ngay, tổng tính lại, popup vẫn mở.',
    'Esc / bấm nền / X để đóng (trượt xuống / mờ dần 220ms). Mobile: kéo thanh nắm xuống > 80px hoặc vuốt nhanh để đóng (port 2026-11-05 qua BottomSheet).',
  ], {
    unit: ['Desktop KHÔNG dùng popup này — chi tiết giá là dropdown neo dưới giá đỏ (QC 2026-10-29 đợt 3 #8).'],
    'unit-flash': ['SL vượt giới hạn giá Flash Sale (1 SP / khách) → phần dư tính giá thường, hiện Đơn giá trung bình (Figma Giỏ 3319:100416).'],
    breakdown: ['Chỉ mobile — bấm tổng ˄ ở thanh dính. Ghi chú: phí giao + ưu đãi theo phương thức tính ở bước Thanh toán.'],
    variant: ['Tiêu đề popup = tên SP. Xác nhận → tên / ảnh / giá đổi theo SP mới.'],
    ship: ['Chỉ khách chưa đăng nhập / chưa có thông tin. Thành viên bấm dòng người nhận → trang đổi địa chỉ.'],
  }),
  SheetRows: R('Bảng nhãn | số trong popup — đơn giá, chi tiết thanh toán, cọc.', [`${CART}: Chi tiết giá sản phẩm (sheet mobile + dropdown desktop) · Chi tiết thanh toán`, `${CKO}: Chi tiết số tiền tối thiểu`], [
    'Nhãn 14 xám đậm (có dòng phụ thì đậm) · số căn phải · "xN" xám dưới số.',
    'Màu số: thành tiền / đơn giá trung bình đỏ · giảm xanh · giá niêm yết xám.',
    'Dòng tổng: vạch → nhãn 16/600 + số đỏ 20.',
  ]),
  SheetRadioList: R('Chọn 1 trong danh sách trong popup.', [`${CART}: Đổi quà · Chọn siêu thị`, `${CKO}: Chọn thời gian giao / khung giờ đến nhận`], [
    'Thẻ bo 12 cao ≥ 52: chọn = nền xanh nhạt · chưa = nền xám rất nhạt · chấm radio 20 (chọn viền 6 xanh).',
    'Quà: ảnh 40 (không ảnh → icon quà / % với lựa chọn giảm tiền) · cột phải "Trị giá X" / "Trừ X". Chỉ hiện lựa chọn còn hàng.',
    'Siêu thị: tên đậm · địa chỉ · cách N km · tình trạng hàng xanh. Khung giờ: "Còn ít suất" cam.',
  ]),
  CartServicePicker: R('Đổi gói dịch vụ giao - lắp và chọn hạng mục thêm.', [`${CART}: "Đổi ›" của Dịch vụ đi kèm`], [
    'Mỗi SP chỉ 1 gói. Gói "An tâm" có nhãn "Khuyên dùng".',
    'Gói đang chọn xổ hạng mục ô tick; hạng mục bắt buộc khoá (ô xám có tick). Vừa chọn gói → tick sẵn mục bắt buộc, không có thì mục đầu (BR-07).',
    'Giá gói = giá gói + hạng mục đang tick; 0 → "Miễn phí" xanh. Gói / hạng mục THẬT từ catalog (tivi `pk`, máy lạnh `PKG_SETS`).',
  ]),
  CartVariantPicker: R('Đổi phiên bản (cỡ, màu, dung tích) ngay trong giỏ.', [`${CART}: chip biến thể của dòng SP`], [
    'Ô cao 40 bo 8, rộng ≥ 64. Chọn: viền + chữ xanh, nền xanh nhạt, góc tick tam giác trên trái. Hết hàng: xám, không bấm (QC 2026-10-30 #5, Figma 833:41404).',
    'Ghi chú: "Đổi phiên bản thì giá, quà và dịch vụ tính lại theo sản phẩm mới." · chỉ 1 phiên bản → "Sản phẩm này hiện chỉ có 1 phiên bản."',
  ]),
  CartShipInfoForm: R('Cho khách vãng lai nhập nhanh người nhận + địa chỉ ngay ở giỏ.', [`${CART}: dòng cam "Vui lòng cung cấp thông tin nhận hàng"`], [
    'Dải mời Đăng nhập (OTP) trên cùng (Figma Giỏ 433:391526 bước 1, QC 2026-10-30 #13).',
    'Anh | Chị · Họ và tên · SĐT (0 + 9–11 số, sai → viền + chữ đỏ) · Tỉnh/Thành… · Số nhà, tên đường. Ô cao 44 bo 8.',
    'Đủ tên + SĐT đúng + số nhà → nút Xác nhận bật; dòng nhận hàng của giỏ hiện như thành viên.',
  ]),
  CartDialog: R('Hộp thoại xác nhận chặn thao tác quan trọng của giỏ.', [`${CART}: xoá SP (thùng rác ở SL 1, "Xoá khỏi giỏ") · Đặt mua gặp thay đổi giá / KM`], [
    'Giữa màn hình cả mobile, bo 24, nền tối 45%. Esc / nền để đóng.',
    'Xoá: tiêu đề "Bạn chắc chắn muốn xóa sản phẩm này?" · mô tả = tên SP · Hủy (viền) | Xóa (đỏ) chia đôi (Figma 2716:80310).',
    'Giỏ hàng vừa thay đổi (AC-PAY-03.05): danh sách thay đổi (giá tăng cam · KM hết đỏ) + "Mã đối chiếu" · Xem lại giỏ hàng | Chấp nhận và tiếp tục.',
  ]),
  CartBnplRow: R('Lối vào trả chậm từ giỏ (desktop) — chọn hình thức rồi sang Thanh toán.', [`${CART}: thẻ "Ưu đãi của bạn" — CHỈ desktop`], [
    'Mobile Giỏ KHÔNG có (Figma Giỏ hàng 2026) — trả chậm chỉ ở bước Thanh toán.',
    'Dropdown neo dưới hàng (QC 2026-10-29 đợt 3 #13): 3 hình thức thẻ viền bo 12 · icon + tiêu đề xanh · chú thích xám · chevron (Figma New Core 5526:172818).',
    'Chọn → sang Thanh toán, chọn sẵn phương thức (thẻ tín dụng → Trả góp 0% qua thẻ · còn lại → Trả chậm).',
  ]),
  CheckoutRecipient: R('Nhắc lại người nhận + nơi nhận trước khi thanh toán.', [`${CKO}: thẻ đầu (mobile) · đầu cột phải (desktop)`], [
    'Tiêu đề "Giao tận nơi | Nhận tại siêu thị" + vạch ngăn · ghim xanh + "Tên - SĐT" đậm · địa chỉ 1 dòng (Figma 4252:88827, QC 2026-10-29 #14).',
    'KHÔNG chevron / "Đổi" — sang Thanh toán không đổi được địa chỉ (QC 2026-10-30).',
    'Nhận tại siêu thị: ghi chú mang CCCD + mã đơn. CHƯA port: "Người khác đến nhận thay".',
  ]),
  CheckoutShipment: R('Cho khách thấy đơn được giao mấy lần, chọn gói giao từng lần và xem lại SP từng lần.', [`${CKO}: thẻ "Chi tiết giao hàng | nhận hàng"`], [
    'Lần giao do service trả về — UI KHÔNG tự gộp (BR-CKO-005). Nhãn "Lần giao N" + icon xe tải (Figma 477:389235) CHỈ khi ≥ 2 lần giao (QC đợt 3 #17 #18).',
    'Thẻ gói giao: chọn = nền xanh nhạt + viền xanh + tick góc trên trái · chưa chọn = viền xám + chevron cạnh phí. Cả 2 thẻ đều có giờ nhận + dòng lắp đặt (QC 2026-10-29 #19 – #21).',
    'Nhãn "Trong 4h" xanh nghiêng + icon xe tải 16 (QC 2026-10-30 / UI #3). Phí 0 → "Miễn phí" xanh.',
    'Dòng lắp đặt "Thợ ĐMX lắp đặt **sau 3 tiếng** kể từ lúc giao." (DỰNG Figma 1063:35781).',
    'Ô "Chỉ giao trong khung giờ đã chọn, không gọi giao sớm" nhỏ 1 cỡ (ô 16 · chữ 12) — chỉ ở thẻ đang chọn (QC #18).',
    'Ô SP như giỏ (ảnh 56 · tên · Màu / SL · giá đỏ) → Dịch vụ đi kèm → Quà tặng cùng SP (không giá, không Đổi).',
    'Nhận tại siêu thị: thẻ siêu thị viền xanh + "Đến nhận **khung giờ**" + Đổi + "Hàng được giữ 24 giờ".',
  ]),
  CheckoutRequests: R('Ghi yêu cầu thêm cho đơn (gọi trước, hoá đơn công ty, máy cũ, ghi chú).', [`${CKO}: sau Ví voucher (mobile)`], [
    'Mặc định thu gọn, chevron xoay khi mở.',
    'Ô tick 16 (cùng kiểu ô "không gọi giao sớm"). "Vệ sinh máy cũ" chờ Service Ops chốt wording (OP-016).',
    'Ghi chú cho nhân viên giao - lắp tối đa 300 ký tự, có bộ đếm.',
  ]),
  CheckoutPayAmount: R('Cho khách trả hết hoặc chỉ cọc giữ hàng.', [`${CKO}: trước Phương thức thanh toán`], [
    'PO yêu cầu bật lại (Figma 1660:50183, QC 2026-10-29 #25 — thay quyết định ẩn của PM 25/09).',
    '2 thẻ radio: chọn = nền xanh nhạt + viền xanh. Nhãn 12/600 + số tiền 14/700. "- Chi tiết" là link trong dòng tối thiểu.',
    'Tối thiểu = tổng cọc từng lần giao (công thức chờ Payment/Finance — OP-018). = 0 thì ẩn lựa chọn.',
    'Chọn tối thiểu → cảnh báo cam "Còn lại X thanh toán khi nhận hàng"; thanh dính đổi sang số tiền cần trả ngay.',
  ]),
  CheckoutPayMethods: R('Chọn cách thanh toán.', [`${CKO}`], [
    'Radio 16 · ô icon nền xanh chữ trắng 20×16 · tên 14 (Figma 3769:403589, QC 2026-10-29 #26).',
    'Mặc định 3 phương thức chính (Chuyển khoản · Tiền mặt · Trả chậm) + "Xem thêm N phương thức".',
    'Dòng KM theo phương thức KHÔNG hiện ở đây (Figma không có) — tiền giảm vào "Chi tiết thanh toán". Tiền mặt cộng "Phí thu hộ".',
    'Không đủ điều kiện (Ví MWG số dư thấp): mờ 55%, lý do đỏ, không chọn được.',
    'CHƯA port: khối thẩm định trả chậm (CCCD, kiểm tra khả năng duyệt 3 nhà tài chính, gói góp, phương án cứu đơn).',
  ]),
  CheckoutBreakdown: R('Minh bạch toàn bộ chi phí trước khi trả (Full-Cost Transparency).', [`${CKO}: sau Phương thức thanh toán`], [
    'Thứ tự (Figma 5875:115695, QC 2026-10-29 #27): Tổng tiền hàng · dịch vụ · phí giao ("Miễn phí" xanh) → vạch → "Tổng giảm giá ˄" xanh → vạch → "Tổng thanh toán" đỏ 16.',
    '"Tổng giảm giá" MỞ sẵn: danh sách chấm tròn nền xám từng khoản (giảm SP · KM đơn · phiếu · điểm · ưu đãi phương thức).',
    'Thanh toán tối thiểu → thêm "Cần thanh toán ngay" đỏ + "Còn lại trả khi nhận hàng".',
  ]),
  CheckoutConsent: R('Thu đồng ý xử lý dữ liệu cá nhân (bắt buộc theo Nghị định 13).', [`${CKO}: cuối cột, trước nút Thanh toán`], [
    'Mặc định KHÔNG tick, không nền, chữ 12/16 (Figma Dữ liệu người dùng TGDĐ 3346:34111, QC 2026-10-29 #28 · 2026-10-30).',
    'Ô tick 16 tự dựng (DS Checkbox cố định 20 — QC đợt 3 #20). Bấm cả câu cũng tick.',
    'Bấm Thanh toán khi chưa tick → cuộn tới khối, nền đỏ nhạt + viền đỏ + "Vui lòng đồng ý để tiếp tục thanh toán".',
  ]),
  OrderHero: R('Báo kết quả thanh toán ngay đầu trang.', [`${ORD}`], [
    'Mascot 88 · tiêu đề 22/700 · 1 câu (Figma Thankyou 2932:106275, QC 2026-10-29).',
    'Màu tiêu đề: xanh thành công · cam chờ thanh toán · đỏ thất bại.',
    'Thất bại: "Thanh toán qua {phương thức} không thành công" + nút "Thanh toán lại" full ngang (AC-PAY-04.01).',
    'Thanh toán tối thiểu: note vàng "Đơn hàng đã thanh toán X, còn Y cần thanh toán tại siêu thị khi nhận hàng" (Figma "Thanh toán chưa đủ").',
  ]),
  OrderPayment: R('Cho khách trả nốt đơn chờ / thất bại ngay tại Thankyou.', [`${ORD} khi chờ thanh toán / thất bại`], [
    'QR chuyển khoản 200: DỰNG — QR thật do VNPAY trả lúc tạo giao dịch → khung chờ, KHÔNG bịa asset.',
    '"Hết hạn sau mm:ss" ô số nền tối · cảnh báo cam "chỉ có giá trị thanh toán 1 lần" · số tiền 20/700.',
    '"Hoặc chọn hình thức thanh toán khác": thu gọn = 6 icon + "+N"; mở = radio + "Xác nhận" (mờ khi chưa chọn).',
  ]),
  OrderSummary: R('Thông tin đơn để khách đối chiếu + lối vào quản lý / huỷ đơn.', [`${ORD}`], [
    'Mã đơn xanh đậm bấm để copy (icon). Cột phải: "Quản lý đơn hàng" xanh / "Hủy đơn".',
    'Dòng nhãn xám · giá trị căn phải. Chờ thanh toán thì ẩn dòng "Hình thức thanh toán".',
    '"Thông tin xuất hoá đơn ⌄" xổ tại chỗ. Cuối: "Đã thanh toán: | Cần thanh toán:" đỏ 16/700.',
  ]),
  OrderShipments: R('Nhắc lại giao mấy lần, khi nào, ai giao.', [`${ORD}`], [
    'Thẻ bo 16 · tiêu đề đậm · nhãn pill "Lần giao N" trên vạch — CHỈ khi tách đơn (Figma 2932:106563, QC đợt 3 #22).',
    'Ô SP ảnh 68 bo 12 · tên 1 dòng · biến thể / SL — KHÔNG giá.',
    '"Giao vào **giờ, thứ** (dd/mm)" → "Giao bởi [NV ĐMX | Thợ ĐMX], được đồng kiểm (?)" — đơn có lắp đặt = Thợ ĐMX (DỰNG theo dịch vụ đi kèm).',
  ]),
  OrderActions: R('Kết thúc luồng: khảo sát hài lòng + quay về mua tiếp.', [`${ORD}: cuối trang`], [
    'Mobile: khối dính đáy bo 16 2 góc trên (Figma) · desktop: thẻ trắng cuối khung.',
    'Khảo sát 2 nút 72×64 (Hài lòng · Không hài lòng) + X đóng; chọn xong → "Cảm ơn bạn đã đánh giá…" xanh.',
    '"Về trang chủ" nút viền cao 48. Trên khối: link "Xem chính sách hoàn tiền online".',
  ]),
};
