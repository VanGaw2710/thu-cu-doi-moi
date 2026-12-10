import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice, type CoreProduct } from '@/data/dmx-ds/coreflow';
import { usedFor } from '@/data/dmx-ds/coreflow/pdp';

/** Trang Máy đổi trả THẬT của dienmayxanh.com — cùng link ô "Xem thêm" khối Máy cũ trang chủ (QC 2026-11-09) */
export const USED_HREF = 'https://www.dienmayxanh.com/may-doi-tra';

interface PDPUsedProps {
  product: CoreProduct;
}

/**
 * Khối "Sản phẩm đã qua sử dụng" trang chi tiết — khối RIÊNG (prototype `pdp-used`; trước 2026-11-16 DS gộp tab folder với Lưu ý).
 * Đầu khối: tiêu đề 16/22 + text button "Xem thêm ›" canh phải dẫn trang Máy đổi trả THẬT (QC 2026-11-09).
 * Thẻ máy cũ rộng 256px (cuộn ngang khi nhiều thẻ): badge "Giảm x%" góc trên-trái cùng kiểu badge Giảm của ô SP (QC 2026-11-09 #24) ·
 * ảnh 64 · tên "(Cũ đẹp 99%)" 2 dòng · giá đỏ, KHÔNG giá gạch (QC 2026-11-09). Không có máy cũ cùng model → `null` (QC 2026-11-16 #18).
 * Dữ liệu máy cũ DỰNG (`usedFor` — giá −30…40%, ~2/3 SP có máy). Đặt cạnh `PDPNotes` trong hàng `pdp-used-notes` của `PDPTemplate`.
 * Viết lại từ `pdp-used` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI, QC 2026-11-16).
 */
export function PDPUsed({ product: p }: PDPUsedProps) {
  const cards = usedFor(p);
  if (!cards.length) return null;
  return (
    <section data-id="pdp-used" className="flex min-w-0 flex-col gap-sm rounded-cf-section bg-bg-surface p-lg text-text-primary">
      <div data-id="pdp-used-head" className="flex items-center justify-between gap-sm">
        {/* QC 2026-11-05: đổi tên "Sản phẩm cũ" */}
        <h2 className="text-base leading-5.5 font-semibold">Sản phẩm đã qua sử dụng</h2>
        <a data-id="pdp-used-more" href={USED_HREF} target="_blank" rel="noopener" className="flex flex-none items-center gap-0.5 text-sm font-medium text-link">
          Xem thêm
          <IconChevronRightLineMedium className="size-4" />
        </a>
      </div>
      <div className="no-scrollbar flex gap-sm overflow-x-auto">
        {cards.map((u) => (
          <div
            key={u.id}
            data-id={u.id}
            className="relative flex w-64 max-w-full flex-none items-center gap-sm overflow-hidden rounded-xl bg-bg-surface p-sm ring-1 ring-border-light ring-inset"
          >
            <span data-id="pdp-used-card-discount" className="absolute top-0 left-0 z-1 flex h-5.5 items-center rounded-br-lg bg-cf-discount-bg px-sm text-xs font-medium whitespace-nowrap text-cf-discount">
              Giảm {u.pct}%
            </span>
            <img data-id="pdp-used-card-image" src={u.image} alt="" aria-hidden loading="lazy" className="size-16 flex-none object-contain" />
            <span className="flex min-w-0 flex-1 flex-col gap-xs">
              <span className="line-clamp-2 text-sm">{u.name}</span>
              <span data-id="pdp-used-card-price" className="text-sm font-semibold text-price">
                {fmtPrice(u.price)}
              </span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
