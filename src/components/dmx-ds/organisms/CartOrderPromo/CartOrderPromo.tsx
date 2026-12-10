'use client';

import { useState } from 'react';
import { IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';

interface CartOrderPromoProps {
  /** Tiền giảm trên đơn — 0 thì không render (đơn chưa đạt mức tối thiểu) */
  amount: number;
  /** SP được áp dụng (tên · SL) */
  items: { name: string; qty: number }[];
  /** CHỈ cho docs: mở sẵn danh sách SP áp dụng */
  defaultOpen?: boolean;
}

/**
 * "Khuyến mãi trên đơn hàng, giảm thêm X" (số tiền xanh) — thẻ trắng dưới danh sách SP. Mở rộng TẠI CHỖ: danh sách chấm (tên 1 dòng · xSL)
 * + "Thu gọn sản phẩm áp dụng ⌃" (Figma 914:33998, QC 2026-10-30). Từ `cart-order-promo` (DMXCart.dc.html).
 */
export function CartOrderPromo({ amount, items, defaultOpen = false }: CartOrderPromoProps) {
  const [open, setOpen] = useState(defaultOpen);
  if (amount <= 0) return null;
  return (
    <div data-id="cart-order-promo" className="flex flex-col items-start gap-0.5 rounded-lg bg-bg-surface px-md py-2.5 text-sm">
      <div>
        Khuyến mãi trên đơn hàng, giảm thêm <span className="text-cf-positive">{fmtPrice(amount)}</span>
      </div>
      {open && (
        <ul data-id="cart-order-promo-list" className="mt-0.5 flex w-full list-disc flex-col gap-0.5 pl-5.5">
          {items.map((d) => (
            <li key={d.name}>
              <span className="flex items-baseline gap-md">
                <span className="min-w-0 flex-1 truncate">{d.name}</span>
                <span className="flex-none">x{d.qty}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
      <button type="button" data-id="cart-order-promo-toggle" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex min-h-7 cursor-pointer items-center gap-xs text-link">
        {open ? 'Thu gọn sản phẩm áp dụng' : 'Xem chi tiết sản phẩm áp dụng'}
        <IconChevronDownLine className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}
