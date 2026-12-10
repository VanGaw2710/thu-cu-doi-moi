'use client';

import { useState } from 'react';
import { ColorSelector, ColorSwatch } from '@/components/zen/atoms/ColorSelector/ColorSelector';

// DỰNG: màu sản phẩm thật không có trong token → truyền giá trị động; màu hệ thống → CSS var token
const IPHONE = [
  { value: 'natural', name: 'Titan tự nhiên', color: 'var(--color-bg-support-golden-soft)', light: true },
  { value: 'black', name: 'Titan đen', color: 'var(--color-bg-black-solid)' },
  { value: 'white', name: 'Titan trắng', color: 'var(--color-bg-white-solid)', light: true },
  { value: 'desert', name: 'Titan sa mạc', color: 'var(--color-bg-support-bronze-soft)', light: true },
];

export function Demo() {
  const [c, setC] = useState('natural');
  const cur = IPHONE.find((x) => x.value === c)!;
  return (
    <div className="flex flex-col items-center gap-3" data-id="pdp-color">
      <p className="text-body-base">
        Màu: <span key={c} className="inline-block animate-fade-in font-semibold">{cur.name}</span>
      </p>
      <ColorSelector label="Chọn màu" colors={IPHONE} value={c} onChange={setC} dataId="pdp-color" />
    </div>
  );
}

export function States() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <div className="flex flex-col items-center gap-2"><ColorSwatch name="Default" color="var(--color-bg-support-blue-solid)" /><span className="text-body-small text-content-neutral-light">Default</span></div>
      <div className="flex flex-col items-center gap-2"><ColorSwatch name="Selected" color="var(--color-bg-support-pink-solid)" selected /><span className="text-body-small text-content-neutral-light">Selected</span></div>
      <div className="flex flex-col items-center gap-2"><ColorSwatch name="Light" color="var(--color-bg-support-yellow-soft)" light selected /><span className="text-body-small text-content-neutral-light">Light</span></div>
      <div className="flex flex-col items-center gap-2"><ColorSwatch name="Teal" color="var(--color-bg-support-teal-solid)" /><span className="text-body-small text-content-neutral-light">Hover / Tab</span></div>
    </div>
  );
}
