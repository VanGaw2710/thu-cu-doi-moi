import { fmtPrice } from '@/data/dmx-ds/coreflow';

export type PayAmount = 'full' | 'min';

interface CheckoutPayAmountProps {
  value: PayAmount;
  onChange: (v: PayAmount) => void;
  total: number;
  /** Tối thiểu giữ hàng = tổng cọc các lần giao (OP-018) — 0 thì ẩn lựa chọn này */
  minimum: number;
  /** "- Chi tiết" → bảng cọc từng lần giao (CHƯA port) */
  onDetail?: () => void;
}

/**
 * "Chọn số tiền thanh toán" (Figma 1660:50183, PO bật lại QC 2026-10-29 #25): 2 thẻ radio — "Thanh toán toàn bộ đơn" | "Thanh toán tối thiểu để giữ hàng - Chi tiết",
 * nhãn 12/600 + số tiền 14/700; chọn = nền xanh nhạt + viền xanh. Chọn tối thiểu → dòng cảnh báo cam "Còn lại X thanh toán khi nhận hàng".
 * Từ `checkout-amount` (DMXCheckout.dc.html).
 */
export function CheckoutPayAmount({ value, onChange, total, minimum, onDetail }: CheckoutPayAmountProps) {
  const rows = [
    { id: 'full' as const, label: 'Thanh toán toàn bộ đơn', amount: total },
    ...(minimum > 0 ? [{ id: 'min' as const, label: 'Thanh toán tối thiểu để giữ hàng', amount: minimum }] : []),
  ];
  return (
    <div data-id="checkout-amount" className="flex flex-col gap-md rounded-lg bg-bg-surface p-md">
      <div className="text-sm font-semibold">Chọn số tiền thanh toán</div>
      <div role="radiogroup" aria-label="Số tiền thanh toán" className="flex flex-col gap-sm">
        {rows.map((a) => {
          const on = a.id === value;
          return (
            <div
              key={a.id}
              data-id={`checkout-amount-${a.id}`}
              role="radio"
              aria-checked={on}
              tabIndex={0}
              onClick={() => onChange(a.id)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onChange(a.id))}
              className={`flex cursor-pointer items-start gap-sm rounded-md p-md ring-1 ring-inset ${on ? 'bg-cf-sub-head ring-action' : 'bg-bg-surface ring-border-light'}`}
            >
              <span aria-hidden className={`size-5 flex-none rounded-full ${on ? 'border-6 border-action' : 'border border-control-border'}`} />
              <span className="flex min-w-0 flex-1 flex-col gap-xs">
                <span className="text-xs font-semibold">
                  {a.label}
                  {a.id === 'min' && (
                    <>
                      {' - '}
                      <button type="button" data-id="checkout-amount-detail" onClick={(e) => (e.stopPropagation(), onDetail?.())} className="cursor-pointer font-normal text-link">
                        Chi tiết
                      </button>
                    </>
                  )}
                </span>
                <span className="text-sm font-bold">{fmtPrice(a.amount)}</span>
              </span>
            </div>
          );
        })}
      </div>
      {value === 'min' && minimum > 0 && <div className="rounded-md bg-warning-bg px-md py-1.5 text-xs text-warning-text">Còn lại {fmtPrice(total - minimum)} thanh toán khi nhận hàng</div>}
    </div>
  );
}
