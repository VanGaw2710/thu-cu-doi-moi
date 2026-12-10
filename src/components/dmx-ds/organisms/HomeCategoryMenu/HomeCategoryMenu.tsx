'use client';

import { useEffect, useRef, useState } from 'react';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { LiveStream } from '@/components/dmx-ds/molecules/LiveStream/LiveStream';
import { HOME_CATEGORIES, HOME_LIVE, type HomeCategory } from '@/data/dmx-ds/coreflow/home';

interface HomeCategoryMenuProps {
  /** Bấm ngành lõi (Tivi · Máy lạnh · Tủ lạnh · Máy giặt) → vào thẳng trang ngành (QC 2026-10-14 đợt 3) */
  onOpen?: (slug: string) => void;
  /** Bấm ô livestream */
  onLive?: () => void;
  /** Tắt livestream → ô giữ chỗ "Livestream chưa có phiên" */
  noLive?: boolean;
  /** Ô cuối lưới "Xem tất cả danh mục" → trang Danh mục (`#/danh-muc`) */
  onViewAll?: () => void;
}

/** 1 ô ngành: ảnh căn đáy, phóng theo kích thước thật (tủ lạnh = chuẩn) · tên 2 dòng. Ngành ngoài 4 ngành lõi hiện như thường nhưng không bấm được */
function Tile({ c, onOpen, mobile }: { c: HomeCategory; onOpen?: (slug: string) => void; mobile?: boolean }) {
  return (
    <button
      type="button"
      data-id="home-category-item"
      aria-disabled={!c.live}
      onClick={() => c.live && onOpen?.(c.slug)}
      className={`flex flex-col items-center justify-center gap-1.5 rounded-lg text-text-primary hover:bg-bg-subtle ${c.live ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <div className={`flex w-full items-center justify-center overflow-hidden rounded-lg ${mobile ? 'aspect-4/3' : 'min-h-18 flex-1 basis-0'}`}>
        {/* Hệ số phóng theo kích thước thật — giá trị động theo ảnh */}
        <img
          src={c.img}
          alt={c.label}
          className={`block size-full object-contain ${c.hang ? 'origin-[center_30%] object-[center_30%]' : 'origin-bottom object-bottom'}`}
          style={{ transform: `scale(${c.scale})` }}
        />
      </div>
      <span className={`line-clamp-2 text-center ${mobile ? 'text-cf-promo' : 'text-xs'}`}>{c.label}</span>
    </button>
  );
}

/** Ô cuối lưới "Xem tất cả danh mục" (QC 2026-11-10, họp SEO 10/11 — trước: nút cạnh tiêu đề): vòng 48 nền xanh nhạt + chevron xanh, chữ xanh 500 */
function AllTile({ onClick, mobile }: { onClick?: () => void; mobile?: boolean }) {
  return (
    <button type="button" data-id="home-category-all" onClick={onClick} className="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg hover:bg-bg-subtle">
      <div className={`flex w-full items-center justify-center ${mobile ? 'aspect-4/3' : 'min-h-18 flex-1 basis-0'}`}>
        <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-brand-subtle text-link">
          <IconChevronRightLineMedium className="size-6" />
        </span>
      </div>
      <span className={`line-clamp-2 text-center font-medium text-link ${mobile ? 'text-cf-promo' : 'text-xs'}`}>Xem tất cả danh mục</span>
    </button>
  );
}

/**
 * Khối "Livestream | Danh mục" trang chủ. Ô cuối lưới (cả 2 cỡ) = "Xem tất cả danh mục" → `#/danh-muc` (QC 2026-11-10). Desktop: cột Livestream 1/6 bề ngang (`LiveStream variant="tile"` — tách riêng 2026-10-29, cùng phiên với thẻ nổi overlay) + Danh mục 2 hàng × 8 cột cuộn ngang, chevron 2 bên mờ ở đầu / cuối.
 * Mobile: chỉ Danh mục 2 hàng × 4 cột cuộn ngang + thanh chỉ báo nhỏ hiện khi đang cuộn. Livestream DỰNG (ngành Tivi, video demo).
 * Viết lại từ `home-category-menu` + `home-live` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeCategoryMenu({ onOpen, onLive, noLive = false, onViewAll }: HomeCategoryMenuProps) {
  const rail = useRef<HTMLDivElement>(null);
  const mrail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const [m, setM] = useState({ p: 0, r: 1, on: false });
  const hideT = useRef<ReturnType<typeof setTimeout> | null>(null);

  const sync = () => {
    const el = rail.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 0, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  };
  const msync = (scrolling: boolean) => {
    const el = mrail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setM({ p: max > 0 ? el.scrollLeft / max : 0, r: el.scrollWidth ? el.clientWidth / el.scrollWidth : 1, on: scrolling });
    if (scrolling) {
      if (hideT.current) clearTimeout(hideT.current);
      hideT.current = setTimeout(() => setM((x) => ({ ...x, on: false })), 900);
    }
  };
  useEffect(() => {
    sync();
    msync(false);
  }, []);
  const move = (d: number) => rail.current?.scrollBy({ left: d * (rail.current.clientWidth + 8), behavior: 'smooth' });
  const chev = 'absolute top-1/2 z-2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-surface text-text-primary shadow-cf-chevron transition-opacity hover:bg-bg-subtle disabled:pointer-events-none';
  const thumbW = Math.max(12, Math.round(48 * m.r));

  return (
    <section data-id="home-category-menu" aria-labelledby="home-cate-title" className="text-text-primary">
      {/* Desktop */}
      <div className="hidden grid-cols-[calc((100%_-_40px)/6)_minmax(0,1fr)] items-stretch gap-sm lg:grid">
        <div className="flex min-w-0 flex-col">
          <h2 className="mb-sm text-lg leading-6 font-semibold uppercase">Livestream</h2>
          <LiveStream variant="tile" live={noLive ? null : HOME_LIVE} onOpen={onLive} />
        </div>
        <div className="flex min-w-0 flex-col">
          <h2 id="home-cate-title" className="mb-sm text-lg leading-6 font-semibold uppercase">
            Danh mục
          </h2>
          <div className="relative min-w-0 flex-1">
            <button type="button" data-id="home-cate-prev" aria-label="Danh mục trước" disabled={edge.start} onClick={() => move(-1)} className={`${chev} -left-lg ${edge.start ? 'opacity-0' : ''}`}>
              <IconChevronLeftLineMedium className="size-5" />
            </button>
            <button type="button" data-id="home-cate-next" aria-label="Danh mục tiếp" disabled={edge.end} onClick={() => move(1)} className={`${chev} -right-lg ${edge.end ? 'opacity-0' : ''}`}>
              <IconChevronRightLineMedium className="size-5" />
            </button>
            <div ref={rail} onScroll={sync} className="no-scrollbar grid h-full snap-x snap-mandatory auto-cols-[calc((100%_-_56px)/8)] grid-flow-col grid-rows-2 gap-sm overflow-x-auto scroll-smooth">
              {HOME_CATEGORIES.map((c) => (
                <Tile key={c.slug + c.label} c={c} onOpen={onOpen} />
              ))}
              <AllTile onClick={onViewAll} />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile */}
      <div className="lg:hidden">
        <h2 className="mb-sm text-lg leading-6 font-semibold uppercase">Danh mục</h2>
        <div className="relative">
          <div ref={mrail} onScroll={() => msync(true)} className="no-scrollbar grid snap-x snap-proximity auto-cols-[calc((100%_-_24px)/4)] grid-flow-col grid-rows-2 gap-sm overflow-x-auto pb-2.5">
            {HOME_CATEGORIES.map((c) => (
              <Tile key={c.slug + c.label} c={c} onOpen={onOpen} mobile />
            ))}
            <AllTile onClick={onViewAll} mobile />
          </div>
          {/* Thanh chỉ báo cuộn — hiện khi đang cuộn, ẩn sau 0,9s */}
          <div
            data-id="home-category-scroll-indicator"
            aria-hidden
            className={`pointer-events-none absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 overflow-hidden rounded-full bg-bg-inverse/8 transition-opacity duration-200 ${m.on && m.r < 0.99 ? 'opacity-100' : 'opacity-0'}`}
          >
            {/* Bề ngang + vị trí thanh theo tỉ lệ cuộn — giá trị động */}
            <div className="h-full rounded-full bg-bg-inverse/40" style={{ width: thumbW, transform: `translateX(${Math.round((48 - thumbW) * m.p)}px)` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
