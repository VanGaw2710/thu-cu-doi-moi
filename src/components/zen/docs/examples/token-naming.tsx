'use client';

import { useState } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { TokenChip } from '@/components/zen/docs/TokenChip';

const LAYERS = [
  { k: 'Category', ex: 'Color', note: 'Color · Spacing · Corner-Radius · Typography · Shadow' },
  { k: 'Property', ex: 'Background', note: 'Content · Background · Border · Focus · Shadow' },
  { k: 'Role', ex: 'Accent', note: 'Neutral · Accent · Positive · Negative · Warning · Info · Inverse · Support/{Hue}' },
  { k: 'Level', ex: 'Solid', note: 'Solid · Subtle · Pale · Flat · Ghost · Soft · Deep' },
  { k: 'State', ex: 'Hover', note: 'Default · Hover · Pressed · Selected · Disabled' },
];

export function Structure() {
  const [hl, setHl] = useState(2);
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <div className="flex flex-wrap items-center justify-center gap-1 text-heading-4 font-semibold">
        {LAYERS.map((l, i) => (
          <span key={l.k} className="flex items-center gap-1">
            <button
              type="button"
              onMouseEnter={() => setHl(i)}
              onFocus={() => setHl(i)}
              className={cn(
                'pressable rounded-xl px-2 py-1',
                hl === i ? 'bg-bg-accent-solid text-content-on-accent' : 'bg-bg-neutral-subtle hover:bg-bg-neutral-subtle-hover',
              )}
            >
              {l.ex}
            </button>
            {i < LAYERS.length - 1 && <span className="text-content-neutral-light">/</span>}
          </span>
        ))}
      </div>
      <div key={hl} className="animate-slide-up text-center">
        <p className="text-body-extra font-semibold">{LAYERS[hl].k}</p>
        <p className="text-body-base text-content-neutral-base">{LAYERS[hl].note}</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 text-body-small">
        <span className="text-content-neutral-light">→ CSS</span>
        <TokenChip value="--color-bg-accent-solid-hover" />
        <span className="text-content-neutral-light">→ class</span>
        <TokenChip value="hover:bg-bg-accent-solid-hover" />
      </div>
    </div>
  );
}

const MAP = [
  ['Color/Content/Neutral/Strongest', '--color-content-neutral-strongest', 'text-content-neutral-strongest'],
  ['Color/Background/Canvas/Default', '--color-bg-canvas', 'bg-bg-canvas'],
  ['Color/Background/Accent/Subtle/Hover', '--color-bg-accent-subtle-hover', 'hover:bg-bg-accent-subtle-hover'],
  ['Color/Border/Neutral/Subtle/Default', '--color-border-neutral-subtle', 'border-border-neutral-subtle'],
  ['Button-Primary/Background/Default', '--c-button-primary-bg', 'bg-(--c-button-primary-bg)'],
  ['Checkbox/Background/Seclected/Default', '--c-checkbox-bg-selected', 'bg-(--c-checkbox-bg-selected)'],
  ['Button/Size/Medium', '--button-md-h', 'h-(--button-md-h)'],
  ['Input/Spacing/Large/Horizontal-Padding', '--input-lg-px', 'px-(--input-lg-px)'],
  ['Spacing/Gap/Medium', '--zen-gap-md', 'gap-(--zen-gap-md) · gap-4'],
  ['Corner-Radius/Action/Medium', '--radius-action-md', 'rounded-action-md'],
  ['Body/Base/Regular (text style)', '--text-body-base', 'text-body-base font-regular'],
  ['Shadow/Bottom/Level-2 (effect)', '--shadow-bottom-2', 'shadow-bottom-2'],
];

export function Mapping() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-body-small">
        <thead className="text-content-neutral-light">
          <tr><th className="py-2 font-medium">Figma</th><th className="py-2 font-medium">CSS var</th><th className="py-2 font-medium">Tailwind class</th></tr>
        </thead>
        <tbody>
          {MAP.map(([f, c, t], i) => (
            <tr key={f} className="animate-fade-in border-t border-border-neutral-pale transition-colors hover:bg-bg-neutral-pale" style={{ animationDelay: `${i * 30}ms` }}>
              <td className="py-2 pr-3 font-medium">{f}</td>
              <td className="py-2 pr-3"><TokenChip value={c} /></td>
              <td className="py-2"><TokenChip value={t} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
