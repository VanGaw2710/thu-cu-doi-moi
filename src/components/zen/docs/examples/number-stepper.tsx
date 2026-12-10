'use client';

import { useState } from 'react';
import { NumberStepper } from '@/components/zen/atoms/NumberStepper/NumberStepper';
import { RangeSlider } from '@/components/zen/atoms/RangeSlider/RangeSlider';

const vnd = (v: number) => `${v.toLocaleString('vi-VN')}đ`;

export function Demo() {
  const [people, setPeople] = useState(2);
  const [radius, setRadius] = useState(5);
  const [budget, setBudget] = useState<[number, number]>([200000, 1500000]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 rounded-lg bg-bg-surface p-4 pt-8">
      <div className="flex items-center justify-between gap-3">
        <span className="text-body-base font-medium text-content-neutral-strongest">Số người</span>
        <NumberStepper value={people} onChange={setPeople} min={1} max={10} unit="người" label="Số người" dataId="ns-people" />
      </div>
      <RangeSlider label="Bán kính" value={radius} onChange={setRadius} min={1} max={20} formatValue={(v) => `${v} km`} dataId="rs-radius" />
      <RangeSlider label="Ngân sách" value={budget} onChange={setBudget} min={0} max={3000000} step={50000} formatValue={vnd} dataId="rs-budget" />
    </div>
  );
}

export function Sizes() {
  const [a, setA] = useState(12);
  const [b, setB] = useState(1);
  const [c, setC] = useState(40);
  return (
    <div className="flex w-full max-w-sm flex-col gap-6 pt-8">
      <div className="flex flex-wrap items-center gap-3">
        <NumberStepper value={a} onChange={setA} step={6} max={48} unit="hộp" dataId="ns-md" />
        <NumberStepper size="sm" value={b} onChange={setB} min={1} max={5} dataId="ns-sm" />
        <NumberStepper value={3} onChange={() => {}} disabled dataId="ns-disabled" />
      </div>
      <RangeSlider label="Mức pin tối thiểu" value={c} onChange={setC} step={10} showTicks formatValue={(v) => `${v}%`} dataId="rs-ticks" />
      <RangeSlider label="Đã khoá" value={60} onChange={() => {}} disabled formatValue={(v) => `${v}%`} dataId="rs-disabled" />
    </div>
  );
}
