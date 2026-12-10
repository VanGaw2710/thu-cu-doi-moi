import type { ReactNode } from 'react';
import { IconFilterLinesLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { SORTS } from '@/data/dmx-ds/coreflow/trust';

interface ReviewToolbarProps {
  /** Id cách xếp đang chọn — `new` · `low` · `helpful` (`SORTS`) */
  sort: string;
  onSort: (id: string) => void;
  /** Bộ lọc hoàn cảnh đang bật — mỗi mục 1 chip bấm để bỏ */
  chips: { id: string; label: string }[];
  /** Nút icon lọc — mở `ReviewFilterSheet` */
  onOpenFilter: () => void;
  onRemoveChip: (id: string) => void;
  onClearAll: () => void;
  /** Lớp lọc đang mở — `aria-expanded` của nút lọc */
  filterOpen?: boolean;
  /** Lớp xổ `ReviewFilterSheet` — render trong khung `relative` bọc hàng lọc để neo ngay dưới (QC 2026-11-05) */
  sheet?: ReactNode;
}

/**
 * Hàng công cụ danh sách đánh giá PDP: nút icon "Lọc theo hoàn cảnh" · 3 cách xếp (Mới nhất · Bài chê trước · Hữu ích nhất — cuộn ngang) ·
 * hàng chip bộ lọc đang bật (X thường) + "Bỏ lọc" (chỉ khi có lọc). Nút có chữ bo theo cao, không pill (QC 2026-10-19).
 * Lớp lọc (`sheet`) xổ ngay dưới hàng lọc, khung neo `pdp-review-filter` (QC 2026-11-05) — nút lọc đổi id thành `pdp-review-filter-btn`.
 * Tách từ `PDPReviews` (2026-10-28), viết lại từ `pdp-reviews` trong `dmx/DMXPDP.dc.html`.
 */
export function ReviewToolbar({ sort, onSort, chips, onOpenFilter, onRemoveChip, onClearAll, filterOpen = false, sheet }: ReviewToolbarProps) {
  return (
    <>
      <div data-id="pdp-review-filter" className="relative">
      <div className="no-scrollbar mt-md flex items-center gap-sm overflow-x-auto">
        <button
          type="button"
          data-id="pdp-review-filter-btn"
          aria-haspopup="dialog"
          aria-expanded={filterOpen}
          aria-label={chips.length ? `Lọc theo hoàn cảnh (${chips.length})` : 'Lọc theo hoàn cảnh'}
          title="Lọc theo hoàn cảnh"
          onClick={onOpenFilter}
          className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle"
        >
          <IconFilterLinesLine className="size-5" />
        </button>
        {SORTS.map((s) => (
          <button
            key={s.id}
            type="button"
            data-id={`pdp-review-sort-${s.id}`}
            aria-pressed={sort === s.id}
            onClick={() => onSort(s.id)}
            className={`min-h-9 flex-none cursor-pointer rounded-md px-md text-sm whitespace-nowrap ${sort === s.id ? 'bg-brand-subtle font-semibold text-link ring-1 ring-action ring-inset' : 'bg-bg-subtle'}`}
          >
            {s.label}
          </button>
        ))}
      </div>
      {sheet}
      </div>
      {chips.length > 0 && (
        <div data-id="pdp-review-chips" className="mt-sm flex flex-wrap gap-1.5">
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-label={`Bỏ lọc ${c.label}`}
              onClick={() => onRemoveChip(c.id)}
              className="flex min-h-8 cursor-pointer items-center gap-1.5 rounded-md bg-cf-hover px-2.5 text-xs"
            >
              {c.label}
              <CloseIcon className="size-3.5" />
            </button>
          ))}
          <button type="button" onClick={onClearAll} className="min-h-8 cursor-pointer px-2.5 text-xs text-link">
            Bỏ lọc
          </button>
        </div>
      )}
    </>
  );
}
