import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type ButtonLevel =
  | 'primary'
  | 'accent'
  | 'secondary'
  | 'tertiary'
  | 'danger'
  | 'danger-subtle'
  | 'positive'
  | 'positive-subtle'
  | 'flat'
  | 'flat-accent';
export type ButtonSize = 'xl' | 'lg' | 'md' | 'sm' | 'xs';

/* Map tĩnh — Tailwind không sinh class ghép động. Nguồn: Button › Button/Main + Button/Flat */
const LEVEL: Record<ButtonLevel, string> = {
  primary:
    'bg-(--c-button-primary-bg) text-(--c-button-primary-fg) hover:bg-(--c-button-primary-bg-hover) hover:text-(--c-button-primary-fg-hover) active:bg-(--c-button-primary-bg-pressed) active:text-(--c-button-primary-fg-pressed)',
  accent:
    'bg-(--c-button-accent-bg) text-(--c-button-accent-fg) hover:bg-(--c-button-accent-bg-hover) hover:text-(--c-button-accent-fg-hover) active:bg-(--c-button-accent-bg-pressed) active:text-(--c-button-accent-fg-pressed)',
  secondary:
    'bg-bg-accent-subtle text-content-accent-base hover:bg-bg-accent-subtle-hover active:bg-bg-accent-subtle-pressed',
  tertiary:
    'bg-(--c-button-tertiary-bg) text-(--c-button-tertiary-fg) border border-(--c-button-tertiary-border) shadow-action hover:bg-(--c-button-tertiary-bg-hover) active:bg-(--c-button-tertiary-bg-pressed)',
  danger: 'bg-bg-negative-solid text-content-on-colors hover:bg-bg-negative-solid-hover active:bg-bg-negative-solid-pressed',
  'danger-subtle':
    'bg-bg-negative-subtle text-content-negative-light hover:bg-bg-negative-subtle-hover active:bg-bg-negative-subtle-pressed',
  positive: 'bg-bg-positive-solid text-content-on-colors hover:bg-bg-positive-solid-hover active:bg-bg-positive-solid-pressed',
  'positive-subtle':
    'bg-bg-positive-subtle text-content-positive-light hover:bg-bg-positive-subtle-hover active:bg-bg-positive-subtle-pressed',
  flat: 'bg-bg-neutral-flat text-content-neutral-strongest hover:bg-bg-neutral-flat-hover active:bg-bg-neutral-flat-pressed',
  'flat-accent': 'bg-bg-accent-flat text-content-accent-base hover:bg-bg-accent-flat-hover active:bg-bg-accent-flat-pressed',
};

/* Disabled theo nhóm nền: Solid → Solid-Disabled · Subtle → Subtle-Disabled · Tertiary → viền Border/Disabled · Flat → trong suốt */
const DISABLED: Record<ButtonLevel, string> = {
  primary: 'disabled:bg-bg-solid-disabled',
  accent: 'disabled:bg-bg-solid-disabled',
  danger: 'disabled:bg-bg-solid-disabled',
  positive: 'disabled:bg-bg-solid-disabled',
  secondary: 'disabled:bg-bg-subtle-disabled',
  'danger-subtle': 'disabled:bg-bg-subtle-disabled',
  'positive-subtle': 'disabled:bg-bg-subtle-disabled',
  tertiary: 'disabled:bg-bg-ghost-disabled disabled:border-border-disabled disabled:shadow-none',
  flat: 'disabled:bg-bg-flat-disabled',
  'flat-accent': 'disabled:bg-bg-flat-disabled',
};

const SIZE: Record<ButtonSize, { box: string; text: string; icon: number }> = {
  xl: { box: 'h-(--button-xl-h) px-(--button-xl-px) gap-(--button-xl-gap) rounded-action-xl', text: 'text-button-xl px-(--button-xl-text-px)', icon: 24 },
  lg: { box: 'h-(--button-lg-h) px-(--button-lg-px) gap-(--button-lg-gap) rounded-action-lg', text: 'text-button-l px-(--button-lg-text-px)', icon: 20 },
  md: { box: 'h-(--button-md-h) px-(--button-md-px) gap-(--button-md-gap) rounded-action-md', text: 'text-button-m px-(--button-md-text-px)', icon: 20 },
  sm: { box: 'h-(--button-sm-h) px-(--button-sm-px) gap-(--button-sm-gap) rounded-action-sm', text: 'text-button-s px-(--button-sm-text-px)', icon: 16 },
  xs: { box: 'h-(--button-xs-h) px-(--button-xs-px) gap-(--button-xs-gap) rounded-action-xs', text: 'text-button-xs px-(--button-xs-text-px)', icon: 16 },
};

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  level?: ButtonLevel;
  size?: ButtonSize;
  leadingIcon?: IconGlyph;
  trailingIcon?: IconGlyph;
  /** Trạng thái đang xử lý: hiện spinner, khoá click */
  loading?: boolean;
  /** Kéo full chiều ngang khung chứa */
  block?: boolean;
  children?: ReactNode;
  dataId?: string;
};

/**
 * Button — ZEN Kaiz Button/Main & Button/Flat.
 * Animation: đổi màu nền 300ms ease-standard · nhấn co 0.95, nhả trượt mượt về ease-smooth · focus ring nở offset · spinner xoay khi loading.
 */
export function Button({
  level = 'primary',
  size = 'md',
  leadingIcon,
  trailingIcon,
  loading = false,
  block = false,
  disabled,
  className,
  children,
  dataId,
  type = 'button',
  ...rest
}: ButtonProps) {
  const s = SIZE[size];
  return (
    <button
      type={type}
      data-id={dataId}
      data-level={level}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        'pressable relative inline-flex shrink-0 select-none items-center justify-center whitespace-nowrap font-semibold',
        'disabled:text-content-disabled',
        s.box,
        LEVEL[level],
        DISABLED[level],
        loading && 'disabled:cursor-progress',
        block && 'w-full',
        className,
      )}
      {...rest}
    >
      {loading ? (
        <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
      ) : (
        leadingIcon && <Icon glyph={leadingIcon} size={s.icon} />
      )}
      {children != null && <span className={s.text}>{children}</span>}
      {trailingIcon && !loading && <Icon glyph={trailingIcon} size={s.icon} />}
    </button>
  );
}
