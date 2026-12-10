import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { HOME_ICT } from '@/data/dmx-ds/coreflow/home';

interface HomeIctProps {
  /** Bấm ô ngành — `listing` = ngành đã có trang listing (→ `#/listing/{slug}`), không thì tìm kiếm theo tên ngành (`#/search?q=`) */
  onOpen?: (slug: string, label: string, listing: boolean) => void;
  /** Ô cuối "Xem tất cả" → listing Điện thoại (prototype 2026-11-05) */
  onViewAll?: () => void;
}

/**
 * Khối "Điện thoại, Laptop" trang chủ (QC 2026-11-01) — ngay dưới Đồ gia dụng. Bản v1 mặc định của prototype (`ictVer` v1): tiêu đề + 1 thẻ trắng bo 16,
 * lưới ô viền [ảnh] Tên ngành cùng UI ô ngành Đồ gia dụng cũ, ô cuối "Xem tất cả" trung tính. 11 ngành + Xem tất cả = desktop 6 cột × 2 hàng (ảnh 72, khe 12, đệm 16) ·
 * mobile 3 cột × 4 hàng (ảnh 48, khe 6, đệm 8) — QC 2026-11-09 bỏ Máy in để đủ 2 hàng. QC 2026-11-12: bỏ nút "Xem tất cả" cạnh tiêu đề (PO "Ẩn button này đi").
 * Catalog Core Flow chưa có ngành ICT → ô DỰNG: tên ngành + ảnh THẬT thegioididong.com (01/11/2026); ô Camera lấy ảnh SP đầu ngành camera (crawl 05/11).
 * Viết lại từ `home-ict` trong `dmx/DMXHome.dc.html`.
 */
export function HomeIct({ onOpen, onViewAll }: HomeIctProps) {
  return (
    <section data-id="home-ict" aria-labelledby="home-ict-title" className="text-text-primary">
      <div className="mb-sm flex min-w-0 items-center gap-md">
        <h2 id="home-ict-title" className="min-w-0 flex-1 text-lg leading-6 font-semibold uppercase">
          Điện thoại, Laptop
        </h2>
      </div>
      <div data-id="home-ict-groups" className="min-w-0 overflow-hidden rounded-2xl bg-bg-surface">
        <div className="grid grid-cols-3 gap-1.5 p-sm lg:grid-cols-6 lg:gap-md lg:p-lg">
          {HOME_ICT.map((t) => (
            <button
              key={t.slug}
              type="button"
              data-id={`home-ict-${t.slug}`}
              onClick={() => onOpen?.(t.slug, t.label, t.listing)}
              className="flex min-w-0 cursor-pointer flex-col items-center gap-xs rounded-2xl px-1.5 pt-xs pb-sm ring-1 ring-border-light ring-inset hover:ring-action"
            >
              <img src={t.img} alt="" aria-hidden loading="lazy" className="block size-12 flex-none object-contain lg:size-18" />
              <span className="line-clamp-2 min-h-8 text-center text-xs font-medium">{t.label}</span>
            </button>
          ))}
          <button
            type="button"
            data-id="home-ict-more"
            aria-label="Xem tất cả điện thoại, laptop"
            onClick={onViewAll}
            className="flex min-w-0 cursor-pointer flex-col items-center justify-center gap-xs rounded-2xl px-1.5 pt-xs pb-sm hover:bg-bg-subtle"
          >
            <span aria-hidden className="flex size-8 items-center justify-center rounded-full bg-bg-subtle">
              <IconChevronRightLineMedium className="size-5" />
            </span>
            <span className="text-xs font-medium">Xem tất cả</span>
          </button>
        </div>
      </div>
    </section>
  );
}
