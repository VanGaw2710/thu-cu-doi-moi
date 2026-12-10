'use client';

import { useState } from 'react';
import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { TokenChip } from '@/components/zen/docs/TokenChip';

const CLS: Record<string, string> = {
  '--shadow-bottom-1': 'shadow-bottom-1', '--shadow-bottom-2': 'shadow-bottom-2', '--shadow-bottom-3': 'shadow-bottom-3', '--shadow-bottom-4': 'shadow-bottom-4',
  '--shadow-top-1': 'shadow-top-1', '--shadow-top-2': 'shadow-top-2', '--shadow-top-3': 'shadow-top-3', '--shadow-top-4': 'shadow-top-4',
  '--shadow-action': 'shadow-action', '--shadow-action-tertiary': 'shadow-action-tertiary', '--shadow-container': 'shadow-container',
  '--shadow-popover': 'shadow-popover', '--shadow-input': 'shadow-input', '--shadow-card-overlay': 'shadow-card-overlay', '--shadow-neo': 'shadow-neo',
};

export function Elevation() {
  const levels = ['--shadow-bottom-1', '--shadow-bottom-2', '--shadow-bottom-3', '--shadow-bottom-4'];
  const [lift, setLift] = useState<string | null>(null);
  return (
    <div className="grid w-full grid-cols-2 gap-6 bg-bg-canvas p-2 sm:grid-cols-4">
      {levels.map((k, i) => (
        <div
          key={k}
          onMouseEnter={() => setLift(k)}
          onMouseLeave={() => setLift(null)}
          onFocus={() => setLift(k)}
          onBlur={() => setLift(null)}
          className={`${CLS[k]} flex h-32 flex-col items-start justify-between rounded-2xl bg-bg-surface p-4 text-left transition-transform duration-(--motion-slow) ease-smooth ${lift === k ? '-translate-y-2' : ''}`}
        >
          <span className="text-heading-4 font-semibold">Level {i + 1}</span>
          <TokenChip value={CLS[k]} />
        </div>
      ))}
    </div>
  );
}

export function Top() {
  return (
    <div className="grid w-full grid-cols-2 gap-6 p-2 pt-8 sm:grid-cols-4">
      {['--shadow-top-1', '--shadow-top-2', '--shadow-top-3', '--shadow-top-4'].map((k, i) => (
        <div key={k} className={`${CLS[k]} flex h-24 animate-slide-up items-end rounded-2xl bg-bg-surface p-4`} style={{ animationDelay: `${i * 60}ms` }}>
          <TokenChip value={CLS[k]} />
        </div>
      ))}
    </div>
  );
}

export function Effects() {
  const list = tokens.effects.filter((e) => !e.cssVar.includes('bottom') && !e.cssVar.includes('top'));
  return (
    <div className="relative w-full overflow-hidden rounded-2xl p-6" style={{ background: 'url(/zen/images/3.jpg) center/cover' }}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((e) => (
          <div
            key={e.name}
            className={`${CLS[e.cssVar]} ${e.blur ? 'glass bg-bg-popover' : 'bg-bg-surface'} rounded-2xl p-4 transition-transform duration-(--motion-base) ease-smooth hover:scale-[1.03]`}
          >
            <p className="text-body-base font-semibold">{e.name}</p>
            <TokenChip value={CLS[e.cssVar]} />
            {e.blur && <p className="mt-1 text-caption text-content-neutral-base">+ backdrop blur {e.blur}px</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
