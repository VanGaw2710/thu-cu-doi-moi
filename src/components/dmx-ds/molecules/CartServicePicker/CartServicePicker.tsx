import { IconCheckLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { defaultItems, pkgPrice, type ServicePkg } from '@/data/dmx-ds/coreflow/cart';

interface CartServicePickerProps {
  pkgs: ServicePkg[];
  /** Gói đang chọn + hạng mục đang tick */
  value: { id: string; items: string[] };
  onChange: (v: { id: string; items: string[] }) => void;
}

const price = (n: number) => (n === 0 ? 'Miễn phí' : '+ ' + fmtPrice(n));

/**
 * Nội dung popup "Chọn dịch vụ đi kèm" (mô tả: "Mỗi sản phẩm chỉ áp dụng một gói dịch vụ."): mỗi gói 1 thẻ bo 12 — chọn nền xanh nhạt, chưa nền xám nhạt ·
 * chấm radio 20 · tên 14/600 + nhãn "Khuyên dùng" · mô tả 13 · giá gói theo hạng mục đang tick ("Miễn phí" xanh).
 * Gói đang chọn xổ hạng mục con dạng ô tick: hạng mục bắt buộc khoá sẵn; vừa chọn gói thì tick sẵn mục bắt buộc, không có thì mục đầu (BR-07).
 * Gói THẬT: tivi `pk` catalog · máy lạnh `PKG_SETS` (catalog-data.js). Từ `serviceRows` (DMXCart.dc.html).
 */
export function CartServicePicker({ pkgs, value, onChange }: CartServicePickerProps) {
  return (
    <div role="radiogroup" aria-label="Gói dịch vụ đi kèm" data-id="cart-service-picker" className="flex flex-col gap-sm">
      {pkgs.map((k) => {
        const on = k.id === value.id;
        const sel = on ? value.items : defaultItems(k);
        const total = pkgPrice(k, sel);
        return (
          <div key={k.id} data-id={`cart-service-pkg-${k.id}`} className={`rounded-lg p-md ${on ? 'bg-brand-subtle' : 'bg-cf-hover'}`}>
            <button type="button" role="radio" aria-checked={on} onClick={() => !on && onChange({ id: k.id, items: defaultItems(k) })} className="flex w-full cursor-pointer items-start gap-2.5 text-left">
              <span aria-hidden className={`mt-px size-5 flex-none rounded-full bg-bg-surface ${on ? 'border-6 border-action' : 'border-2 border-control-border'}`} />
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span className="text-sm font-semibold">{k.name}</span>
                  {k.recommended && <span className="rounded-sm bg-bg-surface px-1.5 text-xs leading-5 text-link">Khuyên dùng</span>}
                </span>
                {k.desc && <span className="block text-cf-promo text-cf-ink-2">{k.desc}</span>}
              </span>
              <span className={`flex-none text-sm font-semibold ${total === 0 ? 'text-cf-positive' : ''}`}>{price(total)}</span>
            </button>
            {on && k.items.length > 0 && (
              <div className="mt-sm flex flex-col gap-1.5 pl-7.5">
                {k.items.map((i) => {
                  const tick = sel.includes(i.id);
                  return (
                    <button
                      key={i.id}
                      type="button"
                      role="checkbox"
                      aria-checked={tick}
                      aria-disabled={i.required}
                      onClick={() => !i.required && onChange({ id: k.id, items: tick ? sel.filter((x) => x !== i.id) : [...sel, i.id] })}
                      className={`flex items-center gap-sm text-left text-cf-promo ${i.required ? 'cursor-default' : 'cursor-pointer'}`}
                    >
                      <span aria-hidden className={`flex size-5 flex-none items-center justify-center rounded-sm text-text-inverse ${tick ? (i.required ? 'bg-text-muted' : 'bg-action') : 'border-2 border-control-border bg-bg-surface'}`}>
                        {tick && <IconCheckLine className="size-3.5" />}
                      </span>
                      <span className="min-w-0 flex-1">{i.name}</span>
                      <span className="flex-none font-medium">{price(i.price)}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
