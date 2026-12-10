'use client';

import { useState } from 'react';
import { IconChevronDownLine, IconChevronRightLineSmall, IconClipboardCheckLine, IconClockRefreshLine, IconCreditCardLine, IconWallet01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CART_BNPL_OPTS } from '@/data/dmx-ds/coreflow/cart';

interface CartBnplRowProps {
  /** Dòng phụ — khách: "Đăng nhập để xem khả năng duyệt" · thành viên chưa thẩm định: "Kiểm tra khả năng duyệt ngay ở bước thanh toán" */
  note: string;
  /** Chọn 1 hình thức → sang Thanh toán, chọn sẵn phương thức (`inst0` | `hcredit`) */
  onPick?: (method: string) => void;
  /** CHỈ cho docs: mở sẵn */
  defaultOpen?: boolean;
}

const ICON = { card: IconCreditCardLine, finance: IconClipboardCheckLine, wallet: IconWallet01Line } as const;

/**
 * "Mua trả chậm" trong thẻ "Ưu đãi của bạn" — CHỈ desktop (mobile Giỏ không có, trả chậm ở bước Thanh toán — Figma Giỏ hàng 2026).
 * Bấm → dropdown neo dưới hàng (QC 2026-10-29 đợt 3 #13): 3 hình thức (Figma New Core 5526:172818) — thẻ viền bo 12 · icon xanh · tiêu đề xanh + chú thích xám · chevron.
 * Từ `cart-bnpl` + `popIsBnpl` (DMXCart.dc.html). CHƯA port: điểm thẩm định F30A + gói góp gợi ý (`bnpl-data.js`).
 */
export function CartBnplRow({ note, onPick, defaultOpen = false }: CartBnplRowProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="relative">
      <button type="button" data-id="cart-bnpl" aria-expanded={open} onClick={() => setOpen(!open)} className="-mx-md flex min-h-12 w-[calc(100%_+_var(--spacing-md)*2)] cursor-pointer items-center gap-2.5 rounded-lg px-md py-xs text-left hover:bg-cf-hover">
        <IconClockRefreshLine className="size-5 flex-none text-selected" />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-semibold">Mua trả chậm</span>
          <span className="block text-xs text-cf-ink-2">{note}</span>
        </span>
        <IconChevronDownLine className={`size-5 flex-none text-text-secondary transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div data-id="cart-popover-bnpl" role="dialog" aria-label="Hình thức trả chậm" className="absolute top-full right-0 left-0 z-20 mt-xs flex flex-col gap-sm rounded-lg bg-bg-surface p-md shadow-cf-promo-list">
          {CART_BNPL_OPTS.map((o) => {
            const G = ICON[o.icon];
            return (
              <button key={o.id} type="button" data-id={`cart-bnpl-opt-${o.id}`} onClick={() => (setOpen(false), onPick?.(o.method))} className="flex min-h-14 w-full cursor-pointer items-center gap-md rounded-lg border border-border-light px-md py-2.5 text-left hover:bg-cf-hover">
                <G className="size-6 flex-none text-link" />
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="text-sm font-medium text-link">{o.title}</span>
                  <span className="text-xs text-text-secondary">{o.note}</span>
                </span>
                <IconChevronRightLineSmall className="size-5 flex-none text-link" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
