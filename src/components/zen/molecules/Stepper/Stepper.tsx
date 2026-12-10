'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motionMs } from '@/components/zen/lib/motion';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconCheckSolid, IconInfoOctagonSolid } from '@/components/zen/atoms/Icon/icons';

export type StepState = 'default' | 'focused' | 'passed' | 'error';
export type StepItem = { title: ReactNode; caption?: ReactNode; content?: ReactNode };

/* Nguồn: Stepper › .Primitives/Stepper/Item — tròn 24, ring focus 3px cách 3px; đường nối 2px */
const ITEM: Record<StepState, string> = {
  default: 'bg-bg-neutral-flat-hover text-content-neutral-light',
  focused: 'bg-bg-neutral-solid text-content-inverse-strongest outline-3 outline-offset-3 outline-(--color-focus-neutral-subtle)',
  passed: 'bg-bg-inverse-solid text-content-neutral-strongest border border-border-active-neutral-solid',
  error: 'bg-bg-negative-subtle text-content-negative-light outline-3 outline-offset-3 outline-(--color-focus-negative-subtle)',
};

/** Item tròn 24 — Style Text (số) / Icon (check · cảnh báo). Animation: đổi màu 450ms, ring nở mượt, icon pop. */
export function StepIndicator({ state, index, indicator = 'text' }: { state: StepState; index: number; indicator?: 'text' | 'icon' }) {
  const showCheck = state === 'passed' && indicator === 'icon';
  const showError = state === 'error';
  return (
    <span
      className={cn(
        'relative inline-flex size-6 shrink-0 items-center justify-center rounded-full text-body-small font-medium transition-[background-color,color,outline-offset,outline-color] duration-(--motion-slow) ease-smooth',
        ITEM[state],
      )}
    >
      {showError ? (
        <Icon key="e" glyph={IconInfoOctagonSolid} size={12} className="animate-pop" />
      ) : showCheck ? (
        <Icon key="c" glyph={IconCheckSolid} size={12} className="animate-pop" />
      ) : (
        <span key={state} className="animate-fade-in">{index + 1}</span>
      )}
    </span>
  );
}

/**
 * Đường nối giữa 2 item gồm 2 nửa: nửa `out` (bên phải/dưới item trước) và nửa `in` (bên trái/trên item sau).
 * Tô 2 nửa nối tiếp nhau như 1 đường liền: tô tới → `out` chạy trước (tăng tốc), `in` chạy sau (giảm tốc);
 * xoá lui → ngược lại. Trước đây 2 nửa cùng chạy một lúc nên nhìn như đường bị gãy làm 2.
 */
function Line({ filled, vertical, part }: { filled: boolean; vertical?: boolean; part: 'in' | 'out' }) {
  // Nửa nào phải đợi nửa kia chạy xong: tô tới thì `in` đợi, xoá lui thì `out` đợi
  const waits = filled ? part === 'in' : part === 'out';
  return (
    <span className={cn('relative overflow-hidden bg-bg-neutral-subtle', vertical ? 'min-h-5 w-0.5 flex-1' : 'h-0.5 min-w-4 flex-1', part === 'out' ? (vertical ? 'rounded-t-full' : 'rounded-l-full') : vertical ? 'rounded-b-full' : 'rounded-r-full')}>
      <span
        className={cn(
          'absolute inset-0 bg-bg-neutral-solid transition-transform duration-(--motion-slow)',
          vertical ? 'origin-top' : 'origin-left',
          // Nửa đầu tăng tốc, nửa sau giảm tốc → 2 đoạn ghép lại thành 1 nhịp liền mạch
          (filled ? part === 'out' : part === 'in') ? 'ease-exit' : 'ease-standard',
          waits && 'delay-(--motion-slow)',
        )}
        style={{ transform: filled ? 'scale(1)' : vertical ? 'scaleY(0)' : 'scaleX(0)' }}
      />
    </span>
  );
}

export type StepperProps = {
  steps: StepItem[];
  /** Bước đang làm (0-based). Bước < current = passed */
  current: number;
  /** Bước bị lỗi (tuỳ chọn) */
  errorIndex?: number;
  orientation?: 'horizontal' | 'vertical';
  /** Bước đã qua hiện số (text) hay dấu check (icon) */
  indicator?: 'text' | 'icon';
  /** @deprecated Dùng `indicator` — `style` trùng prop `style` của React; sẽ gỡ ở bản sau */
  style?: 'text' | 'icon';
  className?: string;
  dataId?: string;
};

/**
 * Stepper — tiến trình nhiều bước. Horizontal: Item trên, tiêu đề dưới. Vertical: Item trái, nội dung bước hiện tại mở ra bên dưới
 * (animate-slide-down). Đổi `current` → đường nối tô dần, item đổi trạng thái có animation.
 */
export function Stepper({ steps, current, errorIndex, orientation = 'horizontal', indicator = 'icon', style: legacyStyle, className, dataId = 'stepper' }: StepperProps) {
  // Tiến tới: item cũ thành passed ngay (đường nối bắt đầu chạy từ nó), item mới CHỈ sáng lên khi đường nối chạy tới nơi
  // (2 nửa × --motion-slow). Lùi lại: đổi ngay vì đường nối rút về phía item đích.
  const [arrived, setArrived] = useState(current);
  const prev = useRef(current);
  useEffect(() => {
    const forward = current > prev.current;
    prev.current = current;
    if (!forward) return setArrived(current);
    const t = setTimeout(() => setArrived(current), motionMs('slow') * 2);
    return () => clearTimeout(t);
  }, [current]);
  const stateOf = (i: number): StepState =>
    i === errorIndex ? 'error' : i < current ? 'passed' : i === current && arrived === current ? 'focused' : 'default';
  const vertical = orientation === 'vertical';
  return (
    <ol data-id={dataId} className={cn('flex w-full', vertical ? 'flex-col' : 'flex-row', className)}>
      {steps.map((s, i) => {
        const st = stateOf(i);
        const first = i === 0;
        const last = i === steps.length - 1;
        return vertical ? (
          <li key={i} className="flex gap-2" aria-current={i === current ? 'step' : undefined} data-id={`${dataId}-step-${i}`}>
            <div className="flex w-6 flex-col items-center gap-2">
              {!first ? <Line vertical part="in" filled={i <= current} /> : <span className="min-h-2 flex-1" />}
              <StepIndicator state={st} index={i} indicator={legacyStyle ?? indicator} />
              {!last ? <Line vertical part="out" filled={i < current} /> : <span className="min-h-2 flex-1" />}
            </div>
            <div className="flex min-w-0 flex-1 flex-col gap-0.5 px-2 py-4">
              <p className={cn('text-body-base font-semibold transition-colors duration-(--motion-base)', st === 'default' ? 'text-content-neutral-light' : 'text-content-neutral-strongest')}>{s.title}</p>
              {s.caption && <p className={cn('text-body-small', st === 'error' ? 'text-content-negative-light' : 'text-content-neutral-light')}>{s.caption}</p>}
              {st === 'focused' && s.content && <div className="mt-3 animate-slide-down">{s.content}</div>}
            </div>
          </li>
        ) : (
          <li key={i} className="flex min-w-0 flex-1 flex-col items-center gap-2" aria-current={i === current ? 'step' : undefined} data-id={`${dataId}-step-${i}`}>
            <div className="flex w-full items-center gap-2">
              {!first ? <Line part="in" filled={i <= current} /> : <span className="flex-1" />}
              <StepIndicator state={st} index={i} indicator={legacyStyle ?? indicator} />
              {!last ? <Line part="out" filled={i < current} /> : <span className="flex-1" />}
            </div>
            <div className="flex w-full flex-col items-center gap-0.5 px-2 text-center">
              <p className={cn('text-body-base font-semibold transition-colors duration-(--motion-base)', st === 'default' ? 'text-content-neutral-light' : 'text-content-neutral-strongest')}>{s.title}</p>
              {s.caption && <p className={cn('text-body-small', st === 'error' ? 'text-content-negative-light' : 'text-content-neutral-light')}>{s.caption}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
