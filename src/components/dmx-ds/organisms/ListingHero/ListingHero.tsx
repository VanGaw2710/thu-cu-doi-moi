'use client';

import { useEffect, useRef, useState } from 'react';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';

// QC 2026-11-16 (#4): banner 3 (ảnh 1240×402 ≈ 3,08:1) đổi contain → cover như 2 banner kia — contain hở viền xanh trong khung 3:1
const BANNERS = [
  { id: 'listing-hero-banner', label: 'Giao tận nhà, trao tận tâm', src: '/coreflow/listing/hero-giao-tan-nha.png' },
  { id: 'listing-hero-small-1', label: 'Khám phá Tivi tại Điện máy XANH', src: '/coreflow/listing/hero-explore-tivi.png' },
  { id: 'listing-hero-small-2', label: 'Sắm vui, sống tiện nghi cùng Điện Máy XANH — Giảm giá đến 50%', src: '/coreflow/listing/hero-small-2.webp' },
];

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Banner đầu trang ngành — dải trượt 3 banner tỉ lệ 3:1 (đúng ảnh gốc 2172×724, đặt khác là cắt / méo).
 * · Desktop (QC 2026-11-06): 2 cột bằng nhau, mỗi cột 1 banner bo 24, trượt 1 lượt 2 banner (trước: lưới 2/3 + 1/3 đứng yên) → 2 trang.
 *   QC 2026-11-09: 2 chevron tròn 40 trái / phải (như dải Flash Sale trang chủ), BỎ chấm chỉ vị trí.
 * · Mobile (QC 2026-10-19): 1 banner / khung bo 12, vuốt ngang, 3 chấm chỉ vị trí (chấm đang ở rộng 16).
 * Tự chuyển 4s, chạm / bấm thì nghỉ 6s; tab ẩn / giảm chuyển động thì đứng. Chỉ trình bày, không bấm. Dùng lại ảnh banner trang chủ (chưa có banner theo ngành).
 * Ngành ICT không render khối này (2026-11-05 — ListingTemplate `cateGroup`). Viết lại từ `listing-hero-wrap` trong `dmx/DMXListing.dc.html` (đồng bộ 2026-11-16).
 */
export function ListingHero() {
  const rail = useRef<HTMLElement>(null);
  const held = useRef(0);
  const [idx, setIdx] = useState(0);
  const [pages, setPages] = useState(3);

  /** Số trang = 3 banner − số banner thấy cùng lúc + 1 → desktop 2 · mobile 3 (đo, không đọc bề ngang cửa sổ — khung Xem thử docs giả lập thiết bị) */
  const pageCount = () => {
    const el = rail.current;
    const first = el?.firstElementChild as HTMLElement | null;
    if (!el || !first) return 3;
    const visible = Math.max(1, Math.round((el.clientWidth + 8) / (first.offsetWidth + 8)));
    return Math.max(1, BANNERS.length - visible + 1);
  };
  /** Trang hiện tại tính theo TỈ LỆ cuộn — dùng chung 2 chế độ */
  const cur = () => {
    const el = rail.current;
    const n = pageCount();
    if (!el || n < 2) return 0;
    const max = el.scrollWidth - el.clientWidth;
    return max > 0 ? Math.round((el.scrollLeft / max) * (n - 1)) : 0;
  };
  const go = (d: number, smooth = !reduceMotion()) => {
    const el = rail.current;
    const n = pageCount();
    if (!el || n < 2) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (((cur() + d + n) % n) / (n - 1)) * max, behavior: smooth ? 'smooth' : 'auto' });
  };
  const sync = () => {
    setPages(pageCount());
    setIdx(cur());
  };

  useEffect(() => {
    sync();
    const ro = new ResizeObserver(sync);
    if (rail.current) ro.observe(rail.current);
    const t = setInterval(() => {
      const el = rail.current;
      if (!el || el.scrollWidth <= el.clientWidth + 4 || Date.now() - held.current < 6000 || document.hidden || reduceMotion()) return;
      go(1, true);
    }, 4000);
    return () => {
      clearInterval(t);
      ro.disconnect();
    };
  }, []);

  const hold = () => (held.current = Date.now());
  const chev = 'absolute top-1/2 z-2 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-surface text-text-primary shadow-cf-chevron hover:text-link lg:flex';

  return (
    <div data-id="listing-hero-wrap" className="relative">
      <section
        ref={rail}
        data-id="listing-hero"
        onScroll={sync}
        onTouchStart={hold}
        onPointerDown={hold}
        className="no-scrollbar grid snap-x snap-mandatory auto-cols-[100%] grid-flow-col gap-sm overflow-x-auto lg:auto-cols-[calc((100%_-_8px)/2)]"
      >
        {BANNERS.map((b, i) => (
          <div
            key={b.id}
            data-id={b.id}
            role="img"
            aria-label={b.label}
            className={`block aspect-3/1 w-full snap-start overflow-hidden rounded-lg bg-action lg:rounded-dialog`}
          >
            <img src={b.src} alt="" aria-hidden loading={i ? 'lazy' : undefined} className="block size-full object-cover" />
          </div>
        ))}
      </section>
      <button
        type="button"
        data-id="listing-hero-prev"
        aria-label="Banner trước"
        onClick={() => {
          hold();
          go(-1);
        }}
        className={`${chev} left-md`}
      >
        <IconChevronLeftLineMedium className="size-5" />
      </button>
      <button
        type="button"
        data-id="listing-hero-next"
        aria-label="Banner tiếp"
        onClick={() => {
          hold();
          go(1);
        }}
        className={`${chev} right-md`}
      >
        <IconChevronRightLineMedium className="size-5" />
      </button>
      {/* QC 2026-11-06: số chấm = số trang · QC 2026-11-09: chỉ còn ở mobile */}
      <div data-id="listing-hero-dots" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-sm flex justify-center gap-xs lg:hidden">
        {Array.from({ length: pages }, (_, i) => (
          <span key={i} className={`block h-1.5 rounded-full transition-[width] duration-200 ${i === idx ? 'w-4 bg-bg-surface' : 'w-1.5 bg-cf-hero-dot'}`} />
        ))}
      </div>
    </div>
  );
}
