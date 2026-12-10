'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { Button } from '@/components/zen/atoms/Button/Button';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import {
  IconAlertCircleSolid,
  IconAlertTriangleSolid,
  IconCheckCircleSolid,
  IconInfoCircleSolid,
  IconStars01Solid,
  IconXSmallLine,
} from '@/components/zen/atoms/Icon/icons';

export type InlineMessageTheme = 'negative' | 'warning' | 'positive' | 'info' | 'neutral' | 'custom';

/* Nguồn: Inline Message — nền {Theme}/Subtle, radius 16, pad 16, gap 12; Title = Content/{Theme}/Strongest */
const THEME: Record<InlineMessageTheme, { box: string; icon: string; title: string; glyph: IconGlyph }> = {
  negative: { box: 'bg-bg-negative-subtle', icon: 'text-content-negative-light', title: 'text-content-negative-strongest', glyph: IconAlertCircleSolid },
  warning: { box: 'bg-bg-warning-subtle', icon: 'text-content-warning-light', title: 'text-content-warning-strongest', glyph: IconAlertTriangleSolid },
  positive: { box: 'bg-bg-positive-subtle', icon: 'text-content-positive-light', title: 'text-content-positive-strongest', glyph: IconCheckCircleSolid },
  info: { box: 'bg-bg-info-subtle', icon: 'text-content-info-light', title: 'text-content-info-strongest', glyph: IconInfoCircleSolid },
  neutral: { box: 'bg-bg-neutral-subtle', icon: 'text-content-neutral-strongest', title: 'text-content-neutral-strongest', glyph: IconInfoCircleSolid },
  custom: { box: 'bg-bg-accent-subtle', icon: 'text-content-accent-light', title: 'text-content-accent-strongest', glyph: IconStars01Solid },
};

export type InlineMessageProps = {
  /** Màu theo ý nghĩa thông điệp — cùng tên trục `tone` với AlertBanner, Toast, Modal */
  tone?: InlineMessageTheme;
  /** @deprecated Dùng `tone` — sẽ gỡ ở bản sau */
  theme?: InlineMessageTheme;
  title?: ReactNode;
  children?: ReactNode;
  icon?: IconGlyph;
  actionLabel?: string;
  onAction?: () => void;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  dataId?: string;
};

/**
 * Inline Message — phản hồi theo ngữ cảnh ngay trong nội dung. Animation: slide-up + fade khi vào ·
 * icon pop · đóng = thu chiều cao + mờ (450ms ease-smooth).
 */
export function InlineMessage({ tone = 'info', theme: legacyTheme, title, children, icon, actionLabel, onAction, dismissible = false, onDismiss, className, dataId = 'inline-message' }: InlineMessageProps) {
  const theme = legacyTheme ?? tone;
  const [open, setOpen] = useState(true);
  const t = THEME[theme];
  return (
    <div
      role={theme === 'negative' ? 'alert' : 'status'}
      data-id={dataId}
      className={cn('grid w-full transition-[grid-template-rows,opacity] duration-(--motion-slow) ease-smooth', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0', className)}
      onTransitionEnd={(e) => !open && e.propertyName === 'grid-template-rows' && onDismiss?.()}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={cn('flex animate-slide-up gap-3 rounded-lg p-4', t.box)}>
          <span className={cn('inline-flex h-5 items-center', theme === 'warning' || theme === 'negative' ? 'animate-pop-bounce' : 'animate-pop', t.icon)}>
            <Icon glyph={icon ?? t.glyph} />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="flex flex-col gap-0.5">
              {title && <p className={cn('text-body-base font-semibold', t.title)} data-id={`${dataId}-title`}>{title}</p>}
              {children && <div className="text-body-base text-content-neutral-strongest" data-id={`${dataId}-content`}>{children}</div>}
            </div>
            {actionLabel && (
              <div>
                <Button size="sm" level="tertiary" onClick={onAction} dataId={`${dataId}-action`}>
                  {actionLabel}
                </Button>
              </div>
            )}
          </div>
          {dismissible && (
            <button
              type="button"
              aria-label="Đóng"
              data-id={`${dataId}-close`}
              onClick={() => setOpen(false)}
              className="pressable inline-flex h-5 shrink-0 items-center rounded-full text-content-neutral-base transition-transform hover:rotate-90 hover:text-content-neutral-strongest"
            >
              <Icon glyph={IconXSmallLine} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
