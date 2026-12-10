'use client';

import { fmtPrice } from '@/data/dmx-ds/coreflow';

interface LoyaltyRowProps {
  /** Bật dùng điểm */
  on: boolean;
  onChange: (on: boolean) => void;
  /** Số tiền quy đổi (đã chặn trần 5% tiền hàng) — hiện "-xxxđ" cạnh công tắc */
  amount: number;
  /** Desktop cột phải Giỏ hàng: tiêu đề đậm + dòng phụ thay số tiền */
  note?: string;
  /** Gắn nguyên văn vào `data-id` (`cart-loyalty` · `checkout-benefits-loyalty`) */
  dataId: string;
}

/**
 * "Dùng điểm Quà Tặng VIP" — logo QTV 24 (Figma QTV 2781:83380, QC 2026-10-29 đợt 3 #12) · nhãn · số tiền quy đổi · công tắc 44×24.
 * Điểm × 10đ, tối đa 5% tiền hàng (prototype `LOYALTY`). Từ `cart-loyalty` (DMXCart) · `checkout-benefits-loyalty` (DMXCheckout).
 */
export function LoyaltyRow({ on, onChange, amount, note, dataId }: LoyaltyRowProps) {
  return (
    <div data-id={dataId} className="flex min-h-12 items-center gap-sm">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-id={`${dataId}-logo`} src="/coreflow/cart/logo-qtv.png" alt="" width={24} height={24} className="size-6 flex-none" />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={`text-sm ${note ? 'font-semibold' : ''}`}>Dùng điểm Quà Tặng VIP</span>
        {note && <span className="text-xs text-cf-ink-2">{note}</span>}
      </span>
      {!note && <span data-id={`${dataId}-value`} className="flex-none text-sm">-{fmtPrice(amount)}</span>}
      <button
        type="button"
        role="switch"
        aria-checked={on}
        aria-label="Dùng điểm Quà Tặng VIP"
        onClick={() => onChange(!on)}
        className={`relative h-6 w-11 flex-none cursor-pointer rounded-full transition-colors duration-150 ${on ? 'bg-action' : 'bg-rating-empty'}`}
      >
        <span aria-hidden className={`absolute top-0.5 left-0.5 size-5 rounded-full bg-bg-surface shadow-card transition-transform duration-150 ${on ? 'translate-x-5' : ''}`} />
      </button>
    </div>
  );
}
