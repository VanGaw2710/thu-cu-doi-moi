'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Chip } from '@/components/zen/atoms/Chip/Chip';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { IconChevronLeft01Line, IconChevronRight01Line } from '@/components/zen/atoms/Icon/icons';

export type DateStatus = 'accent' | 'warning' | 'negative';

export type DatePickerProps = {
  /** 'strip' = dải ngày trượt ngang (mobile) · 'calendar' = lịch tháng */
  mode?: 'strip' | 'calendar';
  value?: Date | null;
  onChange: (date: Date) => void;
  /**
   * Ngày neo: đầu dải (strip) / tháng hiển thị đầu tiên (calendar). Mặc định value → minDate.
   * LUÔN truyền 1 trong 3 — không truyền thì dùng ngày hiện tại của máy, có thể lệch giữa server (UTC) và client.
   */
  startDate?: Date;
  /** Số ngày của dải strip */
  days?: number;
  minDate?: Date;
  maxDate?: Date;
  /** VD Hôm nay · Ngày mai · +7 ngày */
  quickPresets?: { label: string; date: Date }[];
  showTimeSlots?: boolean;
  timeSlots?: string[];
  selectedTime?: string;
  onTimeChange?: (time: string) => void;
  /** Chấm trạng thái dưới ngày (lịch hẹn, hạn dùng sắp hết…) */
  highlightDates?: { date: Date; status?: DateStatus }[];
  className?: string;
  dataId?: string;
};

const WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const DOT: Record<DateStatus, string> = { accent: 'bg-bg-accent-solid', warning: 'bg-bg-warning-solid', negative: 'bg-bg-negative-solid' };
const day0 = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const key = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

/**
 * Date Picker — DỰNG. Strip: ô ngày cuộn ngang snap, ngày chọn tự cuộn vào giữa. Calendar: lưới tháng bắt đầu Thứ 2.
 * Animation: ô chọn nền accent + animate-pop · đổi tháng trượt theo hướng (slide-in-right / zen-slide-in-left) ·
 * ô ngày pressable, hover nền ease-standard · khung giờ là Chip (smooth).
 */
export function DatePicker({
  mode = 'strip',
  value,
  onChange,
  startDate,
  days = 14,
  minDate,
  maxDate,
  quickPresets,
  showTimeSlots,
  timeSlots = [],
  selectedTime,
  onTimeChange,
  highlightDates = [],
  className,
  dataId = 'date-picker',
}: DatePickerProps) {
  const anchor = day0(startDate ?? value ?? minDate ?? new Date());
  const [month, setMonth] = useState(() => new Date((value ?? anchor).getFullYear(), (value ?? anchor).getMonth(), 1));
  const [dir, setDir] = useState<1 | -1>(1);
  const stripRef = useRef<HTMLDivElement>(null);
  const marks = new Map(highlightDates.map((h) => [key(h.date), h.status ?? 'accent']));
  const out = (d: Date) => (minDate && d < day0(minDate)) || (maxDate && d > day0(maxDate));

  /* Ngày chọn đổi → cuộn ô vào giữa dải / nhảy sang tháng chứa nó */
  useEffect(() => {
    if (!value) return;
    if (mode === 'strip') stripRef.current?.querySelector<HTMLElement>(`[data-day="${key(value)}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    else if (value.getMonth() !== month.getMonth() || value.getFullYear() !== month.getFullYear()) {
      setDir(value > month ? 1 : -1);
      setMonth(new Date(value.getFullYear(), value.getMonth(), 1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, mode]);

  /* Hàm render (không phải component con) — tránh remount mỗi lần render làm mất focus */
  const renderDay = (d: Date, size: 'strip' | 'cell') => {
    const sel = same(d, value);
    const disabled = !!out(d);
    const mark = marks.get(key(d)) as DateStatus | undefined;
    return (
      <button
        key={key(d)}
        type="button"
        disabled={disabled}
        aria-pressed={sel}
        aria-label={`${WD[d.getDay()]} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`}
        onClick={() => onChange(d)}
        data-day={key(d)}
        data-id={`${dataId}-day-${key(d)}`}
        className={cn(
          'pressable relative flex shrink-0 flex-col items-center justify-center',
          size === 'strip' ? 'h-16 w-12 snap-center gap-0.5 rounded-base' : 'aspect-square w-full rounded-full',
          /* Màu loại trừ nhau — cn không gộp class trùng thuộc tính */
          sel ? 'animate-pop bg-bg-accent-solid text-content-on-accent' : disabled ? 'cursor-not-allowed text-content-disabled' : 'text-content-neutral-strongest hover:bg-bg-neutral-flat-hover',
        )}
      >
        {size === 'strip' && <span className={cn('text-body-small', sel ? 'text-content-on-accent' : disabled ? 'text-content-disabled' : 'text-content-neutral-light')}>{WD[d.getDay()]}</span>}
        <span className={cn('tabular-nums', size === 'strip' ? 'text-body-extra font-bold' : 'text-body-base font-medium')}>{d.getDate()}</span>
        {mark && <span className={cn('absolute bottom-1 size-1 rounded-full', sel ? 'bg-bg-white-solid' : DOT[mark])} />}
      </button>
    );
  };

  /* Lưới tháng: bắt đầu Thứ 2 */
  const lead = (month.getDay() + 6) % 7;
  const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells: (Date | null)[] = [...Array(lead).fill(null), ...Array.from({ length: total }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const shift = (n: 1 | -1) => {
    setDir(n);
    setMonth((m) => new Date(m.getFullYear(), m.getMonth() + n, 1));
  };
  const prevOut = minDate && new Date(month.getFullYear(), month.getMonth(), 0) < day0(minDate);
  const nextOut = maxDate && new Date(month.getFullYear(), month.getMonth() + 1, 1) > day0(maxDate);

  return (
    <div className={cn('flex w-full flex-col gap-3', className)} data-id={dataId}>
      {quickPresets && quickPresets.length > 0 && (
        <div className="no-scrollbar flex gap-2 overflow-x-auto" data-id={`${dataId}-presets`}>
          {quickPresets.map((p) => (
            <Chip key={p.label} size="sm" selected={same(p.date, value)} disabled={!!out(day0(p.date))} onClick={() => onChange(day0(p.date))} dataId={`${dataId}-preset-${p.label}`}>
              {p.label}
            </Chip>
          ))}
        </div>
      )}

      {mode === 'strip' ? (
        <div ref={stripRef} className="no-scrollbar -mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 py-1" role="group" aria-label="Chọn ngày" data-id={`${dataId}-strip`}>
          {Array.from({ length: days }, (_, i) => renderDay(addDays(anchor, i), 'strip'))}
        </div>
      ) : (
        <div className="flex flex-col gap-2" data-id={`${dataId}-calendar`}>
          <div className="flex items-center gap-2">
            <span key={key(month)} className="flex-1 animate-fade-in pl-1 text-body-extra font-bold text-content-neutral-strongest" aria-live="polite">
              Tháng {month.getMonth() + 1}, {month.getFullYear()}
            </span>
            <IconButton icon={IconChevronLeft01Line} label="Tháng trước" level="flat" size="sm" disabled={!!prevOut} onClick={() => shift(-1)} dataId={`${dataId}-prev`} />
            <IconButton icon={IconChevronRight01Line} label="Tháng sau" level="flat" size="sm" disabled={!!nextOut} onClick={() => shift(1)} dataId={`${dataId}-next`} />
          </div>
          <div className="grid grid-cols-7 gap-1 text-center text-body-small text-content-neutral-light">
            {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((w) => (
              <span key={w}>{w}</span>
            ))}
          </div>
          <div
            key={key(month)}
            className={cn('grid grid-cols-7 gap-1', dir === 1 ? 'animate-slide-in-right' : 'animate-[zen-slide-in-left_var(--motion-slow)_var(--ease-smooth)_both]')}
            role="group"
            aria-label={`Tháng ${month.getMonth() + 1}`}
          >
            {cells.map((d, i) => (d ? renderDay(d, 'cell') : <span key={`e${i}`} />))}
          </div>
        </div>
      )}

      {showTimeSlots && timeSlots.length > 0 && (
        <div className="flex flex-col gap-2" data-id={`${dataId}-times`}>
          <span className="text-body-small font-medium text-content-neutral-light">Khung giờ</span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Khung giờ">
            {timeSlots.map((t) => (
              <Chip key={t} size="sm" level="secondary" selected={t === selectedTime} onClick={() => onTimeChange?.(t)} role="radio" aria-checked={t === selectedTime} dataId={`${dataId}-time-${t}`}>
                {t}
              </Chip>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
