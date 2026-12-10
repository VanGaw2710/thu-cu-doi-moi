'use client';

import { useLayoutEffect, useRef, useState } from 'react';

interface DocsSegmentedProps {
  tabs: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  /** Tiền tố `data-id` — mỗi tab `${dataId}-{id}` */
  dataId: string;
  /** `data-id` của dải tab */
  listDataId: string;
  ariaLabel: string;
  /** Có thì tab mang `id="{idPrefix}-{id}"` + `aria-controls="{idPrefix}-panel-{id}"` + tabIndex luân phiên (phím ← → do cha xử lý) */
  idPrefix?: string;
}

/**
 * Dải chọn chế độ xem của khung docs — viết lại theo ZEN Kaiz `Segmented` size sm level secondary (ZEN-KAIZ-DS/src/components/molecules/Segmented, user 2026-11-03):
 * nền subtle bo tròn đệm 4 · thumb trắng nổi TRƯỢT theo tab chọn (ease emphasized) · tab chưa chọn chữ nhạt, rê nền pale · nhấn co 0,95.
 * Thay dải tab folder `HomeFolderTabs size="sm"` (QC 2026-10-29) theo yêu cầu đổi UI docs sang ZEN Kaiz.
 */
export function DocsSegmented({ tabs, value, onChange, dataId, listDataId, ariaLabel, idPrefix }: DocsSegmentedProps) {
  const list = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = list.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(value)}"]`);
      if (el) setThumb({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (list.current) ro.observe(list.current);
    return () => ro.disconnect();
  }, [value, tabs.length]);

  return (
    <div ref={list} role="tablist" aria-label={ariaLabel} data-id={listDataId} className="relative inline-flex max-w-full items-center overflow-x-auto rounded-full bg-docs-subtle p-1 no-scrollbar">
      {thumb && (
        <span
          aria-hidden
          className="absolute top-1 bottom-1 left-0 rounded-full bg-bg-surface shadow-card ring-1 ring-docs-line transition-[transform,width] duration-500 ease-docs-emphasized"
          // Vị trí đo theo tab thật — giá trị động
          style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }}
        />
      )}
      {tabs.map((t) => {
        const on = t.id === value;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={on}
            data-value={t.id}
            data-id={`${dataId}-${t.id}`}
            {...(idPrefix && { id: `${idPrefix}-${t.id}`, 'aria-controls': `${idPrefix}-panel-${t.id}`, tabIndex: on ? 0 : -1 })}
            onClick={() => onChange(t.id)}
            className={`relative z-1 inline-flex h-8 flex-none cursor-pointer items-center rounded-full px-md text-xs font-semibold whitespace-nowrap transition-[color,background-color,scale] duration-200 ease-zen active:scale-95 ${
              on ? 'text-docs-ink' : 'text-docs-ink-3 hover:bg-docs-pale hover:text-docs-ink-2'
            }`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
