'use client';

import { useState } from 'react';
import { IconChevronDownLine, IconCopyLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';

interface OrderSummaryProps {
  code: string;
  rows: { label: string; value: string }[];
  /** Có yêu cầu xuất hoá đơn công ty */
  invoice?: boolean;
  /** Đã thanh toán (thành công) | Cần thanh toán (chờ / thất bại) */
  paid: boolean;
  total: number;
  onManage?: () => void;
  onCancel?: () => void;
  /** Copy mã — mặc định ghi vào clipboard */
  onCopy?: (code: string) => void;
}

/**
 * Thông tin đơn của Thankyou: "Mã đơn hàng:" + mã xanh đậm bấm để copy (icon) · cột phải "Quản lý đơn hàng" (xanh) / "Hủy đơn" → vạch →
 * các dòng nhãn xám · giá trị căn phải (Khách hàng · Giao đến · Hình thức thanh toán · Điểm tích Quà tặng VIP · Yêu cầu khác) · "Thông tin xuất hoá đơn ⌄" xổ tại chỗ →
 * vạch → "Đã thanh toán: | Cần thanh toán:" số đỏ 16/700. Từ `order-summary` (DMXOrderResult.dc.html).
 */
export function OrderSummary({ code, rows, invoice = false, paid, total, onManage, onCancel, onCopy }: OrderSummaryProps) {
  const [open, setOpen] = useState(false);
  const copy = () => (onCopy ? onCopy(code) : navigator.clipboard?.writeText(code).catch(() => {}));
  return (
    <div data-id="order-summary" className="flex flex-col gap-sm rounded-lg bg-bg-surface p-md text-sm">
      <div data-id="order-result-summary-code" className="flex items-start justify-between gap-md">
        <div className="flex min-w-0 flex-col gap-0.5">
          <span>Mã đơn hàng:</span>
          <button type="button" data-id="order-result-summary-copy" onClick={copy} aria-label={`Sao chép mã đơn ${code}`} className="inline-flex min-h-7 cursor-pointer items-center gap-1.5 text-base leading-5 font-bold text-link">
            {code}
            <IconCopyLine className="size-4" />
          </button>
        </div>
        <div className="flex flex-none flex-col items-end gap-0.5">
          <button type="button" data-id="order-result-summary-manage" onClick={onManage} className="min-h-6 cursor-pointer text-link">
            Quản lý đơn hàng
          </button>
          <button type="button" data-id="order-result-summary-cancel" onClick={onCancel} className="min-h-6 cursor-pointer">
            Hủy đơn
          </button>
        </div>
      </div>
      <div className="h-px bg-border-light" />
      {rows.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-md">
          <span className="flex-none text-text-secondary">{r.label}</span>
          <span className="text-right">{r.value}</span>
        </div>
      ))}
      <div data-id="order-result-summary-invoice">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex min-h-7 cursor-pointer items-center gap-xs text-text-secondary">
          Thông tin xuất hoá đơn
          <IconChevronDownLine className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <div className="pt-0.5 text-cf-promo text-cf-ink-2">
            {invoice ? 'Có yêu cầu xuất hoá đơn công ty — hoá đơn điện tử gửi qua email sau khi giao.' : 'Không yêu cầu xuất hoá đơn công ty.'}
          </div>
        )}
      </div>
      <div className="h-px bg-border-light" />
      <div data-id="order-result-summary-total" className="flex items-baseline justify-between gap-md">
        <span className="text-text-secondary">{paid ? 'Đã thanh toán:' : 'Cần thanh toán:'}</span>
        <span className="text-base font-bold text-price">{fmtPrice(total)}</span>
      </div>
    </div>
  );
}
