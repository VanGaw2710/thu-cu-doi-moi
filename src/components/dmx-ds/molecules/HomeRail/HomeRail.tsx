'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';

interface HomeRailProps {
  /** `data-id` dải cuộn — chevron sinh `${prevId}` / `${nextId}` */
  dataId: string;
  prevId: string;
  nextId: string;
  prevLabel?: string;
  nextLabel?: string;
  /** Class lưới của dải (cột, gap) — vd `auto-cols-[…] gap-sm` */
  railClassName: string;
  /** Chỉ hiện chevron từ desktop (mặc định) · `always` = cả mobile (Flash Sale, QC 2026-10-21 đợt 5) */
  chevrons?: 'desktop' | 'always';
  /** Mỗi lần bấm trượt: `page` = 0,9 bề ngang dải · `card` = 1 bề ngang + 8px (gian hàng hãng) */
  step?: 'page' | 'card';
  /** Lệch chevron ra ngoài mép (px theo token): `sm` 4px · `md` 12px */
  inset?: 'sm' | 'md';
  /** Nền chevron: `solid` trắng + viền 1px (mặc định) · `frost` trắng mờ 72% + blur, không viền (dải Gia dụng giá rẻ — QC 2026-11-11) */
  tone?: 'solid' | 'frost';
  /** Tự cuộn 1 thẻ mỗi N ms (chạm cuối về đầu) — dừng khi rê / focus / tab ẩn / giảm chuyển động; chạm tay nghỉ 6s */
  autoplayMs?: number;
  style?: React.CSSProperties;
  children: ReactNode;
  /** Nội dung chồng trong khung (vd vòng "Xem thêm" kéo quá cuối) */
  onScrollEnd?: (atEnd: boolean) => void;
  /** Ref ngoài tới dải cuộn (khối Theo mùa cần đo cuối dải) */
  railRef?: React.RefObject<HTMLDivElement | null>;
  railProps?: React.HTMLAttributes<HTMLDivElement>;
}

/**
 * Dải SP cuộn ngang trang chủ: bắt điểm theo thẻ · chevron trắng 40px trái / phải chồng lên dải, ẩn ở đầu / cuối dải (QC 2026-10-14 đợt 2) ·
 * tự cuộn tuỳ chọn (Flash Sale 3s — QC 2026-10-21 · Theo mùa 5s). Viết lại từ `railMove` / `flashStep` / `seaStep` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeRail({
  dataId,
  prevId,
  nextId,
  prevLabel = 'Sản phẩm trước',
  nextLabel = 'Sản phẩm tiếp',
  railClassName,
  chevrons = 'desktop',
  step = 'page',
  inset = 'md',
  tone = 'solid',
  autoplayMs,
  style,
  children,
  railRef,
  railProps,
}: HomeRailProps) {
  const own = useRef<HTMLDivElement>(null);
  const ref = railRef ?? own;
  const [edge, setEdge] = useState({ start: true, end: false });
  const hold = useRef(false);
  const touchedAt = useRef(0);

  const sync = () => {
    const el = ref.current;
    if (!el) return;
    const start = el.scrollLeft <= 2;
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
    setEdge((e) => (e.start === start && e.end === end ? e : { start, end }));
  };
  useEffect(() => {
    sync();
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  });
  useEffect(() => {
    if (!autoplayMs) return;
    const t = setInterval(() => {
      const el = ref.current;
      if (!el || hold.current || document.hidden || Date.now() - touchedAt.current < 6000 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (el.scrollWidth <= el.clientWidth + 4) return;
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0'), behavior: 'smooth' });
    }, autoplayMs);
    return () => clearInterval(t);
  }, [autoplayMs, ref]);

  const move = (d: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: d * (step === 'card' ? el.clientWidth + 8 : el.clientWidth * 0.9), behavior: reduce ? 'auto' : 'smooth' });
  };
  const btn = `absolute top-1/2 z-3 size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-text-primary hover:text-link ${tone === 'frost' ? 'bg-cf-frost shadow-cf-chevron-frost backdrop-blur-sm' : 'bg-bg-surface shadow-cf-chevron'} ${
    chevrons === 'always' ? 'flex' : 'hidden lg:flex'
  }`;
  const side = inset === 'sm' ? { l: '-left-xs', r: '-right-xs' } : { l: '-left-md', r: '-right-md' };

  return (
    <div className="relative">
      {!edge.start && (
        <button type="button" data-id={prevId} aria-label={prevLabel} onClick={() => move(-1)} className={`${btn} ${side.l}`}>
          <IconChevronLeftLineMedium className="size-5" />
        </button>
      )}
      {!edge.end && (
        <button type="button" data-id={nextId} aria-label={nextLabel} onClick={() => move(1)} className={`${btn} ${side.r}`}>
          <IconChevronRightLineMedium className="size-5" />
        </button>
      )}
      <div
        ref={ref}
        data-id={dataId}
        onScroll={sync}
        onMouseEnter={() => (hold.current = true)}
        onMouseLeave={() => (hold.current = false)}
        onFocus={() => (hold.current = true)}
        onBlur={() => (hold.current = false)}
        onTouchStart={() => (touchedAt.current = Date.now())}
        style={style}
        {...railProps}
        className={`no-scrollbar grid snap-x snap-mandatory grid-flow-col overflow-x-auto ${railClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
