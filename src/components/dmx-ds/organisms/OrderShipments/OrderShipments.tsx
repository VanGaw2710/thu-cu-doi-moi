import type { CartLine, CartStore } from '@/data/dmx-ds/coreflow/cart';

export interface OrderShipment {
  no: number;
  lines: CartLine[];
  /** "Thứ 5, 18/09 · 08:00 - 12:00" → "Giao vào **08:00 - 12:00, Thứ 5** (18/09)" */
  slot: string;
  /** Nhận tại siêu thị */
  store?: CartStore;
}

interface OrderShipmentsProps {
  shipments: OrderShipment[];
  /** "(?) Đồng kiểm là gì?" — prototype bật toast giải thích */
  onCheckInfo?: () => void;
}

/** Tách "Thứ 5, 18/09 · 08:00 - 12:00" → [giờ, thứ, ngày] (prototype `sm` regex) */
function splitSlot(s: string) {
  const m = /^(.+?),\s*(\d{2}\/\d{2})\s*·\s*(.+)$/.exec(s);
  return m ? { when: `${m[3]}, ${m[1]}`, suffix: ` (${m[2]})` } : { when: s, suffix: '' };
}

/**
 * "Chi tiết giao hàng" của Thankyou (Figma Thankyou › Product list 2932:106563, QC 2026-10-29 đợt 3 #22): thẻ bo 16 · tiêu đề đậm ·
 * nhãn pill "Lần giao N" (icon xe tải) trên vạch ngăn — CHỈ khi tách đơn · ô SP ảnh 68 bo 12 · tên 1 dòng · biến thể / SL chữ phụ, KHÔNG giá →
 * vạch → "Giao vào **giờ, thứ** (dd/mm)" → vạch → "Giao bởi [logo NV ĐMX | Thợ ĐMX], được đồng kiểm (?)" (có lắp đặt = Thợ ĐMX). Nhận tại siêu thị: "Nhận tại **siêu thị**".
 * Từ `order-shipments` (DMXOrderResult.dc.html).
 */
export function OrderShipments({ shipments, onCheckInfo }: OrderShipmentsProps) {
  if (!shipments.length) return null;
  const pickup = !!shipments[0].store;
  const split = shipments.length > 1;
  return (
    <div data-id="order-shipments" className="flex flex-col overflow-hidden rounded-2xl bg-bg-surface">
      <div data-id="order-shipments-title" className="px-sm py-md text-sm font-bold">
        {pickup ? 'Chi tiết nhận hàng' : 'Chi tiết giao hàng'}
      </div>
      {shipments.map((sh) => {
        const id = `order-ship-${sh.no}`;
        const s = splitSlot(sh.slot);
        const install = sh.lines.some((l) => l.install);
        return (
          <div key={sh.no} data-id={id} className="flex flex-col">
            {split && (
              <div data-id={`${id}-head`} className="relative flex px-sm pb-sm">
                <span aria-hidden className="absolute inset-x-0 top-3 h-px bg-border-light" />
                <span className="relative inline-flex h-6 items-center gap-xs rounded-full border border-border-light bg-bg-surface px-md text-sm font-bold">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/coreflow/cart/icon-delivery-20.svg" alt="" width={20} height={20} className="size-5 flex-none" />
                  {pickup ? 'Lần nhận' : 'Lần giao'} {sh.no}
                </span>
              </div>
            )}
            {sh.lines.map((l) => (
              <div key={l.id} data-id={`${id}-item-${l.id}`} className="flex items-start gap-sm p-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.image} alt={l.name} className="size-17 flex-none rounded-lg bg-bg-surface object-contain" />
                <div className="flex min-w-0 flex-1 flex-col gap-xs">
                  <div className="truncate text-sm">{l.name}</div>
                  <div className="flex justify-between gap-sm text-xs leading-4.5 text-text-secondary">
                    <span className="truncate">{l.variant ?? ''}</span>
                    <span className="flex-none">SL: {l.qty}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex flex-col pb-md">
              <div className="mx-lg h-px bg-border-light" />
              <div data-id={`${id}-when`} className="px-md py-sm text-sm text-heading-strong">
                {pickup ? 'Nhận vào' : 'Giao vào'} <b className="font-bold">{s.when}</b>
                {s.suffix}
              </div>
              <div className="mx-lg h-px bg-border-light" />
              <div data-id={`${id}-by`} className="flex items-center gap-xs px-md py-sm text-sm text-text-secondary-strong">
                <span>{pickup ? 'Nhận tại' : 'Giao bởi'}</span>
                {pickup && <b className="font-bold">{sh.store?.name}</b>}
                {!pickup && !install && (
                  <span role="img" aria-label="Điện máy XANH" className="inline-flex h-3.5 items-center gap-px rounded-xs bg-cf-ship-nv px-0.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/coreflow/cart/ship-nv-dmx-mark.svg" alt="" width={12} height={12} />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/coreflow/cart/ship-nv-dmx-word.svg" alt="" width={55} height={7} className="h-1.75 w-13.75" />
                  </span>
                )}
                {!pickup && install && (
                  <span role="img" aria-label="Thợ Điện máy XANH" className="inline-flex h-3.5 items-center rounded-xs bg-cf-ship-tho px-0.5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/coreflow/cart/ship-tho-dmx.svg" alt="" width={51} height={12} className="h-3 w-12.75" />
                  </span>
                )}
                {!pickup && <span>, được đồng kiểm</span>}
                {!pickup && (
                  <button type="button" onClick={onCheckInfo} aria-label="Đồng kiểm là gì?" className="-my-0.5 flex size-6 flex-none cursor-pointer items-center justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/coreflow/cart/icon-question-20.svg" alt="" width={20} height={20} />
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
