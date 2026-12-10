import type { ButtonHTMLAttributes } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type IconButtonLevel =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'tertiary'
  | 'danger'
  | 'positive'
  | 'danger-subtle'
  | 'positive-subtle'
  /** @deprecated Dùng `danger-subtle` (cùng tên với Button) */
  | 'danger-secondary'
  /** @deprecated Dùng `positive-subtle` (cùng tên với Button) */
  | 'positive-secondary'
  | 'flat'
  | 'flat-accent'
  | 'flat-danger'
  | 'flat-positive';
export type IconButtonSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs' | '2xs';

/* Nguồn: Button › Button/Icon-Main + Button/Icon-Flat */
const LEVEL: Record<IconButtonLevel, string> = {
  primary: 'bg-(--c-button-primary-bg) text-(--c-button-primary-fg) hover:bg-(--c-button-primary-bg-hover) active:bg-(--c-button-primary-bg-pressed) disabled:bg-bg-solid-disabled',
  accent: 'bg-(--c-button-accent-bg) text-(--c-button-accent-fg) hover:bg-(--c-button-accent-bg-hover) active:bg-(--c-button-accent-bg-pressed) disabled:bg-bg-solid-disabled',
  secondary: 'bg-bg-accent-subtle text-content-accent-base hover:bg-bg-accent-subtle-hover active:bg-bg-accent-subtle-pressed disabled:bg-bg-subtle-disabled',
  tertiary: 'bg-(--c-button-tertiary-bg) text-(--c-button-tertiary-fg) border border-(--c-button-tertiary-border) shadow-action hover:bg-(--c-button-tertiary-bg-hover) active:bg-(--c-button-tertiary-bg-pressed) disabled:border-border-disabled disabled:shadow-none',
  danger: 'bg-bg-negative-solid text-content-on-colors hover:bg-bg-negative-solid-hover active:bg-bg-negative-solid-pressed disabled:bg-bg-solid-disabled',
  positive: 'bg-bg-positive-solid text-content-on-colors hover:bg-bg-positive-solid-hover active:bg-bg-positive-solid-pressed disabled:bg-bg-solid-disabled',
  'danger-subtle': 'bg-bg-negative-subtle text-content-negative-light hover:bg-bg-negative-subtle-hover active:bg-bg-negative-subtle-pressed disabled:bg-bg-subtle-disabled',
  'positive-subtle': 'bg-bg-positive-subtle text-content-positive-light hover:bg-bg-positive-subtle-hover active:bg-bg-positive-subtle-pressed disabled:bg-bg-subtle-disabled',
  'danger-secondary': 'bg-bg-negative-subtle text-content-negative-light hover:bg-bg-negative-subtle-hover active:bg-bg-negative-subtle-pressed disabled:bg-bg-subtle-disabled',
  'positive-secondary': 'bg-bg-positive-subtle text-content-positive-light hover:bg-bg-positive-subtle-hover active:bg-bg-positive-subtle-pressed disabled:bg-bg-subtle-disabled',
  flat: 'bg-bg-neutral-flat text-content-neutral-strongest hover:bg-bg-neutral-flat-hover active:bg-bg-neutral-flat-pressed',
  'flat-accent': 'bg-bg-accent-flat text-content-accent-base hover:bg-bg-accent-flat-hover active:bg-bg-accent-flat-pressed',
  'flat-danger': 'bg-bg-negative-flat text-content-negative-light hover:bg-bg-negative-flat-hover active:bg-bg-negative-flat-pressed',
  'flat-positive': 'bg-bg-positive-flat text-content-positive-light hover:bg-bg-positive-flat-hover active:bg-bg-positive-flat-pressed',
};

const SIZE: Record<IconButtonSize, { box: string; icon: number }> = {
  xl: { box: 'size-(--button-xl-h) rounded-action-xl', icon: 24 },
  lg: { box: 'size-(--button-lg-h) rounded-action-lg', icon: 24 },
  md: { box: 'size-(--button-md-h) rounded-action-md', icon: 20 },
  sm: { box: 'size-(--button-sm-h) rounded-action-sm', icon: 16 },
  xs: { box: 'size-(--button-xs-h) rounded-action-xs', icon: 16 },
  '2xs': { box: 'size-(--button-2xs-h) rounded-action-xs', icon: 12 },
};

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  icon: IconGlyph;
  /** Bắt buộc — nhãn cho screen reader (nút không có chữ) */
  label: string;
  /** Mức nhấn — cùng bộ giá trị với `Button.level` (+ `flat-danger`, `flat-positive`). `danger-secondary` / `positive-secondary` là tên cũ, dùng `-subtle` */
  level?: IconButtonLevel;
  size?: IconButtonSize;
  dataId?: string;
};

/** Icon Button — nút chỉ có icon. Animation: nền 200ms · nhấn co 0.95 · icon xoay nhẹ khi hover (rotate-6). */
export function IconButton({ icon, label, level = 'tertiary', size = 'md', className, dataId, type = 'button', ...rest }: IconButtonProps) {
  const s = SIZE[size];
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      data-id={dataId}
      className={cn(
        'pressable group/ib inline-flex shrink-0 items-center justify-center disabled:text-content-disabled',
        s.box,
        LEVEL[level],
        className,
      )}
      {...rest}
    >
      <Icon glyph={icon} size={s.icon} className="transition-transform duration-(--motion-base) ease-smooth group-hover/ib:scale-110 group-active/ib:scale-95" />
    </button>
  );
}
