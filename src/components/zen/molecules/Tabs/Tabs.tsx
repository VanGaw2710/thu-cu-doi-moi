'use client';

import { useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type TabItem = { value: string; label?: ReactNode; icon?: IconGlyph; badge?: ReactNode; disabled?: boolean };

export type TabsProps = {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  /** indicator: gạch chân 2px trượt · subtle: nền pill trượt (Tab/Background/Selected) */
  variant?: 'indicator' | 'subtle';
  size?: 'md' | 'sm';
  className?: string;
  dataId?: string;
  'aria-label'?: string;
};

/* Nguồn: Tab › Tab-Bar + Primitives/Tab-Item — md cao 40 / sm 32 (Compact), item radius 12, gạch Tab/Border/Selected 2px */
const SIZE = {
  md: { item: 'h-(--tab-item-md-h-height) min-w-(--tab-item-md-h-min-width)', text: 'text-body-base', icon: 20 },
  sm: { item: 'h-(--tab-item-sm-h-height) min-w-(--tab-item-sm-h-min-width)', text: 'text-body-small', icon: 16 },
};

/**
 * Tabs — chuyển giữa các nhóm nội dung cùng cấp. Animation: indicator / nền pill trượt theo tab chọn
 * (450ms ease-smooth) · chữ đổi màu 200ms · bàn phím ← → Home End.
 * Nội dung panel: render `<div key={value} className="animate-fade-in">` để có hiệu ứng chuyển.
 */
export function Tabs({ items, value, onChange, variant = 'indicator', size = 'md', className, dataId = 'tabs', ...aria }: TabsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);
  const s = SIZE[size];

  useLayoutEffect(() => {
    const measure = () => {
      const el = ref.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(value)}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (ref.current) ro.observe(ref.current);
    return () => ro.disconnect();
  }, [value, items.length]);

  const onKey = (e: KeyboardEvent) => {
    const enabled = items.filter((i) => !i.disabled);
    const i = enabled.findIndex((x) => x.value === value);
    let next = -1;
    if (e.key === 'ArrowRight') next = (i + 1) % enabled.length;
    if (e.key === 'ArrowLeft') next = (i - 1 + enabled.length) % enabled.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = enabled.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(enabled[next].value);
    ref.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(enabled[next].value)}"]`)?.focus();
  };

  return (
    <div
      ref={ref}
      role="tablist"
      aria-label={aria['aria-label']}
      data-id={dataId}
      onKeyDown={onKey}
      className={cn(
        'no-scrollbar relative flex max-w-full items-center overflow-x-auto',
        variant === 'indicator' ? 'gap-6 border-b border-border-neutral-pale' : 'gap-1',
        className,
      )}
    >
      {thumb &&
        (variant === 'indicator' ? (
          <span aria-hidden className="absolute bottom-0 left-0 h-0.5 rounded-full bg-(--c-tab-border-selected) transition-[transform,width] duration-(--motion-slow) ease-smooth" style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }} />
        ) : (
          <span aria-hidden className="absolute top-0 left-0 rounded-base bg-(--c-tab-bg-selected) transition-[transform,width] duration-(--motion-slow) ease-smooth" style={{ width: thumb.w, height: '100%', transform: `translateX(${thumb.x}px)` }} />
        ))}
      {items.map((it) => {
        const active = it.value === value;
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            disabled={it.disabled}
            data-value={it.value}
            data-id={`${dataId}-${it.value}`}
            onClick={() => onChange(it.value)}
            className={cn(
              'group/tab relative z-10 inline-flex shrink-0 items-center justify-center gap-2 transition-colors duration-(--motion-fast) ease-standard',
              s.item,
              s.text,
              variant === 'subtle' && 'rounded-base px-3',
              active ? 'font-semibold text-(--c-tab-fg-selected)' : 'font-medium text-(--c-tab-fg) hover:text-(--c-tab-fg-hover)',
              'disabled:text-content-disabled disabled:hover:text-content-disabled',
            )}
          >
            {variant === 'indicator' && (
              <span aria-hidden className="absolute -inset-x-2 inset-y-1 -z-10 rounded-base transition-colors duration-(--motion-fast) group-hover/tab:bg-(--c-tab-bg-hover) group-disabled/tab:bg-transparent" />
            )}
            {variant === 'subtle' && !active && (
              <span aria-hidden className="absolute inset-0 -z-10 rounded-base transition-colors duration-(--motion-fast) group-hover/tab:bg-(--c-tab-bg-hover) group-disabled/tab:bg-transparent" />
            )}
            {it.icon && <Icon glyph={it.icon} size={s.icon} className="transition-transform duration-(--motion-base) ease-smooth group-active/tab:scale-90" />}
            {it.label != null && <span className="whitespace-nowrap">{it.label}</span>}
            {it.badge != null && (
              <span className={cn('inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-caption font-medium', active ? 'bg-bg-neutral-solid text-content-inverse-strongest' : 'bg-bg-neutral-subtle text-content-neutral-strongest')}>
                {it.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
