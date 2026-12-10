import { SmallCheck } from '@/components/dmx-ds/organisms/CheckoutShipment/CheckoutShipment';

interface CheckoutConsentProps {
  checked: boolean;
  onChange: (on: boolean) => void;
  /** Bấm Thanh toán khi chưa tick → nền đỏ nhạt + viền đỏ + dòng lỗi (cha cuộn tới khối) */
  error?: boolean;
  /** "Chính sách xử lý dữ liệu cá nhân" / "Xem chi tiết" → popup chính sách (CHƯA port) */
  onPolicy?: () => void;
}

/**
 * Đồng ý xử lý dữ liệu cá nhân — BẮT BUỘC trước khi thanh toán (Figma Dữ liệu người dùng TGDĐ 3346:34111, QC 2026-10-29 #28):
 * mặc định KHÔNG tick, không nền, chữ 12/16 · ô tick 16 (QC đợt 3 #20) · link gạch chân + "Xem chi tiết". Lỗi → nền đỏ nhạt, viền đỏ, "Vui lòng đồng ý để tiếp tục thanh toán".
 * Từ `checkout-consent` (DMXCheckout.dc.html).
 */
export function CheckoutConsent({ checked, onChange, error = false, onPolicy }: CheckoutConsentProps) {
  return (
    <div data-id="checkout-consent" className={`flex items-start gap-sm rounded-lg p-md ${error && !checked ? 'bg-error-bg ring-1 ring-error ring-inset' : ''}`}>
      <button
        type="button"
        data-id="checkout-consent-box"
        role="checkbox"
        aria-checked={checked}
        aria-invalid={error && !checked}
        aria-label="Đồng ý Chính sách xử lý dữ liệu cá nhân (bắt buộc)"
        onClick={() => onChange(!checked)}
        className="-mx-xs flex h-5 w-6 flex-none cursor-pointer items-center justify-center"
      >
        <SmallCheck on={checked} error={error} />
      </button>
      <div className="min-w-0 flex-1 text-xs">
        <span onClick={() => onChange(!checked)} className="cursor-pointer">
          Tôi đồng ý với{' '}
        </span>
        <button type="button" data-id="checkout-consent-policy" onClick={onPolicy} className="inline cursor-pointer underline">
          Chính sách xử lý dữ liệu cá nhân
        </button>
        <span onClick={() => onChange(!checked)} className="cursor-pointer">
          {' '}
          của Công ty Cổ phần Đầu tư Điện Máy Xanh sử dụng họ tên, số điện thoại và địa chỉ để thực hiện giao dịch của tôi: đăng ký và xác thực tài khoản, đặt hàng, thanh toán, giao hàng, bảo hành và xử lý khiếu nại.
        </span>
        <button type="button" data-id="checkout-consent-more" onClick={onPolicy} className="ml-xs inline cursor-pointer text-link">
          Xem chi tiết
        </button>
        {error && !checked && (
          <div data-id="checkout-consent-error" role="alert" className="text-error">
            Vui lòng đồng ý để tiếp tục thanh toán
          </div>
        )}
      </div>
    </div>
  );
}
