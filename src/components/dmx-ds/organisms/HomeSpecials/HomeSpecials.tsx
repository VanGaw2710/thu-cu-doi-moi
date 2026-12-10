import { HomeTrustLine } from '@/components/dmx-ds/molecules/HomeTrustLine/HomeTrustLine';
import { HOME_SPECIALS } from '@/data/dmx-ds/coreflow/home';

interface HomeSpecialsProps {
  onOpen?: (id: string) => void;
}

/**
 * Khối "Chuyên trang" trang chủ: tiêu đề + dải 3 cam kết · lưới 2×2 banner 3:1 bo 16 (desktop lẫn mobile — QC 2026-10-15/19): Thu cũ đổi mới · Trả chậm 0% ·
 * Khách hàng doanh nghiệp · Thợ Điện Máy XANH. Tên chuyên trang THẬT dienmayxanh.com, ảnh DỰNG. Rê banner → bóng đổ.
 * Viết lại từ `home-special` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeSpecials({ onOpen }: HomeSpecialsProps) {
  return (
    <section data-id="home-special" aria-labelledby="home-special-title" className="text-text-primary">
      <div className="mb-sm flex flex-wrap items-center justify-between gap-sm">
        <h2 id="home-special-title" className="text-lg leading-6 font-semibold uppercase">
          Chuyên trang
        </h2>
        <HomeTrustLine dataId="home-special-trust" />
      </div>
      <div data-id="home-special-list" className="grid grid-cols-2 gap-sm">
        {HOME_SPECIALS.map((c) => (
          <button
            key={c.id}
            type="button"
            data-id={`home-special-${c.id}`}
            aria-label={`${c.title} — Giảm giá đến 50%`}
            onClick={() => onOpen?.(c.id)}
            className="relative block aspect-3/1 w-full cursor-pointer overflow-hidden rounded-2xl bg-action transition-shadow hover:shadow-cf-tile-hover"
          >
            <img data-id={`home-special-${c.id}-image`} src={c.img} alt="" aria-hidden loading="lazy" className="block size-full object-contain" />
          </button>
        ))}
      </div>
    </section>
  );
}
