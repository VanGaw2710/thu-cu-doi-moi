'use client';

import { useRef, useState, type UIEvent } from 'react';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import { similarFor } from '@/data/dmx-ds/coreflow/pdp';

interface PDPSimilarProps {
  /** SP đang xem — lọc SP cùng ngành, giá ±30% */
  product: CoreProduct;
  /** Kho SP để lọc (vd `LISTING_TIVI`) — khối tự lấy tối đa 6 SP hợp lệ */
  pool: CoreProduct[];
  /** Tên ngành viết hoa đầu — tiêu đề "{Ngành} tương tự". Mặc định "Tivi" */
  cateLabel?: string;
  /** Bấm 1 SP — cha điều hướng `#/pdp/{id}` */
  onOpen?: (p: CoreProduct) => void;
}

/**
 * Khối "{Ngành} tương tự" cuối trang chi tiết (prototype `pdp-related`).
 * RULE QC 2026-11-16 (#17): chỉ SP CÙNG NGÀNH, giá trong ±30% giá SP đang xem, tối đa 6 — không có SP nào thì ẨN cả khối (trước: thiếu thì lấp SP bất kỳ cùng ngành).
 * Desktop lưới 6 cột. Mobile (QC 2026-11-11, thay lưới 2 cột QC 11-10): 1 HÀNG cuộn ngang, mỗi thẻ = (100% − 8px) / 2, snap từng thẻ,
 * mũi tên tròn 36 trái / phải (ẩn ở đầu / cuối dải, bấm cuộn 1 thẻ). Viết lại từ `pdp-related` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI).
 */
export function PDPSimilar({ product, pool, cateLabel = 'Tivi', onOpen }: PDPSimilarProps) {
  const list = similarFor(product, pool);
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ s: true, e: list.length <= 2 });
  if (!list.length) return null;

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const s = el.scrollLeft <= 2;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    if (s !== edge.s || end !== edge.e) setEdge({ s, e: end });
  };
  const step = (d: number) => {
    const el = rail.current;
    if (el) el.scrollBy({ left: (d * (el.clientWidth + 8)) / 2, behavior: 'smooth' });
  };
  const arrow = 'absolute top-24 z-2 flex size-9 cursor-pointer items-center justify-center rounded-full bg-bg-surface/72 text-text-primary shadow-cf-chevron backdrop-blur-sm';

  return (
    <section data-id="pdp-related" className="mx-auto mt-lg max-w-320 px-lg">
      <h2 className="mb-sm text-lg font-semibold">{cateLabel} tương tự</h2>
      {/* Desktop: lưới 6 cột */}
      <div className="hidden grid-cols-6 gap-md lg:grid">
        {list.map((r) => (
          <div key={r.id} className="min-w-0">
            <ProductCard product={r} /* section mặc định listing-grid như prototype (DMXProductCard không truyền section) → có hàng giao 6h + nút chữ "+ So sánh" */ onOpen={() => onOpen?.(r)} />
          </div>
        ))}
      </div>
      {/* Mobile: 1 hàng cuộn ngang + mũi tên (QC 2026-11-11) */}
      <div className="relative lg:hidden">
        <div
          ref={rail}
          data-id="pdp-related-rail"
          onScroll={onScroll}
          className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%_-_var(--spacing-sm))/2)] grid-flow-col gap-sm overflow-x-auto"
        >
          {list.map((r) => (
            <div key={r.id} className="min-w-0 snap-start">
              <ProductCard product={r} /* section mặc định listing-grid như prototype (DMXProductCard không truyền section) → có hàng giao 6h + nút chữ "+ So sánh" */ onOpen={() => onOpen?.(r)} />
            </div>
          ))}
        </div>
        {!edge.s && (
          <button type="button" data-id="pdp-related-prev" aria-label="Sản phẩm trước" onClick={() => step(-1)} className={`${arrow} -left-1`}>
            <IconChevronLeftLineMedium className="size-5" />
          </button>
        )}
        {!edge.e && list.length > 2 && (
          <button type="button" data-id="pdp-related-next" aria-label="Sản phẩm tiếp" onClick={() => step(1)} className={`${arrow} -right-1`}>
            <IconChevronRightLineMedium className="size-5" />
          </button>
        )}
      </div>
    </section>
  );
}
