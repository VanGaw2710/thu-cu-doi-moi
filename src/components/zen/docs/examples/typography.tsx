'use client';

import { useState } from 'react';
import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { useThemeSettings } from '@/components/workspace/molecules/DocsTheme/DocsTheme';

/* Map tĩnh key → class (Tailwind không sinh class ghép động) */
const CLS: Record<string, string> = {
  'display-extra-1': 'text-display-extra-1', 'display-extra-2': 'text-display-extra-2', 'display-extra-3': 'text-display-extra-3',
  'display-1': 'text-display-1', 'display-2': 'text-display-2', 'display-3': 'text-display-3', 'display-4': 'text-display-4',
  'heading-1': 'text-heading-1', 'heading-2': 'text-heading-2', 'heading-3': 'text-heading-3', 'heading-4': 'text-heading-4',
  subheading: 'text-subheading', 'body-extra': 'text-body-extra', 'body-base': 'text-body-base', 'body-small': 'text-body-small',
  caption: 'text-caption', 'label-small': 'text-label-small', 'button-xl': 'text-button-xl', 'button-l': 'text-button-l',
  'button-m': 'text-button-m', 'button-s': 'text-button-s', 'button-xs': 'text-button-xs', 'badge-m': 'text-badge-m', 'badge-s': 'text-badge-s',
  'caps-m': 'text-caps-m', 'caps-s': 'text-caps-s',
};
const BOLD = /display|heading|button|subheading/;

export function Scale() {
  const { settings } = useThemeSettings();
  const [text, setText] = useState('Thiết kế thế cân bằng');
  const b = settings.type === 'base-16' ? 'b16' : 'b14';
  return (
    <div className="flex w-full flex-col gap-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Nội dung xem trước"
        className="h-10 rounded-full bg-bg-neutral-pale px-4 shadow-input outline-none transition-shadow duration-(--motion-fast) focus:shadow-bottom-1"
      />
      <p className="text-body-small text-content-neutral-light">Đang xem mode <strong>{settings.type === 'base-16' ? 'Global - Base 16' : 'Global - Base 14'}</strong> — đổi ở nút Cài đặt (góc phải header).</p>
      <div className="flex flex-col divide-y divide-border-neutral-pale">
        {tokens.typography.map((t, i) => {
          const fs = t['Font-Size'][b];
          const lh = t['Line-Height']?.[b];
          const ls = t['Letter-Spacing']?.[b];
          return (
            <div key={t.key} className="group/ty grid animate-fade-in grid-cols-1 gap-2 py-4 md:grid-cols-[200px_1fr]" style={{ animationDelay: `${i * 25}ms` }}>
              <div className="flex flex-col gap-1">
                <TokenChip value={CLS[t.key]} className="self-start" />
                <span className="font-mono text-[11px] leading-4 tracking-normal text-content-neutral-light">
                  {fs}/{lh ?? "–"} · ls {ls != null ? +Number(ls).toFixed(2) : 0}
                </span>
              </div>
              <p className={`${CLS[t.key]} ${BOLD.test(t.key) ? 'font-semibold' : 'font-regular'} ${t.key.startsWith('caps') ? 'uppercase' : ''} min-w-0 truncate transition-transform duration-(--motion-slow) ease-smooth group-hover/ty:translate-x-1`}>
                {text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Weights() {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
      {[
        { cls: 'font-regular', name: 'Regular', v: 400 },
        { cls: 'font-medium', name: 'Medium', v: 500 },
        { cls: 'font-bold', name: 'Bold (Semi Bold)', v: 600 },
      ].map((w) => (
        <div key={w.cls} className="rounded-2xl border border-border-neutral-pale p-4 transition-all duration-(--motion-base) hover:-translate-y-0.5 hover:shadow-bottom-1">
          <p className={`text-display-4 ${w.cls}`}>Aa Ểệ</p>
          <p className="mt-2 text-body-base font-medium">{w.name} · {w.v}</p>
          <TokenChip value={w.cls} />
        </div>
      ))}
    </div>
  );
}

export function Families() {
  return (
    <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
      <div className="rounded-2xl border border-border-neutral-pale p-5">
        <p className="text-caption text-content-neutral-light">Sans / Display / Heading / Button</p>
        <p className="text-heading-2 font-semibold">{tokens.families.Sans}</p>
        <p className="mt-2 text-body-base text-content-neutral-base">Aa Bb Cc Đđ Ơơ Ưư 0123456789 — Tiếng Việt hiển thị đủ dấu.</p>
        <TokenChip value="font-sans" />
      </div>
      <div className="rounded-2xl border border-border-neutral-pale p-5">
        <p className="text-caption text-content-neutral-light">Dev / Code</p>
        <p className="font-mono text-heading-2 font-semibold tracking-normal">{tokens.families.Dev}</p>
        <p className="mt-2 font-mono text-body-small tracking-normal text-content-neutral-base">const price = &apos;2.600.000đ&apos;;</p>
        <TokenChip value="font-mono" />
      </div>
    </div>
  );
}
