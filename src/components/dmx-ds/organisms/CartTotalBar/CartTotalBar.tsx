import { IconChevronUpLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { CartPrice } from '@/data/dmx-ds/coreflow/cart';
import type { ReactNode } from 'react';

interface CartTotalBarProps {
  price: CartPrice;
  /** `sticky` = thanh dính đáy mobile · `rail` = thẻ "Tóm tắt đơn hàng" cột phải desktop */
  layout: 'sticky' | 'rail';
  /** Chữ nút: Giỏ hàng "Đặt mua" · Thanh toán "Thanh toán" */
  ctaLabel: string;
  onSubmit?: () => void;
  /** Mobile: bấm tổng ˄ → bottom sheet "Chi tiết thanh toán" (CHƯA port) */
  onBreakdown?: () => void;
  /** Hàng trên cùng của thanh dính (Giỏ hàng: `CouponRow` "Mã giảm") */
  top?: ReactNode;
  /** Nhãn tổng: Giỏ "Tổng tạm tính" · Thanh toán sticky ghi "Thanh toán X" */
  totalLabel?: string;
  /** Tiền tố `data-id` — `cart-sticky` · `cart-rail` · `checkout-sticky` */
  dataId: string;
  /** `fixed` = dính đáy màn hình (mặc định) · `contained` = đáy khung cha (docs) · `static` = trong luồng (docs) */
  position?: 'fixed' | 'contained' | 'static';
}

/**
 * Tổng tiền + nút chính của Giỏ hàng / Thanh toán.
 * `sticky` (mobile, Figma 1031:37631 đáy): bo 16 2 góc trên, bóng · hàng `top` (Mã giảm) · tổng đỏ ˄ + "Tiết kiệm -X" căn phải cạnh nút 128–136 cao 44.
 * `rail` (desktop): "Tóm tắt đơn hàng" — các dòng phí / giảm (giảm xanh) → vạch → "Tổng tạm tính" đỏ 22 → "Tiết kiệm X" → nút full. Không chọn SP nào → nút mờ.
 * Từ `cart-sticky` · `cart-rail` (DMXCart.dc.html) · `checkout-sticky` (DMXCheckout.dc.html).
 */
export function CartTotalBar({ price, layout, ctaLabel, onSubmit, onBreakdown, top, totalLabel = 'Tổng tạm tính', dataId, position = 'fixed' }: CartTotalBarProps) {
  const disabled = price.count === 0;
  const cta = (cls: string) => (
    <button type="button" data-id={`${dataId}-cta`} disabled={disabled} onClick={onSubmit} className={`cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover disabled:cursor-not-allowed disabled:bg-rating-empty ${cls}`}>
      {ctaLabel}
    </button>
  );

  if (layout === 'rail')
    return (
      <div data-id={dataId} className="flex flex-col gap-2.5 rounded-lg bg-bg-surface p-lg">
        <div className="text-base font-semibold">Tóm tắt đơn hàng</div>
        {price.rows.map((r) => (
          <div key={r.label} className="flex items-baseline justify-between gap-sm text-cf-promo leading-5">
            <span className="text-cf-ink-2">{r.label}</span>
            <span className={`font-medium ${r.kind === 'minus' ? 'text-cf-positive' : ''}`}>
              {r.kind === 'minus' ? '- ' : ''}
              {r.value === 0 && r.zero ? r.zero : fmtPrice(r.value)}
            </span>
          </div>
        ))}
        <div className="h-px bg-border-light" />
        <div className="flex items-baseline justify-between gap-sm">
          <span className="text-sm font-semibold">{totalLabel}</span>
          <span className="text-2xl font-semibold tracking-tight text-price">{fmtPrice(price.total)}</span>
        </div>
        {price.saving > 0 && <div className="text-right text-cf-promo text-cf-positive">Tiết kiệm {fmtPrice(price.saving)}</div>}
        {cta('h-11 w-full')}
      </div>
    );

  const pos = position === 'fixed' ? 'fixed' : position === 'contained' ? 'absolute' : 'relative';
  return (
    <div data-id={dataId} className={`${pos} inset-x-0 bottom-0 z-30 rounded-t-2xl bg-bg-surface px-lg pb-md shadow-overlay ${top ? '' : 'pt-sm'}`}>
      <div className="mx-auto max-w-180">
        {top && <div className="border-b border-border-light">{top}</div>}
        <div className={`flex items-center justify-end gap-md ${top ? 'pt-sm' : ''}`}>
          <button type="button" data-id={`${dataId}-total`} onClick={onBreakdown} aria-label="Xem chi tiết thanh toán" className="min-w-0 flex-1 cursor-pointer text-right">
            <div className="flex items-center justify-end gap-xs text-sm font-semibold text-price">
              {totalLabel === 'Tổng tạm tính' ? '' : <span className="font-normal text-text-primary">{totalLabel}</span>}
              {fmtPrice(price.total)}
              <IconChevronUpLine className="size-4 text-text-primary" />
            </div>
            {price.saving > 0 && <div className="text-sm">Tiết kiệm -{fmtPrice(price.saving)}</div>}
          </button>
          {cta('h-11 w-32 flex-none')}
        </div>
      </div>
    </div>
  );
}
