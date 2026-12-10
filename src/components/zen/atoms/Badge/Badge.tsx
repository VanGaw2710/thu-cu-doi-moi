'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { toneClass, type Tone, type ToneVariant } from '@/components/zen/lib/tones';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconCircleSmallSolid, IconXCircleSolid } from '@/components/zen/atoms/Icon/icons';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type BadgeSize = 'xs' | 'sm' | 'md';

/* Nguồn: Badge — XSmall 16 (pad 2) · Small 20 (pad 2/6) · Medium 28 (pad 4/8, gap 4); bo full */
const SIZE: Record<BadgeSize, { box: string; text: string; icon: number }> = {
  xs: { box: 'h-(--badge-xs-h) px-(--badge-xs-px) gap-(--badge-xs-gap)', text: 'text-body-small px-(--badge-xs-text-px)', icon: 12 },
  sm: { box: 'h-(--badge-sm-h) px-(--badge-sm-px) gap-(--badge-sm-gap)', text: 'text-badge-s px-(--badge-sm-text-px)', icon: 12 },
  md: { box: 'h-(--badge-md-h) px-(--badge-md-px) gap-(--badge-md-gap)', text: 'text-badge-m px-(--badge-md-text-px)', icon: 16 },
};

export type BadgeProps = {
  children?: ReactNode;
  tone?: Tone;
  variant?: ToneVariant;
  size?: BadgeSize;
  /** Chấm tròn đầu (Leading = icon-circle-small-solid) */
  dot?: boolean;
  /** Icon đầu thay cho chấm */
  icon?: IconGlyph;
  /** Có nút xoá (Remove = icon-x-circle-solid). Badge thu nhỏ rồi mới gọi callback */
  onRemove?: () => void;
  className?: string;
  dataId?: string;
};

/**
 * Badge — nhãn trạng thái / số đếm. Animation: pop khi xuất hiện và khi nội dung đổi (key theo children),
 * nút xoá phóng to khi hover, badge scale-out trước khi gỡ.
 */
export function Badge({ children, tone = 'neutral', variant = 'subtle', size = 'sm', dot, icon, onRemove, className, dataId }: BadgeProps) {
  const [leaving, setLeaving] = useState(false);
  const s = SIZE[size];
  const lead = icon ?? (dot ? IconCircleSmallSolid : null);
  return (
    <span
      data-id={dataId}
      className={cn(
        'inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors duration-(--motion-fast)',
        leaving ? 'animate-scale-out' : 'animate-pop',
        s.box,
        toneClass(tone, variant),
        className,
      )}
      onAnimationEnd={() => leaving && onRemove?.()}
    >
      {lead && <Icon glyph={lead} size={s.icon} />}
      {children != null && (
        <span key={String(children)} className={cn('inline-block animate-fade-in', s.text)}>
          {children}
        </span>
      )}
      {onRemove && (
        <button
          type="button"
          aria-label="Xoá nhãn"
          data-id={dataId ? `${dataId}-remove` : undefined}
          onClick={() => setLeaving(true)}
          className="inline-flex opacity-70 transition-[opacity,transform] duration-(--motion-base) ease-smooth hover:scale-125 hover:opacity-100"
        >
          <Icon glyph={IconXCircleSolid} size={s.icon} />
        </button>
      )}
    </span>
  );
}
