import { CART_HOTLINE } from '@/data/dmx-ds/coreflow/cart';

interface CartEmptyProps {
  onHome?: () => void;
}

/**
 * Giỏ hàng trống (Figma 35:51077): mascot 120 · "Giỏ hàng trống" 16/600 · 1 dòng mô tả · nút "Về trang chủ" (rộng tối đa 343) · dòng hotline 2 số (8h00 - 21h30).
 * Ảnh minh hoạ Figma chưa có → dùng mascot `avt-mascot.svg` như prototype. Từ `cart-empty` (DMXCart.dc.html, AC-CART-01.01).
 */
export function CartEmpty({ onHome }: CartEmptyProps) {
  const h = CART_HOTLINE;
  return (
    <div data-id="cart-empty" className="flex flex-col items-center gap-lg pt-8 pb-12 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-id="cart-empty-mascot" src="/brands/avt-mascot.svg" alt="" width={120} height={120} className="size-30" />
      <div className="flex flex-col gap-xs">
        <div className="text-base font-semibold">Giỏ hàng trống</div>
        <div className="text-xs text-text-secondary">Không có sản phẩm nào trong giỏ hàng</div>
      </div>
      <button type="button" data-id="cart-empty-home" onClick={onHome} className="h-11 w-full max-w-86 cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
        Về trang chủ
      </button>
      <div className="text-xs text-text-secondary">
        Khi cần trợ giúp vui lòng gọi{' '}
        <a href={`tel:${h.saleTel}`} className="text-link">
          {h.sale}
        </a>{' '}
        hoặc{' '}
        <a href={`tel:${h.altTel}`} className="text-link">
          {h.alt}
        </a>{' '}
        ({h.hours})
      </div>
    </div>
  );
}
