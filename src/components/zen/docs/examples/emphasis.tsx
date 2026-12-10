'use client';

import { useState } from 'react';
import { TokenChip } from '@/components/zen/docs/TokenChip';

export function Levels() {
  const [on, setOn] = useState(1);
  const items = [
    { w: 'font-regular', label: 'Regular · 400', desc: 'Nội dung, mô tả' },
    { w: 'font-medium', label: 'Medium · 500', desc: 'Nhãn, item danh sách, badge' },
    { w: 'font-bold', label: 'Bold · 600', desc: 'Tiêu đề, nút, số nhấn' },
  ];
  return (
    <div className="flex w-full flex-col gap-2">
      {items.map((it, i) => (
        <button
          key={it.w}
          type="button"
          onClick={() => setOn(i)}
          className={`pressable flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-left ${on === i ? 'bg-bg-neutral-subtle' : 'hover:bg-bg-neutral-pale'}`}
        >
          <span className={`text-heading-4 ${it.w}`}>{it.label}</span>
          <span className="hidden text-body-small text-content-neutral-light sm:block">{it.desc}</span>
          <TokenChip value={it.w} />
        </button>
      ))}
      <div className="mt-2 flex items-center gap-4 rounded-2xl border-(length:--border-active) border-border-active-neutral-solid p-4">
        <span className="text-body-base font-medium">Emphasis/Border-Weight/Active = 2px</span>
        <TokenChip value="border-(length:--border-active)" />
      </div>
    </div>
  );
}
