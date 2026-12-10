'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { IconCheckCircleSolid, IconLoading02Line, IconStars01Solid, IconXSmallLine } from '@/components/zen/atoms/Icon/icons';

/* ------------------------------------------------------------------ */
/* AIThinkingSteps — AI đang làm gì, từng bước (Explainable AI)        */
/* ------------------------------------------------------------------ */

export type AIThinkingStep = { id: string; label: ReactNode; detail?: ReactNode };

export type AIThinkingStepsProps = {
  steps: AIThinkingStep[];
  /** Điều khiển từ ngoài. Bỏ trống + `autoPlay` → tự chạy */
  activeStepIndex?: number;
  autoPlay?: boolean;
  /** ms mỗi bước khi autoPlay */
  intervalMs?: number;
  /** Gọi 1 lần khi bước cuối xong (autoPlay) */
  onComplete?: () => void;
  className?: string;
  dataId?: string;
};

/**
 * Animation: bước đang chạy = spinner animate-spin · xong = check animate-pop (ease-smooth) · chữ đổi màu ease-standard ·
 * chi tiết bước animate-fade-in. Muốn chạy lại: đổi `key` của component.
 */
export function AIThinkingSteps({ steps, activeStepIndex, autoPlay, intervalMs = 450, onComplete, className, dataId = 'ai-steps' }: AIThinkingStepsProps) {
  const [auto, setAuto] = useState(0);
  const done = useRef(false);
  const controlled = activeStepIndex !== undefined;
  const current = controlled ? activeStepIndex : auto;

  useEffect(() => {
    if (controlled || !autoPlay) return;
    if (auto >= steps.length) {
      if (!done.current) {
        done.current = true;
        onComplete?.();
      }
      return;
    }
    const t = setTimeout(() => setAuto((a) => a + 1), intervalMs);
    return () => clearTimeout(t);
  }, [auto, autoPlay, controlled, intervalMs, onComplete, steps.length]);

  return (
    <ol className={cn('flex flex-col gap-3', className)} aria-live="polite" data-id={dataId}>
      {steps.map((s, i) => {
        const state = i < current ? 'done' : i === current ? 'active' : 'pending';
        return (
          <li key={s.id} className="flex items-start gap-3" data-id={`${dataId}-${s.id}`} data-state={state}>
            <span className="flex size-5 shrink-0 items-center justify-center">
              {state === 'done' && <Icon glyph={IconCheckCircleSolid} size={20} className="animate-pop text-content-positive-base" />}
              {state === 'active' && <Icon glyph={IconLoading02Line} size={20} className="animate-spin text-content-accent-base" />}
              {state === 'pending' && <span className="size-2 rounded-full bg-bg-neutral-subtle" />}
            </span>
            <span className="flex min-w-0 flex-col gap-0.5">
              <span
                className={cn(
                  'text-body-base transition-colors duration-(--motion-base) ease-standard',
                  state === 'pending' ? 'text-content-placeholder' : state === 'active' ? 'font-medium text-content-neutral-strongest' : 'text-content-neutral-base',
                )}
              >
                {s.label}
              </span>
              {s.detail && state !== 'pending' && <span className="animate-fade-in text-body-small text-content-neutral-light">{s.detail}</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */
/* AIInsightCard — gợi ý của AI + lý do + quyền quyết định của người   */
/* ------------------------------------------------------------------ */

export type AIImpactTone = 'positive' | 'accent' | 'warning' | 'negative';

export type AIInsightCardProps = {
  /** Mặc định "AI gợi ý" */
  badgeLabel?: string;
  /** VD "Tiết kiệm 120.000đ" · "Giảm 40% rủi ro" */
  impactTag?: string;
  impactTone?: AIImpactTone;
  title: ReactNode;
  description?: ReactNode;
  /** BẮT BUỘC — "Vì sao AI gợi ý điều này?" */
  reasoning: ReactNode;
  primaryAction?: { label: string; onClick: () => void; loading?: boolean };
  /** Hành động để người dùng tự quyết (Human-in-the-loop): "Để tôi chỉnh", "Không phải lúc này" */
  secondaryAction?: { label: string; onClick: () => void };
  onDismiss?: () => void;
  className?: string;
  dataId?: string;
};

const IMPACT: Record<AIImpactTone, string> = {
  positive: 'bg-bg-positive-subtle text-content-positive-base',
  accent: 'bg-bg-accent-subtle text-content-accent-base',
  warning: 'bg-bg-warning-subtle text-content-warning-base',
  negative: 'bg-bg-negative-subtle text-content-negative-base',
};

/** Animation: thẻ vào animate-slide-up (smooth) · icon AI animate-float · nút pressable (từ Button). */
export function AIInsightCard({
  badgeLabel = 'AI gợi ý',
  impactTag,
  impactTone = 'positive',
  title,
  description,
  reasoning,
  primaryAction,
  secondaryAction,
  onDismiss,
  className,
  dataId = 'ai-insight',
}: AIInsightCardProps) {
  return (
    <section
      aria-label={badgeLabel}
      className={cn('flex animate-slide-up flex-col gap-3 rounded-lg border border-border-accent-subtle bg-bg-surface p-4 shadow-bottom-1', className)}
      data-id={dataId}
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-bg-accent-subtle py-1 pr-2.5 pl-2 text-body-small font-medium whitespace-nowrap text-content-accent-base" data-id={`${dataId}-badge`}>
          <Icon glyph={IconStars01Solid} size={16} className="animate-float" />
          {badgeLabel}
        </span>
        {impactTag && (
          <span className={cn('min-w-0 truncate rounded-full px-2.5 py-1 text-body-small font-medium', IMPACT[impactTone])} title={impactTag} data-id={`${dataId}-impact`}>
            {impactTag}
          </span>
        )}
        <span className="flex-1" />
        {onDismiss && <IconButton className="shrink-0" icon={IconXSmallLine} label="Ẩn gợi ý" level="flat" size="xs" onClick={onDismiss} dataId={`${dataId}-dismiss`} />}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-body-extra font-bold text-content-neutral-strongest" data-id={`${dataId}-title`}>
          {title}
        </h3>
        {description && <p className="text-body-base text-content-neutral-base">{description}</p>}
      </div>
      <div className="flex flex-col gap-1 rounded-sm bg-bg-neutral-pale px-3 py-2" data-id={`${dataId}-reasoning`}>
        <span className="text-body-small font-medium text-content-neutral-strongest">Vì sao AI gợi ý điều này?</span>
        <p className="text-body-small text-content-neutral-base">{reasoning}</p>
      </div>
      {(primaryAction || secondaryAction) && (
        <div className="flex flex-wrap items-center gap-2">
          {primaryAction && (
            <Button size="sm" level="primary" loading={primaryAction.loading} onClick={primaryAction.onClick} dataId={`${dataId}-primary`}>
              {primaryAction.label}
            </Button>
          )}
          {secondaryAction && (
            <Button size="sm" level="flat" onClick={secondaryAction.onClick} dataId={`${dataId}-secondary`}>
              {secondaryAction.label}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
