'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';

/** 3 banner 3:1 — prototype dùng chung dải hero trang ngành (chưa có banner riêng PDP). Ảnh DỰNG chiến dịch, `public/coreflow/listing/` */
const SLIDES = ['/coreflow/listing/hero-giao-tan-nha.png', '/coreflow/listing/hero-explore-tivi.png', '/coreflow/listing/hero-small-2.webp'];

interface BuyboxBannerProps {
  /** Ảnh banner (tỉ lệ 3:1) — mặc định 3 banner chiến dịch DỰNG như prototype */
  slides?: string[];
  /** Tự chuyển (ms). 0 = tắt — docs biến thể tĩnh */
  interval?: number;
}

/**
 * Banner ưu đãi trong cột mua PDP — dải trượt 3:1 bo 20, nằm trên khối "Mua kèm" (prototype `pdp-buybox-banner`, `dmx/DMXPDPBuybox.dc.html` QC 2026-11-09).
 * Tự chuyển 4s · vuốt (mobile) / kéo chuột (desktop) · chấm vị trí (đang ở: dài 16 trắng · còn lại 6 trắng mờ).
 * Rê chuột dừng tự chuyển · chạm / kéo thì nghỉ 6s · giảm chuyển động → không tự chuyển. Chỉ trình bày, không bấm.
 */
export function BuyboxBanner({ slides = SLIDES, interval = 4000 }: BuyboxBannerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [i, setI] = useState(0);
  const hold = useRef(false);
  const rest = useRef(0);
  const drag = useRef<{ x: number; left: number } | null>(null);

  const go = useCallback((n: number) => {
    const el = ref.current;
    if (el) el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!interval || slides.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => {
      if (hold.current || Date.now() < rest.current) return;
      const el = ref.current;
      if (!el) return;
      go((Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length);
    }, interval);
    return () => clearInterval(t);
  }, [interval, slides.length, go]);

  const pause = () => (rest.current = Date.now() + 6000);
  const onDown = (e: ReactMouseEvent) => {
    const el = ref.current;
    if (!el || e.button > 0) return;
    pause();
    drag.current = { x: e.clientX, left: el.scrollLeft };
    el.style.scrollSnapType = 'none';
    const move = (ev: MouseEvent) => drag.current && (el.scrollLeft = drag.current.left - (ev.clientX - drag.current.x));
    const up = () => {
      el.style.scrollSnapType = '';
      go(Math.round(el.scrollLeft / el.clientWidth));
      drag.current = null;
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };

  return (
    <div data-id="pdp-buybox-banner" role="region" aria-roledescription="carousel" aria-label="Banner ưu đãi" className="relative aspect-3/1 overflow-hidden rounded-cf-section bg-action">
      <div
        ref={ref}
        data-id="pdp-buybox-banner-track"
        onScroll={(e) => setI(Math.round(e.currentTarget.scrollLeft / Math.max(1, e.currentTarget.clientWidth)))}
        onMouseEnter={() => (hold.current = true)}
        onMouseLeave={() => (hold.current = false)}
        onTouchStart={pause}
        onMouseDown={onDown}
        className="no-scrollbar flex size-full cursor-grab snap-x snap-mandatory overflow-x-auto select-none"
      >
        {slides.map((src, n) => (
          <img key={src} data-id={`pdp-buybox-banner-slide-${n + 1}`} src={src} alt="" aria-hidden loading="lazy" draggable={false} className="block size-full flex-none snap-start object-cover" />
        ))}
      </div>
      <div data-id="pdp-buybox-banner-dots" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center gap-1">
        {slides.map((src, n) => (
          <span key={src} className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${n === i ? 'w-4 bg-bg-surface' : 'w-1.5 bg-bg-surface/60'}`} />
        ))}
      </div>
    </div>
  );
}
