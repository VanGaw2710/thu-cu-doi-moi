'use client';

import { useState } from 'react';
import { IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { SmallCheck } from '@/components/dmx-ds/organisms/CheckoutShipment/CheckoutShipment';
import { CART_REQUESTS } from '@/data/dmx-ds/coreflow/cart';

interface CheckoutRequestsProps {
  value: string[];
  onChange: (ids: string[]) => void;
  note: string;
  onNote: (t: string) => void;
  /** CHỈ cho docs: mở sẵn */
  defaultOpen?: boolean;
}

/**
 * "Yêu cầu khác" — thẻ thu gọn (chevron), mở ra 4 ô tick (gọi trước 30 phút · xuất hoá đơn công ty · vệ sinh máy cũ · thu hồi máy cũ) + ô "Ghi chú cho nhân viên giao - lắp" tối đa 300 ký tự có bộ đếm.
 * Ô "vệ sinh máy cũ" còn dòng chờ chốt wording (OP-016). Từ `checkout-requests` (DMXCheckout.dc.html).
 */
export function CheckoutRequests({ value, onChange, note, onNote, defaultOpen = false }: CheckoutRequestsProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div data-id="checkout-requests" className="flex flex-col gap-2.5 rounded-lg bg-bg-surface p-md">
      <button type="button" data-id="checkout-requests-toggle" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-6 w-full cursor-pointer items-center justify-between gap-sm text-left text-sm font-semibold">
        Yêu cầu khác
        <IconChevronDownLine className={`size-5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <>
          <div className="flex flex-col gap-sm">
            {CART_REQUESTS.map((q) => {
              const on = value.includes(q.id);
              return (
                <div key={q.id} className="flex flex-col gap-0.5">
                  <button type="button" role="checkbox" aria-checked={on} onClick={() => onChange(on ? value.filter((x) => x !== q.id) : [...value, q.id])} className="flex min-h-6 cursor-pointer items-center gap-sm text-left text-sm">
                    <SmallCheck on={on} />
                    {q.label}
                  </button>
                  {q.note && <div className="pl-6 text-xs text-text-secondary">{q.note}</div>}
                </div>
              );
            })}
          </div>
          <label className="flex flex-col gap-xs text-sm">
            <span className="font-medium">Ghi chú cho nhân viên giao - lắp</span>
            <textarea
              data-id="checkout-requests-note"
              value={note}
              maxLength={300}
              onChange={(e) => onNote(e.target.value)}
              placeholder="Ví dụ: nhà trong hẻm nhỏ, gọi trước khi tới"
              rows={3}
              className="resize-none rounded-md border border-control-border px-md py-sm placeholder:text-text-secondary"
            />
            <span className="text-right text-xs text-text-secondary">{note.length}/300</span>
          </label>
        </>
      )}
    </div>
  );
}
