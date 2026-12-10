'use client';

import { useState } from 'react';
import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { useThemeSettings } from '@/components/workspace/molecules/DocsTheme/DocsTheme';

const PREFIX = ['button', 'input', 'chip', 'badge', 'tag', 'segmented', 'checkbox', 'radio-button', 'toggle', 'tab-item', 'text-area', 'select-item', 'image-size', 'element-size', 'navigation', 'table', 'sidebar'];

export function Components() {
  const { settings } = useThemeSettings();
  const [comp, setComp] = useState('button');
  const list = tokens.sizes.filter((s) => s.cssVar.startsWith(`--${comp}`));
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
        <Segmented size="sm" value={comp} onChange={setComp} options={PREFIX.map((p) => ({ value: p, label: p }))} />
      </div>
      <p className="text-body-small text-content-neutral-light">Mode hiện tại: <strong>{settings.density === 'comfortable' ? 'Comfortable' : 'Compact'}</strong> (đổi ở nút Cài đặt góc phải header). Cột in đậm = đang áp dụng.</p>
      <div key={comp} className="w-full animate-fade-in overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-body-small">
          <thead className="text-content-neutral-light">
            <tr><th className="py-2 font-medium">Figma</th><th className="py-2 font-medium">CSS var</th><th className="py-2 font-medium">Compact</th><th className="py-2 font-medium">Comfortable</th></tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.name} className="border-t border-border-neutral-pale transition-colors hover:bg-bg-neutral-pale">
                <td className="py-2 font-medium">{s.name}</td>
                <td className="py-2"><TokenChip value={s.cssVar} /></td>
                <td className={`py-2 ${settings.density === 'compact' ? 'font-semibold' : 'text-content-neutral-light'}`}>{s.compact}</td>
                <td className={`py-2 ${settings.density === 'comfortable' ? 'font-semibold' : 'text-content-neutral-light'}`}>{s.comfortable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Dimensions() {
  return (
    <div className="flex w-full flex-wrap items-end gap-2">
      {tokens.dims.map((d, i) => (
        <div key={d.name} className="group/d flex flex-col items-center gap-1">
          <span
            className="block w-4 origin-bottom animate-[zen-grow-y_480ms_var(--ease-smooth)_both] rounded-t-md bg-bg-neutral-solid transition-colors group-hover/d:bg-bg-accent-solid"
            style={{ height: d.value / 2, animationDelay: `${i * 20}ms` }}
          />
          <span className="font-mono text-[10px] tracking-normal text-content-neutral-light">{d.value}</span>
        </div>
      ))}
    </div>
  );
}
