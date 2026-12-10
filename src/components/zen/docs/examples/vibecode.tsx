'use client';

import { useState } from 'react';
import { CodeBlock } from '@/components/zen/docs/CodeBlock';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconCheckCircleSolid, IconCircleLine } from '@/components/zen/atoms/Icon/icons';

const PROMPT = `Đọc CLAUDE.md và ai/ZEN-KAIZ-DS.md trong repo ZEN-KAIZ-DS.
Dựng màn hình [tên màn hình] cho [persona] tại src/app/[slug]/page.tsx, khung mobile 390px.
Luồng: [bước 1] → [bước 2] → [bước 3].
Chỉ dùng component trong src/components và token trong src/styles/tokens.css.
Mọi tương tác phải có animation theo trang Motion. Có trạng thái empty/loading/error.
Chạy trên http://localhost:4190, tự verify 375px + 1280px, light + dark.`;

export function Prompt() {
  return <CodeBlock code={PROMPT} className="w-full" />;
}

const ITEMS = [
  'Mỗi màn hình có 1 CTA primary duy nhất, CTA mobile dùng Button lg',
  'Có đủ: default · pressed · disabled · error · empty · loading',
  'Overlay mobile: Bottom Sheet thay Modal',
  'Không còn hex/px tự gõ, không emoji làm icon',
  'Bật thử Dark + Brand Emphasis để chắc token đúng',
];

export function Checklist() {
  const [done, setDone] = useState<number[]>([]);
  return (
    <ul className="flex w-full max-w-xl flex-col gap-1">
      {ITEMS.map((t, i) => {
        const on = done.includes(i);
        return (
          <li key={t}>
            <button
              type="button"
              onClick={() => setDone((d) => (on ? d.filter((x) => x !== i) : [...d, i]))}
              className="pressable flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-bg-neutral-pale"
            >
              <span key={String(on)} className="animate-pop">
                <Icon glyph={on ? IconCheckCircleSolid : IconCircleLine} className={on ? 'text-content-positive-light' : 'text-content-neutral-light'} />
              </span>
              <span className={on ? 'text-content-neutral-light line-through' : ''}>{t}</span>
            </button>
          </li>
        );
      })}
      <li className="px-3 pt-2 text-body-small text-content-neutral-light">{done.length}/{ITEMS.length} xong</li>
    </ul>
  );
}
