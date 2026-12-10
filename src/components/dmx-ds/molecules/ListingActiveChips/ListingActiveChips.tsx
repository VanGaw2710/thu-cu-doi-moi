import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';

export interface ListingActiveChip {
  /** Khoá duy nhất — vd `brand:Samsung` · `price:6000000-20000000` */
  id: string;
  label: string;
}

interface ListingActiveChipsProps {
  /** Bộ lọc đang chọn — rỗng → không render (trang ngành hiện chip xu hướng thay vào) */
  chips: ListingActiveChip[];
  /** Bấm chip = bỏ đúng bộ lọc đó */
  onRemove: (id: string) => void;
}

/**
 * Dải "Bộ lọc đã chọn" cạnh nút "Lọc" trên thanh sắp xếp trang ngành — CHỈ mobile (QC 2026-11-10 đợt 2): đã chọn ≥ 1 bộ lọc thì dải này THAY chip "lọc theo xu hướng".
 * Mỗi chip cao 32 bo 8, nền xanh nhạt viền xanh 1px, chữ xanh 13 + dấu × 14 — bấm cả chip là bỏ lọc. Khoảng giá = 1 chip "a triệu – b triệu"; dòng SP (series) cũng thành chip.
 * Cuộn ngang khi tràn. Viết lại từ `listing-active-chips` trong `dmx/DMXListing.dc.html` (2026-11-16).
 */
export function ListingActiveChips({ chips, onRemove }: ListingActiveChipsProps) {
  if (!chips.length) return null;
  return (
    <div data-id="listing-active-chips" role="group" aria-label="Bộ lọc đã chọn" className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
      {chips.map((c, k) => (
        <button
          key={c.id}
          type="button"
          data-id={`listing-active-chip-${k + 1}`}
          aria-label={`Bỏ lọc ${c.label}`}
          onClick={() => onRemove(c.id)}
          className="flex h-8 flex-none cursor-pointer items-center gap-xs rounded-md bg-brand-subtle pr-sm pl-2.5 text-cf-promo font-medium whitespace-nowrap text-link ring-1 ring-action ring-inset"
        >
          {c.label}
          <CloseIcon className="size-3.5" />
        </button>
      ))}
    </div>
  );
}
