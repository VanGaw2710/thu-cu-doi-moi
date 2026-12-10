'use client';

import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { cn } from '@/components/zen/lib/cn';

type Value = number | [number, number];

export type RangeSliderProps<V extends Value = Value> = {
  /** Số đơn → 1 nút kéo · cặp [min, max] → 2 nút kéo */
  value: V;
  onChange: (next: V) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
  /** VD (v) => `${v} km` · (v) => `${v.toLocaleString('vi-VN')}đ` */
  formatValue?: (v: number) => string;
  showTicks?: boolean;
  disabled?: boolean;
  className?: string;
  dataId?: string;
};

/**
 * Range Slider — DỰNG, đơn hoặc kép. Kéo chuột / chạm, bấm lên thanh để nhảy, bàn phím ← → ↑ ↓ PageUp PageDown Home End.
 * Animation: nút kéo hover/focus/kéo phóng 1.1 ease-smooth + nhãn giá trị nổi (scale + fade, mượt) ·
 * thanh đầy chạy mượt khi bấm/bàn phím (tắt transition khi đang kéo để bám tay).
 */
export function RangeSlider<V extends Value>({ value, onChange, min = 0, max = 100, step = 1, label, formatValue = (v) => String(v), showTicks, disabled, className, dataId = 'range-slider' }: RangeSliderProps<V>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const dual = Array.isArray(value);
  const vals: number[] = dual ? [...(value as [number, number])] : [value as number];
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const snap = (v: number) => Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));

  const emit = (i: number, raw: number) => {
    const v = snap(raw);
    if (!dual) return onChange(v as V);
    const next: [number, number] = [vals[0], vals[1]];
    next[i] = i === 0 ? Math.min(v, vals[1]) : Math.max(v, vals[0]);
    onChange(next as V);
  };
  const fromX = (clientX: number) => {
    const r = trackRef.current!.getBoundingClientRect();
    return min + ((clientX - r.left) / r.width) * (max - min);
  };

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    const v = fromX(e.clientX);
    const i = dual ? (Math.abs(v - vals[0]) <= Math.abs(v - vals[1]) ? 0 : 1) : 0;
    setDrag(i);
    e.currentTarget.setPointerCapture(e.pointerId);
    emit(i, v);
    (e.currentTarget.querySelectorAll('[role="slider"]')[i] as HTMLElement | undefined)?.focus();
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (drag !== null) emit(drag, fromX(e.clientX));
  };
  const onKey = (i: number) => (e: KeyboardEvent) => {
    const big = Math.max(step, (max - min) / 10);
    const map: Record<string, number> = { ArrowRight: vals[i] + step, ArrowUp: vals[i] + step, ArrowLeft: vals[i] - step, ArrowDown: vals[i] - step, PageUp: vals[i] + big, PageDown: vals[i] - big, Home: min, End: max };
    if (e.key in map) {
      e.preventDefault();
      emit(i, map[e.key]);
    }
  };

  const lo = dual ? pct(vals[0]) : 0;
  const hi = pct(dual ? vals[1] : vals[0]);
  const ease = drag === null ? 'transition-[left,width] duration-(--motion-base) ease-smooth' : '';
  const tickCount = Math.min(Math.round((max - min) / step), 10);
  const ticks = showTicks && tickCount > 0 ? Array.from({ length: tickCount + 1 }, (_, k) => (k / tickCount) * 100) : [];

  return (
    <div className={cn('flex w-full flex-col gap-3', disabled && 'opacity-50', className)} data-id={dataId}>
      {label && (
        <div className="flex items-baseline justify-between gap-3">
          <span className="text-body-base font-medium text-content-neutral-strongest">{label}</span>
          <span className="text-body-base text-content-neutral-base tabular-nums" data-id={`${dataId}-value`}>
            {vals.map(formatValue).join(' – ')}
          </span>
        </div>
      )}
      <div
        ref={trackRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={() => setDrag(null)}
        onPointerCancel={() => setDrag(null)}
        className={cn('relative h-6 touch-none select-none', disabled ? 'cursor-not-allowed' : 'cursor-pointer')}
      >
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-bg-neutral-subtle" />
        <div className={cn('absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-bg-accent-solid', ease)} style={{ left: `${lo}%`, width: `${hi - lo}%` }} />
        {ticks.map((t) => (
          <span key={t} className="absolute top-1/2 size-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg-neutral-solid opacity-30" style={{ left: `${t}%` }} />
        ))}
        {vals.map((v, i) => {
          const dragging = drag === i;
          return (
            <div
              key={i}
              role="slider"
              tabIndex={disabled ? -1 : 0}
              aria-label={dual ? `${label ?? 'Giá trị'} ${i === 0 ? 'thấp nhất' : 'cao nhất'}` : label ?? 'Giá trị'}
              aria-valuemin={dual && i === 1 ? vals[0] : min}
              aria-valuemax={dual && i === 0 ? vals[1] : max}
              aria-valuenow={v}
              aria-valuetext={formatValue(v)}
              aria-disabled={disabled}
              onKeyDown={disabled ? undefined : onKey(i)}
              className={cn('group/thumb absolute top-1/2 -translate-x-1/2 -translate-y-1/2', drag === null && 'transition-[left] duration-(--motion-base) ease-smooth')}
              style={{ left: `${pct(v)}%`, zIndex: dragging ? 2 : 1 }}
              data-id={`${dataId}-thumb-${i}`}
            >
              <span
                className={cn(
                  'block size-5 rounded-full border-2 border-border-accent-solid bg-bg-surface shadow-action transition-transform duration-(--motion-base) ease-smooth',
                  !disabled && (dragging ? 'scale-110' : 'group-hover/thumb:scale-110 group-focus-visible/thumb:scale-110'),
                )}
              />
              {!disabled && (
                <span
                  aria-hidden
                  className={cn(
                    'pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 origin-bottom rounded-xs bg-bg-neutral-solid px-2 py-1 text-body-small font-medium whitespace-nowrap text-content-inverse-strongest tabular-nums',
                    'transition-[opacity,scale] duration-(--motion-base) ease-smooth',
                    dragging ? 'scale-100 opacity-100' : 'scale-75 opacity-0 group-hover/thumb:scale-100 group-hover/thumb:opacity-100 group-focus-visible/thumb:scale-100 group-focus-visible/thumb:opacity-100',
                  )}
                >
                  {formatValue(v)}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
