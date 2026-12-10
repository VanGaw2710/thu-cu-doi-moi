'use client';

import { useState } from 'react';
import { IconBankLine, IconBankNote01Line, IconChevronDownLine, IconClockRefreshLine, IconCreditCardLine, IconPercent01Line, IconWallet01Line, IconZapLine } from '@/components/dmx-ds/atoms/Icon/icons';
import type { IconComponent } from '@/components/dmx-ds/atoms/Icon/Icon';
import type { PayMethod } from '@/data/dmx-ds/coreflow/cart';

export const PAY_ICON: Record<PayMethod['icon'], IconComponent> = {
  bank: IconBankLine,
  cash: IconBankNote01Line,
  card: IconCreditCardLine,
  qr: IconZapLine,
  wallet: IconWallet01Line,
  later: IconClockRefreshLine,
  percent: IconPercent01Line,
};

interface CheckoutPayMethodsProps {
  methods: PayMethod[];
  value: string;
  onChange: (id: string) => void;
  /** CHỈ cho docs: mở sẵn đủ phương thức */
  defaultExpanded?: boolean;
}

/**
 * "Phương thức thanh toán" (Figma 3769:403589, QC 2026-10-29 #26): radio 16 · ô icon nền xanh chữ trắng 20×16 · tên 14; không đủ điều kiện → mờ + lý do đỏ, không bấm được.
 * Mặc định hiện 3 phương thức chính (Chuyển khoản · Tiền mặt · Trả chậm) + link "Xem thêm N phương thức" mở đủ danh sách. Dòng KM theo phương thức KHÔNG hiện ở đây (tiền giảm vào Chi tiết thanh toán).
 * Từ `checkout-payment` (DMXCheckout.dc.html). CHƯA port: khối thẩm định trả chậm (CCCD, kiểm tra khả năng duyệt, gói góp) — `bnpl-data.js`.
 */
export function CheckoutPayMethods({ methods, value, onChange, defaultExpanded = false }: CheckoutPayMethodsProps) {
  const [all, setAll] = useState(defaultExpanded);
  const primary = methods.filter((m) => m.primary || m.id === value);
  const shown = all ? methods : primary;
  return (
    <div data-id="checkout-payment" className="flex flex-col gap-xs rounded-lg bg-bg-surface p-md">
      <div className="mb-xs text-sm font-semibold">Phương thức thanh toán</div>
      <div role="radiogroup" aria-label="Phương thức thanh toán" className="flex flex-col">
        {shown.map((m) => {
          const on = m.id === value;
          const Glyph = PAY_ICON[m.icon];
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={on}
              disabled={!!m.disabled}
              onClick={() => onChange(m.id)}
              data-id={`checkout-payment-${m.id}`}
              className="flex min-h-10 w-full cursor-pointer items-center gap-sm py-xs text-left disabled:cursor-not-allowed disabled:opacity-55"
            >
              <span aria-hidden className={`size-4 flex-none rounded-full bg-bg-surface ${on ? 'border-5 border-action' : 'border border-control-border'}`} />
              <span className={`flex h-4 w-5 flex-none items-center justify-center rounded-sm text-text-inverse ${m.disabled ? 'bg-text-muted' : 'bg-action'}`}>
                <Glyph className="size-3" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm">{m.name}</span>
                {m.disabled && <span className="block text-xs text-error">{m.disabled}</span>}
              </span>
            </button>
          );
        })}
      </div>
      <button type="button" data-id="checkout-more-methods" onClick={() => setAll(!all)} aria-expanded={all} className="flex min-h-9 w-full cursor-pointer items-center gap-xs text-sm text-link hover:underline">
        {all ? 'Thu gọn' : `Xem thêm ${methods.length - primary.length} phương thức thanh toán`}
        <IconChevronDownLine className={`size-4 transition-transform ${all ? 'rotate-180' : ''}`} />
      </button>
    </div>
  );
}
