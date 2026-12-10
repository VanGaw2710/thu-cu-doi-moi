/**
 * Component Giỏ hàng · Thanh toán · Thankyou (port 2026-11-04 — user mở rộng phạm vi ngoài 3 trang chốt: "đọc toàn bộ code Giỏ hàng / Thanh toán / Thankyou, bổ sung vào DS").
 * Prototype `dmx/DMXCart.dc.html` (#/cart) · `DMXCheckout.dc.html` (#/checkout) · `DMXOrderResult.dc.html` (#/order) của DMX-AI-UI. Ghép vào `PATTERNS` (patterns.ts).
 */
import type { PatternDoc } from './patterns';

const CART = 'DMXCart.dc.html';
const CKO = 'DMXCheckout.dc.html';
const ORD = 'DMXOrderResult.dc.html';

export const CART_PATTERNS: PatternDoc[] = [
  // ── Dùng chung Giỏ hàng + Thanh toán
  {
    name: 'CheckoutHeader',
    level: 'organisms',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-header · ${CKO} › checkout-header`,
    canvas: 860,
    sections: [
      { id: 'cart', title: 'Giỏ hàng', usage: `<CheckoutHeader title="Giỏ Hàng" dataId="cart-header" onBack={back} />`, note: 'Mobile tiêu đề giữa, dính đỉnh · desktop tiêu đề trái cạnh nút back.' },
      { id: 'checkout', title: 'Thanh toán', usage: `<CheckoutHeader title="Thanh toán" dataId="checkout-header" backLabel="Quay lại giỏ hàng" onBack={toCart} />` },
    ],
  },
  {
    name: 'CouponRow',
    level: 'organisms',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-coupon · ${CKO} › checkout-benefits-voucher`,
    canvas: 360,
    sections: [
      { id: 'applied', title: 'Đã áp mã — vé "-500k"', usage: `<CouponRow label="Mã giảm" amount={500000} dataId="cart-coupon" onClick={openVouchers} />`, padded: true },
      { id: 'pending', title: 'Đăng nhập, có mã chưa áp', usage: `<CouponRow label="Mã giảm" amount={0} pending={1} dataId="cart-coupon" />`, padded: true },
      { id: 'guest', title: 'Khách chưa đăng nhập', usage: `<CouponRow label="Mã giảm" amount={0} note="Đăng nhập để dùng mã giảm của bạn" dataId="cart-coupon" />`, padded: true },
      { id: 'wallet', title: 'Ví voucher (trang Thanh toán)', usage: `<CouponRow label="Ví voucher" amount={1450000} dataId="checkout-benefits-voucher" />`, note: '1.450.000 → "1,45tr" — không làm tròn lên.', padded: true },
    ],
  },
  {
    name: 'LoyaltyRow',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-loyalty · ${CKO} › checkout-benefits-loyalty`,
    canvas: 360,
    sections: [
      { id: 'off', title: 'Chưa dùng điểm', usage: `<LoyaltyRow on={false} onChange={setOn} amount={124800} dataId="cart-loyalty" />`, padded: true },
      { id: 'on', title: 'Đang dùng điểm', usage: `<LoyaltyRow on onChange={setOn} amount={124800} dataId="cart-loyalty" />`, padded: true },
      { id: 'rail', title: 'Cột phải desktop (tiêu đề đậm + dòng phụ)', usage: `<LoyaltyRow on={false} onChange={setOn} amount={124800} note="Dùng tối đa 124.800đ" dataId="cart-loyalty" />`, padded: true },
    ],
  },
  {
    name: 'CartGiftBox',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-gift-* · cart-order-gifts · ${CKO} › ô quà dòng SP`,
    canvas: 400,
    sections: [
      { id: 'line', title: 'Quà tặng cùng sản phẩm (có nút Đổi)', usage: `<CartGiftBox gifts={line.gifts} onSwap={openGift} dataId="cart-gift-L2" />`, padded: true },
      { id: 'late', title: 'Quà nhận sau (dòng cam)', usage: `<CartGiftBox gifts={[{ …, status: 'late', note: 'Quà nhận sau, dự kiến 25/09' }]} dataId="cart-gift-L3" />`, padded: true },
      { id: 'order', title: 'Quà tặng cùng đơn hàng', usage: `<CartGiftBox scope="order" gifts={CART_ORDER_GIFTS} dataId="cart-order-gifts" />`, padded: true },
    ],
  },
  {
    name: 'CartServiceBox',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-service-* · ${CKO} › checkout-…-svc`,
    canvas: 400,
    sections: [
      { id: 'cart', title: 'Giỏ hàng — Đổi › + xổ nội dung gói', usage: `<CartServiceBox service={line.service} onChange={openService} dataId="cart-service-L1" />`, padded: true },
      { id: 'open', title: 'Giỏ hàng — đang xổ nội dung', usage: `<CartServiceBox service={line.service} onChange={openService} defaultOpen dataId="cart-service-L1" />`, padded: true },
      { id: 'readonly', title: 'Thanh toán — chỉ đọc', usage: `<CartServiceBox service={line.service} dataId="checkout-ship-1-svc-L1" />`, padded: true },
    ],
  },
  {
    name: 'CartVoucherSheet',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-sheet (voucher)`,
    sections: [
      { id: 'list', title: 'Danh sách mã (đã đăng nhập)', usage: `<CartVoucherSheet vouchers={CART_VOUCHERS} onConfirm={setCoupon} onClose={close} />`, viewport: true },
      { id: 'error', title: 'Nhập mã sai', usage: `<CartVoucherSheet vouchers={CART_VOUCHERS} defaultCode="ABC123" onClose={close} />`, viewport: true },
      { id: 'empty', title: 'Khách chưa đăng nhập — Mã giảm giá trống', usage: `<CartVoucherSheet vouchers={CART_VOUCHERS} loggedIn={false} onLogin={login} onClose={close} />`, viewport: true },
    ],
  },
  {
    name: 'CartTotalBar',
    level: 'organisms',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-sticky · cart-rail · ${CKO} › checkout-sticky`,
    sections: [
      { id: 'sticky', title: 'Giỏ hàng mobile — thanh dính + hàng Mã giảm', usage: `<CartTotalBar layout="sticky" price={price} ctaLabel="Đặt mua" top={<CouponRow … />} dataId="cart-sticky" />`, devices: ['mobile'], minHeight: 200 },
      { id: 'checkout', title: 'Thanh toán mobile — "Thanh toán X"', usage: `<CartTotalBar layout="sticky" price={price} ctaLabel="Thanh toán" totalLabel="Thanh toán" dataId="checkout-sticky" />`, devices: ['mobile'], minHeight: 160 },
      { id: 'rail', title: 'Giỏ hàng desktop — Tóm tắt đơn hàng', usage: `<CartTotalBar layout="rail" price={price} ctaLabel="Đặt mua" dataId="cart-rail" />`, devices: ['desktop'], canvas: 360 },
      { id: 'disabled', title: 'Không chọn SP nào — nút mờ', usage: `<CartTotalBar layout="rail" price={priceCart([])} ctaLabel="Đặt mua" dataId="cart-rail" />`, devices: ['desktop'], canvas: 360 },
    ],
  },
  // ── Giỏ hàng
  {
    name: 'CartFulfillment',
    level: 'organisms',
    feature: 'cart',
    source: `${CART} › cart-fulfillment (Figma 1031:37633)`,
    canvas: 360,
    sections: [
      { id: 'delivery', title: 'Giao tận nơi — có thông tin nhận', usage: `<CartFulfillment mode="delivery" onModeChange={setMode} recipient={{ who, address }} store={store} />`, padded: true },
      { id: 'guest', title: 'Giao tận nơi — khách chưa có thông tin', usage: `<CartFulfillment mode="delivery" onModeChange={setMode} store={store} onEditRecipient={openForm} />`, padded: true },
      { id: 'pickup', title: 'Nhận tại siêu thị', usage: `<CartFulfillment mode="pickup" onModeChange={setMode} store={store} onChangeStore={openStores} />`, padded: true },
    ],
  },
  {
    name: 'CartLineItem',
    level: 'organisms',
    feature: 'cart',
    source: `${CART} › cart-line-* (Figma 1031:37638)`,
    canvas: 860,
    sections: [
      { id: 'full', title: 'Tivi — Flash Sale · dịch vụ · quà · Chọn 1 trong 2 · khuyến mãi · mua kèm', usage: `<CartLineItem line={CART_SEED[0]} onToggle={…} onQty={…} onRemove={…} />`, padded: true },
      { id: 'gift-swap', title: 'Máy lạnh — quà chọn được (Đổi ›)', usage: `<CartLineItem line={CART_SEED[1]} onGiftSwap={openGift} />`, padded: true },
      { id: 'required', title: 'Chưa chọn khuyến mãi bắt buộc', usage: `<CartLineItem line={{ ...line, promoGroups: [{ …, selected: undefined }] }} />`, note: 'AC-CART-04.02 — viền cam + "Bắt buộc chọn"; Đặt mua cuộn tới khối này.', padded: true },
      { id: 'open', title: 'Mở sẵn chính sách Flash Sale + N khuyến mãi + nội dung gói', usage: `<CartLineItem line={line} defaultFlashOpen defaultPromoOpen defaultServiceOpen />`, padded: true, minHeight: 640 },
      { id: 'price', title: 'Desktop — dropdown chi tiết giá dưới giá đỏ', usage: `<CartLineItem line={{ ...line, qty: 2 }} defaultPriceOpen />`, devices: ['desktop'], padded: true, minHeight: 520 },
      { id: 'blocked', title: 'Hết hàng tại địa chỉ', usage: `<CartLineItem line={{ ...line, blocked: 'Không giao được tới địa chỉ này' }} onChangeAddress={…} />`, note: 'AC-CART-02.03.', padded: true },
    ],
  },
  {
    name: 'CartOrderPromo',
    level: 'organisms',
    feature: 'cart',
    source: `${CART} › cart-order-promo (Figma 914:33998)`,
    canvas: 860,
    sections: [
      { id: 'closed', title: 'Thu gọn', usage: `<CartOrderPromo amount={300000} items={items} />`, padded: true },
      { id: 'open', title: 'Mở danh sách SP áp dụng', usage: `<CartOrderPromo amount={300000} items={items} defaultOpen />`, padded: true },
    ],
  },
  {
    name: 'CartEmpty',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › cart-empty (Figma 35:51077)`,
    canvas: 860,
    sections: [{ id: 'default', title: 'Giỏ hàng trống', usage: `<CartEmpty onHome={() => go('#/home')} />` }],
  },
  // ── Popup bước mua (port 2026-11-04 đợt 2)
  {
    name: 'CartSheet',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-sheet · ${CKO} › checkout-sheet`,
    sections: [
      { id: 'unit', title: 'Chi tiết giá sản phẩm (mobile)', usage: `<CartSheet title="Chi tiết giá sản phẩm" footer={<SheetButton>Xong</SheetButton>}><SheetRows rows={unitRows(line)} /></CartSheet>`, viewport: true, devices: ['mobile'] },
      { id: 'unit-flash', title: 'Chi tiết giá — vượt giới hạn Flash Sale', usage: `<CartSheet title="Chi tiết giá sản phẩm" …><SheetRows rows={unitRows({ ...line, qty: 3 })} /></CartSheet>`, note: 'Giá KM ×1 · Giá thường ×2 · Đơn giá trung bình (QC 2026-10-30 #7).', viewport: true },
      { id: 'breakdown', title: 'Chi tiết thanh toán (bấm tổng ˄)', usage: `<CartSheet title="Chi tiết thanh toán" …><SheetRows rows={rows} total={{ label: 'Tổng tạm tính', value }} foot="…" /></CartSheet>`, viewport: true, devices: ['mobile'] },
      { id: 'service', title: 'Chọn dịch vụ đi kèm', usage: `<CartSheet title="Chọn dịch vụ đi kèm" desc="Mỗi sản phẩm chỉ áp dụng một gói dịch vụ." …><CartServicePicker pkgs={PKGS_AC} value={v} onChange={set} /></CartSheet>`, viewport: true },
      { id: 'variant', title: 'Chọn biến thể', usage: `<CartSheet title={line.name} footer={<SheetButton>Xác nhận</SheetButton>}><CartVariantPicker … /></CartSheet>`, viewport: true },
      { id: 'gift', title: 'Đổi quà tặng', usage: `<CartSheet title="Đổi quà tặng" desc="Chỉ hiển thị các lựa chọn còn hàng." …><SheetRadioList items={gifts} … /></CartSheet>`, viewport: true },
      { id: 'store', title: 'Chọn siêu thị nhận hàng', usage: `<CartSheet title="Chọn siêu thị nhận hàng" …><SheetRadioList items={stores} … /></CartSheet>`, viewport: true },
      { id: 'ship', title: 'Thông tin nhận hàng (khách)', usage: `<CartSheet title="Thông tin nhận hàng" footer={<SheetButton disabled={!ok}>Xác nhận</SheetButton>}><CartShipInfoForm … /></CartSheet>`, viewport: true },
      { id: 'slot', title: 'Thanh toán — Chọn thời gian giao', usage: `<CartSheet dataId="checkout-sheet" title="Chọn thời gian giao" desc="…"><SheetRadioList items={slots} … /></CartSheet>`, viewport: true },
      { id: 'deposit', title: 'Thanh toán — Chi tiết số tiền tối thiểu', usage: `<CartSheet dataId="checkout-sheet" title="Chi tiết số tiền tối thiểu"><SheetRows rows={deposits} total={…} /></CartSheet>`, viewport: true },
      { id: 'policy', title: 'Thanh toán — Chính sách xử lý dữ liệu cá nhân', usage: `<CartSheet dataId="checkout-sheet" title="Chính sách xử lý dữ liệu cá nhân">…</CartSheet>`, viewport: true },
    ],
  },
  {
    name: 'SheetRows',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › cart-unit-price · breakdown · ${CKO} › deposit`,
    canvas: 400,
    sections: [
      { id: 'unit', title: 'Đơn giá thường', usage: `<SheetRows rows={unitRows(line)} />`, padded: true },
      { id: 'flash', title: 'Vượt giới hạn Flash Sale', usage: `<SheetRows rows={unitRows({ ...line, qty: 3 })} />`, padded: true },
      { id: 'total', title: 'Có dòng tổng + ghi chú', usage: `<SheetRows rows={rows} total={{ label: 'Tổng tạm tính', value }} foot="…" />`, padded: true },
    ],
  },
  {
    name: 'SheetRadioList',
    level: 'molecules',
    feature: 'cart',
    places: ['cart', 'checkout'],
    source: `${CART} › giftRows · storeRows · ${CKO} › slotRows`,
    canvas: 448,
    sections: [
      { id: 'gift', title: 'Quà (ảnh + Trị giá)', usage: `<SheetRadioList ariaLabel="Quà tặng" items={gifts} value={id} onChange={pick} />`, padded: true },
      { id: 'store', title: 'Siêu thị (địa chỉ + tình trạng hàng)', usage: `<SheetRadioList ariaLabel="Siêu thị nhận hàng" items={stores} … />`, padded: true },
      { id: 'slot', title: 'Khung giờ ("Còn ít suất")', usage: `<SheetRadioList ariaLabel="Khung giờ" items={slots} … />`, padded: true },
    ],
  },
  {
    name: 'CartServicePicker',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › serviceRows`,
    canvas: 448,
    sections: [
      { id: 'ac', title: 'Máy lạnh — gói lắp đặt trọn bộ đang chọn', usage: `<CartServicePicker pkgs={PKGS_AC} value={{ id: 'lapdat', items: ['cong'] }} onChange={set} />`, padded: true },
      { id: 'tivi', title: 'Tivi — gói tiêu chuẩn / an tâm', usage: `<CartServicePicker pkgs={PKGS_TIVI} value={{ id: 'standard', items: [] }} onChange={set} />`, padded: true },
    ],
  },
  {
    name: 'CartVariantPicker',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › cart-variant-picker (Figma 833:41404)`,
    canvas: 448,
    sections: [{ id: 'default', title: 'Cỡ tivi (85 inch hết hàng)', usage: `<CartVariantPicker title="Kích thước màn hình" variants={line.variants} value={id} onChange={set} />`, padded: true }],
  },
  {
    name: 'CartShipInfoForm',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › cart-ship-form (Figma 433:391526)`,
    canvas: 448,
    sections: [
      { id: 'empty', title: 'Chưa nhập', usage: `<CartShipInfoForm value={info} onChange={setInfo} onLogin={login} />`, padded: true },
      { id: 'error', title: 'SĐT sai định dạng', usage: `<CartShipInfoForm value={{ ...info, phone: '0912' }} … />`, padded: true },
    ],
  },
  {
    name: 'CartDialog',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › cart-remove-confirm (Figma 2716:80310) · changeOpen`,
    sections: [
      { id: 'remove', title: 'Xác nhận xoá sản phẩm', usage: `<CartDialog dataId="cart-remove-confirm" title="Bạn chắc chắn muốn xóa sản phẩm này?" description={name} actions={[{ label: 'Hủy', tone: 'secondary', … }, { label: 'Xóa', tone: 'danger', … }]} />`, viewport: true },
      { id: 'change', title: 'Giỏ hàng vừa thay đổi', usage: `<CartDialog dataId="cart-change-dialog" size="medium" title="Giỏ hàng vừa thay đổi" …><ChangeList /></CartDialog>`, note: 'AC-PAY-03.05 — `CartTemplate conflict`.', viewport: true },
    ],
  },
  {
    name: 'CartBnplRow',
    level: 'molecules',
    feature: 'cart',
    source: `${CART} › cart-bnpl + popIsBnpl (Figma 5526:172818)`,
    canvas: 360,
    sections: [
      { id: 'closed', title: 'Thu gọn', usage: `<CartBnplRow note="Kiểm tra khả năng duyệt ngay ở bước thanh toán" onPick={toCheckout} />`, devices: ['desktop'], padded: true },
      { id: 'open', title: 'Mở 3 hình thức', usage: `<CartBnplRow note="…" onPick={toCheckout} defaultOpen />`, devices: ['desktop'], padded: true, minHeight: 360 },
    ],
  },
  // ── Thanh toán
  {
    name: 'CheckoutRecipient',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-customer (Figma 4252:88827)`,
    canvas: 380,
    sections: [
      { id: 'delivery', title: 'Giao tận nơi', usage: `<CheckoutRecipient mode="delivery" name={name} phone={phone} address={address} />`, padded: true },
      { id: 'pickup', title: 'Nhận tại siêu thị', usage: `<CheckoutRecipient mode="pickup" name={name} phone={phone} address={storeAddress} />`, padded: true },
    ],
  },
  {
    name: 'CheckoutShipment',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-shipments (Figma 3149:388439)`,
    canvas: 860,
    sections: [
      { id: 'single', title: '1 lần giao (không nhãn Lần giao)', usage: `<CheckoutShipment no={1} showHead={false} lines={lines} methods={SHIP_METHODS[1]} method="std" slot={slot} />`, padded: true },
      { id: 'split', title: 'Tách đơn — Lần giao 2 có lắp đặt', usage: `<CheckoutShipment no={2} showHead lines={lines} methods={SHIP_METHODS[2]} method="fast" slot={slot} />`, padded: true },
      { id: 'pickup', title: 'Nhận tại siêu thị', usage: `<CheckoutShipment no={1} showHead={false} lines={lines} store={store} slot={pickupSlot} />`, padded: true },
    ],
  },
  {
    name: 'CheckoutRequests',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-requests`,
    canvas: 380,
    sections: [
      { id: 'closed', title: 'Thu gọn', usage: `<CheckoutRequests value={ids} onChange={setIds} note={note} onNote={setNote} />`, padded: true },
      { id: 'open', title: 'Mở', usage: `<CheckoutRequests … defaultOpen />`, padded: true },
    ],
  },
  {
    name: 'CheckoutPayAmount',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-amount (Figma 1660:50183)`,
    canvas: 380,
    sections: [
      { id: 'full', title: 'Thanh toán toàn bộ', usage: `<CheckoutPayAmount value="full" onChange={set} total={total} minimum={1500000} />`, padded: true },
      { id: 'min', title: 'Thanh toán tối thiểu giữ hàng', usage: `<CheckoutPayAmount value="min" onChange={set} total={total} minimum={1500000} />`, padded: true },
    ],
  },
  {
    name: 'CheckoutPayMethods',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-payment (Figma 3769:403589)`,
    canvas: 380,
    sections: [
      { id: 'primary', title: '3 phương thức chính + Xem thêm', usage: `<CheckoutPayMethods methods={PAY_METHODS} value={pay} onChange={setPay} />`, padded: true },
      { id: 'all', title: 'Mở đủ (có phương thức không đủ điều kiện)', usage: `<CheckoutPayMethods methods={PAY_METHODS} value={pay} onChange={setPay} defaultExpanded />`, padded: true },
    ],
  },
  {
    name: 'CheckoutBreakdown',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-breakdown (Figma 5875:115695)`,
    canvas: 380,
    sections: [
      { id: 'default', title: 'Mở danh sách giảm giá', usage: `<CheckoutBreakdown price={price} />`, padded: true },
      { id: 'closed', title: 'Thu gọn giảm giá', usage: `<CheckoutBreakdown price={price} defaultOpen={false} />`, padded: true },
      { id: 'minimum', title: 'Thanh toán tối thiểu — Cần thanh toán ngay + Còn lại', usage: `<CheckoutBreakdown price={price} payNow={price.minimum} />`, padded: true },
    ],
  },
  {
    name: 'CheckoutConsent',
    level: 'organisms',
    feature: 'checkout',
    source: `${CKO} › checkout-consent (Figma 3346:34111)`,
    canvas: 380,
    sections: [
      { id: 'default', title: 'Chưa tick (mặc định)', usage: `<CheckoutConsent checked={false} onChange={set} />`, padded: true },
      { id: 'error', title: 'Bấm Thanh toán khi chưa tick', usage: `<CheckoutConsent checked={false} onChange={set} error />`, padded: true },
      { id: 'checked', title: 'Đã đồng ý', usage: `<CheckoutConsent checked onChange={set} />`, padded: true },
    ],
  },
  // ── Thankyou
  {
    name: 'OrderHero',
    level: 'organisms',
    feature: 'order',
    source: `${ORD} › order-hero (Figma 2932:106275)`,
    canvas: 640,
    sections: [
      { id: 'pending', title: 'Chờ thanh toán', usage: `<OrderHero status="pending" who="Anh Khang" method="Chuyển khoản ngân hàng" />`, padded: true },
      { id: 'success', title: 'Thành công', usage: `<OrderHero status="success" who="Anh Khang" method="…" />`, padded: true },
      { id: 'partial', title: 'Thanh toán tối thiểu (chưa đủ)', usage: `<OrderHero status="partial" who="Anh Khang" method="…" paid={1500000} remaining={28000000} />`, padded: true },
      { id: 'failed', title: 'Thất bại — Thanh toán lại', usage: `<OrderHero status="failed" who="Anh Khang" method="Thẻ tín dụng" onRetry={retry} />`, padded: true },
    ],
  },
  {
    name: 'OrderPayment',
    level: 'organisms',
    feature: 'order',
    source: `${ORD} › order-transfer`,
    canvas: 640,
    sections: [
      { id: 'qr', title: 'QR chuyển khoản + phương thức khác (thu gọn)', usage: `<OrderPayment amount={total} bank="VNPAY" expire={[14, 59]} methods={PAY_METHODS} onRecheck={recheck} />`, padded: true },
      { id: 'methods', title: 'Mở phương thức khác', usage: `<OrderPayment … defaultOpen />`, padded: true },
    ],
  },
  {
    name: 'OrderSummary',
    level: 'organisms',
    feature: 'order',
    source: `${ORD} › order-summary`,
    canvas: 640,
    sections: [
      { id: 'pending', title: 'Cần thanh toán', usage: `<OrderSummary code="DMX482915" rows={rows} paid={false} total={total} />`, padded: true },
      { id: 'paid', title: 'Đã thanh toán', usage: `<OrderSummary code="DMX482915" rows={rows} paid total={total} />`, padded: true },
    ],
  },
  {
    name: 'OrderShipments',
    level: 'organisms',
    feature: 'order',
    source: `${ORD} › order-shipments (Figma 2932:106563)`,
    canvas: 640,
    sections: [
      { id: 'split', title: 'Tách 2 lần giao (NV ĐMX · Thợ ĐMX)', usage: `<OrderShipments shipments={[{ no: 1, lines, slot }, { no: 2, lines, slot }]} />`, padded: true },
      { id: 'single', title: '1 lần giao', usage: `<OrderShipments shipments={[{ no: 1, lines, slot }]} />`, padded: true },
      { id: 'pickup', title: 'Nhận tại siêu thị', usage: `<OrderShipments shipments={[{ no: 1, lines, slot, store }]} />`, padded: true },
    ],
  },
  {
    name: 'OrderActions',
    level: 'organisms',
    feature: 'order',
    source: `${ORD} › order-actions`,
    canvas: 640,
    sections: [
      { id: 'mobile', title: 'Mobile — dính đáy', usage: `<OrderActions who="Anh Khang" onHome={home} />`, devices: ['mobile'], minHeight: 320 },
      { id: 'desktop', title: 'Desktop — thẻ cuối khung', usage: `<OrderActions who="Anh Khang" onHome={home} position="static" />`, padded: true },
    ],
  },
];
