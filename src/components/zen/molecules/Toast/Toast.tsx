'use client';

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import {
  IconAlertCircleSolid,
  IconAlertTriangleSolid,
  IconCheckCircleSolid,
  IconInfoCircleSolid,
  IconXSmallLine,
} from '@/components/zen/atoms/Icon/icons';

export type ToastType = 'neutral' | 'info' | 'positive' | 'warning' | 'negative' | 'subtle';

/* Nguồn: Toast-Message — radius 24, pad 16/20, gap 16. Solid theo Type; Subtle = Popover + viền + shadow + blur */
const TYPE: Record<ToastType, { box: string; action: string; bar: string; icon: IconGlyph; iconColor: string }> = {
  neutral: { box: 'bg-bg-neutral-solid text-content-inverse-strongest', action: 'bg-bg-inverse-subtle hover:bg-bg-inverse-subtle-hover', bar: 'bg-bg-inverse-subtle-pressed', icon: IconAlertCircleSolid, iconColor: '' },
  info: { box: 'bg-bg-info-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover', bar: 'bg-bg-white-overlay-pressed', icon: IconInfoCircleSolid, iconColor: '' },
  positive: { box: 'bg-bg-positive-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover', bar: 'bg-bg-white-overlay-pressed', icon: IconCheckCircleSolid, iconColor: '' },
  warning: { box: 'bg-bg-warning-solid text-content-on-brights', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover', bar: 'bg-bg-white-overlay-pressed', icon: IconAlertTriangleSolid, iconColor: '' },
  negative: { box: 'bg-bg-negative-solid text-content-on-colors', action: 'bg-bg-white-overlay hover:bg-bg-white-overlay-hover', bar: 'bg-bg-white-overlay-pressed', icon: IconAlertCircleSolid, iconColor: '' },
  subtle: {
    box: 'glass bg-bg-popover text-content-neutral-strongest border border-border-popover-subtle shadow-bottom-2',
    action: 'bg-(--c-button-tertiary-bg) border border-(--c-button-tertiary-border) shadow-action hover:bg-(--c-button-tertiary-bg-hover)',
    bar: 'bg-bg-neutral-subtle-pressed',
    icon: IconAlertCircleSolid,
    iconColor: 'text-content-neutral-strongest',
  },
};

export type ToastProps = {
  /** Màu theo ý nghĩa phản hồi — cùng tên trục `tone` với AlertBanner, InlineMessage, Modal */
  tone?: ToastType;
  /** @deprecated Dùng `tone` — sẽ gỡ ở bản sau */
  type?: ToastType;
  title: ReactNode;
  description?: ReactNode;
  icon?: IconGlyph;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  /** Thời gian tự đóng (ms) — hiện thanh tiến trình đáy. 0 = không hiện */
  duration?: number;
  /** Tạm dừng thanh tiến trình (khi hover) */
  paused?: boolean;
  className?: string;
  dataId?: string;
};

/** Toast — khối hiển thị. Dùng kèm `Toaster` + `useToast()` để có animation vào/ra, tự đóng, vuốt để đóng. */
export function Toast({ tone = 'neutral', type: legacyType, title, description, icon, actionLabel, onAction, onClose, duration = 0, paused, className, dataId = 'toast' }: ToastProps) {
  const type = legacyType ?? tone;
  const t = TYPE[type];
  return (
    <div
      role={type === 'negative' ? 'alert' : 'status'}
      data-id={dataId}
      className={cn('relative flex w-full items-center gap-4 overflow-hidden rounded-2xl px-5 py-4', t.box, className)}
    >
      <span className={cn('inline-flex', type === 'warning' || type === 'negative' ? 'animate-pop-bounce' : 'animate-pop', t.iconColor)}>
        <Icon glyph={icon ?? t.icon} />
      </span>
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <div className="min-w-0 flex-1">
          <p className="text-body-base font-semibold" data-id={`${dataId}-title`}>{title}</p>
          {description && <p className="text-body-base opacity-90" data-id={`${dataId}-description`}>{description}</p>}
        </div>
        {actionLabel && (
          <button type="button" onClick={onAction} data-id={`${dataId}-action`} className={cn('pressable h-(--button-sm-h) shrink-0 rounded-action-sm px-3 text-button-s font-semibold', t.action)}>
            {actionLabel}
          </button>
        )}
      </div>
      {onClose && (
        <button type="button" aria-label="Đóng" data-id={`${dataId}-close`} onClick={onClose} className="pressable inline-flex shrink-0 rounded-full opacity-80 transition-transform hover:rotate-90 hover:opacity-100">
          <Icon glyph={IconXSmallLine} />
        </button>
      )}
      {duration > 0 && <ProgressBar duration={duration} paused={paused} className={t.bar} />}
    </div>
  );
}

/** Thanh thời gian còn lại — Web Animations API (scaleX 1→0, linear), pause khi hover */
function ProgressBar({ duration, paused, className }: { duration: number; paused?: boolean; className: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const anim = useRef<Animation | null>(null);
  useEffect(() => {
    anim.current = ref.current?.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration, easing: 'linear', fill: 'forwards' }) ?? null;
    return () => anim.current?.cancel();
  }, [duration]);
  useEffect(() => {
    if (paused) anim.current?.pause();
    else anim.current?.play();
  }, [paused]);
  return <span ref={ref} aria-hidden className={cn('absolute bottom-0 left-0 h-0.5 w-full origin-left', className)} />;
}
