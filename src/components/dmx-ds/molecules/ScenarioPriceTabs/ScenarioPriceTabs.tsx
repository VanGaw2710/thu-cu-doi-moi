'use client';

import { useEffect, useState } from 'react';
import { IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { SCENARIO_CLEARANCE_TIP } from '@/data/dmx-ds/coreflow/scenario';

export type ScenarioPriceTab = 'clearance' | 'regular';

interface ScenarioPriceTabsProps {
  /** `both` còn suất xả kho · `regular-only` hết suất (tab xả kho khoá) · `clearance-only` SP chỉ có giá xả kho */
  mode: 'both' | 'regular-only' | 'clearance-only';
  value: ScenarioPriceTab;
  onChange: (tab: ScenarioPriceTab) => void;
  /** Mở sẵn tooltip "Giá xả kho là gì?" (biến thể tĩnh ở docs) */
  defaultTip?: boolean;
}

/**
 * Tab chọn giá "Giá xả kho | Giá thường" đầu buybox hàng xả kho: tab xả kho đang chọn nền `action` chữ trắng (Figma: gradient xanh → chàm, adapt sang DS ĐMX) + nút ⓘ mở tooltip giải thích.
 * Nền tab đang chọn là 1 thumb TRƯỢT (300ms ease-zen, đổi màu xanh ↔ trắng cùng lúc — QC 2026-11-03).
 * Hết suất xả kho → tab xả kho mờ, không bấm được, tự về Giá thường. SP chỉ có giá xả kho → 1 tab full ngang.
 * Đổi tab = đổi toàn bộ giá + KM phía dưới (trang xử lý qua `onChange`). Viết theo Figma New Core 2026 › "Hàng xả kho" (node 1962:171326) — 2026-11-03.
 */
export function ScenarioPriceTabs({ mode, value, onChange, defaultTip = false }: ScenarioPriceTabsProps) {
  const [tip, setTip] = useState(defaultTip);
  const active = mode === 'regular-only' ? 'regular' : mode === 'clearance-only' ? 'clearance' : value;

  useEffect(() => {
    if (!tip) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setTip(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [tip]);

  const tabs: ScenarioPriceTab[] = mode === 'clearance-only' ? ['clearance'] : ['clearance', 'regular'];

  return (
    <div data-id="pdp-scn-price-tabs" className="relative px-lg pt-lg">
      <div role="tablist" aria-label="Chọn giá" className="relative flex rounded-full bg-bg-subtle p-0.5">
        {/* Thumb trượt giữa 2 tab (QC 2026-11-03 "thiếu animation") — đổi vị trí + màu cùng lúc; giảm chuyển động thì đứng yên */}
        <span
          aria-hidden
          data-id="pdp-scn-price-tab-thumb"
          className={`pointer-events-none absolute inset-y-0.5 left-0.5 rounded-full transition-[translate,background-color,box-shadow] duration-300 ease-zen motion-reduce:transition-none ${
            tabs.length === 1 ? 'right-0.5' : 'w-[calc(50%_-_2px)]'
          } ${active === 'clearance' ? 'translate-x-0 bg-action' : 'translate-x-full bg-bg-surface shadow-card'}`}
        />
        {tabs.map((t) => {
          const on = t === active;
          const locked = t === 'clearance' && mode === 'regular-only';
          const clearOn = on && t === 'clearance';
          return (
            // Nút ⓘ là anh em của tab (không lồng nút trong nút) — đặt nổi ngay sau chữ "Giá xả kho"
            <div key={t} className={`relative z-1 flex flex-1 rounded-full transition-colors duration-300 ease-zen ${clearOn ? 'text-text-inverse' : ''}`}>
              <button
                type="button"
                role="tab"
                aria-selected={on}
                disabled={locked}
                data-id={`pdp-scn-price-tab-${t}`}
                onClick={() => {
                  if (t !== 'clearance') setTip(false);
                  onChange(t);
                }}
                className={`min-h-9 flex-1 cursor-pointer rounded-full text-sm disabled:cursor-default disabled:text-text-secondary ${clearOn ? 'pr-lg font-semibold' : ''}`}
              >
                {t === 'clearance' ? 'Giá xả kho' : 'Giá thường'}
              </button>
              {clearOn && (
                <button
                  type="button"
                  aria-label={SCENARIO_CLEARANCE_TIP.title}
                  aria-expanded={tip}
                  data-id="pdp-scn-price-tab-tip-btn"
                  onClick={() => setTip((v) => !v)}
                  className="absolute top-1/2 left-[calc(50%_+_40px)] flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                >
                  <IconInfoCircleLine className="size-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>
      {tip && (
        <div role="tooltip" data-id="pdp-scn-price-tab-tip" className="absolute top-full left-lg z-10 mt-xs max-w-64 rounded-lg bg-cf-tooltip p-md text-xs text-text-inverse shadow-popover">
          <div className="font-semibold">{SCENARIO_CLEARANCE_TIP.title}</div>
          <div className="mt-0.5">{SCENARIO_CLEARANCE_TIP.body}</div>
        </div>
      )}
    </div>
  );
}
