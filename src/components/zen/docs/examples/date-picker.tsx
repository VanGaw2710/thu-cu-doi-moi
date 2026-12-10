'use client';

import { useState } from 'react';
import { DatePicker } from '@/components/zen/molecules/DatePicker/DatePicker';

/* DỰNG — ngày neo cố định cho demo (không dùng new Date() để SSR khớp client) */
const BASE = new Date(2026, 10, 14);
const plus = (n: number) => new Date(2026, 10, 14 + n);

export function Demo() {
  const [date, setDate] = useState<Date | null>(BASE);
  const [time, setTime] = useState('09:00');
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <DatePicker
        value={date}
        onChange={setDate}
        startDate={BASE}
        minDate={BASE}
        quickPresets={[
          { label: 'Hôm nay', date: BASE },
          { label: 'Ngày mai', date: plus(1) },
          { label: '+7 ngày', date: plus(7) },
        ]}
        highlightDates={[{ date: plus(2) }, { date: plus(5), status: 'warning' }]}
        showTimeSlots
        timeSlots={['08:00', '09:00', '14:00', '16:30', '19:00']}
        selectedTime={time}
        onTimeChange={setTime}
        dataId="dp-demo"
      />
      {date && (
        <p key={`${date.getTime()}-${time}`} className="animate-fade-in text-body-small text-content-neutral-light" data-id="dp-demo-result">
          Lịch hẹn: <span className="font-medium text-content-neutral-strongest">{time} · {date.getDate()}/{date.getMonth() + 1}/{date.getFullYear()}</span>
        </p>
      )}
    </div>
  );
}

export function Calendar() {
  const [date, setDate] = useState<Date | null>(plus(3));
  return (
    <div className="w-full max-w-sm rounded-lg bg-bg-surface p-4">
      <DatePicker
        mode="calendar"
        value={date}
        onChange={setDate}
        minDate={BASE}
        maxDate={plus(60)}
        highlightDates={[{ date: plus(5), status: 'warning' }, { date: plus(9), status: 'negative' }, { date: plus(20) }]}
        dataId="dp-calendar"
      />
    </div>
  );
}
