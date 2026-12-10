'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { DocsSegmented } from '@/components/dmx-ds/molecules/DocsSegmented/DocsSegmented';

interface DocsPageTabsProps {
  /** Tên component + phiên bản hiện ở thanh dính */
  title: string;
  version?: string;
  tabs: { id: string; label: string; content: ReactNode }[];
  /** Tiền tố `data-id` — sinh `${dataId}-bar` · `${dataId}-tab-{id}` · `${dataId}-panel-{id}` */
  dataId: string;
}

/** Báo DocsToc dựng lại mục lục theo tab đang hiện */
const refreshToc = () => window.dispatchEvent(new Event('docs-toc-refresh'));

/**
 * Tab cấp trang kiểu eBay Playbook (Design · Develop · Accessibility — playbook.ebay.com › Item tile, user 2026-11-03), giao diện Segmented ZEN Kaiz.
 * Thanh dính dưới header: tên component + phiên bản + tab. Nhớ tab qua `?tab=` (chia sẻ link được); mở link `#neo` nằm trong tab ẩn → tự sang tab đó.
 * Mọi tab có trong HTML (tab không chọn chỉ `hidden`) — AI đọc trang không chạy JS vẫn thấy đủ nội dung.
 */
export function DocsPageTabs({ title, version, tabs, dataId }: DocsPageTabsProps) {
  const [cur, setCur] = useState(tabs[0].id);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('tab');
    const hashEl = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
    const inPanel = hashEl?.closest<HTMLElement>('[data-page-tab]')?.dataset.pageTab;
    const next = inPanel ?? (tabs.some((t) => t.id === q) ? q! : tabs[0].id);
    setCur(next);
    if (inPanel) requestAnimationFrame(() => hashEl?.scrollIntoView());
    // Chỉ đọc 1 lần lúc mở trang — `tabs` chứa ReactNode, đổi mỗi lần render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    refreshToc();
  }, [cur]);

  const change = (id: string) => {
    setCur(id);
    const url = new URL(location.href);
    url.searchParams.set('tab', id);
    url.hash = '';
    history.replaceState(null, '', url);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div data-id={dataId}>
      <div data-id={`${dataId}-bar`} className="sticky top-16 z-10 -mx-xs mt-xl flex flex-wrap items-center gap-md bg-docs-canvas/90 px-xs py-sm backdrop-blur-md">
        <span className="flex items-baseline gap-sm">
          <span className="text-sm font-semibold text-docs-ink">{title}</span>
          {version && <span className="text-xs text-docs-ink-3">{version}</span>}
        </span>
        <DocsSegmented tabs={tabs.map(({ id, label }) => ({ id, label }))} value={cur} onChange={change} dataId={`${dataId}-tab`} listDataId={`${dataId}-tabs`} ariaLabel="Nội dung trang" idPrefix={dataId} />
      </div>
      {tabs.map((t) => (
        <div key={t.id} id={`${dataId}-panel-${t.id}`} role="tabpanel" aria-labelledby={`${dataId}-${t.id}`} data-page-tab={t.id} data-id={`${dataId}-panel-${t.id}`} hidden={t.id !== cur}>
          {t.content}
        </div>
      ))}
    </div>
  );
}
