import { IconHeartLine, IconHeartSolid, IconImageSolid, IconStar01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { ctxText, maskName, type Review } from '@/data/dmx-ds/coreflow/trust';

interface ReviewCardProps {
  review: Review;
  /** Số ảnh khách chụp (DỰNG — ô giữ chỗ). 0 = không có hàng ảnh */
  photos?: number;
  /** Đã bấm tim */
  liked?: boolean;
  onLike?: () => void;
}

/**
 * Thẻ 1 bài đánh giá PDP: chữ cái đầu · tên che dạng "N***Huy" (prototype `maskName`, QC 2026-10-29) · nhãn "Đã mua tại Điện Máy Xanh" CHỈ khi có đơn (BR-E-018) · sao · ngày · lượt hữu ích ·
 * hàng ảnh khách chụp (DỰNG) · nội dung · hoàn cảnh người viết · nút tim bật / tắt. Bài chê hiển thị đủ, không lược (BR-E-019).
 * Tách từ `PDPReviews` (2026-10-28), viết lại từ `pdp-reviews` trong `dmx/DMXPDP.dc.html`. CHƯA port hiệu ứng tim bay khi đè lâu.
 */
export function ReviewCard({ review: r, photos = 0, liked = false, onLike }: ReviewCardProps) {
  return (
    <article data-id="pdp-review" className="rounded-xl bg-cf-hover p-md">
      <div className="flex items-center gap-sm">
        <span aria-hidden className="flex size-8 flex-none items-center justify-center rounded-full bg-bg-subtle text-xs font-semibold">
          {r.name[0]}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-sm font-semibold">{maskName(r.name)}</span>
            {r.verified && <span className="rounded-full bg-cf-positive/10 px-sm py-0.5 text-xs font-semibold text-cf-positive-ink">Đã mua tại Điện Máy Xanh</span>}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-cf-ink-2">
            <span role="img" aria-label={`${r.stars} trên 5 sao`} className="flex gap-px">
              {[1, 2, 3, 4, 5].map((k) => (
                <IconStar01Solid key={k} className={`size-3 ${k <= r.stars ? 'text-cf-star' : 'text-rating-empty'}`} />
              ))}
            </span>
            <span className="whitespace-nowrap">
              {r.date} · {r.helpful} người thấy hữu ích
            </span>
          </div>
        </div>
      </div>
      {photos > 0 && (
        <div data-id="pdp-review-photos" className="no-scrollbar mt-sm flex gap-sm overflow-x-auto">
          {Array.from({ length: photos }, (_, k) => (
            <span key={k} role="img" aria-label="Ảnh khách hàng chụp (ảnh minh hoạ)" className="flex size-16 flex-none items-center justify-center rounded-md bg-border-light text-text-muted">
              <IconImageSolid className="size-5" />
            </span>
          ))}
        </div>
      )}
      <p className="mt-sm text-sm">{r.text}</p>
      <div className="mt-1.5 flex items-end justify-between gap-sm">
        <div className="min-w-0 flex-1 text-xs text-text-secondary">{ctxText(r)}</div>
        <button
          type="button"
          data-id="pdp-review-heart"
          aria-label={liked ? 'Bỏ thích bài đánh giá' : 'Thích bài đánh giá'}
          aria-pressed={liked}
          onClick={onLike}
          className={`flex size-9 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle ${liked ? 'text-price' : 'text-cf-ink-2'}`}
        >
          {liked ? <IconHeartSolid className="size-4.5" /> : <IconHeartLine className="size-4.5" />}
        </button>
      </div>
    </article>
  );
}
