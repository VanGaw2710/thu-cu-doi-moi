'use client';

import { useMemo, useState } from 'react';
import * as icons from '@/components/zen/atoms/Icon/icons';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconCheckLine, IconSearchMdLine } from '@/components/zen/atoms/Icon/icons';

const ALL = Object.entries(icons as Record<string, IconGlyph>);

export function Gallery() {
  const [q, setQ] = useState('');
  const [style, setStyle] = useState<'all' | 'line' | 'solid'>('all');
  const [size, setSize] = useState('20');
  const [limit, setLimit] = useState(180);
  const [copied, setCopied] = useState<string | null>(null);
  const list = useMemo(() => {
    const k = q.trim().toLowerCase().replace(/\s+/g, '-');
    return ALL.filter(([, g]) => (style === 'all' || g.name.endsWith(`-${style}`)) && (!k || g.name.includes(k)));
  }, [q, style]);
  const copy = (exp: string) => {
    navigator.clipboard.writeText(`<Icon glyph={${exp}} size={${size}} />`);
    setCopied(exp);
    setTimeout(() => setCopied(null), 1200);
  };
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-full bg-bg-neutral-pale px-4 shadow-input transition-shadow duration-(--motion-fast) focus-within:shadow-bottom-1">
          <Icon glyph={IconSearchMdLine} size={18} className="text-content-neutral-light" />
          <input value={q} onChange={(e) => { setQ(e.target.value); setLimit(180); }} placeholder={`Tìm trong ${ALL.length} icon (vd: cart, heart, arrow)…`} className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-content-placeholder" />
        </label>
        <Segmented size="sm" value={style} onChange={(x) => setStyle(x as typeof style)} options={[{ value: 'all', label: 'Tất cả' }, { value: 'line', label: 'Line' }, { value: 'solid', label: 'Solid' }]} />
        <Segmented size="sm" value={size} onChange={setSize} options={['16', '20', '24', '32'].map((s) => ({ value: s, label: s }))} />
      </div>
      <p className="text-body-small text-content-neutral-light">{list.length} icon · bấm để copy <code className="font-mono">{'<Icon glyph={…} />'}</code></p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
        {list.slice(0, limit).map(([exp, g]) => (
          <button
            key={exp}
            type="button"
            title={`${g.name} → ${exp}`}
            onClick={() => copy(exp)}
            className="pressable group/ic flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl border border-border-neutral-pale p-2 hover:border-border-neutral-subtle hover:bg-bg-neutral-pale"
          >
            <span key={copied === exp ? 'ok' : 'ic'} className="animate-pop">
              <Icon glyph={copied === exp ? IconCheckLine : g} size={Number(size)} className="transition-transform duration-(--motion-base) ease-smooth group-hover/ic:scale-125" />
            </span>
            <span className="line-clamp-2 w-full text-center text-[10px] leading-3 text-content-neutral-light">{g.name.replace('icon-', '')}</span>
          </button>
        ))}
      </div>
      {list.length > limit && (
        <div className="flex justify-center">
          <Button level="tertiary" onClick={() => setLimit((l) => l + 240)}>Xem thêm {Math.min(240, list.length - limit)} icon</Button>
        </div>
      )}
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-6">
      {[12, 16, 20, 24, 32, 40, 56].map((s, i) => (
        <div key={s} className="flex animate-slide-up flex-col items-center gap-2" style={{ animationDelay: `${i * 50}ms` }}>
          <span className="flex items-center justify-center rounded-xl bg-bg-neutral-pale p-2 transition-transform duration-(--motion-base) ease-smooth hover:-rotate-6 hover:scale-110">
            <Icon glyph={icons.IconShoppingCartLine} size={s} />
          </span>
          <span className="text-caption text-content-neutral-light">{s}px</span>
        </div>
      ))}
    </div>
  );
}

export function Usage() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6 text-body-base">
      <span className="inline-flex items-center gap-1 text-content-positive-base"><Icon glyph={icons.IconCheckCircleSolid} size={16} /> Còn hàng</span>
      <span className="inline-flex items-center gap-1 text-content-negative-light"><Icon glyph={icons.IconAlertCircleSolid} size={16} /> Hết hàng</span>
      <span className="inline-flex items-center gap-2 text-body-extra font-semibold"><Icon glyph={icons.IconTruckLine} size={24} /> Giao nhanh 2h</span>
      <Icon glyph={icons.IconHeartSolid} size={24} label="Đã yêu thích" className="text-content-support-pink-light" />
    </div>
  );
}
