'use client';

import { useEffect, useState } from 'react';
import {
  IconBell01Solid,
  IconCheckLine,
  IconCheckVerifiedSolid,
  IconChevronDownLine,
  IconChevronRightLineSmall,
  IconMinusLine,
  IconPlusLine,
  IconTrashLine,
} from '@/components/dmx-ds/atoms/Icon/icons';
import { CartServiceBox } from '@/components/dmx-ds/molecules/CartServiceBox/CartServiceBox';
import { CartGiftBox } from '@/components/dmx-ds/molecules/CartGiftBox/CartGiftBox';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { CART_FLASH_POLICY, lineTotal, unitRows, type CartLine } from '@/data/dmx-ds/coreflow/cart';
import { SheetRows } from '@/components/dmx-ds/molecules/SheetRows/SheetRows';

interface CartLineItemProps {
  line: CartLine;
  /** Dòng đầu danh sách — không vạch ngăn trên */
  first?: boolean;
  onToggle?: () => void;
  /** +1 / −1 — SL 1 thì nút − thành thùng rác → `onRemove` */
  onQty?: (delta: 1 | -1) => void;
  /** Xoá (cha hỏi xác nhận — Figma 2716:80310) */
  onRemove?: () => void;
  /** Bấm ảnh / tên → PDP */
  onOpen?: () => void;
  /** Chip biến thể → cha mở popup `CartVariantPicker` */
  onVariant?: () => void;
  /** Giá đỏ › — desktop tự mở dropdown "Chi tiết giá sản phẩm" dưới giá; mobile gọi hàm này để cha mở bottom sheet (`CartSheet` + `SheetRows`) */
  onPrice?: () => void;
  onPromoPick?: (groupId: string, optionId: string) => void;
  onAddonToggle?: (addonId: string) => void;
  onServiceChange?: () => void;
  onGiftSwap?: (giftId: string) => void;
  /** Dòng không giao được → nút "Đổi địa chỉ" */
  onChangeAddress?: () => void;
  /** CHỈ cho docs: mở sẵn "N khuyến mãi" · chính sách Flash Sale · nội dung gói */
  defaultPromoOpen?: boolean;
  defaultFlashOpen?: boolean;
  defaultServiceOpen?: boolean;
  /** CHỈ cho docs: mở sẵn dropdown đơn giá (desktop) */
  defaultPriceOpen?: boolean;
}

/** Ô chọn TRÒN có dấu tick (Figma "check box", QC 2026-10-29 đợt 2 #3) — không dùng checkbox vuông */
export function CartCheck({ on }: { on: boolean }) {
  return (
    <span aria-hidden className={`flex size-5 flex-none items-center justify-center rounded-full text-text-inverse ${on ? 'bg-action' : 'border border-control-border bg-bg-surface'}`}>
      {on && <IconCheckLine className="size-3.5" />}
    </span>
  );
}

/** Đếm ngược tới 0h như tag Flash Sale card / trang chủ — dựng sau mount (tránh lệch SSR) */
function useMidnightCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  if (now === null) return '--:--:--';
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const left = Math.max(0, end.getTime() - now);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(left / 3600000))}:${pad(Math.floor(left / 60000) % 60)}:${pad(Math.floor(left / 1000) % 60)}`;
}

/**
 * 1 dòng SP trong thẻ "Sản phẩm" của Giỏ hàng (Figma 1031:37638): ô chọn tròn · ảnh 64 + bộ SL 76×28 dưới ảnh (SL = 1 → nút − thành thùng rác, Figma 389:45751; tối đa 5) ·
 * tên 1 dòng · chip biến thể › · tag Flash Sale đếm ngược + chính sách thả xuống (QC 2026-10-30 #4) · giá đỏ ›.
 * Khối con thụt theo cột ảnh, thứ tự Figma: Dịch vụ đi kèm → Quà tặng cùng SP → Chọn 1 trong N KM (bắt buộc: viền cam + "Bắt buộc chọn") → "N khuyến mãi" (xổ danh sách chấm) → KM mua kèm giảm sốc (chip cuộn ngang).
 * Dòng không giao được tới địa chỉ: mờ 50%, ô chọn xám, lý do đỏ + "Đổi địa chỉ" · "Xoá khỏi giỏ", không khối con.
 * Từ `cart-line-*` (DMXCart.dc.html). Giá đỏ = `lineTotal` (Flash Sale vượt giới hạn 1 SP → phần dư giá thường, QC 2026-10-30 #7). Popup biến thể / đổi gói / đổi quà / xác nhận xoá do cha mở.
 * CHƯA port: vuốt trái lộ nút Xoá (mobile, QC 2026-10-30 #6).
 */
export function CartLineItem({
  line: l,
  first = false,
  onToggle,
  onQty,
  onRemove,
  onOpen,
  onVariant,
  onPrice,
  onPromoPick,
  onAddonToggle,
  onServiceChange,
  onGiftSwap,
  onChangeAddress,
  defaultPromoOpen = false,
  defaultFlashOpen = false,
  defaultServiceOpen = false,
  defaultPriceOpen = false,
}: CartLineItemProps) {
  const [promoOpen, setPromoOpen] = useState(defaultPromoOpen);
  const [flashOpen, setFlashOpen] = useState(defaultFlashOpen);
  const [priceOpen, setPriceOpen] = useState(defaultPriceOpen);
  const cd = useMidnightCountdown();
  const blocked = !!l.blocked;
  const dim = blocked ? 'opacity-50' : '';
  const step = 'flex size-7 flex-none cursor-pointer items-center justify-center rounded-md disabled:cursor-not-allowed disabled:text-text-muted';
  const id = `cart-line-${l.id}`;

  return (
    <div data-id={id} className={`py-md ${first ? '' : 'border-t border-border-light'}`}>
      <div className="flex items-start gap-sm">
        {blocked ? (
          <span aria-hidden className="mx-0.5 mt-1 size-5 flex-none rounded-full border border-control-border bg-bg-subtle" />
        ) : (
          <button type="button" role="checkbox" aria-checked={l.selected} aria-label={`${l.selected ? 'Bỏ chọn' : 'Chọn'} ${l.name}`} onClick={onToggle} className="mt-0.5 flex size-6 flex-none cursor-pointer items-center justify-center">
            <CartCheck on={l.selected} />
          </button>
        )}

        <div className={`flex w-19 flex-none flex-col items-center gap-sm ${dim}`}>
          <button type="button" onClick={onOpen} aria-label={l.name} className="size-16 flex-none cursor-pointer overflow-hidden rounded-md bg-bg-surface">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={l.image} alt="" className="size-full object-contain" />
          </button>
          <div data-id={`${id}-qty`} className="flex h-7 w-19 items-center justify-between rounded-md ring-1 ring-border-light ring-inset">
            <button type="button" onClick={() => (l.qty <= 1 ? onRemove?.() : onQty?.(-1))} aria-label={`${l.qty <= 1 ? 'Xoá' : 'Giảm số lượng'} ${l.name}`} className={step}>
              {l.qty <= 1 ? <IconTrashLine className="size-4" /> : <IconMinusLine className="size-4" />}
            </button>
            <span aria-live="polite" className="min-w-5 text-center text-sm">
              {l.qty}
            </span>
            <button type="button" onClick={() => onQty?.(1)} disabled={l.qty >= 5} aria-label={`Tăng số lượng ${l.name}`} className={step}>
              <IconPlusLine className="size-4" />
            </button>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
          <button type="button" onClick={onOpen} className={`w-full cursor-pointer truncate text-left text-sm ${blocked ? 'text-text-secondary' : ''}`}>
            {l.name}
          </button>
          {l.variant && (
            <button type="button" data-id={`${id}-variant`} onClick={onVariant} aria-haspopup="dialog" aria-label={`Đổi biến thể ${l.variant} của ${l.name}`} className={`inline-flex min-h-6 max-w-full cursor-pointer items-center gap-xs rounded-sm bg-bg-subtle pr-1.5 pl-sm text-xs text-cf-ink-2 ${dim}`}>
              {l.variant}
              <IconChevronRightLineSmall className="size-3.5" />
            </button>
          )}
          {l.flash && !blocked && (
            <div className="relative">
              <button
                type="button"
                data-id={`${id}-flash`}
                aria-expanded={flashOpen}
                aria-label={`Flash Sale còn ${cd}, xem chính sách`}
                onClick={() => setFlashOpen(!flashOpen)}
                className="inline-flex h-5 cursor-pointer items-center gap-0.5 rounded-sm bg-cf-flash pr-0.5 pl-0.75 text-xs font-semibold whitespace-nowrap text-text-inverse tabular-nums"
              >
                <IconBell01Solid className="size-3.5" />
                {/* QC 2026-11-05: bỏ chữ "Flash Sale" (thừa — nền đỏ + chuông đã nhận diện), chỉ còn đồng hồ; tên giữ ở aria-label */}
                {cd}
                <IconChevronDownLine className={`size-3.5 transition-transform ${flashOpen ? 'rotate-180' : ''}`} />
              </button>
              {flashOpen && (
                <div data-id={`${id}-flash-policy`} role="dialog" aria-label="Chính sách Flash Sale" className="absolute top-full left-0 z-10 mt-xs w-72 rounded-lg bg-bg-subtle p-md shadow-overlay ring-1 ring-border-light">
                  <div className="text-sm text-cf-ink-2">Chính sách Flash Sale</div>
                  <ul className="mt-xs flex list-disc flex-col gap-0.5 pl-5 text-sm">
                    {CART_FLASH_POLICY.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          <div className="relative">
            <button
              type="button"
              data-id={`${id}-price`}
              aria-expanded={priceOpen}
              onClick={() => (setPriceOpen(!priceOpen), onPrice?.())}
              aria-label={`Xem đơn giá ${l.name}`}
              className={`inline-flex min-h-6 cursor-pointer items-center gap-0.5 text-sm font-semibold text-price ${dim}`}
            >
              {fmtPrice(lineTotal(l))}
              <IconChevronRightLineSmall className="size-4" />
            </button>
            {/* QC 2026-10-29 (đợt 3 #8): desktop = dropdown neo dưới giá; mobile = bottom sheet do cha mở qua onPrice */}
            {priceOpen && !blocked && (
              <div data-id={`${id}-price-pop`} role="dialog" aria-label="Chi tiết giá sản phẩm" className="absolute top-full left-0 z-10 mt-xs hidden w-80 rounded-lg bg-bg-surface p-md shadow-cf-promo-list lg:block">
                <div className="mb-sm text-sm font-semibold">Chi tiết giá sản phẩm</div>
                <SheetRows rows={unitRows(l)} dataId={`${id}-unit-price`} />
              </div>
            )}
          </div>
          {blocked && (
            <>
              <div className="text-sm text-error">{l.blocked}</div>
              <div className="mt-0.5 flex gap-sm">
                <button type="button" onClick={onChangeAddress} className="h-8 cursor-pointer rounded-md px-md text-xs font-semibold text-link ring-1 ring-action ring-inset">
                  Đổi địa chỉ
                </button>
                <button type="button" onClick={onRemove} className="h-8 cursor-pointer rounded-md px-md text-xs hover:bg-bg-subtle">
                  Xoá khỏi giỏ
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {!blocked && (
        <div className="mt-md flex flex-col gap-sm pl-8">
          {l.service && <CartServiceBox service={l.service} onChange={onServiceChange} defaultOpen={defaultServiceOpen} dataId={`cart-service-${l.id}`} />}
          <CartGiftBox gifts={l.gifts} onSwap={onGiftSwap} dataId={`cart-gift-${l.id}`} />

          {l.promoGroups.map((g) => {
            const missing = g.required && !g.selected;
            return (
              <div key={g.id} data-id={`promo-${l.id}-${g.id}`} className={`overflow-hidden rounded-md ${missing ? 'ring-2 ring-warning-text ring-inset' : 'ring-1 ring-border-light ring-inset'}`}>
                <div className="flex min-h-8 items-center justify-between gap-sm bg-cf-sub-head px-sm">
                  <span className="text-xs font-semibold">{g.title}</span>
                  {missing && <span className="rounded-sm bg-warning-bg px-1.5 text-xs leading-5 text-warning-text">Bắt buộc chọn</span>}
                </div>
                <div role="radiogroup" aria-label={g.title} className="flex flex-col py-xs">
                  {g.options.map((o) => {
                    const on = g.selected === o.id;
                    return (
                      <button key={o.id} type="button" role="radio" aria-checked={on} onClick={() => onPromoPick?.(g.id, o.id)} className="flex min-h-8 w-full cursor-pointer items-start gap-sm px-sm py-1.5 text-left">
                        <span aria-hidden className={`size-4 flex-none rounded-full ${on ? 'border-5 border-action' : 'border border-control-border'}`} />
                        <span className="min-w-0 flex-1 text-xs">
                          {o.label}
                          {o.note && <span className="block text-text-secondary">{o.note}</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {l.promos.length > 0 && (
            <div data-id={`cart-promo-${l.id}`} className="overflow-hidden rounded-md bg-cf-sub-head">
              <button type="button" aria-expanded={promoOpen} onClick={() => setPromoOpen(!promoOpen)} className="flex min-h-8 w-full cursor-pointer items-center justify-between gap-sm px-sm text-link">
                <span className="inline-flex items-center gap-xs text-xs">
                  <IconCheckVerifiedSolid className="size-4" />
                  {l.promos.length} khuyến mãi
                </span>
                <IconChevronDownLine className={`size-4 transition-transform ${promoOpen ? 'rotate-180' : ''}`} />
              </button>
              {promoOpen && (
                <ul className="flex list-disc flex-col gap-xs pr-sm pb-sm pl-6 text-xs text-cf-ink-2">
                  {l.promos.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {l.addons.length > 0 && (
            <div data-id={`cart-addon-${l.id}`} className="overflow-hidden rounded-md ring-1 ring-border-light ring-inset">
              <div className="flex min-h-8 items-center bg-cf-sub-head px-sm text-xs font-semibold">Khuyến mãi mua kèm giảm sốc</div>
              <div className="no-scrollbar flex gap-sm overflow-x-auto p-sm">
                {l.addons.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    data-id="cart-addon-card"
                    role="checkbox"
                    aria-checked={!!a.on}
                    aria-label={`${a.on ? 'Bỏ' : 'Thêm'} ${a.name}`}
                    onClick={() => onAddonToggle?.(a.id)}
                    className={`inline-flex min-h-8 flex-none cursor-pointer items-center gap-xs rounded-full px-2.5 text-xs whitespace-nowrap text-link ${a.on ? 'bg-brand-subtle ring-1 ring-action ring-inset' : 'bg-cf-sub-head'}`}
                  >
                    {a.on && <IconCheckLine className="size-3.5" />}
                    {a.name} giảm {a.pct}%
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
