'use client';

import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { dealOf } from '@/data/dmx-ds/coreflow/deal';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

interface ListingFeaturedProps {
  /** 10 SP bán chạy nhất ngành (`featuredOf(list)`) — dưới 6 SP thì cha không render khối (QC 2026-11-10) */
  products: CoreProduct[];
  onOpen?: (id: string) => void;
  /** Tắt tự cuộn — biến thể tĩnh ở docs */
  still?: boolean;
}

/** Cánh cong chữ S 2 bên tab xanh — cùng hình tab Flash Sale trang chủ (`HomeFlashSale`) */
function Wing({ side }: { side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 36 56" preserveAspectRatio="none" aria-hidden className={`absolute top-0 block h-full w-6 lg:w-11 ${side === 'left' ? '-left-3 lg:-left-5.5' : '-right-3 -scale-x-100 lg:-right-5.5'}`}>
      <path fill="url(#listing-featured-fold)" d="M0 56C10 56 13 51 15 42L21 14C23 5 27 0 36 0V56Z" />
    </svg>
  );
}

/**
 * Khối "Sản phẩm nổi bật" trang ngành — layout khối Flash Sale trang chủ (QC 2026-11-02 đợt 2): tab folder xanh cạnh cong chữ S, chữ IN HOA trắng
 * (desktop cao 72 chữ 18 · mobile cao 56 chữ 12) + khung xanh ảnh nền `flashsale-bg` bo 24.
 * · QC 2026-11-06: hiện CÙNG banner hero (trước: cấu hình demo thay banner) · 1 HÀNG cuộn ngang tự chạy 3s như dải Flash Sale; chevron 40 trái / phải ở MỌI cỡ màn, ẩn ở đầu / cuối dải.
 * · QC 2026-11-10: desktop 6 thẻ / khung (trước 5) · mobile 2,1 thẻ. ProductCard KHÔNG có ô so sánh.
 * · Rule QC 2026-11-10: ngành dưới 6 SP → tắt khối; ngành ICT (Điện thoại · Camera · Tai nghe) ẩn khối (ListingTemplate `cateGroup`).
 * Dữ liệu: 10 SP bán chạy nhất ngành (catalog THẬT). Viết lại từ `listing-featured` trong `dmx/DMXListing.dc.html` (2026-11-16).
 * CHƯA khớp: prototype dừng HẲN tự cuộn sau khi khách chạm (QC 2026-11-09) — `HomeRail` dùng chung đang nghỉ 6s rồi chạy lại.
 */
export function ListingFeatured({ products, onOpen, still = false }: ListingFeaturedProps) {
  if (!products.length) return null;
  return (
    <section data-id="listing-featured" aria-labelledby="listing-featured-title">
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="listing-featured-fold" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" className="[stop-color:var(--color-cf-flash-deep)]" />
            <stop offset="0.7" className="[stop-color:var(--color-cf-flash-panel)]" />
          </linearGradient>
        </defs>
      </svg>
      <div data-id="listing-featured-tabs" className="flex px-9 lg:px-12">
        <div className="relative isolate z-1 flex min-h-14 min-w-0 flex-1 basis-0 items-center justify-center px-sm lg:min-h-18">
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-1">
            <Wing side="left" />
            <span className="absolute inset-y-0 left-2.75 right-2.75 bg-linear-to-t from-cf-flash-deep to-cf-flash-panel to-70% lg:left-5.25 lg:right-5.25" />
            <Wing side="right" />
          </span>
          <h2 id="listing-featured-title" className="text-xs font-extrabold whitespace-nowrap text-text-inverse uppercase lg:text-lg">
            Sản phẩm nổi bật
          </h2>
        </div>
      </div>
      <div data-id="listing-featured-panel" className="relative overflow-hidden rounded-dialog bg-cf-flash-panel bg-[url(/coreflow/home/flashsale-bg.png)] bg-top bg-no-repeat p-sm [background-size:auto_100%] lg:p-lg">
        <HomeRail
          dataId="listing-featured-grid"
          prevId="listing-featured-prev"
          nextId="listing-featured-next"
          chevrons="always"
          inset="sm"
          autoplayMs={still ? undefined : 3000}
          railClassName="gap-sm rounded-2xl auto-cols-[calc((100%_-_8px)/2.1)] lg:auto-cols-[calc((100%_-_40px)/6)]"
        >
          {products.map((p) => (
            <div key={p.id} className="min-w-0 snap-start">
              <ProductCard product={p} edge={p.edge ?? undefined} deal={dealOf(p, 'listing')} showCompare={false} onOpen={() => onOpen?.(p.id)} />
            </div>
          ))}
        </HomeRail>
      </div>
    </section>
  );
}
