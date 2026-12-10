'use client';

import { useState } from 'react';
import { Button } from '@/components/zen/atoms/Button/Button';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { IconPlayLine } from '@/components/zen/atoms/Icon/icons';

const DURATIONS = [
  { v: '--motion-instant', ms: 120, use: 'Ấn xuống (press), tooltip ẩn' },
  { v: '--motion-fast', ms: 200, use: 'Hover, đổi màu, biến mất' },
  { v: '--motion-base', ms: 300, use: 'Fade, hover nâng, knob, pop, nhả nút' },
  { v: '--motion-slow', ms: 450, use: 'Scale-in, slide' },
  { v: '--motion-slower', ms: 600, use: 'Sheet, drawer, layout lớn' },
];
const EASINGS = [
  { cls: 'ease-standard', v: 'cubic-bezier(0.2, 0, 0, 1)', use: 'Đổi màu, fade — không nảy', squash: '' },
  { cls: 'ease-smooth', v: 'cubic-bezier(0.22, 1, 0.36, 1)', use: 'MẶC ĐỊNH — xuất hiện, trượt, hover, knob, sheet', squash: '' },
  { cls: 'ease-emphasized', v: 'spring ζ 0.72 · vượt 4%', use: 'Chỉ cảnh báo', squash: 'animate-squash-soft' },
  { cls: 'ease-spring', v: 'spring ζ 0.5 · vượt 16%', use: 'Chỉ cảnh báo', squash: 'animate-squash' },
  { cls: 'ease-bounce', v: 'spring ζ 0.36 · vượt 30%', use: 'Chỉ cảnh báo (warning / negative)', squash: 'animate-squash-strong' },
  { cls: 'ease-exit', v: 'cubic-bezier(0.4, 0, 1, 1)', use: 'Thoát / đóng', squash: '' },
];

export function Easing() {
  const [k, setK] = useState(0);
  const run = k % 2 === 1;
  return (
    <div className="flex w-full flex-col gap-4">
      <Button level="tertiary" leadingIcon={IconPlayLine} onClick={() => setK((x) => x + 1)} className="self-start">
        {run ? 'Quay lại' : 'Chạy thử'}
      </Button>
      {EASINGS.map((e) => (
        <div key={e.cls} className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[200px_1fr]">
          <div className="flex flex-col gap-1">
            <TokenChip value={e.cls} className="self-start" />
            <span className="text-caption text-content-neutral-light">{e.use}</span>
          </div>
          <div className="relative h-10 rounded-full bg-bg-neutral-pale">
            {/* Vạch xuất phát 20% · đích 75% — chừa 2 đầu cho bóng vượt rồi dội lại mà không lọt khỏi khung */}
            <span className="absolute inset-y-1 left-[20%] w-0.5 rounded-full bg-border-neutral-subtle" />
            <span className="absolute inset-y-1 left-[75%] w-0.5 rounded-full bg-border-neutral-subtle" />
            <span
              className={`${e.cls} absolute top-1 size-8 transition-[left] duration-(--motion-slower)`}
              style={{ left: run ? 'calc(75% - 32px)' : '20%' }}
            >
              {/* Biến dạng (squash & stretch) chạy cùng nhịp nảy — key đổi theo run để phát lại mỗi lần bấm */}
              <span key={k} className={`block size-full rounded-full bg-bg-accent-solid shadow-bottom-1 ${k ? e.squash : ''}`} />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export function Duration() {
  const [k, setK] = useState(0);
  return (
    <div className="flex w-full flex-col gap-3">
      <Button level="tertiary" leadingIcon={IconPlayLine} onClick={() => setK((x) => x + 1)} className="self-start">Phát lại</Button>
      {DURATIONS.map((d) => (
        <div key={d.v} className="grid grid-cols-[140px_1fr] items-center gap-3 sm:grid-cols-[160px_220px_1fr]">
          <TokenChip value={d.v} />
          <span className="hidden text-body-small text-content-neutral-light sm:block">{d.ms}ms · {d.use}</span>
          <div className="h-3 overflow-hidden rounded-full bg-bg-neutral-subtle">
            <span key={k} className="block h-full origin-left rounded-full bg-bg-neutral-solid" style={{ animation: `zen-grow ${d.ms * 3}ms var(--ease-standard) both` }} />
          </div>
        </div>
      ))}
      <p className="text-caption text-content-neutral-light">Thanh minh hoạ chạy chậm ×3 để dễ so sánh.</p>
    </div>
  );
}

const KEYFRAMES = ['animate-fade-in', 'animate-scale-in', 'animate-slide-up', 'animate-slide-down', 'animate-slide-in-right', 'animate-pop', 'animate-pop-bounce', 'animate-squash', 'animate-squash-strong', 'animate-shake', 'animate-spin', 'animate-float', 'animate-ping', 'animate-shimmer', 'animate-indeterminate'];

export function Keyframes() {
  const [k, setK] = useState(0);
  return (
    <div className="flex w-full flex-col gap-4">
      <Button level="tertiary" leadingIcon={IconPlayLine} onClick={() => setK((x) => x + 1)} className="self-start">Phát lại tất cả</Button>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {KEYFRAMES.map((a) => (
          <div key={a} className="flex flex-col items-center gap-3 rounded-2xl border border-border-neutral-pale p-4">
            <div className="relative flex h-16 w-full items-center justify-center overflow-hidden">
              {a === 'animate-shimmer' ? (
                <span key={k} className="h-4 w-full animate-shimmer rounded-full bg-[linear-gradient(90deg,var(--color-bg-neutral-subtle)_25%,var(--color-bg-neutral-subtle-pressed)_50%,var(--color-bg-neutral-subtle)_75%)] bg-[length:200%_100%]" />
              ) : a === 'animate-indeterminate' ? (
                <span className="h-2 w-full overflow-hidden rounded-full bg-bg-neutral-subtle"><span key={k} className="block h-full w-2/5 animate-indeterminate rounded-full bg-bg-neutral-solid" /></span>
              ) : a === 'animate-ping' ? (
                <span className="relative size-4"><span key={k} className="absolute inset-0 animate-ping rounded-full bg-bg-positive-solid" /><span className="absolute inset-0 rounded-full bg-bg-positive-solid" /></span>
              ) : a === 'animate-spin' ? (
                <span key={k} className="size-8 animate-spin rounded-full border-3 border-content-neutral-strongest border-r-transparent" />
              ) : (
                <span key={k} className={`${a} size-10 rounded-xl bg-bg-accent-solid`} />
              )}
            </div>
            <TokenChip value={a} />
          </div>
        ))}
      </div>
    </div>
  );
}
