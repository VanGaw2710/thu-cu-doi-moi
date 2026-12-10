'use client';

import { useState } from 'react';
import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';

export function Scale() {
  const [kind, setKind] = useState<'gap' | 'pad'>('gap');
  const list = tokens.spacing.filter((s) => s.cssVar.includes(`-${kind}-`));
  return (
    <div className="flex w-full flex-col gap-4">
      <Segmented size="sm" value={kind} onChange={(x) => setKind(x as 'gap' | 'pad')} options={[{ value: 'gap', label: 'Gap' }, { value: 'pad', label: 'Padding' }]} />
      <div key={kind} className="flex flex-col gap-2">
        {list.map((s, i) => (
          <div key={s.name} className="group/sp grid grid-cols-[110px_1fr] items-center gap-3 sm:grid-cols-[150px_150px_1fr]">
            <span className="text-body-small font-medium">{s.name.replace('Spacing/', '')}</span>
            <TokenChip value={s.cssVar} className="hidden sm:inline-flex" />
            <div className="flex items-center gap-3">
              <span
                className="h-6 origin-left animate-[zen-grow_480ms_var(--ease-smooth)_both] rounded-xs bg-bg-accent-solid transition-all duration-(--motion-base) group-hover/sp:bg-bg-accent-solid-hover"
                style={{ width: s.value * 2, animationDelay: `${i * 30}ms` }}
              />
              <span className="font-mono text-[11px] tracking-normal text-content-neutral-light">{s.value}px · {s.value / 4 === Math.round(s.value / 4) ? `${kind === 'gap' ? 'gap' : 'p'}-${s.value / 4}` : '—'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Usage() {
  const [gap, setGap] = useState('16');
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <Segmented size="sm" value={gap} onChange={setGap} options={['8', '12', '16', '24', '32'].map((x) => ({ value: x, label: `${x}px` }))} />
      <div className="flex w-full max-w-md flex-col rounded-2xl bg-bg-neutral-pale p-4 transition-[gap] duration-(--motion-slow) ease-smooth" style={{ gap: Number(gap) }}>
        {['Annual Leave', 'Sick Leave', 'Unpaid Leave'].map((t) => (
          <div key={t} className="rounded-xl bg-bg-surface p-4 shadow-bottom-1">
            <p className="text-body-base font-semibold">{t}</p>
            <p className="text-body-small text-content-neutral-light">Card padding small = 16 (Spacing/Padding/Medium)</p>
          </div>
        ))}
      </div>
    </div>
  );
}
