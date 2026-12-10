'use client';

import { useMemo, useState } from 'react';
import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { Chip } from '@/components/zen/atoms/Chip/Chip';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconAlertCircleLine, IconAlertTriangleLine, IconCheckCircleLine } from '@/components/zen/atoms/Icon/icons';

type Cell = string | { alias?: string; val: string } | null | undefined;
const v = (c: Cell) => (c && typeof c === 'object' ? c.val : c) || 'transparent';
const alias = (c: Cell) => (c && typeof c === 'object' ? c.alias : undefined);
const CHECKER = 'repeating-conic-gradient(var(--color-bg-neutral-subtle) 0% 25%, transparent 0% 50%) 0 0 / 10px 10px';

/** Ô màu chia đôi Light | Dark — luôn thấy đủ 2 mode */
function Swatch({ light, dark, className = 'h-14' }: { light: string; dark: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-border-neutral-pale ${className}`} style={{ background: CHECKER }}>
      <div className="absolute inset-y-0 left-0 w-1/2 transition-transform duration-(--motion-base) ease-standard" style={{ background: light }} />
      <div className="absolute inset-y-0 right-0 w-1/2" style={{ background: dark }} />
    </div>
  );
}

const GROUPS = ['Content', 'Background', 'Border', 'Focus', 'Shadow'] as const;

export function Semantic() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('Content');
  const [q, setQ] = useState('');
  const list = useMemo(
    () =>
      tokens.semantic.filter(
        (t) => t.name.startsWith(`Color/${group}/`) && !t.name.includes('/Support/') && t.name.toLowerCase().includes(q.toLowerCase()),
      ),
    [group, q],
  );
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Segmented size="sm" value={group} onChange={(x) => setGroup(x as typeof group)} options={GROUPS.map((g) => ({ value: g, label: g }))} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Lọc theo tên (vd accent, hover)…"
          className="h-8 min-w-0 flex-1 rounded-full bg-bg-neutral-pale px-3 text-body-small shadow-input outline-none transition-shadow duration-(--motion-fast) placeholder:text-content-placeholder focus:shadow-bottom-1"
        />
        <span className="text-body-small text-content-neutral-light">{list.length} token · trái Light / phải Dark</span>
      </div>
      <div key={group} className="grid animate-fade-in grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((t, i) => (
          <div
            key={t.name}
            className="group/sw flex animate-slide-up flex-col gap-2 rounded-2xl border border-border-neutral-pale p-3 transition-all duration-(--motion-slow) ease-smooth hover:-translate-y-0.5 hover:shadow-bottom-1"
            style={{ animationDelay: `${Math.min(i, 12) * 20}ms` }}
          >
            <Swatch light={v(t.light)} dark={v(t.dark)} />
            <p className="truncate text-body-small font-medium" title={t.name}>{t.name.replace('Color/', '')}</p>
            <TokenChip value={t.cssVar} />
            <p className="truncate font-mono text-[11px] leading-4 tracking-normal text-content-neutral-light">
              {v(t.light)} · {v(t.dark)}
            </p>
            {alias(t.light) && <p className="truncate text-caption text-content-neutral-light">↳ {alias(t.light)} / {alias(t.dark)}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Component() {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-body-small">
        <thead className="text-content-neutral-light">
          <tr>
            <th className="py-2 pr-3 font-medium">Component token</th>
            <th className="py-2 pr-3 font-medium">CSS var</th>
            <th className="py-2 pr-3 font-medium">Neutral Emphasis (mặc định)</th>
            <th className="py-2 font-medium">Brand Emphasis</th>
          </tr>
        </thead>
        <tbody>
          {tokens.component.map((c) => (
            <tr key={c.name} className="border-t border-border-neutral-pale transition-colors duration-(--motion-fast) hover:bg-bg-neutral-pale">
              <td className="py-2 pr-3 font-medium">{c.name}</td>
              <td className="py-2 pr-3"><TokenChip value={c.cssVar} /></td>
              <td className="py-2 pr-3 text-content-neutral-base">{c.neutralAlias ?? c.neutral}</td>
              <td className="py-2 text-content-neutral-base">{c.brandAlias ?? c.brand}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const HUES = ['Brand', 'Neutral', 'Red', 'Orange', 'Yellow', 'Golden', 'Bronze', 'Brown', 'Green', 'Teal', 'Cyan', 'Blue', 'Indigo', 'Violet', 'Purple', 'Plum', 'Pink', 'Crimson'];
const LEVELS = ['Solid', 'Soft', 'Subtle', 'Pale', 'Deep'] as const;

export function Support() {
  const find = (hue: string, lv: string) => tokens.semantic.find((t) => t.name === `Color/Background/Support/${hue}/${lv}`);
  return (
    <div className="w-full overflow-x-auto">
      <div className="grid min-w-[560px] grid-cols-[96px_repeat(5,1fr)] gap-2 text-body-small">
        <span />
        {LEVELS.map((l) => (
          <span key={l} className="font-medium text-content-neutral-light">{l}</span>
        ))}
        {HUES.map((h) => (
          <div key={h} className="contents">
            <span className="self-center font-medium">{h}</span>
            {LEVELS.map((l) => {
              const t = find(h, l);
              return t ? (
                <button
                  key={l}
                  type="button"
                  title={`${t.cssVar}\n${v(t.light)} / ${v(t.dark)}`}
                  onClick={() => navigator.clipboard.writeText(t.cssVar)}
                  className="pressable rounded-xl hover:scale-105"
                >
                  <Swatch light={v(t.light)} dark={v(t.dark)} className="h-10" />
                </button>
              ) : (
                <span key={l} />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Global() {
  const [mode, setMode] = useState<'Light' | 'Dark'>('Light');
  const names = Object.keys(tokens.ramps).filter((k) => !k.endsWith('-Alpha'));
  const ramps = tokens.ramps as Record<string, { Light: string[]; Dark: string[] }>;
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-center gap-3">
        <Segmented size="sm" value={mode} onChange={(x) => setMode(x as typeof mode)} options={[{ value: 'Light', label: 'Zen-Light' }, { value: 'Dark', label: 'Zen-Dark' }]} />
        <span className="text-body-small text-content-neutral-light">{names.length} dải × 12 bước (+ dải Alpha) — KHÔNG dùng trực tiếp, đi qua semantic</span>
      </div>
      <div key={mode} className="flex animate-fade-in flex-col gap-1.5 overflow-x-auto">
        <div className="grid min-w-[640px] grid-cols-[88px_repeat(12,1fr)] gap-1.5 text-caption text-content-neutral-light">
          <span />
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className="text-center">{i + 1}</span>
          ))}
        </div>
        {names.map((n) => (
          <div key={n} className="grid min-w-[640px] grid-cols-[88px_repeat(12,1fr)] gap-1.5">
            <span className="self-center text-body-small font-medium">{n}</span>
            {ramps[n][mode].map((c, i) => (
              <button
                key={i}
                type="button"
                title={`Zen-${mode}/${n}/${i + 1} = ${c}`}
                onClick={() => navigator.clipboard.writeText(c)}
                className="pressable h-9 rounded-sm ring-1 ring-border-neutral-pale ring-inset transition-transform hover:z-10 hover:scale-110"
                style={{ background: c }}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Dải 12 bước dùng chung cho các template DỰNG — bấm ô copy CSS var, ô viền đậm = màu gốc */
type RampRowProps = { title: string; sub: string; cssPrefix: string; steps: readonly string[]; anchor: number; dataId: string };

function RampHeader() {
  return (
    <div className="grid min-w-[640px] grid-cols-[112px_repeat(12,1fr)] gap-1.5 text-caption text-content-neutral-light">
      <span />
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i} className="text-center">{i + 1}</span>
      ))}
    </div>
  );
}

function RampRow({ title, sub, cssPrefix, steps, anchor, dataId }: RampRowProps) {
  return (
    <div className="grid min-w-[640px] grid-cols-[112px_repeat(12,1fr)] gap-1.5" data-id={dataId}>
      <span className="flex flex-col justify-center">
        <span className="text-body-small font-medium">{title}</span>
        <span className="text-caption text-content-neutral-light">{sub}</span>
      </span>
      {steps.map((c, i) => {
        const isKey = i + 1 === anchor;
        const cssVar = `${cssPrefix}-${i + 1}`;
        return (
          <button
            key={i}
            type="button"
            title={`${cssVar} = ${c}${isKey ? ' (màu gốc)' : ''}`}
            onClick={() => navigator.clipboard.writeText(cssVar)}
            data-id={`${dataId}-${i + 1}`}
            className={`pressable relative h-10 rounded-sm transition-transform duration-(--motion-base) ease-smooth hover:z-10 hover:scale-110 ${isKey ? 'ring-2 ring-content-neutral-strongest ring-offset-2 ring-offset-bg-surface' : 'ring-1 ring-border-neutral-pale ring-inset'}`}
            style={{ background: c }}
          />
        );
      })}
    </div>
  );
}
