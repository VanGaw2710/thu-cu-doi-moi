'use client';

import { useEffect } from 'react';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { CTX_FILTERS } from '@/data/dmx-ds/coreflow/trust';

interface ReviewFilterSheetProps {
  /** Lựa chọn đang bật theo trục (`people` · `area` · `months`) */
  value: Record<string, string | undefined>;
  onChange: (next: Record<string, string | undefined>) => void;
  /** Số bài khớp — chữ nút "Xem N bài" */
  resultCount: number;
  onClose: () => void;
  /** Giữ tương thích API cũ (bottom sheet). Từ QC 2026-11-05 lớp xổ luôn neo dưới hàng lọc — cha phải `relative`; `contained` chỉ đổi trần cao theo khung */
  position?: 'fixed' | 'contained';
}

/**
 * Lớp xổ "Lọc theo hoàn cảnh" của đánh giá PDP — QC 2026-11-05: xổ NGAY DƯỚI hàng lọc (trước: bottom sheet), không đẩy danh sách đánh giá.
 * Đúng 3 trục AC-F15.03: nhà mấy người · phòng bao nhiêu m² · đã dùng bao lâu. Bấm lại lựa chọn đang bật để bỏ.
 * Bài chưa khai hoàn cảnh không lọt qua bộ lọc trường đó; tỷ lệ bài chê giữ nguyên (BR-E-019).
 * Đóng: bấm ngoài (lớp trong suốt phủ màn hình) · Esc · X thường · "Xem N bài". Đặt trong khung `relative` bọc hàng lọc (`PDPReviews` › `pdp-review-filter`).
 * Tách từ `PDPReviews` (2026-10-28), viết lại từ `pdp-review-filter-sheet` trong `dmx/DMXPDP.dc.html`.
 */
export function ReviewFilterSheet({ value, onChange, resultCount, onClose, position = 'fixed' }: ReviewFilterSheetProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const filters = (
    <>
      {CTX_FILTERS.map((f) => (
        <div key={f.id} data-id={`pdp-review-filter-${f.id}`} className="mt-3.5">
          <div className="text-sm font-semibold">{f.label}</div>
          <div className="mt-sm flex flex-wrap gap-sm">
            {f.opts.map((o) => (
              <button
                key={o.id}
                type="button"
                aria-pressed={value[f.id] === o.id}
                onClick={() => onChange({ ...value, [f.id]: value[f.id] === o.id ? undefined : o.id })}
                className={`min-h-10 cursor-pointer rounded-cf-btn-40 px-3.5 text-sm ${value[f.id] === o.id ? 'bg-brand-subtle font-semibold text-link ring-2 ring-action ring-inset' : 'bg-bg-subtle'}`}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      <div className="mt-3.5 text-xs text-text-secondary">Bài chưa khai hoàn cảnh sẽ không lọt qua bộ lọc của trường đó. Tỷ lệ bài chê giữ nguyên ở mọi bộ lọc.</div>
    </>
  );
  const clear = (
    <button type="button" onClick={() => onChange({})} className="min-h-12 cursor-pointer rounded-lg px-xl text-sm font-semibold ring-1 ring-border-light ring-inset">
      Bỏ lọc
    </button>
  );
  const apply = (
    <button type="button" onClick={onClose} className="min-h-12 flex-1 cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
      Xem {resultCount} bài
    </button>
  );

  return (
    <>
      {/* QC UI 2026-11-17 #9: mobile = BOTTOM SHEET có thanh nắm (khung dùng chung `BottomSheet`) · desktop = lớp xổ dưới hàng lọc như prototype (QC 2026-11-05) */}
      <div className="lg:hidden">
        <BottomSheet
          dataId="pdp-review-filter-bottom-sheet"
          title="Lọc theo hoàn cảnh"
          description="Xem bài của người có hoàn cảnh gần giống nhà bạn."
          onClose={onClose}
          position={position}
          footer={
            <div className="flex gap-sm">
              {clear}
              {apply}
            </div>
          }
        >
          <div className="-mt-3.5">{filters}</div>
        </BottomSheet>
      </div>
      <div className="hidden lg:block">
        <div data-id="pdp-review-filter-backdrop" aria-hidden onClick={onClose} className="fixed inset-0 z-40" />
        <div
          data-id="pdp-review-filter-sheet"
          role="dialog"
          aria-label="Lọc đánh giá theo hoàn cảnh"
          className={`${position === 'fixed' ? 'max-h-[min(32.5rem,70dvh)]' : 'max-h-[32.5rem]'} absolute inset-x-0 top-[calc(100%_+_0.375rem)] z-50 animate-v2-fade overflow-y-auto overscroll-contain rounded-2xl bg-bg-surface p-lg shadow-cf-promo-list`}
        >
          <div className="flex items-start justify-between gap-sm">
            <div>
              <div className="text-lg font-semibold">Lọc theo hoàn cảnh</div>
              <div className="mt-0.5 text-sm text-cf-ink-2">Xem bài của người có hoàn cảnh gần giống nhà bạn.</div>
            </div>
            {/* X thường (không vòng tròn) như prototype */}
            <button type="button" data-id="pdp-review-filter-close" aria-label="Đóng" onClick={onClose} className="-mt-sm -mr-sm flex size-11 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle">
              <CloseIcon className="size-5.5" />
            </button>
          </div>
          {filters}
          <div className="mt-lg flex gap-sm">
            {clear}
            {apply}
          </div>
        </div>
      </div>
    </>
  );
}
