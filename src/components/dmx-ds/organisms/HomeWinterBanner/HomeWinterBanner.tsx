import { HOME_WINTER } from '@/data/dmx-ds/coreflow/home';

interface HomeWinterBannerProps {
  /** Bấm 1 ô → mở trang ngành */
  onOpen?: (slug: string) => void;
}

// Vùng lưới bento: desktop a b (cột 1) · h (cột 2, cao 2 hàng) · c d (cột 3) — mobile h trên, 4 ô 2×2
const AREA: Record<string, string> = { a: '[grid-area:a]', b: '[grid-area:b]', c: '[grid-area:c]', d: '[grid-area:d]', h: '[grid-area:h] lg:h-full' };

/**
 * Banner đầu trang chủ "Mùa đông không lạnh" (QC 2026-10-14 đợt 2 · làm hero QC 2026-10-22, bỏ tiêu đề — tên giữ cho trình đọc màn hình):
 * bento 3 cột × 2 hàng — cột 1 Máy lọc không khí · Máy sấy quần áo, cột 2 banner lớn Máy sưởi cao 2 hàng, cột 3 Máy giặt · Máy nước nóng.
 * Mobile: banner lớn trên, 4 ô 2×2. 5 ảnh DỰNG bằng AI, mức giảm 50% theo brief PO (QC 2026-10-15). Rê ô → bóng đổ.
 * Viết lại từ `home-winter` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeWinterBanner({ onOpen }: HomeWinterBannerProps) {
  return (
    <section data-id="home-winter" aria-label="Mùa đông không lạnh">
      <div
        data-id="home-winter-grid"
        className="grid grid-cols-2 gap-sm [grid-template-areas:'h_h'_'a_b'_'c_d'] lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,1fr)] lg:[grid-template-areas:'a_h_c'_'b_h_d']"
      >
        {HOME_WINTER.map((w) => (
          <button
            key={w.slug}
            type="button"
            data-id={`home-winter-${w.slug}`}
            aria-label={`${w.title} — Giảm giá đến 50%`}
            onClick={() => onOpen?.(w.slug)}
            className={`relative block aspect-square w-full min-w-0 cursor-pointer overflow-hidden rounded-lg bg-action transition-shadow duration-150 hover:shadow-cf-tile-hover lg:rounded-2xl ${AREA[w.area]} ${w.area === 'h' ? 'lg:aspect-auto' : ''}`}
          >
            <img data-id={`home-winter-${w.slug}-image`} src={w.img} alt="" aria-hidden loading="lazy" className="block size-full object-contain" />
          </button>
        ))}
      </div>
    </section>
  );
}
