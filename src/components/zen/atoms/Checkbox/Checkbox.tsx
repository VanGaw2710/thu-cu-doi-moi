'use client';

import { useEffect, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  /** Nhãn chính (Content/Label) */
  label?: ReactNode;
  /** Mô tả phụ dưới nhãn (Caption) */
  caption?: ReactNode;
  /** Trạng thái lưng chừng (Type=Indeterminate) — vd "chọn tất cả" khi mới chọn 1 phần */
  indeterminate?: boolean;
  /** Vị trí nhãn so với ô tick (Figma Check-Side): end = ô tick trước, chữ sau · start = chữ trước, ô tick cuối hàng. Cùng prop với Radio, Toggle */
  labelPosition?: 'start' | 'end';
  /** @deprecated Dùng `labelPosition` (`left` → `end`, `right` → `start`) — sẽ gỡ ở bản sau */
  side?: 'left' | 'right';
  /** Nhãn đậm (Content Bold=Yes) */
  bold?: boolean;
  dataId?: string;
};

/**
 * Checkbox — ZEN Kaiz Checkbox (Checkbox/Mark + Checkbox/Text).
 * Mark 16×16 (Compact) / 20 (Comfortable), bo 4, viền Checkbox/Border, chọn = Checkbox/Background/Selected.
 * Animation: nền đổi 200ms · dấu tick vẽ (stroke-dashoffset) 300ms ease-standard · mark pop (ease-smooth) khi chọn · halo hover 32px.
 */
export function Checkbox({ label, caption, indeterminate = false, labelPosition = 'end', side: legacySide, bold, disabled, className, dataId, id, ...rest }: CheckboxProps) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const mark = (
    <span className="relative inline-flex shrink-0 items-center justify-center py-0.5">
      {/* Halo hover (Focus-Ring 32px Neutral/Flat/Hover trong Figma) */}
      <span
        aria-hidden
        className="absolute size-8 scale-50 rounded-full bg-bg-neutral-flat-hover opacity-0 transition-all duration-(--motion-base) ease-smooth group-hover/cb:scale-100 group-hover/cb:opacity-100 group-has-[:disabled]/cb:hidden"
      />
      <input
        ref={ref}
        id={id}
        type="checkbox"
        disabled={disabled}
        data-id={dataId ? `${dataId}-input` : undefined}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        {...rest}
      />
      <span
        aria-hidden
        className={cn(
          'relative inline-flex size-(--checkbox-md-h) items-center justify-center rounded-xs border transition-[background-color,border-color,scale] duration-(--motion-base) ease-smooth',
          'border-(--c-checkbox-border) bg-(--c-checkbox-bg-unselected) group-hover/cb:border-(--c-checkbox-border-hover) group-hover/cb:bg-(--c-checkbox-bg-unselected-hover)',
          'peer-checked:border-transparent peer-checked:bg-(--c-checkbox-bg-selected) peer-checked:animate-pop group-hover/cb:peer-checked:bg-(--c-checkbox-bg-selected-hover)',
          'peer-indeterminate:border-transparent peer-indeterminate:bg-(--c-checkbox-bg-selected)',
          'peer-disabled:border-border-disabled peer-disabled:bg-bg-solid-disabled peer-disabled:peer-checked:bg-bg-fill-disabled-neutral-solid peer-disabled:peer-indeterminate:bg-bg-fill-disabled-neutral-solid',
          'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--focus-ring)',
          'text-(--c-checkbox-icon-check) [&>svg]:transition-[stroke-dashoffset] [&>svg]:duration-(--motion-base) [&>svg]:ease-standard',
          'peer-checked:[&>.zen-check]:[stroke-dashoffset:0] peer-indeterminate:[&>.zen-check]:hidden peer-indeterminate:[&>.zen-minus]:[stroke-dashoffset:0]',
        )}
      >
        <svg viewBox="0 0 12 12" className="zen-check absolute size-3/4 [stroke-dasharray:14] [stroke-dashoffset:14]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 6.2 4.9 8.5 9.5 3.6" />
        </svg>
        <svg viewBox="0 0 12 12" className="zen-minus absolute size-3/4 [stroke-dasharray:8] [stroke-dashoffset:8]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M2.5 6h7" />
        </svg>
      </span>
    </span>
  );

  if (!label && !caption) return <label className={cn('group/cb inline-flex', className)} data-id={dataId}>{mark}</label>;

  return (
    <label
      htmlFor={id}
      data-id={dataId}
      className={cn('group/cb inline-flex cursor-pointer gap-(--checkbox-md-gap) has-[:disabled]:cursor-not-allowed', (legacySide ? legacySide === 'right' : labelPosition === 'start') && 'flex-row-reverse justify-between', className)}
    >
      {mark}
      <span className="flex min-w-0 flex-col gap-0.5">
        {label && (
          <span className={cn('text-body-base text-content-neutral-strongest group-has-[:disabled]/cb:text-content-disabled', bold ? 'font-semibold' : 'font-regular')}>
            {label}
          </span>
        )}
        {caption && <span className="text-body-small text-content-neutral-light group-has-[:disabled]/cb:text-content-disabled">{caption}</span>}
      </span>
    </label>
  );
}
