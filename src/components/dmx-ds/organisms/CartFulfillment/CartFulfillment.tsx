'use client';

import { IconBuilding02Line, IconChevronRightLineSmall, IconMarkerPin01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { Curl } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import type { CartStore } from '@/data/dmx-ds/coreflow/cart';

export type CartMode = 'delivery' | 'pickup';

interface CartFulfillmentProps {
  mode: CartMode;
  onModeChange: (m: CartMode) => void;
  /** Người nhận + địa chỉ — bỏ trống = khách chưa có thông tin → dòng cam "Vui lòng cung cấp thông tin nhận hàng" */
  recipient?: { who: string; address: string };
  /** Siêu thị nhận hàng (mode pickup) */
  store: CartStore;
  onEditRecipient?: () => void;
  onChangeStore?: () => void;
  /** Tiền tố `data-id` — mobile `cart-fulfillment` · cột phải desktop `cart-fulfillment-rail` */
  dataId?: string;
}

const MODES: { id: CartMode; label: string }[] = [
  { id: 'delivery', label: 'Giao tận nơi' },
  { id: 'pickup', label: 'Nhận tại siêu thị' },
];

/**
 * Hình thức nhận hàng của Giỏ hàng — 2 tab radio dạng folder (cùng hình tab folder trang chủ, cạnh cong chữ S): tab chọn trắng liền thân thẻ, tab kia xám đặc.
 * Thân thẻ 1 dòng: Giao tận nơi → "Tên - SĐT" + địa chỉ 1 dòng cắt … + chevron (cả dòng bấm được, Figma 1031:37637) · khách chưa có thông tin → dòng cam mời nhập ·
 * Nhận tại siêu thị → tên siêu thị, địa chỉ · km, tình trạng hàng xanh + "Đổi ›".
 * Mobile đầu trang, desktop đầu cột phải (QC 2026-10-30: desktop đồng bộ mobile, bỏ Segmented). Từ `cart-fulfillment` (DMXCart.dc.html, Figma 1031:37633).
 */
export function CartFulfillment({ mode, onModeChange, recipient, store, onEditRecipient, onChangeStore, dataId = 'cart-fulfillment' }: CartFulfillmentProps) {
  const ci = MODES.findIndex((m) => m.id === mode);
  return (
    <div data-id={dataId}>
      <div role="radiogroup" aria-label="Hình thức nhận hàng" data-id="cart-fulfillment-tabs" className="isolate flex">
        {MODES.map((m, i) => {
          const on = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={on}
              data-id={`cart-fulfillment-tab-${m.id}`}
              onClick={() => onModeChange(m.id)}
              className="relative flex min-h-11 min-w-0 flex-1 basis-0 cursor-pointer items-center justify-center gap-sm px-xl text-sm whitespace-nowrap"
              style={{ zIndex: on ? 2 : 1 }}
            >
              <span aria-hidden className={`pointer-events-none absolute inset-0 -z-1 ${on ? 'text-bg-surface' : 'text-cf-folder-tab'}`}>
                {i > 0 && <Curl side="left" />}
                <span className={`absolute inset-y-0 bg-current ${i > 0 ? 'left-5.5' : 'left-0 rounded-tl-lg'} ${i < MODES.length - 1 ? 'right-5.5' : 'right-0 rounded-tr-lg'}`} />
                {i < MODES.length - 1 && <Curl side="right" />}
              </span>
              <span aria-hidden className={`size-4 flex-none rounded-full bg-bg-surface ${on ? 'border-5 border-action' : 'border border-control-border'}`} />
              {m.label}
            </button>
          );
        })}
      </div>
      <div data-id="cart-fulfillment-body" className={`overflow-hidden rounded-lg bg-bg-surface ${ci === 0 ? 'rounded-tl-none' : 'rounded-tr-none'}`}>
        {mode === 'delivery' && !recipient && (
          <button type="button" data-id="cart-guest-info" onClick={onEditRecipient} className="flex min-h-11 w-full cursor-pointer items-center gap-1.5 px-md py-2.5 text-left text-warning-text">
            <IconMarkerPin01Solid className="size-4 flex-none" />
            <span className="min-w-0 flex-1 text-sm">Vui lòng cung cấp thông tin nhận hàng</span>
            <IconChevronRightLineSmall className="size-4 flex-none" />
          </button>
        )}
        {mode === 'delivery' && recipient && (
          <button type="button" data-id="cart-ship-info" onClick={onEditRecipient} aria-label="Đổi thông tin nhận hàng" className="flex w-full cursor-pointer items-center gap-1.5 px-md py-sm text-left">
            <IconMarkerPin01Solid className="mt-0.5 size-4 flex-none self-start text-selected" />
            <span className="flex min-w-0 flex-1 flex-col text-sm">
              <span className="font-medium">{recipient.who}</span>
              <span className="truncate text-cf-ink-2">{recipient.address}</span>
            </span>
            <IconChevronRightLineSmall className="size-5 flex-none text-link" />
          </button>
        )}
        {mode === 'pickup' && (
          <div data-id="cart-store" className="flex items-start gap-1.5 px-md py-2.5">
            <IconBuilding02Line className="mt-0.5 size-4 flex-none text-selected" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold">{store.name}</div>
              <div className="text-xs text-cf-ink-2">
                {store.addr} · {store.km.toLocaleString('vi-VN')} km
              </div>
              <div className="mt-0.5 text-xs text-cf-positive">{store.note}</div>
            </div>
            <button type="button" onClick={onChangeStore} className="inline-flex min-h-8 flex-none cursor-pointer items-center text-sm text-link">
              Đổi
              <IconChevronRightLineSmall className="size-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
