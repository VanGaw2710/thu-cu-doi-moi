import { IconFilterLinesLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';

interface ListingEmptyStateProps {
  /** Tên ngành viết thường — "tivi", "máy lạnh" */
  cateLower: string;
  /** Rỗng do chip "Lắp trong hôm nay" (F27): tiêu đề "Không máy nào lắp được hôm nay" + nút "Tắt lọc lắp trong hôm nay". Sau 17h → `tomorrow` ("ngày mai") */
  install?: 'today' | 'tomorrow';
  /** Lý do cụ thể (vd điều kiện suy từ câu tìm kiếm không khớp) */
  reason?: string;
  /** Gợi ý nới rộng — mỗi chip bỏ 1 điều kiện */
  relax?: { id: string; label: string }[];
  onRelax?: (id: string) => void;
  /** Nút chính: bỏ hết bộ lọc — hoặc tắt riêng lọc Lắp khi `install` */
  onClear?: () => void;
}

/**
 * Trạng thái "không có SP khớp bộ lọc" trang ngành: icon lọc · tiêu đề · gợi ý nới khoảng giá / bỏ bớt lọc · nút PRIMARY "Xoá bộ lọc và xem tất cả" (cao 40 bo 10) ·
 * dòng lý do (nếu có) · chip "Hoặc thử nới rộng". Biến thể `install`: rỗng vì lọc "Lắp trong hôm nay" → tiêu đề "Không máy nào lắp được hôm nay", nút "Tắt lọc lắp trong hôm nay".
 * Viết lại từ `listing-empty-state` (`emptyActions` / `emptyTitle`) trong `dmx/DMXListing.dc.html` (đồng bộ 2026-11-16).
 */
export function ListingEmptyState({ cateLower, install, reason, relax = [], onRelax, onClear }: ListingEmptyStateProps) {
  const when = install === 'tomorrow' ? 'ngày mai' : 'hôm nay';
  return (
    <div data-id="listing-empty-state" className="flex flex-col items-center gap-md rounded-cf-section bg-bg-surface px-lg py-xl text-center text-text-primary">
      <span className="flex size-12 items-center justify-center rounded-full bg-bg-subtle text-cf-ink-2">
        <IconFilterLinesLine className="size-6" />
      </span>
      <div className="text-base font-semibold">{install ? `Không máy nào lắp được ${when}` : `Không có ${cateLower} nào khớp với bộ lọc`}</div>
      <div className="text-sm text-cf-ink-2">Thử nới rộng khoảng giá hoặc bỏ bớt bộ lọc để xem thêm sản phẩm</div>
      <Button variant="primary" shape="scaled" size="md" dataId="listing-empty-clear" onClick={onClear}>
        {install ? `Tắt lọc ${install === 'tomorrow' ? 'lắp được ngày mai' : 'lắp trong hôm nay'}` : 'Xoá bộ lọc và xem tất cả'}
      </Button>
      {reason && (
        <div data-id="listing-empty-reason" className="rounded-xl bg-cf-hover px-md py-sm text-sm text-cf-ink-2">
          {reason}
        </div>
      )}
      {relax.length > 0 && (
        <>
          <div className="text-sm text-cf-ink-2">Hoặc thử nới rộng:</div>
          <div className="flex flex-wrap justify-center gap-sm">
            {relax.map((r) => (
              <button key={r.id} type="button" onClick={() => onRelax?.(r.id)} className="min-h-10 cursor-pointer rounded-cf-btn-40 bg-bg-subtle px-3.5 text-sm">
                {r.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
