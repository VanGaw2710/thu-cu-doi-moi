import { IconChevronRightLineSmall, IconGift01Line, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import type { CartGift } from '@/data/dmx-ds/coreflow/cart';

interface CartGiftBoxProps {
  gifts: CartGift[];
  /** `line` = quà cùng SP (khung viền, thụt theo cột ảnh) · `order` = quà cùng đơn hàng (thẻ trắng riêng, icon phiếu) */
  scope?: 'line' | 'order';
  /** Ảnh quà 44 (Giỏ · Thanh toán) — Thanh toán không có nút Đổi */
  onSwap?: (giftId: string) => void;
  /** Gắn nguyên văn vào `data-id` (`cart-gift-L1` · `cart-order-gifts` · `checkout-…-gifts`) */
  dataId: string;
}

const STATUS = { late: 'text-warning-text', oos: 'text-error', ok: 'text-cf-positive' } as const;

/**
 * Khung quà tặng: nhãn pill "Quà tặng cùng sản phẩm | đơn hàng" đè viền trên · mỗi quà như ô SP: ảnh 44, hàng 1 tên (2 dòng) + "Đổi ›" (quà chọn được),
 * hàng 2 biến thể + "SL: 1", dòng trạng thái (nhận sau = cam · hết quà = đỏ). KHÔNG hiện giá quà (QC 2026-10-29 đợt 2 #7 #8).
 * Từ `cart-gift-*` · `cart-order-gifts` (DMXCart.dc.html) · ô quà dòng SP trang Thanh toán (DMXCheckout.dc.html).
 */
export function CartGiftBox({ gifts, scope = 'line', onSwap, dataId }: CartGiftBoxProps) {
  if (!gifts.length) return null;
  const order = scope === 'order';
  return (
    <div data-id={dataId} className={`relative mt-sm ${order ? 'rounded-lg bg-bg-surface px-md pt-lg pb-1.5' : 'rounded-md border border-border-light px-sm pt-md pb-xs'}`}>
      <span className={`absolute -top-2.25 inline-flex h-4.5 items-center gap-xs rounded-full border border-border-light bg-cf-sub-head px-sm text-xs text-link ${order ? 'left-md' : 'left-sm'}`}>
        <IconGift01Line className="size-3" />
        Quà tặng cùng {order ? 'đơn hàng' : 'sản phẩm'}
      </span>
      {gifts.map((g) => (
        <div key={g.id} className="flex items-start gap-sm py-1.5">
          {order ? (
            <span className="flex size-8 flex-none items-center justify-center rounded-md bg-bg-subtle text-selected">
              <IconTicket01Line className="size-4" />
            </span>
          ) : (
            <span className="flex size-11 flex-none items-center justify-center overflow-hidden rounded-sm bg-bg-subtle text-text-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {g.image ? <img src={g.image} alt="" className="size-full object-contain" /> : <IconGift01Line className="size-5" />}
            </span>
          )}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-xs">
            <div className="flex items-start gap-sm">
              <span className="line-clamp-2 min-w-0 flex-1">{g.name}</span>
              {g.canSwap && onSwap && (
                <button type="button" onClick={() => onSwap(g.id)} className="inline-flex flex-none cursor-pointer items-center text-link">
                  Đổi
                  <IconChevronRightLineSmall className="size-3.5" />
                </button>
              )}
            </div>
            <div className="flex justify-between gap-sm text-text-secondary">
              <span>{order ? g.note : g.variant}</span>
              <span className="flex-none">SL: 1</span>
            </div>
            {!order && g.status && g.status !== 'ok' && g.note && <div className={STATUS[g.status]}>{g.note}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
