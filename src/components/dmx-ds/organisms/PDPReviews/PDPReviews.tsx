'use client';

import { useState } from 'react';
import { IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { ReviewSummary } from '@/components/dmx-ds/molecules/ReviewSummary/ReviewSummary';
import { ReviewToolbar } from '@/components/dmx-ds/molecules/ReviewToolbar/ReviewToolbar';
import { ReviewCard } from '@/components/dmx-ds/molecules/ReviewCard/ReviewCard';
import { ReviewFilterSheet } from '@/components/dmx-ds/molecules/ReviewFilterSheet/ReviewFilterSheet';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import { CTX_FILTERS, REVIEW_OWNER, filterReviews, reviewsFor, sortReviews, starDist } from '@/data/dmx-ds/coreflow/trust';

interface PDPReviewsProps {
  product: CoreProduct;
  /** Số bài mỗi trang desktop — "Xem thêm" mở thêm 1 trang. Mặc định 5. Mobile cố định 3 bài, mỗi lần thêm 3 (QC 2026-11-09) */
  pageSize?: number;
  /** Công tắc "AI tổng quan" — mặc định TẮT (QC 2026-11-05), xem `ReviewSummary` */
  aiOverview?: boolean;
  /** `fixed` (mặc định) · `contained` (demo) — chỉ đổi trần cao lớp lọc xổ xuống */
  position?: 'fixed' | 'contained';
  /** Bộ lọc hoàn cảnh bật sẵn, vd `{ people: '3-4' }` — biến thể tĩnh ở docs */
  defaultFilter?: Record<string, string | undefined>;
}

/** Mobile: 3 bài + "Xem thêm" mỗi lần thêm 3 (QC 2026-11-09) */
const MOBILE_PAGE = 3;

const hashN = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Khối "Đánh giá sản phẩm" PDP (F15). Ghép 4 molecule (tách 2026-10-28): `ReviewSummary` (ô điểm · phân bố sao · dãy ảnh khách · AI tóm tắt khi bật) ·
 * `ReviewToolbar` (lọc · 3 cách xếp · chip đang lọc) · `ReviewCard` (1 bài) · `ReviewFilterSheet` (lớp lọc hoàn cảnh xổ dưới hàng lọc — QC 2026-11-05) — file này giữ state
 * lọc / xếp / trang / tim + chia trang "Xem thêm" (desktop `pageSize` bài · mobile 3 bài, mỗi lần +3 — QC 2026-11-09). Bài chê KHÔNG bị lược (BR-E-019). Kho bài là [Mock] tất định theo id SP.
 * Viết lại từ `pdp-reviews` trong `dmx/DMXPDP.dc.html` + `trust-data.js` (DMX-AI-UI, 2026-10-28).
 */
export function PDPReviews({ product: p, pageSize = 5, aiOverview = false, position = 'fixed', defaultFilter = {} }: PDPReviewsProps) {
  const all = reviewsFor(p);
  const [ctx, setCtx] = useState<Record<string, string | undefined>>(defaultFilter);
  const [sort, setSort] = useState('new');
  const [page, setPage] = useState(1);
  const [sheet, setSheet] = useState(false);
  const [hearts, setHearts] = useState<Record<string, boolean>>({});

  const list = sortReviews(filterReviews(all, ctx), sort);
  // Desktop page × pageSize · mobile page × 3 — render theo mức lớn hơn, bài vượt mức của từng cỡ màn hình ẩn bằng class
  const deskN = page * pageSize;
  const mobN = page * MOBILE_PAGE;
  const shown = list.slice(0, Math.max(deskN, mobN));
  // Ảnh khách chụp DỰNG: 3–5 bài đầu, mỗi bài 3–5 ảnh — băm theo id SP để không nhảy giữa các lần render
  const photoN = 3 + (hashN('rvp' + p.id) % 3);
  const photos = new Map(all.slice(0, photoN).map((r, i) => [r.id, 3 + (hashN('rvc' + p.id + i) % 3)]));
  const chips = CTX_FILTERS.flatMap((f) => {
    const o = f.opts.find((x) => x.id === ctx[f.id]);
    return o ? [{ id: f.id, label: o.label }] : [];
  });
  const filter = (next: Record<string, string | undefined>) => {
    setCtx(next);
    setPage(1);
  };

  return (
    <section id="pdp-reviews" data-id="pdp-reviews" className="rounded-cf-section bg-bg-surface p-lg text-text-primary">
      <ReviewSummary total={p.reviewCount || all.length} /* số đánh giá THẬT catalog `rc` (prototype 20.490) — danh sách bài vẫn DỰNG */ rating={p.rating} dist={starDist(all)} aiOverview={aiOverview} photos={[...photos.values()].reduce((a, b) => a + b, 0)} />
      <ReviewToolbar
        sort={sort}
        onSort={(id) => {
          setSort(id);
          setPage(1);
        }}
        chips={chips}
        onOpenFilter={() => setSheet(!sheet)}
        filterOpen={sheet}
        sheet={sheet && <ReviewFilterSheet value={ctx} onChange={filter} resultCount={list.length} onClose={() => setSheet(false)} position={position} />}
        onRemoveChip={(id) => filter({ ...ctx, [id]: undefined })}
        onClearAll={() => filter({})}
      />

      <div data-id="pdp-review-list" className="mt-md flex flex-col gap-md">
        {shown.map((r, k) => (
          <div key={r.id} className={`${k >= mobN ? 'hidden' : 'block'} ${k >= deskN ? 'lg:hidden' : 'lg:block'}`}>
            <ReviewCard review={r} photos={photos.get(r.id) ?? 0} liked={!!hearts[r.id]} onLike={() => setHearts({ ...hearts, [r.id]: !hearts[r.id] })} />
          </div>
        ))}
      </div>
      {(list.length > mobN || list.length > deskN) && (
        <div className={`mt-md justify-center ${list.length > mobN ? 'flex' : 'hidden'} ${list.length > deskN ? 'lg:flex' : 'lg:hidden'}`}>
          <button type="button" data-id="pdp-review-more" onClick={() => setPage(page + 1)} className="flex min-h-10 cursor-pointer items-center gap-xs px-lg text-sm font-semibold text-link">
            Xem thêm
            <IconChevronDownLine className="size-4" />
          </button>
        </div>
      )}
      {list.length === 0 && (
        <div className="mt-md rounded-xl bg-cf-hover p-md text-sm text-cf-ink-2">
          Không có bài nào khớp hoàn cảnh này. Bài chưa khai hoàn cảnh không được tính vào bộ lọc — demo không suy đoán hộ người viết.
        </div>
      )}
      <div className="mt-md text-xs text-text-secondary">{REVIEW_OWNER}</div>


    </section>
  );
}
