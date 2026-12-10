import { cn } from '@/components/zen/lib/cn';
import { Card } from '@/components/zen/molecules/Card/Card';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { IconArrowRightLine, IconTrendDown01Line, IconTrendUp01Line } from '@/components/zen/atoms/Icon/icons';

export type MetricTone = 'neutral' | 'accent' | 'positive' | 'warning' | 'negative';

export type MetricCardProps = {
  label: string;
  value: string | number;
  unit?: string;
  /** `positiveIsGood` mặc định true — đặt false cho chỉ số "càng thấp càng tốt" (rác thải, rủi ro) */
  delta?: { value: string; trend: 'up' | 'down' | 'flat'; positiveIsGood?: boolean };
  /** 5–12 điểm — vẽ xu hướng */
  sparkline?: number[];
  /** Kiểu xu hướng: `line` = đường + vùng nhạt bên dưới · `bar` = cột (cột cuối đậm = kỳ hiện tại) */
  chart?: 'line' | 'bar';
  /** 0..100 — vòng tiến độ (ưu tiên thấp hơn sparkline nếu truyền cả 2) */
  progress?: number;
  icon?: IconGlyph;
  tone?: MetricTone;
  /** Ghi chú nhỏ dưới số (nguồn, kỳ so sánh) */
  caption?: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
  dataId?: string;
};

/* Map tĩnh — Tailwind không sinh class ghép động */
const TONE: Record<MetricTone, { chip: string; line: string }> = {
  neutral: { chip: 'bg-bg-neutral-subtle text-content-neutral-base', line: 'text-content-neutral-light' },
  accent: { chip: 'bg-bg-accent-subtle text-content-accent-base', line: 'text-content-accent-light' },
  positive: { chip: 'bg-bg-positive-subtle text-content-positive-base', line: 'text-content-positive-light' },
  warning: { chip: 'bg-bg-warning-subtle text-content-warning-base', line: 'text-content-warning-light' },
  negative: { chip: 'bg-bg-negative-subtle text-content-negative-base', line: 'text-content-negative-light' },
};
const DELTA = {
  good: 'bg-bg-positive-subtle text-content-positive-base',
  bad: 'bg-bg-negative-subtle text-content-negative-base',
  flat: 'bg-bg-neutral-subtle text-content-neutral-base',
};
/* Vẽ đường bằng keyframe zen-reveal-x (globals.css) — lộ dần trái → phải. KHÔNG dùng dasharray + non-scaling-stroke (vỡ nét) */
const DRAW = 'animate-[zen-reveal-x_var(--motion-slower)_var(--ease-standard)_both]';

function Sparkline({ data, className }: { data: number[]; className: string }) {
  const min = Math.min(...data);
  const span = Math.max(...data) - min || 1;
  const pts = data.map((v, i) => [(i / (data.length - 1)) * 100, 30 - ((v - min) / span) * 28]);
  const line = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 100 32" preserveAspectRatio="none" className={cn('h-10 w-full overflow-visible', DRAW, className)} aria-hidden>
      {/* opacity đặt ở <g>: animate-fade-in (fill both) sẽ đè opacity của chính phần tử */}
      <g className="opacity-10">
        <polygon points={`0,32 ${line} 100,32`} className="animate-fade-in fill-current" />
      </g>
      <polyline points={line} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/* Cột mọc từ đáy (zen-grow-y, ease-smooth) lệch nhịp — tính từ 0 để chiều cao trung thực; cột cuối đậm, cột trước nhạt */
function Bars({ data, className }: { data: number[]; className: string }) {
  const max = Math.max(...data) || 1;
  return (
    <div className={cn('flex h-10 w-full items-end gap-1', className)} aria-hidden>
      {data.map((v, i) => (
        <span
          key={i}
          className={cn(
            'min-w-1 flex-1 origin-bottom animate-[zen-grow-y_var(--motion-slower)_var(--ease-smooth)_both] rounded-t-xs bg-current',
            i === data.length - 1 ? 'opacity-100' : 'opacity-30',
          )}
          style={{ height: `${Math.max(8, (v / max) * 100)}%`, animationDelay: `${i * 40}ms` }}
        />
      ))}
    </div>
  );
}

function Ring({ value, className }: { value: number; className: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <svg viewBox="0 0 40 40" className={cn('size-12 shrink-0 -rotate-90', className)} role="img" aria-label={`${Math.round(v)}%`}>
      <circle cx="20" cy="20" r="16" fill="none" strokeWidth={4} className="stroke-current opacity-15" />
      <circle
        cx="20"
        cy="20"
        r="16"
        fill="none"
        stroke="currentColor"
        strokeWidth={4}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={100 - v}
        className="transition-[stroke-dashoffset] duration-(--motion-slower) ease-smooth"
      />
    </svg>
  );
}

/**
 * Metric Card — DỰNG trên Card (theme border, spacing sm).
 * Animation: số đổi → animate-pop · sparkline vẽ zen-draw 600ms · ring chạy mượt · (bấm được) Card nâng + pressable.
 */
export function MetricCard({ label, value, unit, delta, sparkline, chart = 'line', progress, icon, tone = 'neutral', caption, selected, onClick, className, dataId = 'metric-card' }: MetricCardProps) {
  const t = TONE[tone];
  const good = delta?.positiveIsGood ?? true;
  const deltaTone = !delta || delta.trend === 'flat' ? 'flat' : (delta.trend === 'up') === good ? 'good' : 'bad';
  const showRing = progress !== undefined && !sparkline;
  return (
    <Card appearance="border" spacing="sm" selected={selected} onClick={onClick} dataId={dataId} className={cn('min-w-0', className)}>
      <div className="flex items-center gap-2">
        {icon && (
          <span className={cn('flex size-8 shrink-0 items-center justify-center rounded-full', t.chip)}>
            <Icon glyph={icon} size={16} />
          </span>
        )}
        <span className="min-w-0 flex-1 truncate text-body-small font-medium text-content-neutral-light" data-id={`${dataId}-label`}>
          {label}
        </span>
        {onClick && <Icon glyph={IconArrowRightLine} size={16} className="shrink-0 text-content-neutral-light" />}
      </div>
      <div className="flex items-end gap-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex items-baseline gap-1">
            <span key={String(value)} className="animate-pop text-heading-3 font-bold text-content-neutral-strongest tabular-nums" data-id={`${dataId}-value`}>
              {value}
            </span>
            {unit && <span className="text-body-base text-content-neutral-light">{unit}</span>}
          </span>
          {delta && (
            <span className={cn('inline-flex w-fit items-center gap-1 rounded-full px-2 py-0.5 text-body-small font-medium', DELTA[deltaTone])} data-id={`${dataId}-delta`}>
              {delta.trend !== 'flat' && <Icon glyph={delta.trend === 'up' ? IconTrendUp01Line : IconTrendDown01Line} size={16} />}
              {delta.value}
            </span>
          )}
        </div>
        {showRing && <Ring value={progress} className={t.line} />}
      </div>
      {sparkline && sparkline.length > 1 && (chart === 'bar' ? <Bars data={sparkline} className={t.line} /> : <Sparkline data={sparkline} className={t.line} />)}
      {caption && <span className="text-body-small text-content-neutral-light">{caption}</span>}
    </Card>
  );
}
