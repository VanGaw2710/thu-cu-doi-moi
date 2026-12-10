'use client';

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { IconCheckLine, IconChevronDownLine, IconXSmallLine } from '@/components/zen/atoms/Icon/icons';

export type ChipSize = 'md' | 'sm' | 'xs';
export type ChipLevel = 'primary' | 'secondary';

/* Nguồn: Chip/Pill › Chip/Normal — Chip/Size · Chip/Spacing (Compact: md 40 · sm 32 · xs 28) */
const SIZE: Record<ChipSize, { box: string; lead: string; photo: string; text: string; icon: number; square: string }> = {
  md: { box: 'h-(--chip-md-h) px-(--chip-md-px) gap-(--chip-md-gap) rounded-action-md', lead: 'pl-(--chip-md-px-custom)', photo: 'pl-(--chip-md-px-min)', text: 'text-button-m', icon: 20, square: 'w-(--chip-md-h) px-0' },
  sm: { box: 'h-(--chip-sm-h) px-(--chip-sm-px) gap-(--chip-sm-gap) rounded-action-sm', lead: 'pl-(--chip-sm-px-custom)', photo: 'pl-(--chip-sm-px-min)', text: 'text-button-s', icon: 16, square: 'w-(--chip-sm-h) px-0' },
  xs: { box: 'h-(--chip-xs-h) px-(--chip-xs-px) gap-(--chip-xs-gap) rounded-action-xs', lead: 'pl-(--chip-xs-px-custom)', photo: 'pl-(--chip-xs-px-min)', text: 'text-button-xs', icon: 16, square: 'w-(--chip-xs-h) px-0' },
};

const LEVEL: Record<ChipLevel, { off: string; on: string }> = {
  primary: {
    off: 'border-(--c-chip-primary-border) bg-(--c-chip-primary-bg-unselected) text-content-neutral-strongest hover:border-(--c-chip-primary-border-hover) hover:bg-(--c-chip-primary-bg-unselected-hover)',
    on: 'border-transparent bg-(--c-chip-primary-bg-selected) text-(--c-chip-primary-fg-selected) hover:bg-(--c-chip-primary-bg-selected-hover)',
  },
  secondary: {
    off: 'border-(--c-chip-secondary-border) bg-(--c-chip-secondary-bg-unselected) text-content-neutral-strongest hover:border-(--c-chip-secondary-border-hover) hover:bg-(--c-chip-secondary-bg-unselected-hover)',
    on: 'border-(--c-chip-secondary-border-selected) bg-(--c-chip-secondary-bg-selected) text-(--c-chip-secondary-fg-selected) hover:bg-(--c-chip-secondary-bg-selected-hover)',
  },
};

export type ChipProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  children?: ReactNode;
  selected?: boolean;
  level?: ChipLevel;
  size?: ChipSize;
  /** Theme=Leading-Icon */
  icon?: IconGlyph;
  /** Theme=Leading-Photo — đường dẫn ảnh tròn */
  photo?: string;
  /** Hiện dấu check khi chọn (filter nhiều lựa chọn) */
  showCheck?: boolean;
  /** Phần đuôi: dropdown (chevron) hoặc remove (nút x) */
  trailing?: 'dropdown' | 'remove';
  onRemove?: () => void;
  /** Chip/Number-Only — hình vuông tròn, chỉ 1 số */
  numberOnly?: boolean;
  dataId?: string;
};

/**
 * Chip / Pill — ZEN Kaiz Chip/Pill (Chip/Normal · Chip/Number-Only). Dùng cho filter, lựa chọn nhanh, phân loại.
 * Animation: nền/viền 200ms · nhấn co 0.95 · khi chọn: chip pop (ease-smooth) + dấu check trượt vào · chevron xoay khi hover.
 */
export function Chip({ children, selected = false, level = 'primary', size = 'md', icon, photo, showCheck, trailing, onRemove, numberOnly, className, dataId, type = 'button', ...rest }: ChipProps) {
  const s = SIZE[size];
  const l = LEVEL[level];
  return (
    <button
      type={type}
      aria-pressed={selected}
      data-id={dataId}
      data-selected={selected || undefined}
      className={cn(
        'pressable group/chip inline-flex shrink-0 items-center justify-center border font-semibold whitespace-nowrap',
        'disabled:border-border-disabled disabled:bg-transparent disabled:text-content-disabled',
        s.box,
        numberOnly ? s.square : photo ? s.photo : icon || (showCheck && selected) ? s.lead : '',
        selected ? l.on : l.off,
        className,
      )}
      {...rest}
    >
      <span key={String(selected)} className={cn('inline-flex items-center gap-[inherit]', selected && 'animate-pop')}>
        {showCheck && selected && !icon && !photo && <Icon glyph={IconCheckLine} size={s.icon} />}
        {photo && <img src={photo} alt="" className="size-[calc(var(--chip-sm-h)-8px)] rounded-full object-cover ring-1 ring-border-inverse" />}
        {icon && <Icon glyph={icon} size={s.icon} />}
        {children != null && <span className={cn(s.text, 'tracking-normal')}>{children}</span>}
      </span>
      {trailing === 'dropdown' && <Icon glyph={IconChevronDownLine} size={s.icon} className="transition-transform duration-(--motion-base) ease-smooth group-hover/chip:translate-y-0.5" />}
      {trailing === 'remove' && (
        <span
          role="button"
          tabIndex={0}
          aria-label="Bỏ chọn"
          onClick={(e) => { e.stopPropagation(); onRemove?.(); }}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onRemove?.(); } }}
          className="-mr-1 inline-flex rounded-full opacity-70 transition-[opacity,rotate] duration-(--motion-base) ease-smooth hover:rotate-90 hover:opacity-100"
        >
          <Icon glyph={IconXSmallLine} size={s.icon} />
        </span>
      )}
    </button>
  );
}
