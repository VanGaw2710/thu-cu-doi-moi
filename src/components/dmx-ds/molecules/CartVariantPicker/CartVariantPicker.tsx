import type { CartVariant } from '@/data/dmx-ds/coreflow/cart';

interface CartVariantPickerProps {
  /** Nhãn nhóm ("Kích thước màn hình") */
  title: string;
  variants: CartVariant[];
  value: string;
  onChange: (id: string) => void;
}

/**
 * Nội dung popup chọn biến thể (QC 2026-10-30 #5, Figma Giỏ 833:41404) — tiêu đề popup = tên SP · nhóm 14/600 · ô chọn cao 40 bo 8, rộng tối thiểu 64:
 * đang chọn = viền xanh + nền xanh nhạt + chữ xanh + góc tick tam giác trên trái · hết hàng = xám, không bấm được · ghi chú cuối
 * ("Đổi phiên bản thì giá, quà và dịch vụ tính lại theo sản phẩm mới." / "Sản phẩm này hiện chỉ có 1 phiên bản."). Đáy popup: Xác nhận.
 * Từ `cart-variant-picker` (DMXCart.dc.html).
 */
export function CartVariantPicker({ title, variants, value, onChange }: CartVariantPickerProps) {
  return (
    <div data-id="cart-variant-picker" className="flex flex-col gap-sm">
      <div className="text-sm font-semibold">{title}</div>
      <div role="radiogroup" aria-label={title} className="flex flex-wrap gap-sm">
        {variants.map((v) => {
          const on = v.id === value;
          return (
            <button
              key={v.id}
              type="button"
              role="radio"
              data-id={`cart-variant-${v.id}`}
              aria-checked={on}
              disabled={!v.inStock}
              onClick={() => onChange(v.id)}
              className={`relative h-10 min-w-16 cursor-pointer overflow-hidden rounded-md border px-3.5 text-sm disabled:cursor-not-allowed disabled:border-border-light disabled:bg-bg-subtle disabled:text-text-muted ${
                on ? 'border-action bg-cf-sub-head text-link' : 'border-control-border bg-bg-surface'
              }`}
            >
              {on && (
                <span aria-hidden className="absolute top-0 left-0 size-4.5 bg-action [clip-path:polygon(0_0,100%_0,0_100%)]">
                  <svg viewBox="0 0 10 10" className="absolute top-px left-px size-2.25" fill="none">
                    <path d="M2 5.2l2 2 4-4.4" className="stroke-text-inverse" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              )}
              {v.label}
            </button>
          );
        })}
      </div>
      <div className="text-xs text-text-secondary">{variants.length < 2 ? 'Sản phẩm này hiện chỉ có 1 phiên bản.' : 'Đổi phiên bản thì giá, quà và dịch vụ tính lại theo sản phẩm mới.'}</div>
    </div>
  );
}
