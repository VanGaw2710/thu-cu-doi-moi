import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { OrderStatus } from '@/data/dmx-ds/coreflow/cart';
import { IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface OrderHeroProps {
  status: OrderStatus;
  /** Cách xưng hô ("Anh Khang") */
  who: string;
  /** Tên phương thức (tiêu đề thất bại "Thanh toán qua … không thành công") */
  method: string;
  /** `partial`: đã trả / còn lại */
  paid?: number;
  remaining?: number;
  /** Thất bại → nút "Thanh toán lại" */
  onRetry?: () => void;
}

const COLOR: Record<OrderStatus, string> = { success: 'text-cf-positive', partial: 'text-cf-positive', pending: 'text-warning-text', failed: 'text-error' };

/**
 * Đầu trang Thankyou (Figma "New core - Giỏ hàng 2026" › Thankyou 2932:106275): mascot 88 · tiêu đề 22/700 theo trạng thái (xanh thành công · cam chờ thanh toán · đỏ thất bại) · 1 câu mô tả.
 * `partial` (Figma "Thanh toán chưa đủ"): thêm note vàng đã trả / còn trả tại siêu thị. `failed`: nút "Thanh toán lại" full ngang.
 * Từ `order-hero` · `order-result-partial-note` · `order-failure` (DMXOrderResult.dc.html).
 */
export function OrderHero({ status, who, method, paid = 0, remaining = 0, onRetry }: OrderHeroProps) {
  const hero = {
    success: { title: 'Thanh toán thành công', text: `Cảm ơn ${who} đã cho Điện máy XANH cơ hội được phục vụ.` },
    partial: { title: 'Thanh toán thành công', text: `Cảm ơn ${who} đã cho Điện máy XANH cơ hội được phục vụ.` },
    pending: { title: 'Đơn hàng chờ thanh toán', text: `${who} có thể thanh toán ngay hoặc thanh toán khi nhận hàng!` },
    failed: { title: `Thanh toán qua ${method} không thành công`, text: `Đơn hàng của ${who} đang được chuẩn bị để giao đúng hẹn. ${who} có thể thanh toán lại hoặc thanh toán khi nhận hàng.` },
  }[status];
  return (
    <>
      <div data-id="order-hero" className="flex flex-col items-center gap-xs px-sm pb-xs text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-id="order-result-hero-mascot" src="/brands/avt-mascot.svg" alt="" width={88} height={88} className="block size-22" />
        <h1 data-id="order-result-hero-title" className={`mt-xs text-2xl leading-7 font-bold ${COLOR[status]}`}>
          {hero.title}
        </h1>
        <p data-id="order-result-hero-desc" className="max-w-105 text-sm text-cf-ink-2">
          {hero.text}
        </p>
      </div>
      {status === 'partial' && (
        <div data-id="order-result-partial-note" className="flex items-start gap-sm rounded-md bg-warning-bg px-md py-sm text-cf-promo">
          <IconInfoCircleLine className="mt-px size-4 flex-none text-warning-text" />
          <span>
            Đơn hàng đã thanh toán {fmtPrice(paid)}, còn {fmtPrice(remaining)} cần thanh toán tại siêu thị khi nhận hàng
          </span>
        </div>
      )}
      {status === 'failed' && (
        <div data-id="order-failure">
          <button type="button" onClick={onRetry} className="h-12 w-full cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
            Thanh toán lại
          </button>
        </div>
      )}
    </>
  );
}
