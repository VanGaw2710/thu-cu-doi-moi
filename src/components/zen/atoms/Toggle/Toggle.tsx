'use client';

import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

export type ToggleSize = 'sm' | 'md' | 'lg';

/* Nguồn: Toggle › Toggle-Button. Track = 2×dot + pad 2·2; dot = Toggle/Item/Size (12/16/20 Compact) */
const SIZE: Record<ToggleSize, { track: string; dot: string; on: string }> = {
  sm: { track: 'h-[calc(var(--toggle-item-size-sm)+4px)] w-[calc(var(--toggle-item-size-sm)*2+4px)]', dot: 'size-(--toggle-item-size-sm)', on: 'peer-checked:[&>span]:translate-x-(--toggle-item-size-sm)' },
  md: { track: 'h-[calc(var(--toggle-item-size-md)+4px)] w-[calc(var(--toggle-item-size-md)*2+4px)]', dot: 'size-(--toggle-item-size-md)', on: 'peer-checked:[&>span]:translate-x-(--toggle-item-size-md)' },
  lg: { track: 'h-[calc(var(--toggle-item-size-lg)+4px)] w-[calc(var(--toggle-item-size-lg)*2+4px)]', dot: 'size-(--toggle-item-size-lg)', on: 'peer-checked:[&>span]:translate-x-(--toggle-item-size-lg)' },
};

export type ToggleProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> & {
  size?: ToggleSize;
  label?: ReactNode;
  caption?: ReactNode;
  /** Vị trí nhãn so với công tắc: start = chữ trước, công tắc bên phải (Figma Text-First, cài đặt) · end = công tắc trước (Toggle-First). Cùng prop với Checkbox, Radio */
  labelPosition?: 'start' | 'end';
  /** @deprecated Dùng `labelPosition` (`text-first` → `start`, `toggle-first` → `end`) — sẽ gỡ ở bản sau */
  theme?: 'text-first' | 'toggle-first';
  bold?: boolean;
  dataId?: string;
};

/**
 * Toggle — ZEN Kaiz Toggle (Toggle-Button + Toggle có nội dung). role="switch".
 * Animation: knob trượt 450ms ease-smooth · knob giãn ngang khi nhấn giữ · track đổi màu 300ms.
 */
export function Toggle({ size = 'md', label, caption, labelPosition = 'start', theme: legacyTheme, bold, className, dataId, id, ...rest }: ToggleProps) {
  const auto = useId();
  const s = SIZE[size];
  const sw = (
    <span className="relative inline-flex shrink-0">
      <input id={id ?? auto} type="checkbox" role="switch" className="peer absolute inset-0 z-10 m-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed" data-id={dataId ? `${dataId}-input` : undefined} {...rest} />
      <span
        aria-hidden
        className={cn(
          'inline-flex items-center rounded-full p-0.5 transition-colors duration-(--motion-base) ease-standard',
          s.track,
          s.on,
          'bg-(--c-toggle-bar-bg-unselected) hover:bg-(--c-toggle-bar-bg-unselected-hover) peer-hover:bg-(--c-toggle-bar-bg-unselected-hover)',
          'peer-checked:bg-(--c-toggle-bar-bg-selected) peer-checked:peer-hover:bg-(--c-toggle-bar-bg-selected)',
          'peer-disabled:bg-(--c-toggle-bar-bg-unselected-disabled) peer-disabled:peer-checked:bg-(--c-toggle-bar-bg-selected-disabled)',
          'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-(--focus-ring)',
          'peer-checked:[&>span]:bg-(--c-toggle-dot-bg-selected-default) peer-disabled:[&>span]:bg-(--c-toggle-dot-bg-unselected-disabled) peer-disabled:[&>span]:shadow-none peer-disabled:peer-checked:[&>span]:bg-(--c-toggle-dot-bg-selected-disabled)',
          'peer-active:[&>span]:scale-x-110',
        )}
      >
        <span className={cn('rounded-full bg-(--c-toggle-dot-bg-unselected-default) shadow-action ring-[0.5px] ring-border-neutral-pale transition-[translate,scale,background-color] duration-(--motion-slow) ease-smooth', s.dot)} />
      </span>
    </span>
  );
  if (!label && !caption) return <span className={className} data-id={dataId}>{sw}</span>;
  return (
    <label
      htmlFor={id ?? auto}
      data-id={dataId}
      className={cn('group/tg flex cursor-pointer items-center gap-4 has-[:disabled]:cursor-not-allowed', (legacyTheme ? legacyTheme === 'text-first' : labelPosition === 'start') ? 'flex-row-reverse justify-between' : '', className)}
    >
      {sw}
      <span className="flex min-w-0 flex-col gap-0.5">
        {label && <span className={cn('text-body-base text-content-neutral-strongest group-has-[:disabled]/tg:text-content-disabled', bold ? 'font-semibold' : 'font-regular')}>{label}</span>}
        {caption && <span className="text-body-small text-content-neutral-light group-has-[:disabled]/tg:text-content-disabled">{caption}</span>}
      </span>
    </label>
  );
}
