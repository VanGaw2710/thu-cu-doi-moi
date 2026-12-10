'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type BottomNavItem = {
  value: string;
  label: string;
  icon: IconGlyph;
  /** Icon khi được chọn (thường bản -solid) */
  activeIcon?: IconGlyph;
  /** Chấm thông báo đỏ */
  dot?: boolean;
};

export type BottomNavigationProps = {
  items: BottomNavItem[];
  value: string;
  onChange: (value: string) => void;
  /** default: thanh full width · floating: viên thuốc nổi · floating-glass: viên thuốc kính mờ */
  variant?: 'default' | 'floating' | 'floating-glass';
  /** Màu item chọn: neutral (đen) · accent (thương hiệu) */
  theme?: 'neutral' | 'accent';
  /** Floating: nền item chọn surface (trắng nổi) hoặc solid (đặc) */
  selectedStyle?: 'surface' | 'solid';
  /** Hiện nhãn dưới icon */
  showLabel?: boolean;
  /** Nút tròn hành động bên phải (chỉ floating) */
  cta?: { icon: IconGlyph; label: string; onClick?: () => void };
  className?: string;
  dataId?: string;
};

/* Nguồn: Bottom-Navigations (Mobile) — Default (nền Surface, cao 56 + home indicator) · Floating (pill 64, nền Surface/Glass, shadow Container + blur) */
const PILL = {
  surface: { neutral: 'bg-bg-surface shadow-bottom-1', accent: 'bg-bg-surface shadow-bottom-1' },
  solid: { neutral: 'bg-bg-active-neutral-solid shadow-bottom-1', accent: 'bg-bg-active-accent-solid shadow-bottom-1' },
};
const ACTIVE_TEXT = {
  surface: { neutral: 'text-content-neutral-strongest', accent: 'text-content-accent-base' },
  solid: { neutral: 'text-content-inverse-strongest', accent: 'text-content-on-accent' },
};

/**
 * Bottom Navigation (mobile) — điều hướng gốc 3–5 mục. Animation: pill/vạch active trượt theo item (450ms ease-smooth) ·
 * icon chọn `animate-pop` · nhấn co 0.95 · chấm thông báo có sóng `animate-ping`.
 */
export function BottomNavigation({ items, value, onChange, variant = 'default', theme = 'neutral', selectedStyle = 'surface', showLabel = variant === 'default', cta, className, dataId = 'bottom-nav' }: BottomNavigationProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const floating = variant !== 'default';

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(value)}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [value, items.length]);

  const activeText = floating ? ACTIVE_TEXT[selectedStyle][theme] : theme === 'accent' ? 'text-content-accent-base' : 'text-content-neutral-strongest';

  const list = (
    <div ref={listRef} role="tablist" aria-label="Điều hướng chính" className={cn('relative flex flex-1 items-stretch', floating && 'p-1')}>
      {thumb &&
        (floating ? (
          <span aria-hidden className={cn('absolute top-1 bottom-1 left-0 rounded-full transition-[transform,width] duration-(--motion-slow) ease-smooth', PILL[selectedStyle][theme])} style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }} />
        ) : (
          <span aria-hidden className={cn('absolute top-0 left-0 flex justify-center transition-transform duration-(--motion-slow) ease-smooth')} style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }}>
            <span className={cn('h-0.5 w-8 rounded-full', theme === 'accent' ? 'bg-bg-accent-solid' : 'bg-bg-neutral-solid')} />
          </span>
        ))}
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={active}
            aria-label={it.label}
            data-value={it.value}
            data-id={`${dataId}-${it.value}`}
            onClick={() => onChange(it.value)}
            className={cn(
              'pressable relative z-10 flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full',
              floating ? 'h-14' : 'h-14 py-1',
              active ? activeText : 'text-content-neutral-light hover:text-content-neutral-base',
            )}
          >
            <span className="relative inline-flex">
              <Icon key={String(active)} glyph={active && it.activeIcon ? it.activeIcon : it.icon} size={24} className={active ? 'animate-pop' : undefined} />
              {it.dot && (
                <span className="absolute -top-0.5 -right-0.5 flex size-2">
                  <span className="absolute inset-0 animate-ping rounded-full bg-bg-negative-solid" />
                  <span className="relative size-2 rounded-full bg-bg-negative-solid ring-2 ring-border-inverse" />
                </span>
              )}
            </span>
            {showLabel && <span className={cn('text-caption', active ? 'font-semibold' : 'font-medium')}>{it.label}</span>}
          </button>
        );
      })}
    </div>
  );

  if (!floating)
    return (
      <nav data-id={dataId} className={cn('w-full bg-bg-surface pb-7 shadow-top-1', className)}>
        {list}
      </nav>
    );

  const shell = variant === 'floating-glass' ? 'glass bg-bg-surface-glass' : 'bg-bg-surface-glass';
  return (
    <nav data-id={dataId} className={cn('flex w-full items-center gap-3 px-4 pb-7', className)}>
      <div className={cn('flex flex-1 rounded-full border-[0.5px] border-border-neutral-pale shadow-container', shell)}>{list}</div>
      {cta && (
        <button
          type="button"
          aria-label={cta.label}
          onClick={cta.onClick}
          data-id={`${dataId}-cta`}
          className={cn('pressable group/cta inline-flex size-16 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border-neutral-pale p-1 shadow-container', shell)}
        >
          <span className="inline-flex size-14 items-center justify-center rounded-full bg-(--c-button-primary-bg) text-(--c-button-primary-fg) transition-transform duration-(--motion-base) ease-smooth group-hover/cta:rotate-90">
            <Icon glyph={cta.icon} size={24} />
          </span>
        </button>
      )}
    </nav>
  );
}
