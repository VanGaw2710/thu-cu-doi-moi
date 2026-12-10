'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

export type DividerColor = 'default' | 'medium' | 'high';

/* Nguồn: Divider — 1px: Default = Border/Neutral/Pale · Medium = Border/Neutral/Subtle · High = Border/Neutral/Solid */
const COLOR: Record<DividerColor, string> = {
  default: 'bg-border-neutral-pale',
  medium: 'bg-border-neutral-subtle',
  high: 'bg-border-neutral-solid',
};

export type DividerProps = {
  color?: DividerColor;
  orientation?: 'horizontal' | 'vertical';
  /** Nhãn giữa đường kẻ (vd "hoặc") */
  label?: ReactNode;
  className?: string;
  dataId?: string;
};

/**
 * Divider — đường phân tách. Animation: khi cuộn vào viewport, đường kẻ "vẽ" ra từ giữa
 * (scaleX/scaleY 0 → 1, 600ms ease-smooth), nhãn fade-in.
 */
export function Divider({ color = 'default', orientation = 'horizontal', label, className, dataId }: DividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const line = (extra?: string) => (
    <span
      aria-hidden
      className={cn(
        'block transition-transform duration-(--motion-slower) ease-smooth',
        COLOR[color],
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        orientation === 'horizontal' ? (seen ? 'scale-x-100' : 'scale-x-0') : seen ? 'scale-y-100' : 'scale-y-0',
        extra,
      )}
    />
  );

  if (orientation === 'vertical')
    return (
      <div ref={ref} role="separator" aria-orientation="vertical" data-id={dataId} className={cn('flex self-stretch', className)}>
        {line()}
      </div>
    );

  return (
    <div ref={ref} role="separator" data-id={dataId} className={cn('flex w-full items-center gap-3', className)}>
      {label ? (
        <>
          {line('origin-right')}
          <span className={cn('shrink-0 text-body-small text-content-neutral-light transition-opacity duration-(--motion-slow)', seen ? 'opacity-100' : 'opacity-0')}>{label}</span>
          {line('origin-left')}
        </>
      ) : (
        line()
      )}
    </div>
  );
}
