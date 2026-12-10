'use client';

import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { HOME_BEST_SELLERS, homeProducts } from '@/data/dmx-ds/coreflow/home';

interface HomeBestSellerProps {
  onOpen?: (id: string) => void;
  /** Tắt tự cuộn — biến thể tĩnh ở docs */
  noAutoplay?: boolean;
}

/**
 * Khối "Gia dụng giá rẻ dưới 1 triệu" trang chủ (QC 2026-11-01, họp 27/10 QĐ 7 — trước: "Sản phẩm bán chạy trong tháng"): 12 SP giá THẬT < 1.000.000đ,
 * ngành NGOÀI CE lớn (bỏ máy giặt / sấy, máy lạnh, tủ lạnh / tủ đông, tivi), 1 SP / ngành xếp theo lượt bán; thiếu ngành thì lấy tiếp SP bán chạy kế tiếp (QC 2026-11-09).
 * Không trùng SP với Hàng mới về (BR-A2). Dải ProductCard desktop 6 thẻ / màn · mobile 2,3; mọi thẻ mang nhãn cúp "Top 5 bán chạy trong tháng".
 * Tự cuộn 1 thẻ / 3s như Flash Sale (chạm cuối về đầu, rê dừng, chạm nghỉ 6s, giảm chuyển động → đứng — QC 2026-11-09) · chevron 2 bên cả mobile, ẩn ở đầu / cuối
 * (QC 2026-11-10) · chevron trắng mờ 72% + blur, bỏ viền (QC 2026-11-11). Viết lại từ `home-best-seller` trong `dmx/DMXHome.dc.html`.
 */
export function HomeBestSeller({ onOpen, noAutoplay = false }: HomeBestSellerProps) {
  return (
    <section data-id="home-best-seller" className="text-text-primary">
      <h2 className="mb-sm text-lg leading-6 font-semibold uppercase">Gia dụng giá rẻ dưới 1 triệu</h2>
      <HomeRail
        dataId="home-best-seller-rail"
        prevId="home-best-seller-prev"
        nextId="home-best-seller-next"
        chevrons="always"
        inset="sm"
        tone="frost"
        autoplayMs={noAutoplay ? undefined : 3000}
        railClassName="gap-sm auto-cols-[calc((100%_-_8px)/2.3)] lg:auto-cols-[calc((100%_-_40px)/6)]"
      >
        {homeProducts(HOME_BEST_SELLERS).map((p) => (
          <div key={p.id} className="snap-start">
            <ProductCard product={p} section="home-best-seller" edge="Top 5 bán chạy trong tháng" showCompare={false} noFlash onOpen={() => onOpen?.(p.id)} />
          </div>
        ))}
      </HomeRail>
    </section>
  );
}
