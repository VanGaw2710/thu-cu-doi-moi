import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

interface HomeRecentlyViewedProps {
  /** SP đã xem, mới nhất trước — tối đa 12. Rỗng → không render */
  products: CoreProduct[];
  onOpen?: (id: string) => void;
  onRemove?: (id: string) => void;
  onClear?: () => void;
}

/**
 * Khối "Sản phẩm đã xem" trang chủ — CHỈ khi có lịch sử xem: tiêu đề + "Xóa tất cả" · dải ProductCard ngang (`row`) cuộn — desktop 4,5 thẻ / màn,
 * mobile 1,5 (QC 2026-10-21 đợt 8). Mỗi thẻ có X bỏ khỏi danh sách. Viết lại từ `home-recently-viewed` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeRecentlyViewed({ products, onOpen, onRemove, onClear }: HomeRecentlyViewedProps) {
  if (!products.length) return null;
  return (
    <section data-id="home-recently-viewed" className="text-text-primary">
      <div className="mb-sm flex items-center justify-between">
        <h2 className="text-lg leading-6 font-semibold uppercase">Sản phẩm đã xem</h2>
        <button type="button" data-id="home-viewed-clear" onClick={onClear} className="min-h-11 cursor-pointer py-2.5 pl-md text-sm text-text-secondary hover:text-text-primary">
          Xóa tất cả
        </button>
      </div>
      <div className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%_-_8px)/1.5)] grid-flow-col gap-sm overflow-x-auto lg:auto-cols-[calc((100%_-_32px)/4.5)]">
        {products.slice(0, 12).map((p) => (
          <ProductCard key={p.id} product={p} variant="row" onOpen={() => onOpen?.(p.id)} onRemove={() => onRemove?.(p.id)} />
        ))}
      </div>
    </section>
  );
}
