'use client';

import { useEffect, useState } from 'react';
import { IconBankLine, IconChevronDownLine, IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { PAY_ICON } from '@/components/dmx-ds/organisms/CheckoutPayMethods/CheckoutPayMethods';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { PayMethod } from '@/data/dmx-ds/coreflow/cart';

interface OrderPaymentProps {
  amount: number;
  /** Tên cổng chuyển khoản ("VNPAY") */
  bank: string;
  /** Hết hạn sau [phút, giây] — đếm lùi */
  expire: readonly [number, number];
  /** Phương thức khác (thu gọn: 6 icon + "+N") */
  methods: PayMethod[];
  onConfirmMethod?: (id: string) => void;
  /** Đơn chờ → nút "Tôi đã chuyển khoản, kiểm tra lại" */
  onRecheck?: () => void;
  /** CHỈ cho docs: mở sẵn danh sách phương thức khác */
  defaultOpen?: boolean;
}

/**
 * Khối thanh toán của Thankyou khi đơn chờ / thất bại: thẻ "Quét mã QR để chuyển khoản" — khung QR 200 (DỰNG: QR thật do VNPAY trả lúc tạo giao dịch → khung chờ, KHÔNG bịa asset) ·
 * "Hết hạn sau mm:ss" ô số nền tối · cảnh báo cam "chỉ có giá trị thanh toán 1 lần" · số tiền 20/700 · nút kiểm tra lại.
 * Dưới: "Hoặc chọn hình thức thanh toán khác" — thẻ thu gọn 6 icon + "+N", mở ra radio + "Xác nhận". Từ `order-transfer` (DMXOrderResult.dc.html).
 */
export function OrderPayment({ amount, bank, expire, methods, onConfirmMethod, onRecheck, defaultOpen = false }: OrderPaymentProps) {
  const [left, setLeft] = useState(expire[0] * 60 + expire[1]);
  const [open, setOpen] = useState(defaultOpen);
  const [pick, setPick] = useState<string | null>(null);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const digit = 'inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-cf-tooltip px-xs text-cf-promo font-semibold text-text-inverse tabular-nums';
  const pad = (n: number) => String(n).padStart(2, '0');
  const list = methods.filter((m) => !m.disabled);
  return (
    <div data-id="order-transfer" className="flex flex-col gap-sm">
      <div data-id="order-result-qr" className="flex flex-col items-center gap-sm rounded-lg bg-bg-surface px-md py-lg text-center">
        <div className="text-sm">
          <b className="font-semibold">Quét mã QR</b> để chuyển khoản
        </div>
        <div className="text-cf-promo text-text-secondary">Nhấn giữ mã QR để lưu vào thư viện ảnh</div>
        <div data-id="order-result-qr-code" role="img" aria-label={`Mã QR chuyển khoản ${bank}`} className="flex size-50 flex-col items-center justify-center gap-1.5 rounded-lg bg-cf-hover text-text-secondary ring-1 ring-control-border ring-inset">
          <IconBankLine className="size-8" />
          <span className="text-xs">Mã QR {bank}</span>
        </div>
        <div data-id="order-result-qr-expire" className="flex items-center gap-1.5 text-cf-promo text-cf-ink-2">
          Hết hạn sau:
          <span className={digit}>{pad(Math.floor(left / 60))}</span>:<span className={digit}>{pad(left % 60)}</span>
        </div>
        <div className="flex items-center gap-xs text-xs text-warning-text">
          <IconInfoCircleLine className="size-3.5" />
          chỉ có giá trị thanh toán 1 lần
        </div>
        <div data-id="order-result-qr-amount" className="text-xl font-bold">
          {fmtPrice(amount)}
        </div>
        {onRecheck && (
          <button type="button" onClick={onRecheck} className="h-8 cursor-pointer rounded-md px-md text-xs font-semibold text-link hover:bg-bg-subtle">
            Tôi đã chuyển khoản, kiểm tra lại
          </button>
        )}
      </div>

      <div data-id="order-result-other-methods" className="flex flex-col gap-sm">
        <div className="text-center text-sm">Hoặc chọn hình thức thanh toán khác</div>
        <div className="rounded-lg bg-bg-surface px-md py-xs">
          <button type="button" data-id="order-result-other-methods-toggle" aria-expanded={open} onClick={() => setOpen(!open)} className="flex min-h-11 w-full cursor-pointer items-center gap-sm">
            {open ? (
              <span className="min-w-0 flex-1 text-left text-cf-promo text-link">Thu gọn hình thức thanh toán khác</span>
            ) : (
              <span className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden">
                {list.slice(0, 6).map((m) => {
                  const G = PAY_ICON[m.icon];
                  return (
                    <span key={m.id} className="inline-flex size-7 flex-none items-center justify-center rounded-md bg-cf-hover text-selected">
                      <G className="size-4" />
                    </span>
                  );
                })}
                {list.length > 6 && <span className="h-5 min-w-7 flex-none rounded-full bg-bg-subtle px-1.5 text-xs leading-5 text-cf-ink-2">+{list.length - 6}</span>}
              </span>
            )}
            <IconChevronDownLine className={`size-4.5 flex-none text-link transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <div role="radiogroup" aria-label="Hình thức thanh toán khác" className="flex flex-col pb-sm">
              {list.map((m) => {
                const G = PAY_ICON[m.icon];
                const on = pick === m.id;
                return (
                  <button key={m.id} type="button" role="radio" aria-checked={on} onClick={() => setPick(m.id)} className="flex min-h-11 w-full cursor-pointer items-center gap-2.5 text-left">
                    <span aria-hidden className={`size-5 flex-none rounded-full ${on ? 'border-6 border-action' : 'border border-control-border'}`} />
                    <G className="size-4.5 flex-none text-selected" />
                    <span className="min-w-0 flex-1 text-sm">{m.name}</span>
                  </button>
                );
              })}
              <button type="button" disabled={!pick} onClick={() => pick && onConfirmMethod?.(pick)} className="mt-xs h-11 w-full cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover disabled:cursor-not-allowed disabled:bg-rating-empty">
                Xác nhận
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
