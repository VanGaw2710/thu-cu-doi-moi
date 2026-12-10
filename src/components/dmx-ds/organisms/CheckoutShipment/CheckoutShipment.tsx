'use client';

import { IconBuilding02Line, IconCheckLine, IconChevronDownLine, IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CartServiceBox } from '@/components/dmx-ds/molecules/CartServiceBox/CartServiceBox';
import { CartGiftBox } from '@/components/dmx-ds/molecules/CartGiftBox/CartGiftBox';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { lineTotal, type CartLine, type CartStore, type ShipMethod } from '@/data/dmx-ds/coreflow/cart';

interface CheckoutShipmentProps {
  /** Số thứ tự lần giao */
  no: number;
  /** Hiện nhãn "Lần giao N" — CHỈ khi tách đơn (≥ 2 lần giao, Figma 477:389235) */
  showHead: boolean;
  lines: CartLine[];
  /** Giao tận nơi: 2 gói giao (tiêu chuẩn · siêu nhanh) */
  methods?: ShipMethod[];
  method?: ShipMethod['id'];
  onMethod?: (id: ShipMethod['id']) => void;
  /** Khung giờ của gói chọn được giờ */
  slot: string;
  onSlot?: () => void;
  /** "Chỉ giao trong khung giờ đã chọn, không gọi giao sớm" */
  noEarly?: boolean;
  onNoEarly?: (on: boolean) => void;
  /** Nhận tại siêu thị */
  store?: CartStore;
}

/** Ô tick vuông 16 (DS Checkbox cố định 20 → tự dựng, QC 2026-10-29 #18 · đợt 3 #20) — dùng chung "không gọi giao sớm" + đồng ý điều khoản */
export function SmallCheck({ on, error = false }: { on: boolean; error?: boolean }) {
  return (
    <span aria-hidden className={`flex size-4 flex-none items-center justify-center rounded-sm text-text-inverse ${on ? 'bg-action' : `border bg-bg-surface ${error ? 'border-error' : 'border-control-border'}`}`}>
      {on && <IconCheckLine className="size-3" />}
    </span>
  );
}

/**
 * 1 lần giao / lần nhận của trang Thanh toán (Figma 3149:388439 "Tải giao step 2", QC 2026-10-29 #17 – #21):
 * nhãn viền "Lần giao N" + icon xe tải nằm trên vạch ngăn (chỉ khi tách đơn) → thẻ gói giao (chọn: nền xanh nhạt + viền xanh + tick góc trên trái; chưa chọn: chevron cạnh phí) —
 * tên + nhãn xanh "Trong 4h" · phí ("Miễn phí" xanh) · "Nhận từ **giờ**" + "Đổi" · dòng lắp đặt "Thợ ĐMX lắp đặt **sau 3 tiếng** kể từ lúc giao." · ô "không gọi giao sớm" (thẻ đang chọn) →
 * ô SP như giỏ (ảnh 56 · tên · Màu / SL · giá đỏ) → Dịch vụ đi kèm (chỉ đọc) → Quà tặng cùng SP (không nút Đổi).
 * Nhận tại siêu thị: thẻ siêu thị viền xanh + "Đến nhận **khung giờ**" + "Đổi" + ghi chú giữ hàng 24 giờ. Từ `checkout-shipments` (DMXCheckout.dc.html).
 */
export function CheckoutShipment({ no, showHead, lines, methods = [], method = 'std', onMethod, slot, onSlot, noEarly = false, onNoEarly, store }: CheckoutShipmentProps) {
  const id = `checkout-ship-${no}`;
  const card = (on: boolean) => `relative rounded-md ${on ? 'bg-cf-sub-head ring-1 ring-action ring-inset' : 'bg-bg-surface ring-1 ring-border-light ring-inset'}`;
  return (
    <div data-id={id} className="flex flex-col gap-md">
      {showHead && (
        <div data-id={`${id}-head`} className="relative flex min-h-6 items-center">
          <span aria-hidden className="absolute -inset-x-sm top-1/2 h-px bg-border-light" />
          <span className="relative inline-flex h-6 items-center gap-xs rounded-md bg-bg-surface px-md text-sm font-semibold ring-1 ring-border-light ring-inset">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/coreflow/cart/icon-delivery-20.svg" alt="" width={20} height={20} className="size-5 flex-none" />
            {store ? 'Lần nhận' : 'Lần giao'} {no}
          </span>
        </div>
      )}

      {!store && (
        <div role="radiogroup" aria-label="Phương thức giao hàng" className="flex flex-col gap-md">
          {methods.map((m) => {
            const on = m.id === method;
            const k = m.install ? /sau \d+ tiếng/.exec(m.install) : null;
            return (
              <div key={m.id} data-id={`${id}-method-${m.id}`} className={`${card(on)} flex flex-col gap-0.5 p-sm`}>
                {on && (
                  <span aria-hidden className="absolute top-0 left-0 flex size-4 items-center justify-center rounded-tl-md rounded-br-md bg-action text-text-inverse">
                    <IconCheckLine className="size-3" />
                  </span>
                )}
                <button type="button" role="radio" aria-checked={on} onClick={() => onMethod?.(m.id)} className="flex min-h-6 w-full cursor-pointer items-center gap-sm text-left">
                  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                    <span className="text-sm font-semibold">{m.name}</span>
                    {m.badge && (
                      <span className="inline-flex h-5 items-center gap-0.5 rounded-sm bg-cf-ticket-bg px-1.5 text-xs text-cf-positive italic">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/coreflow/cart/icon-delivery-20.svg" alt="" aria-hidden width={16} height={16} className="size-4" />
                        {m.badge}
                      </span>
                    )}
                  </span>
                  <span className={`inline-flex flex-none items-center gap-xs text-sm ${m.fee === 0 ? 'text-cf-positive' : ''}`}>
                    {m.fee === 0 ? 'Miễn phí' : fmtPrice(m.fee)}
                    {!on && <IconChevronDownLine className="size-4 text-text-primary" />}
                  </span>
                </button>
                <div className="text-sm">
                  Nhận từ <b className="font-semibold">{on && m.slotable ? slot : m.eta}</b>
                  {on && m.slotable && (
                    <button type="button" data-id={`${id}-slot`} onClick={onSlot} className="ml-xs cursor-pointer font-semibold text-link">
                      Đổi
                    </button>
                  )}
                </div>
                {m.install && (
                  <div className="text-sm">
                    Thợ ĐMX {k ? m.install.slice(0, k.index).toLowerCase() : m.install.toLowerCase()}
                    {k && <b className="font-semibold">{k[0]}</b>}
                    {k && m.install.slice(k.index + k[0].length)}.
                  </div>
                )}
                {on && (
                  <button type="button" data-id={`${id}-no-early`} role="checkbox" aria-checked={noEarly} onClick={() => onNoEarly?.(!noEarly)} className="mt-1.5 flex min-h-6 w-full cursor-pointer items-start gap-1.5 text-left">
                    <SmallCheck on={noEarly} />
                    <span className="min-w-0 flex-1 text-xs text-cf-ink-2">Chỉ giao trong khung giờ đã chọn, không gọi giao sớm</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {store && (
        <div className={`${card(true)} flex flex-col gap-sm px-md py-2.5`}>
          <div className="flex items-start gap-sm">
            <IconBuilding02Line className="mt-0.5 size-4.5 flex-none text-selected" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">{store.name}</div>
              <div className="text-xs text-text-secondary">{store.addr}</div>
              <div className="text-xs text-cf-positive">{store.note}</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-sm gap-y-xs text-sm">
            <span>
              Đến nhận <b className="font-semibold">{slot}</b>
            </span>
            <button type="button" data-id={`${id}-slot`} onClick={onSlot} className="min-h-7 cursor-pointer font-semibold text-link">
              Đổi
            </button>
          </div>
          <div className="flex items-start gap-1.5 text-xs text-cf-ink-2">
            <IconInfoCircleLine className="mt-px size-4 flex-none text-warning-text" />
            Hàng được giữ tại siêu thị 24 giờ kể từ khung giờ đã chọn.
          </div>
        </div>
      )}

      {lines.map((l) => (
        <div key={l.id} data-id={`${id}-item-${l.id}`} className="flex flex-col gap-sm">
          <div className="flex items-start gap-md px-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.image} alt={l.name} className="size-14 flex-none rounded-md bg-bg-surface object-contain" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <div className="truncate text-sm">{l.name}</div>
              <div className="flex justify-between gap-sm text-xs text-text-secondary">
                <span className="truncate">Màu: {l.variant ?? 'Mặc định'}</span>
                <span className="flex-none">SL: {l.qty}</span>
              </div>
              <div className="text-sm font-semibold text-price">{fmtPrice(lineTotal(l))}</div>
            </div>
          </div>
          {l.service && <CartServiceBox service={l.service} dataId={`${id}-svc-${l.id}`} />}
          <CartGiftBox gifts={l.gifts} dataId={`${id}-gifts-${l.id}`} />
        </div>
      ))}
    </div>
  );
}
