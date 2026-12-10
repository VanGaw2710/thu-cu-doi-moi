import { AiAvatar } from '@/components/dmx-ds/atoms/AiAvatar/AiAvatar';
import { IconImageSolid, IconStar01Solid } from '@/components/dmx-ds/atoms/Icon/icons';

interface ReviewSummaryProps {
  /** Tổng số bài trong kho (tiêu đề "Đánh giá sản phẩm (N)") */
  total: number;
  /** Điểm trung bình SP, vd 4.9 */
  rating: number;
  /** Phân bố 5 → 1 sao đọc từ chính kho bài (`starDist`) — KHÔNG phải số cứng */
  dist: { star: number; pct: number }[];
  /** Công tắc "AI tổng quan" (prototype `app.aiOverview`). Mặc định TẮT (QC 2026-11-05) → 2 cột ô điểm | phân bố sao.
   *  Bật → điểm lên góc tiêu đề + thẻ "AI tóm tắt đánh giá" (desktop 2 cột phân bố | AI, mobile xếp dọc) */
  aiOverview?: boolean;
  /** Tổng số ảnh khách chụp của mọi bài đánh giá (DỰNG — ảnh minh hoạ). 0 = ẩn dãy ảnh */
  photos?: number;
}

/** Tối đa 6 ô ảnh, ô cuối "+N" khi còn (QC 2026-11-09) */
const MAX_PHOTOS = 6;

/**
 * Đầu khối "Đánh giá sản phẩm" PDP: tiêu đề · điểm · thanh phân bố sao · dãy ảnh khách chụp · (tuỳ chọn) thẻ "AI tóm tắt đánh giá".
 * AI tổng quan mặc định TẮT (QC 2026-11-05): lưới 2 cột đều — cột trái ô điểm "★ 4,9/5 · N đánh giá" (không nền xám) + dãy ảnh khách
 * tối đa 6 ô, ô cuối "+N" (QC 2026-11-09, lưới tự co — mobile cột hẹp tự xuống hàng) | cột phải phân bố sao; KHÔNG điểm ở góc tiêu đề.
 * Bật AI → điểm ở góc tiêu đề, thẻ AI nền gradient (QC 2026-10-21), dãy ảnh ô 64px thành hàng riêng dưới khối. Câu AI là DỰNG.
 * Tách từ `PDPReviews` (2026-10-28), viết lại từ `pdp-reviews` trong `dmx/DMXPDP.dc.html` (đồng bộ QC 2026-11-09).
 */
export function ReviewSummary({ total, rating, dist, aiOverview = false, photos = 0 }: ReviewSummaryProps) {
  const score = `${String(rating).replace('.', ',')}/5`;
  const shown = Math.min(photos, MAX_PHOTOS);
  const more = photos - shown + 1;
  const tiles = (cell: string) =>
    Array.from({ length: shown }, (_, k) => {
      const isMore = k === shown - 1 && photos > shown;
      return (
        <span
          key={k}
          data-id={`pdp-reviews-photo-${k + 1}`}
          role="img"
          aria-label={isMore ? `Xem thêm ${more} ảnh khách hàng` : 'Ảnh khách hàng chụp (ảnh minh hoạ)'}
          className={`relative flex flex-none items-center justify-center overflow-hidden rounded-lg bg-border-light text-text-muted ${cell}`}
        >
          <IconImageSolid className="size-5" />
          {isMore && <span className="absolute inset-0 flex items-center justify-center bg-bg-inverse/55 text-sm font-semibold text-text-inverse">+{more}</span>}
        </span>
      );
    });

  const distList = (
    <div data-id="pdp-review-dist" className="flex flex-col justify-center gap-sm">
      {dist.map((d) => (
        <div key={d.star} className="flex items-center gap-sm text-xs">
          <span className="flex w-7.5 flex-none items-center justify-end gap-0.5 font-medium">
            {d.star}
            <IconStar01Solid className="size-3.5 text-cf-star" />
          </span>
          <span className="h-2 flex-1 overflow-hidden rounded-full bg-bg-subtle">
            {/* Bề ngang = % số bài — giá trị động */}
            <span className="block h-full rounded-full bg-cf-star" style={{ width: `${d.pct}%` }} />
          </span>
          <span className="w-8 flex-none text-right text-cf-ink-2">{d.pct}%</span>
        </div>
      ))}
    </div>
  );

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-sm">
        <h2 className="text-lg font-semibold">Đánh giá sản phẩm ({total.toLocaleString('vi-VN')})</h2>
        {aiOverview && (
          <span className="flex items-center gap-xs text-base font-semibold">
            <IconStar01Solid className="size-4.5 text-cf-star" />
            {score}
          </span>
        )}
      </div>
      {aiOverview ? (
        <>
          <div className="mt-md grid gap-md lg:grid-cols-2 lg:items-center">
            {distList}
            <div data-id="pdp-ai-summary" className="rounded-xl bg-linear-110 from-action/12 to-cf-ai-pink/10 p-md">
              <div className="flex items-center gap-xs text-xs font-semibold text-link">
                <AiAvatar facing="right" className="size-4" />
                AI tóm tắt đánh giá
              </div>
              <div className="mt-xs text-sm">
                {Math.round(92 - (5 - rating) * 10)}% người mua sẽ giới thiệu sản phẩm này. Khen nhiều nhất: lắp đặt đúng hẹn, giá không phát sinh. Chê: lịch giao có lúc trễ.
              </div>
            </div>
          </div>
          {shown > 0 && (
            <div data-id="pdp-reviews-photos" className="no-scrollbar mt-md flex gap-sm overflow-x-auto">
              {tiles('size-16')}
            </div>
          )}
        </>
      ) : (
        <div className="mt-md grid grid-cols-2 items-center gap-md">
          <div data-id="pdp-reviews-left" className="flex min-w-0 flex-col items-center">
            {/* QC 2026-11-05: bỏ nền xám ô điểm */}
            <div data-id="pdp-reviews-score" className="flex flex-col items-center justify-center gap-xs px-lg py-md">
              <span className="flex items-center gap-1.5 text-2xl font-bold">
                <IconStar01Solid className="size-6 flex-none text-cf-star" />
                {score}
              </span>
              <span className="text-xs whitespace-nowrap text-text-secondary">{total.toLocaleString('vi-VN')} đánh giá</span>
            </div>
            {shown > 0 && (
              <div data-id="pdp-reviews-photos" className="grid w-full grid-cols-[repeat(auto-fit,minmax(2.5rem,1fr))] gap-sm pb-md">
                {tiles('aspect-square')}
              </div>
            )}
          </div>
          {distList}
        </div>
      )}
    </>
  );
}
