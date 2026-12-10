'use client';

import { useEffect, useRef, useState } from 'react';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { dealOf } from '@/data/dmx-ds/coreflow/deal'; // QC 2026-11-05: icon + giá sau ưu đãi trên ô SP
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

interface ListingProductGridProps {
  /** SP đã lọc + sắp xếp */
  products: CoreProduct[];
  /** Số SP hiện lúc đầu — mặc định 20 (PAGE prototype) */
  pageSize?: number;
  /** Đã bấm "Xem thêm" sẵn N lần (biến thể tĩnh ở docs) */
  defaultMore?: number;
  /** id SP đang chọn so sánh */
  compared?: string[];
  onCompare?: (id: string) => void;
  onOpen?: (id: string) => void;
  showFeats?: boolean;
  /** Cuộn tới khối "Xem thêm" (đệm 200px) → tự nạp thêm 4 hàng (QC 2026-10-20). Mặc định bật · tắt cho biến thể tĩnh ở docs */
  autoLoad?: boolean;
}

/**
 * Lưới SP trang ngành: ProductCard `listing-grid` (có ô so sánh, hàng giao 6h, nhãn cúp xếp hạng), khoảng cách 4px (QC 2026-10-21).
 * Cột: desktop CỐ ĐỊNH 5 cột (QC 2026-11-02 đợt 2 — đợt 1: 4 cột; trước nữa tự chia ≥ 160px) · mobile tự xếp cột tối thiểu 160px.
 * Lúc đầu 20 SP; cuộn chạm đáy lưới → TỰ nạp thêm 4 HÀNG theo số cột đang hiện, làm tròn đủ hàng (QC 2026-10-20). Nút "Xem thêm" (cao 44 bo 12) giữ làm dự phòng / bàn phím.
 * Hết thì dòng "Bạn đã xem hết N sản phẩm".
 * Rỗng → không render (trang ngành hiện ListingEmptyState). CHƯA port: video demo tự phát ở thẻ tivi đầu. Viết lại từ `listing-products-grid` · `listing-load-more` ·
 * `listing-products-end` trong `dmx/DMXListing.dc.html` (2026-10-29).
 */
export function ListingProductGrid({ products, pageSize = 20, defaultMore = 0, compared = [], onCompare, onOpen, showFeats = false, autoLoad = true }: ListingProductGridProps) {
  const grid = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  // Biến thể tĩnh: mỗi lần "Xem thêm" giả định 4 cột × 4 hàng
  const [limit, setLimit] = useState(pageSize + defaultMore * 16);
  const shown = products.slice(0, limit);
  const more = products.length - shown.length;

  const loadMore = () => {
    const g = grid.current;
    const cols = g ? Math.max(1, getComputedStyle(g).gridTemplateColumns.split(' ').length) : 4;
    setLimit((l) => Math.ceil((l + cols * 4) / cols) * cols);
  };
  // Sentinel tự nạp (QC 2026-10-20): khối nút "Xem thêm" lọt vào màn hình (đệm 200px dưới) → nạp tiếp
  useEffect(() => {
    const el = moreRef.current;
    if (!autoLoad || !el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && loadMore(), { rootMargin: '0px 0px 200px 0px' });
    io.observe(el);
    return () => io.disconnect();
    // Không deps: gắn lại sau mỗi lần render — sentinel còn trên màn hình thì nạp tiếp tới khi lấp đầy (như ref callback của prototype)
  });
  if (!products.length) return null;

  return (
    <>
      <div ref={grid} data-id="listing-products-grid" className="grid grid-cols-[repeat(auto-fill,minmax(160px,1fr))] gap-xs lg:grid-cols-5">
        {shown.map((p) => (
          <ProductCard key={p.id} product={p} section="listing-grid" edge={p.edge ?? undefined} deal={dealOf(p, 'listing')} compared={compared.includes(p.id)} onCompare={() => onCompare?.(p.id)} onOpen={() => onOpen?.(p.id)} showFeats={showFeats} />
        ))}
      </div>
      {more > 0 ? (
        <div ref={moreRef} className="flex justify-center py-lg">
          <button
            type="button"
            data-id="listing-load-more"
            onClick={loadMore}
            className="h-11 cursor-pointer rounded-lg bg-bg-surface px-xl text-sm font-semibold text-text-primary ring-1 ring-border-light ring-inset hover:bg-cf-hover"
          >
            Xem thêm
          </button>
        </div>
      ) : (
        <div data-id="listing-products-end" className="py-lg text-center text-cf-promo text-text-secondary">
          Bạn đã xem hết {products.length} sản phẩm
        </div>
      )}
    </>
  );
}
