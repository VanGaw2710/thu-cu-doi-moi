'use client';

import { useState } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconCheckLine, IconCopyLine } from '@/components/zen/atoms/Icon/icons';

/** Chip hiển thị tên token/class — bấm để copy. Animation: icon pop khi copy, nền hover. */
export function TokenChip({ value, className }: { value: string; className?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      type="button"
      title={`Copy ${value}`}
      onClick={() => {
        navigator.clipboard.writeText(value);
        setOk(true);
        setTimeout(() => setOk(false), 1200);
      }}
      className={cn(
        'pressable group/tc inline-flex max-w-full items-center gap-1 rounded-xs bg-bg-neutral-subtle px-1.5 py-0.5 text-left font-mono text-[11.5px] leading-4 tracking-normal text-content-neutral-strongest hover:bg-bg-neutral-subtle-hover',
        className,
      )}
    >
      <span className="truncate">{value}</span>
      <span key={String(ok)} className={cn('inline-flex shrink-0 animate-pop', !ok && 'opacity-0 transition-opacity group-hover/tc:opacity-60')}>
        <Icon glyph={ok ? IconCheckLine : IconCopyLine} size={12} />
      </span>
    </button>
  );
}
