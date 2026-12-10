'use client';

import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type SegmentedOption = { value: string; label?: ReactNode; icon?: IconGlyph; disabled?: boolean };

export type SegmentedProps = {
  options: SegmentedOption[];
  value: string;
  onChange: (value: string) => void;
  /** primary: item chọn nền đặc (Segmented-Item-Primary) · secondary: item chọn nền trắng nổi (Segmented-Item-Secondary) */
  level?: 'primary' | 'secondary';
  size?: 'md' | 'sm';
  block?: boolean;
  className?: string;
  dataId?: string;
  'aria-label'?: string;
};

/* Nguồn: Segmented — container Neutral/Subtle, pad 4, radius 16 (md) / full (sm); item radius 12 (md) / full (sm) */
const SIZE = {
  md: { wrap: 'p-1 rounded-[var(--segmented-container-corner-radius-medium)]', item: 'h-(--segmented-md-h) px-(--segmented-md-px) gap-(--segmented-md-gap) rounded-[var(--segmented-item-corner-radius-medium)] text-button-m', icon: 20 },
  sm: { wrap: 'p-1 rounded-full', item: 'h-(--segmented-sm-h) px-(--segmented-sm-px) gap-(--segmented-sm-gap) rounded-full text-button-xs', icon: 16 },
};

/**
 * Segmented — chọn 1 trong nhiều view. Animation: thumb trượt theo item chọn (450ms ease-smooth),
 * chữ đổi màu 200ms, nhấn co 0.95.
 */
export function Segmented({ options, value, onChange, level = 'secondary', size = 'md', block, className, dataId, ...aria }: SegmentedProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const s = SIZE[size];

  useLayoutEffect(() => {
    const measure = () => {
      const el = listRef.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(value)}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    return () => ro.disconnect();
  }, [value, options.length]);

  return (
    <div
      role="tablist"
      aria-label={aria['aria-label']}
      data-id={dataId}
      ref={listRef}
      className={cn('relative inline-flex items-center bg-bg-neutral-subtle', s.wrap, block && 'flex w-full', className)}
    >
      {thumb && (
        <span
          aria-hidden
          className={cn(
            'absolute top-1 bottom-1 transition-[transform,width] duration-(--motion-slow) ease-smooth',
            size === 'md' ? 'rounded-[var(--segmented-item-corner-radius-medium)]' : 'rounded-full',
            level === 'primary'
              ? 'bg-(--c-segmented-item-primary-bg-selected)'
              : 'bg-(--c-segmented-item-secondary-bg-selected) shadow-bottom-1 ring-[0.5px] ring-border-neutral-pale',
          )}
          style={{ width: thumb.w, transform: `translateX(${thumb.x - 4}px)`, left: 4 }}
        />
      )}
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="tab"
            aria-selected={active}
            disabled={o.disabled}
            data-value={o.value}
            onClick={() => onChange(o.value)}
            className={cn(
              'pressable relative z-10 inline-flex items-center justify-center whitespace-nowrap font-semibold',
              s.item,
              block && 'flex-1',
              active
                ? level === 'primary'
                  ? 'text-(--c-segmented-item-primary-fg-selected)'
                  : 'text-(--c-segmented-item-secondary-fg-selected)'
                : 'text-content-neutral-light hover:bg-bg-neutral-flat-hover hover:text-content-neutral-base',
              'disabled:text-content-disabled disabled:hover:bg-transparent',
            )}
          >
            {o.icon && <Icon glyph={o.icon} size={s.icon} />}
            {o.label != null && <span className="px-1">{o.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
