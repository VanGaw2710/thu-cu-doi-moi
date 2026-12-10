import type { SheetRow } from '@/data/dmx-ds/coreflow/cart';

interface SheetRowsProps {
  rows: SheetRow[];
  /** Dòng tổng dưới vạch (vd "Tổng tạm tính") — số đỏ 20 */
  total?: { label: string; value: string };
  /** Ghi chú xám cuối */
  foot?: string;
  dataId?: string;
}

const TONE = { price: 'text-price', positive: 'text-cf-positive', muted: 'text-text-secondary' } as const;

/**
 * Bảng dòng nhãn | số dùng trong popup: Chi tiết giá sản phẩm (đơn giá, vượt giới hạn Flash Sale → Giá KM ×n / Giá thường ×n / Đơn giá trung bình — Figma Giỏ 3319:100416) ·
 * Chi tiết thanh toán (mobile, bấm tổng ˄) · Chi tiết số tiền tối thiểu (cọc từng lần giao). Nhãn 14 (+ dòng phụ 12 xám) · số căn phải (+ "xN" dưới số) · `'divider'` = vạch mảnh.
 * Từ `cart-unit-price` · `sheetIsBreakdown` (DMXCart) · `sheetIsDeposit` (DMXCheckout).
 */
export function SheetRows({ rows, total, foot, dataId = 'cart-unit-price' }: SheetRowsProps) {
  return (
    <div data-id={dataId} className="flex flex-col gap-sm text-sm">
      {rows.map((r, i) =>
        r === 'divider' ? (
          <div key={i} className="my-xs h-px bg-border-light" />
        ) : (
          <div key={r.label} className="flex items-start justify-between gap-md">
            <span className="flex min-w-0 flex-col">
              <span className={r.sub || r.strong ? 'font-semibold' : 'text-cf-ink-2'}>{r.label}</span>
              {r.sub && <span className="text-xs text-text-secondary">{r.sub}</span>}
            </span>
            <span className="flex flex-none flex-col items-end">
              <span className={`${r.strong ? 'font-semibold' : ''} ${r.tone ? TONE[r.tone] : ''}`}>{r.value}</span>
              {r.qty && <span className="text-xs text-text-secondary">{r.qty}</span>}
            </span>
          </div>
        ),
      )}
      {total && (
        <>
          <div className="h-px bg-border-light" />
          <div className="flex items-baseline justify-between gap-md">
            <span className="text-base font-semibold">{total.label}</span>
            <span className="text-xl font-semibold text-price">{total.value}</span>
          </div>
        </>
      )}
      {foot && <div className="text-xs text-text-secondary">{foot}</div>}
    </div>
  );
}
