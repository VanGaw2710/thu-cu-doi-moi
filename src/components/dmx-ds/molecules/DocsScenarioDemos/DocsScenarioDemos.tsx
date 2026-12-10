'use client';

import { useState } from 'react';
import { IconCheckLine, IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { ScenarioPriceTabs, type ScenarioPriceTab } from '@/components/dmx-ds/molecules/ScenarioPriceTabs/ScenarioPriceTabs';
import { ScenarioInstallmentPrice } from '@/components/dmx-ds/molecules/ScenarioInstallmentPrice/ScenarioInstallmentPrice';
import { ScenarioDeliveryInfo, type ScenarioShipMode } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { ScenarioRestock } from '@/components/dmx-ds/molecules/ScenarioRestock/ScenarioRestock';
import { ScenarioRestockList } from '@/components/dmx-ds/molecules/ScenarioRestockList/ScenarioRestockList';
import { PDPScenario } from '@/components/dmx-ds/organisms/PDPScenario/PDPScenario';
import { SCENARIOS, SCENARIO_FAST_FEE, SCENARIO_GROUPS, SCENARIO_RESTOCK_LIST, SCENARIO_RESTOCK_PRODUCT } from '@/data/dmx-ds/coreflow/scenario';

/** Demo docs cho component Kịch bản bán hàng cần state (client) — trang `/patterns/scenario-*` */

export function DocsScenarioTabsDemo({ mode, tip = false }: { mode: 'both' | 'regular-only' | 'clearance-only'; tip?: boolean }) {
  const [tab, setTab] = useState<ScenarioPriceTab>('clearance');
  return (
    <div className="w-full bg-bg-surface pb-xl">
      <ScenarioPriceTabs mode={mode} value={tab} onChange={setTab} defaultTip={tip} />
    </div>
  );
}

export function DocsScenarioRestockDemo({ done = false }: { done?: boolean }) {
  return (
    <div className="w-full bg-bg-surface">
      <ScenarioRestock
        product={SCENARIO_RESTOCK_PRODUCT}
        count={2}
        defaultDone={done ? { gender: 'anh', name: 'Trần Nguyên', phone: '0939123456', email: '' } : undefined}
      />
    </div>
  );
}

export function DocsScenarioRestockListDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative h-160 w-full bg-bg-surface">
      {open ? (
        <ScenarioRestockList entries={SCENARIO_RESTOCK_LIST} onClose={() => setOpen(false)} position="contained" />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link">
          Mở lại danh sách
        </button>
      )}
    </div>
  );
}

/**
 * "Xem tương tác" của PDPScenario: chọn 1 kịch bản trong `SCENARIOS` rồi bấm thử ngay trong thẻ — `key` để đổi kịch bản là dựng lại state.
 * Ô chọn dùng lại kiểu dropdown của DS (`ListingSortBar` menu "Giá": nút + menu nổi `shadow-cf-menu` bo 12 · mục cao 40 · đang chọn chữ xanh + tick — QC 2026-11-03), gom theo nhóm.
 */
export function DocsScenarioPickerDemo() {
  const [id, setId] = useState(Object.keys(SCENARIOS)[0]);
  const [open, setOpen] = useState(false);
  const cur = SCENARIOS[id];
  const groupLabel = SCENARIO_GROUPS.find(([g]) => g === cur.group)?.[1];
  return (
    <div className="relative flex w-full flex-col gap-md bg-bg-page p-md">
      <div data-id="docs-scenario-picker" className="relative">
        <button
          type="button"
          data-id="docs-scenario-picker-btn"
          aria-haspopup="menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-h-12 w-full cursor-pointer items-center gap-sm rounded-lg bg-bg-surface px-md text-left shadow-card"
        >
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-text-secondary">{groupLabel}</span>
            <span className="block truncate text-sm font-semibold text-text-primary">{cur.title}</span>
          </span>
          <IconChevronDownLine className={`size-4 flex-none transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <>
            <div aria-hidden onClick={() => setOpen(false)} className="fixed inset-0 z-20" />
            <div data-id="docs-scenario-picker-menu" role="menu" aria-label="Chọn kịch bản" className="absolute inset-x-0 top-[calc(100%_+_4px)] z-30 flex max-h-96 flex-col overflow-y-auto rounded-xl bg-bg-surface p-xs shadow-cf-menu">
              {SCENARIO_GROUPS.map(([g, label]) => (
                <div key={g} role="group" aria-label={label} className="flex flex-col">
                  <div className="px-md pt-sm pb-xs text-xs font-semibold text-text-secondary">{label}</div>
                  {Object.entries(SCENARIOS)
                    .filter(([, d]) => d.group === g)
                    .map(([k, d]) => (
                      <button
                        key={k}
                        type="button"
                        role="menuitemradio"
                        aria-checked={k === id}
                        onClick={() => {
                          setId(k);
                          setOpen(false);
                        }}
                        className={`flex min-h-10 cursor-pointer items-center justify-between gap-sm rounded-lg px-md text-left text-sm hover:bg-bg-subtle ${k === id ? 'font-semibold text-link' : ''}`}
                      >
                        {d.title}
                        {k === id && <IconCheckLine className="size-4 flex-none" />}
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <PDPScenario key={id} scenario={id} position="contained" />
    </div>
  );
}

export function DocsScenarioInstallmentDemo({ open = false }: { open?: boolean }) {
  return (
    <div className={`w-full bg-bg-surface p-lg ${open ? 'pb-96' : ''}`}>
      <ScenarioInstallmentPrice total={29590000} monthly={1590000} months={24} zeroLabel defaultOpen={open} />
    </div>
  );
}

/** ScenarioDeliveryInfo `shipping` — CHỈ biến thể 1 dòng (QC 2026-11-11). Đệm đáy chừa chỗ overlay đang mở sẵn */
export function DocsScenarioDeliveryDemo({ mode = 'standard', open = false }: { mode?: ScenarioShipMode; open?: boolean }) {
  const [v, setV] = useState<ScenarioShipMode>(mode);
  return (
    <div className={`w-full bg-bg-surface ${open ? 'pb-48' : ''}`}>
      <ScenarioDeliveryInfo kind="shipping" ship={{ value: v, onChange: setV, fastFee: SCENARIO_FAST_FEE, defaultOpen: open }} />
    </div>
  );
}
