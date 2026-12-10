'use client';

import { useState } from 'react';
import { IconChevronUpLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { CartPrice } from '@/data/dmx-ds/coreflow/cart';

interface CheckoutBreakdownProps {
  price: CartPrice;
  /** Đang chọn "tối thiểu giữ hàng" → thêm dòng "Cần thanh toán ngay" + "Còn lại trả khi nhận hàng" */
  payNow?: number;
  /** CHỈ cho docs: đóng danh sách giảm giá (mặc định MỞ như prototype) */
  defaultOpen?: boolean;
}

/**
 * "Chi tiết thanh toán" (Figma 5875:115695, QC 2026-10-29 #27): các dòng cộng (Tổng tiền hàng · dịch vụ · phí giao — "Miễn phí" xanh) → vạch →
 * "Tổng giảm giá ˄" số xanh, mở ra danh sách chấm tròn nền xám từng khoản giảm → vạch → "Tổng thanh toán" đỏ 16.
 * Từ `checkout-breakdown` (DMXCheckout.dc.html). Tên dòng đầu đổi "Tiền hàng (N sản phẩm)" → "Tổng tiền hàng" như prototype (`plusName`).
 */
export function CheckoutBreakdown({ price, payNow, defaultOpen = true }: CheckoutBreakdownProps) {
  const [open, setOpen] = useState(defaultOpen);
  const plus = price.rows.filter((r) => r.kind === 'plus');
  const minus = price.rows.filter((r) => r.kind === 'minus');
  return (
    <div data-id="checkout-breakdown" className="flex flex-col gap-md rounded-lg bg-bg-surface p-md text-sm">
      <div className="font-semibold">Chi tiết thanh toán</div>
      {plus.map((r) => (
        <div key={r.label} className="flex items-baseline justify-between gap-md">
          <span>{r.label.startsWith('Tiền hàng') ? 'Tổng tiền hàng' : r.label}</span>
          <span className={r.value === 0 && r.zero ? 'text-cf-positive' : ''}>{r.value === 0 && r.zero ? r.zero : fmtPrice(r.value)}</span>
        </div>
      ))}
      {minus.length > 0 && (
        <div data-id="checkout-breakdown-discount" className="flex flex-col gap-sm border-t border-border-light pt-md">
          <button type="button" data-id="checkout-breakdown-discount-toggle" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-6 w-full cursor-pointer items-center justify-between gap-md text-left">
            <span className="inline-flex items-center gap-xs">
              Tổng giảm giá
              <IconChevronUpLine className={`size-4 transition-transform ${open ? '' : 'rotate-180'}`} />
            </span>
            <span className="flex-none text-cf-positive">-{fmtPrice(price.saving)}</span>
          </button>
          {open && (
            <ul data-id="checkout-breakdown-discount-list" className="flex flex-col gap-sm rounded-md bg-bg-subtle p-sm text-xs">
              {minus.map((r) => (
                <li key={r.label} className="flex items-center gap-sm">
                  <span aria-hidden className="size-1 flex-none rounded-full bg-text-primary" />
                  <span className="min-w-0 flex-1">{r.label}</span>
                  <span className="flex-none">-{fmtPrice(r.value)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      <div data-id="checkout-breakdown-total" className="flex items-baseline justify-between gap-md border-t border-border-light pt-md">
        <span className="font-semibold">Tổng thanh toán</span>
        <span className="text-base font-semibold text-price">{fmtPrice(price.total)}</span>
      </div>
      {payNow !== undefined && payNow < price.total && (
        <>
          <div className="flex items-baseline justify-between gap-md">
            <span className="font-semibold">Cần thanh toán ngay</span>
            <span className="text-base font-semibold text-price">{fmtPrice(payNow)}</span>
          </div>
          <div className="flex items-baseline justify-between gap-md text-xs text-cf-ink-2">
            <span>Còn lại trả khi nhận hàng</span>
            <span className="font-medium">{fmtPrice(price.total - payNow)}</span>
          </div>
        </>
      )}
    </div>
  );
}
