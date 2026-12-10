import { IconGift01Line, IconPercent01Line } from '@/components/dmx-ds/atoms/Icon/icons';

export interface SheetRadioItem {
  id: string;
  title: string;
  /** Dòng phụ xám (biến thể quà · địa chỉ siêu thị) */
  sub?: string;
  /** Dòng xanh (tình trạng hàng) · `noteTone="warning"` → cam ("Còn ít suất") */
  note?: string;
  noteTone?: 'positive' | 'warning';
  /** Ảnh 40 (quà) — `icon` khi không có ảnh */
  image?: string;
  icon?: 'gift' | 'percent';
  /** Cột phải (Trị giá … · Trừ …) */
  right?: string;
  /** Nhãn nhỏ cạnh tên ("Ngoại thành") */
  badge?: string;
  disabled?: boolean;
}

interface SheetRadioListProps {
  items: SheetRadioItem[];
  value?: string;
  onChange: (id: string) => void;
  ariaLabel: string;
  dataId?: string;
}

/**
 * Danh sách radio dạng thẻ trong popup — dùng cho Đổi quà tặng / Đổi ưu đãi (ảnh quà 40 + "Trị giá X"), Chọn siêu thị nhận hàng (tên · địa chỉ · km · tình trạng hàng xanh),
 * Chọn thời gian giao / Khung giờ đến nhận (ghi chú "Còn ít suất"). Thẻ bo 12 cao ≥ 52: chọn = nền xanh nhạt, chưa = nền xám rất nhạt · chấm radio 20.
 * Từ `giftRows` · `storeRows` (DMXCart.dc.html) · `slotRows` · `addressRows` (DMXCheckout.dc.html).
 */
export function SheetRadioList({ items, value, onChange, ariaLabel, dataId }: SheetRadioListProps) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} data-id={dataId} className="flex flex-col gap-1.5">
      {items.map((x) => {
        const on = x.id === value;
        const G = x.icon === 'percent' ? IconPercent01Line : IconGift01Line;
        return (
          <button
            key={x.id}
            type="button"
            role="radio"
            aria-checked={on}
            disabled={x.disabled}
            onClick={() => onChange(x.id)}
            className={`flex min-h-13 w-full cursor-pointer items-center gap-2.5 rounded-lg p-2.5 text-left disabled:cursor-not-allowed disabled:opacity-55 ${on ? 'bg-brand-subtle' : 'bg-cf-hover'}`}
          >
            <span aria-hidden className={`size-5 flex-none self-start rounded-full bg-bg-surface ${x.sub || x.note ? 'mt-0.5' : 'self-center'} ${on ? 'border-6 border-action' : 'border-2 border-control-border'}`} />
            {(x.image || x.icon) && (
              <span className="flex size-10 flex-none items-center justify-center overflow-hidden rounded-sm bg-bg-surface text-link">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {x.image ? <img src={x.image} alt="" className="size-full object-contain" /> : <G className="size-5" />}
              </span>
            )}
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className={x.sub || x.note ? 'font-semibold' : ''}>{x.title}</span>
                {x.badge && <span className="rounded-sm bg-warning-bg px-1.5 text-xs leading-5 text-warning-text">{x.badge}</span>}
              </span>
              {x.sub && <span className="text-xs text-cf-ink-2">{x.sub}</span>}
              {x.note && <span className={`text-xs ${x.noteTone === 'warning' ? 'text-warning-text' : 'text-cf-positive'}`}>{x.note}</span>}
            </span>
            {x.right && <span className="flex-none text-cf-promo text-cf-ink-2">{x.right}</span>}
          </button>
        );
      })}
    </div>
  );
}
