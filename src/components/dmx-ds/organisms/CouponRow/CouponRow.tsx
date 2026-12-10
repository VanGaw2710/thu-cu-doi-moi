import { IconChevronRightLineSmall, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { shortMoney } from '@/data/dmx-ds/coreflow/cart';

interface CouponRowProps {
  /** "Mã giảm" (Giỏ hàng) · "Ví voucher" (Thanh toán) */
  label: string;
  /** Tổng tiền phiếu đang áp — > 0 thì hiện vé xanh "-500k" */
  amount: number;
  /** Đăng nhập + còn mã dùng được chưa áp → chữ xanh "(có N mã giảm đang chờ)" cạnh nhãn */
  pending?: number;
  /** Dòng phụ khi chưa áp mã (mời đăng nhập / "Chọn mã để giảm thêm") */
  note?: string;
  /** Số voucher đang áp — > 0 và `amount` > 0 thì dòng phụ "Đã áp dụng x voucher" (QC 2026-11-05, thay "Đã tự áp x phiếu · giảm …" của prototype) */
  count?: number;
  onClick?: () => void;
  /** Gắn nguyên văn vào `data-id` (`cart-coupon` · `checkout-benefits-voucher`) */
  dataId: string;
}

/** Vé số tiền: viền xanh liền, khuyết bán nguyệt 2 bên (Figma Giỏ hàng 1031:37659 "Vouucher", QC 2026-10-29 đợt 2 #13) */
export function CouponTicket({ amount, dataId }: { amount: number; dataId?: string }) {
  const notch = 'absolute top-1/2 size-2 -translate-y-1/2 rounded-full border border-cf-positive bg-bg-surface';
  return (
    <span data-id={dataId} className="relative inline-flex h-6 flex-none items-center rounded-xs border border-cf-positive bg-cf-ticket-bg px-2.5 text-xs text-cf-positive">
      <span aria-hidden className={`${notch} -left-1.25 [clip-path:inset(0_0_0_50%)]`} />-{shortMoney(amount)}
      <span aria-hidden className={`${notch} -right-1.25 [clip-path:inset(0_50%_0_0)]`} />
    </span>
  );
}

/**
 * Hàng mã giảm / ví phiếu — 1 dòng cao 48–50: icon vé · nhãn (+ "có N mã đang chờ") · vé số tiền đang áp · chevron → mở popup mã giảm.
 * 3 trạng thái (QC 2026-10-30 #11, Figma Giỏ 426:202041): đã áp → vé "-xxxk" · đăng nhập + có mã chưa áp → chữ xanh "(có N mã giảm đang chờ)" · khách → dòng phụ mời đăng nhập.
 * Dùng ở sticky đáy Giỏ hàng (mobile), cột phải Giỏ hàng (desktop) và khối Ưu đãi trang Thanh toán. Từ `cart-coupon` (DMXCart) · `checkout-benefits-voucher` (DMXCheckout).
 */
export function CouponRow({ label, amount, pending = 0, note, count = 0, onClick, dataId }: CouponRowProps) {
  return (
    <button type="button" data-id={dataId} onClick={onClick} className="flex min-h-12 w-full cursor-pointer items-center gap-sm text-left">
      <IconTicket01Line className="size-5 flex-none" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm">
          {label}
          {pending > 0 && amount === 0 && <span className="text-cf-positive"> (có {pending} mã giảm đang chờ)</span>}
        </span>
        {note && amount === 0 && <span className="text-xs text-text-secondary">{note}</span>}
        {amount > 0 && count > 0 && <span data-id={`${dataId}-applied`} className="text-xs text-cf-positive">Đã áp dụng {count} voucher</span>}
      </span>
      {amount > 0 && <CouponTicket amount={amount} dataId={`${dataId}-ticket`} />}
      <IconChevronRightLineSmall className="size-5 flex-none" />
    </button>
  );
}
