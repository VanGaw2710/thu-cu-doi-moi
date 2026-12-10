import { IconChevronLeftLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';

interface CheckoutHeaderProps {
  /** "Giỏ Hàng" · "Thanh toán" */
  title: string;
  /** Tiền tố `data-id` — `cart-header` · `checkout-header` (sinh `-title`) */
  dataId: string;
  /** Nút quay lại — Giỏ hàng: trang trước · Thanh toán: về giỏ */
  onBack?: () => void;
  backLabel?: string;
}

/**
 * Header app của bước mua (Giỏ hàng · Thanh toán) — thay header site ở 2 trang này.
 * Mobile: nền trắng tràn mép, dính đỉnh, tiêu đề 16/600 căn GIỮA, không đếm SP (Figma Giỏ hàng 2026 · Step 1 1031:37631 · Step 2 1063:35770).
 * Desktop: tiêu đề căn TRÁI cạnh nút back, không nền (QC 2026-10-29 đợt 3 #2 #3). Viết lại từ `cart-header` / `checkout-header` (DMXCart · DMXCheckout.dc.html).
 */
export function CheckoutHeader({ title, dataId, onBack, backLabel = 'Quay lại' }: CheckoutHeaderProps) {
  return (
    <div
      data-id={dataId}
      className="sticky top-0 z-20 -mx-sm mb-sm flex min-h-13 items-center justify-between bg-bg-surface px-md lg:static lg:mx-0 lg:mb-xs lg:min-h-12 lg:justify-start lg:gap-xs lg:bg-transparent lg:px-0"
    >
      <button type="button" onClick={onBack} aria-label={backLabel} className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle">
        <IconChevronLeftLineMedium className="size-6" />
      </button>
      <h1 data-id={`${dataId}-title`} className="pointer-events-none absolute inset-x-14 text-center text-base font-semibold lg:pointer-events-auto lg:static lg:flex-1 lg:text-left">
        {title}
      </h1>
    </div>
  );
}
