'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import {
  IconAlertCircleSolid,
  IconAlertTriangleSolid,
  IconCheckCircleSolid,
  IconInfoCircleLine,
  IconInfoCircleSolid,
  IconXSmallLine,
} from '@/components/zen/atoms/Icon/icons';

export type AlertBannerTheme = 'default' | 'info' | 'positive' | 'warning' | 'negative';
export type AlertBannerSize = 'md' | 'sm';

/* Nguồn: Alert Banner › Alert-Banner — nền Solid theo Theme, chữ On-Colors / Inverse / On-Brights */
const THEME: Record<AlertBannerTheme, { box: string; action: string; icon: IconGlyph }> = {
  default: { box: 'bg-bg-neutral-solid text-content-inverse-strongest', action: 'bg-bg-inverse-subtle hover:bg-bg-inverse-subtle-hover active:bg-bg-inverse-subtle-pressed', icon: IconInfoCircleLine },
  info: { box: 'bg-bg-info-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover active:bg-bg-white-overlay-pressed', icon: IconInfoCircleSolid },
  positive: { box: 'bg-bg-positive-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover active:bg-bg-white-overlay-pressed', icon: IconCheckCircleSolid },
  warning: { box: 'bg-bg-warning-solid text-content-on-brights', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover active:bg-bg-white-overlay-pressed', icon: IconAlertTriangleSolid },
  negative: { box: 'bg-bg-negative-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover active:bg-bg-white-overlay-pressed', icon: IconAlertCircleSolid },
};

const SIZE: Record<AlertBannerSize, { box: string; text: string; icon: number }> = {
  md: { box: 'min-h-14 gap-3 px-5 py-3', text: 'text-body-base', icon: 20 },
  sm: { box: 'min-h-8 gap-2 px-4 py-2', text: 'text-body-small', icon: 16 },
};

export type AlertBannerProps = {
  /** Màu theo ý nghĩa thông báo — cùng tên trục `tone` với InlineMessage, Toast, Modal */
  tone?: AlertBannerTheme;
  /** @deprecated Dùng `tone` — sẽ gỡ ở bản sau */
  theme?: AlertBannerTheme;
  size?: AlertBannerSize;
  children: ReactNode;
  icon?: IconGlyph;
  /** Nút hành động (Button/Overlay) — chỉ hiện ở size md */
  actionLabel?: string;
  onAction?: () => void;
  /** Cho phép đóng — tự thu chiều cao rồi gọi onDismiss */
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
  dataId?: string;
};

/**
 * Alert Banner — thông báo toàn trang, dính mép trên. Animation: slide-down khi xuất hiện ·
 * đóng = thu chiều cao (grid-rows 1fr→0fr) + mờ dần 450ms ease-smooth · nút nhấn co 0.95.
 */
export function AlertBanner({ tone = 'default', theme: legacyTheme, size = 'md', children, icon, actionLabel, onAction, dismissible = true, onDismiss, className, dataId = 'alert-banner' }: AlertBannerProps) {
  const theme = legacyTheme ?? tone;
  const [open, setOpen] = useState(true);
  const t = THEME[theme];
  const s = SIZE[size];
  return (
    <div
      role="status"
      data-id={dataId}
      className={cn('grid transition-[grid-template-rows,opacity] duration-(--motion-slow) ease-smooth', open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0', className)}
      onTransitionEnd={(e) => !open && e.propertyName === 'grid-template-rows' && onDismiss?.()}
    >
      <div className="min-h-0 overflow-hidden">
        <div className={cn('flex w-full animate-slide-down items-center', s.box, t.box)}>
          <span className={cn('inline-flex shrink-0', theme === 'warning' || theme === 'negative' ? 'animate-pop-bounce' : 'animate-pop')}>
            <Icon glyph={icon ?? t.icon} size={s.icon} />
          </span>
          <p className={cn('min-w-0 flex-1 font-medium', s.text)} data-id={`${dataId}-text`}>
            {children}
          </p>
          {actionLabel && size === 'md' && (
            <button type="button" onClick={onAction} data-id={`${dataId}-action`} className={cn('pressable h-(--button-sm-h) shrink-0 rounded-action-sm px-3 text-button-s font-semibold', t.action)}>
              {actionLabel}
            </button>
          )}
          {dismissible && (
            <button
              type="button"
              aria-label="Đóng thông báo"
              data-id={`${dataId}-close`}
              onClick={() => setOpen(false)}
              className="pressable inline-flex shrink-0 rounded-full opacity-80 transition-transform hover:rotate-90 hover:opacity-100"
            >
              <Icon glyph={IconXSmallLine} size={s.icon} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
