'use client';

import { useState } from 'react';
import { DocsPreviewFrame } from '@/components/dmx-ds/molecules/DocsPreviewFrame/DocsPreviewFrame';
import { HomeTemplate } from '@/components/dmx-ds/organisms/HomeTemplate/HomeTemplate';
import { ListingTemplate } from '@/components/dmx-ds/organisms/ListingTemplate/ListingTemplate';
import { PDPTemplate } from '@/components/dmx-ds/organisms/PDPTemplate/PDPTemplate';
import { CartTemplate } from '@/components/dmx-ds/organisms/CartTemplate/CartTemplate';
import { CheckoutTemplate } from '@/components/dmx-ds/organisms/CheckoutTemplate/CheckoutTemplate';
import { OrderTemplate } from '@/components/dmx-ds/organisms/OrderTemplate/OrderTemplate';
import { findTemplate, type TemplateDoc } from '@/data/dmx-ds/docs/templates';

const TEMPLATE = { home: HomeTemplate, listing: ListingTemplate, pdp: PDPTemplate, cart: CartTemplate, checkout: CheckoutTemplate, order: OrderTemplate };

interface DocsTemplateDemoProps {
  slug: TemplateDoc['slug'];
  /** Tiền tố `data-id` — sinh `${dataId}-zones` · `${dataId}-zone-{id}` · `${dataId}-preview` · `${dataId}-log` */
  dataId: string;
}

/**
 * Khung "Xem tương tác" của trang docs Trang mẫu: bật / tắt vùng → template chỉ cho vùng đó bấm được; `onNavigate` hiện ra dòng log thay vì chuyển trang.
 * Khung 1 màn hình (1440×900 · 375×812), trang cuộn bên trong.
 */
export function DocsTemplateDemo({ slug, dataId }: DocsTemplateDemoProps) {
  const t = findTemplate(slug)!;
  const [active, setActive] = useState<string[]>(t.example);
  const [log, setLog] = useState<string | null>(null);
  const Template = TEMPLATE[slug];
  const ids = [...new Set(t.zones.map((z) => z.id))];
  const chip = (on: boolean) =>
    `h-7 cursor-pointer rounded-md border px-sm text-xs transition-colors duration-150 ease-zen ${
      on ? 'border-selected bg-brand-subtle font-semibold text-docs-nav-active' : 'border-border-light bg-bg-surface text-text-secondary hover:text-text-primary'
    }`;

  return (
    <div>
      <div data-id={`${dataId}-zones`} role="group" aria-label="Vùng tương tác được" className="flex flex-wrap gap-xs border-b border-border-light p-md">
        {ids.map((id) => (
          <button
            key={id}
            type="button"
            data-id={`${dataId}-zone-${id}`}
            aria-pressed={active.includes(id)}
            onClick={() => setActive(active.includes(id) ? active.filter((x) => x !== id) : [...active, id])}
            className={chip(active.includes(id))}
          >
            {id}
          </button>
        ))}
        <button type="button" data-id={`${dataId}-zone-all`} onClick={() => setActive(ids)} className={`${chip(false)} ml-auto`}>
          Mở hết
        </button>
        <button type="button" data-id={`${dataId}-zone-none`} onClick={() => setActive([])} className={chip(false)}>
          Đóng băng hết
        </button>
      </div>
      <DocsPreviewFrame src={`/preview/templates/${slug}?active=${active.join(',')}`} title={`Xem trước ${t.name}`} dataId={`${dataId}-preview`} viewport flush>
        <Template key={slug} active={active} onNavigate={(href) => setLog(href)} contained />
      </DocsPreviewFrame>
      <p data-id={`${dataId}-log`} aria-live="polite" className="border-t border-border-light px-md py-sm font-mono text-xs text-text-secondary">
        {log ? `onNavigate('${log}')` : 'Bấm vào vùng đang mở — lệnh điều hướng hiện ở đây.'}
      </p>
    </div>
  );
}
