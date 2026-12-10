'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** 1 tab = 1 khối trên trang (selector CSS của khối đích) */
export interface PDPTab {
  key: string;
  label: string;
  /** Selector khối đích, vd `[data-id="pdp-specs"]` */
  target: string;
}

/** 4 tab mặc định theo prototype (QC 2026-11-05, Mobile 375) */
export const PDP_TABS: PDPTab[] = [
  { key: 'gallery', label: 'Hình ảnh', target: '[data-id="pdp-gallery"]' },
  { key: 'price', label: 'Giá/khuyến mãi', target: '[data-id="pdp-price"]' },
  { key: 'specs', label: 'Thông số kỹ thuật', target: '[data-id="pdp-specs"]' },
  { key: 'reviews', label: 'Đánh giá', target: '#pdp-reviews' },
];

interface PDPTabBarProps {
  tabs?: PDPTab[];
  /** Tab sáng sẵn (biến thể tĩnh ở docs) — bỏ trống = theo khối đang xem */
  defaultTab?: string;
}

/** Vùng cuộn gần nhất (trang thật = cửa sổ · khung xem thử docs = div overflow-y) */
function scrollParent(el: HTMLElement | null): HTMLElement | null {
  for (let n = el?.parentElement ?? null; n; n = n.parentElement) {
    const oy = getComputedStyle(n).overflowY;
    if ((oy === 'auto' || oy === 'scroll') && n.scrollHeight > n.clientHeight) return n;
  }
  return null;
}

/**
 * Tabbar dính đầu PDP mobile (QC 2026-11-05 — prototype `pdp-tabbar`, DMXPDP.dc.html): Hình ảnh · Giá/khuyến mãi · Thông số kỹ thuật · Đánh giá.
 * Bấm tab → cuộn mượt tới khối, chừa cao tabbar + 8px · cuộn trang → tab tự sáng theo khối đang nằm dưới tabbar (khoá 700ms sau khi bấm để không nhảy giữa chừng).
 * Tab đang chọn chữ xanh link đậm + gạch chân 2px `selected`. Chỉ mobile — desktop 2 cột không cần (trang tự ẩn bằng `lg:hidden`).
 */
export function PDPTabBar({ tabs = PDP_TABS, defaultTab }: PDPTabBarProps) {
  const ref = useRef<HTMLElement>(null);
  const lock = useRef(0);
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.key);

  const spy = useCallback(() => {
    const bar = ref.current;
    if (!bar || Date.now() < lock.current) return;
    const line = bar.getBoundingClientRect().bottom + 16;
    let cur = tabs[0]?.key;
    for (const t of tabs) {
      const el = document.querySelector(t.target);
      if (el && el.getBoundingClientRect().top <= line) cur = t.key;
    }
    setActive(cur);
  }, [tabs]);

  useEffect(() => {
    if (defaultTab) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        spy();
      });
    };
    document.addEventListener('scroll', onScroll, true);
    return () => {
      document.removeEventListener('scroll', onScroll, true);
      cancelAnimationFrame(raf);
    };
  }, [spy, defaultTab]);

  const go = (t: PDPTab) => {
    const el = document.querySelector(t.target);
    const bar = ref.current;
    setActive(t.key);
    if (!el || !bar) return;
    lock.current = Date.now() + 700;
    const sc = scrollParent(bar);
    const top = el.getBoundingClientRect().top - (sc ? sc.getBoundingClientRect().top : 0) - bar.offsetHeight - 8;
    (sc ?? window).scrollBy({ top, behavior: 'smooth' });
  };

  return (
    <nav ref={ref} data-id="pdp-tabbar" aria-label="Mục trong trang" className="no-scrollbar flex h-11 gap-5 overflow-x-auto bg-bg-surface px-lg shadow-[inset_0_-1px_0_var(--color-border-light)]">
      {tabs.map((t) => {
        const on = t.key === active;
        return (
          <button
            key={t.key}
            type="button"
            data-id={`pdp-tabbar-${t.key}`}
            aria-current={on ? 'true' : undefined}
            onClick={() => go(t)}
            className={`h-11 flex-none cursor-pointer border-b-2 text-sm whitespace-nowrap ${on ? 'border-selected font-semibold text-link' : 'border-transparent font-medium text-cf-ink-2'}`}
          >
            {t.label}
          </button>
        );
      })}
    </nav>
  );
}
