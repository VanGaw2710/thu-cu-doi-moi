'use client';

import { useRef, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { motionEase, motionMs } from '@/components/zen/lib/motion';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { IconXCircleSolid } from '@/components/zen/atoms/Icon/icons';

export type TagProps = {
  children: ReactNode;
  size?: 'md' | 'sm';
  /** Theme=Leading-Icon */
  icon?: IconGlyph;
  /** Theme=Leading-Photo */
  photo?: string;
  /** State=Error */
  error?: boolean;
  disabled?: boolean;
  /** Remove=Yes — có nút xoá; gọi sau khi animation thu nhỏ kết thúc */
  onRemove?: () => void;
  className?: string;
  dataId?: string;
};

/* Nguồn: Tag — Tag/Size (md 28 · sm 20 Compact), Tag/Spacing, Tag/{Background,Border}; label Inter Medium */
const SIZE = {
  md: { box: 'h-(--tag-md-h) px-(--tag-md-px) gap-(--tag-md-gap)', text: 'px-(--tag-md-text-px) text-body-base', icon: 16, photo: 'size-4' },
  sm: { box: 'h-(--tag-sm-h) px-(--tag-sm-px) gap-(--tag-sm-gap)', text: 'px-(--tag-sm-text-px) text-body-small', icon: 12, photo: 'size-3' },
};

/**
 * Tag — nhãn gắn / phân loại có thể xoá. State Figma: Default · Hover · Focused · Disabled · Error.
 * Animation: vào = pop · hover nền 200ms · nút xoá xoay nhẹ · khi xoá: mờ + thu nhỏ, đồng thời co từ ĐÚNG bề rộng thật về 0
 * và nuốt luôn khoảng `gap` của hàng (margin âm) → tag bên cạnh trượt vào liền một nhịp, không khựng. Xong mới gọi onRemove.
 */
export function Tag({ children, size = 'md', icon, photo, error, disabled, onRemove, className, dataId }: TagProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const leaving = useRef(false);
  const s = SIZE[size];

  // Trước đây co max-width từ giá trị trần (100%) về 0: phần đầu chuyển động không làm tag nhỏ lại → đứng hình,
  // và gap của hàng vẫn còn tới lúc gỡ khỏi DOM → nhảy giật. Giờ đo bề rộng thật + gap rồi chạy 1 animation duy nhất.
  const remove = () => {
    const el = ref.current;
    if (!el || leaving.current) return;
    leaving.current = true;
    const parent = el.parentElement ? getComputedStyle(el.parentElement) : null;
    const gap = parent ? parseFloat(parent.columnGap) || 0 : 0;
    const w = el.getBoundingClientRect().width;
    el.style.pointerEvents = 'none';
    el.animate(
      [
        { width: `${w}px`, marginRight: '0px', opacity: 1, transform: 'scale(1)' },
        { width: '0px', marginRight: `${-gap}px`, opacity: 0, transform: 'scale(0.6)', paddingLeft: '0px', paddingRight: '0px', borderWidth: '0px' },
      ],
      { duration: motionMs('base'), easing: motionEase('standard'), fill: 'forwards' },
    ).finished.then(() => onRemove?.(), () => onRemove?.());
  };

  return (
    <span
      ref={ref}
      data-id={dataId}
      tabIndex={disabled ? undefined : 0}
      aria-disabled={disabled || undefined}
      className={cn(
        'group/tag inline-flex max-w-full shrink-0 animate-pop items-center overflow-hidden rounded-full border font-medium whitespace-nowrap',
        'transition-[background-color,border-color] duration-(--motion-fast) ease-standard',
        s.box,
        error
          ? 'border-border-negative-solid bg-bg-negative-subtle text-content-neutral-strongest'
          : 'border-(--c-tag-border) bg-(--c-tag-bg) text-content-neutral-strongest hover:border-(--c-tag-border-hover) hover:bg-(--c-tag-bg-hover)',
        disabled && 'pointer-events-none border-border-disabled text-content-disabled',
        className,
      )}
    >
      {photo && <img src={photo} alt="" className={cn('shrink-0 rounded-full object-cover', s.photo)} />}
      {icon && <Icon glyph={icon} size={s.icon} className={error ? 'text-content-negative-light' : 'text-content-neutral-light'} />}
      <span className={cn('truncate', s.text)}>{children}</span>
      {onRemove && (
        <button
          type="button"
          aria-label={`Xoá ${typeof children === 'string' ? children : 'tag'}`}
          disabled={disabled}
          onClick={remove}
          className="inline-flex shrink-0 rounded-full text-content-placeholder transition-[color,rotate] duration-(--motion-base) ease-smooth hover:rotate-90 hover:text-content-neutral-base"
        >
          <Icon glyph={IconXCircleSolid} size={s.icon} />
        </button>
      )}
    </span>
  );
}
