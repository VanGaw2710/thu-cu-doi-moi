'use client';

import { createContext, useContext, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

type GroupCtx = { name: string; value?: string; onChange?: (v: string) => void; disabled?: boolean };
const RadioCtx = createContext<GroupCtx | null>(null);

export type RadioGroupProps = {
  /** Giá trị đang chọn (controlled) */
  value?: string;
  onChange?: (value: string) => void;
  name?: string;
  label?: ReactNode;
  orientation?: 'vertical' | 'horizontal';
  disabled?: boolean;
  children: ReactNode;
  className?: string;
  dataId?: string;
};

/** RadioGroup — gom Radio cùng `name`, điều khiển giá trị chọn. role=radiogroup, phím mũi tên do trình duyệt xử lý. */
export function RadioGroup({ value, onChange, name, label, orientation = 'vertical', disabled, children, className, dataId }: RadioGroupProps) {
  const auto = useId();
  return (
    <RadioCtx.Provider value={{ name: name ?? auto, value, onChange, disabled }}>
      <div role="radiogroup" aria-label={typeof label === 'string' ? label : undefined} data-id={dataId} className={cn('flex flex-col gap-3', className)}>
        {label && <span className="text-body-small font-medium text-content-neutral-base">{label}</span>}
        <div className={cn('flex gap-3', orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap gap-x-6')}>{children}</div>
      </div>
    </RadioCtx.Provider>
  );
}

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  label?: ReactNode;
  caption?: ReactNode;
  /** Vị trí nhãn so với nút tròn (Figma Radio-Side): end = nút trước, chữ sau · start = chữ trước, nút cuối hàng. Cùng prop với Checkbox, Toggle */
  labelPosition?: 'start' | 'end';
  /** @deprecated Dùng `labelPosition` (`left` → `end`, `right` → `start`) — sẽ gỡ ở bản sau */
  side?: 'left' | 'right';
  bold?: boolean;
  value: string;
  dataId?: string;
};

/**
 * Radio — ZEN Kaiz Radio Button (Radio-Mark + Radio-Button).
 * Mark tròn 16 (Compact) / 20, chọn = Radio-Button/Background/Selected + chấm Icon-Radio.
 * Animation: chấm giữa pop (scale 0 → 1, ease-smooth 300ms) · nền đổi 200ms · halo hover 32px.
 */
export function Radio({ label, caption, labelPosition = 'end', side: legacySide, bold, className, dataId, value, disabled, ...rest }: RadioProps) {
  const g = useContext(RadioCtx);
  const isDisabled = disabled ?? g?.disabled;
  const groupProps = g
    ? { name: g.name, checked: g.value === undefined ? undefined : g.value === value, onChange: () => g.onChange?.(value) }
    : {};
  return (
    <label
      data-id={dataId}
      className={cn(
        'group/rd inline-flex cursor-pointer gap-(--radio-button-md-gap) has-[:disabled]:cursor-not-allowed',
        (legacySide ? legacySide === 'right' : labelPosition === 'start') && 'flex-row-reverse justify-between',
        className,
      )}
    >
      <span className="relative inline-flex shrink-0 items-center justify-center py-0.5">
        <span aria-hidden className="absolute size-8 scale-50 rounded-full bg-bg-neutral-flat-hover opacity-0 transition-all duration-(--motion-base) ease-smooth group-hover/rd:scale-100 group-hover/rd:opacity-100 group-has-[:disabled]/rd:hidden" />
        <input
          type="radio"
          value={value}
          disabled={isDisabled}
          className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
          {...groupProps}
          {...rest}
        />
        <span
          aria-hidden
          className={cn(
            'relative inline-flex size-(--radio-button-md-h) items-center justify-center rounded-full border transition-[background-color,border-color] duration-(--motion-fast) ease-standard',
            'border-(--c-radio-button-border) bg-(--c-radio-button-bg-unselected) group-hover/rd:border-(--c-radio-button-border-hover) group-hover/rd:bg-(--c-radio-button-bg-unselected-hover)',
            'peer-checked:border-transparent peer-checked:bg-(--c-radio-button-bg-selected) group-hover/rd:peer-checked:bg-(--c-radio-button-bg-selected-hover)',
            'peer-disabled:border-border-disabled peer-disabled:bg-bg-solid-disabled peer-disabled:peer-checked:bg-bg-fill-disabled-neutral-solid',
            'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--focus-ring)',
            'peer-checked:[&>span]:scale-100',
          )}
        >
          <span className="size-1/3 scale-0 rounded-full bg-(--c-radio-button-icon-radio) transition-transform duration-(--motion-base) ease-smooth" />
        </span>
      </span>
      {(label || caption) && (
        <span className="flex min-w-0 flex-col gap-0.5">
          {label && (
            <span className={cn('text-body-base text-content-neutral-strongest group-has-[:disabled]/rd:text-content-disabled', bold ? 'font-semibold' : 'font-regular')}>{label}</span>
          )}
          {caption && <span className="text-body-small text-content-neutral-light group-has-[:disabled]/rd:text-content-disabled">{caption}</span>}
        </span>
      )}
    </label>
  );
}
