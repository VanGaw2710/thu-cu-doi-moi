'use client';

/**
 * DỰNG — vùng nội dung tab Design System › DMX-Global (Phase 4, 2026-11-22): trang docs DS ĐMX (src/app/(dmx-ds), bản sync ~/DMX-DS-new)
 * trong iframe cùng origin, `?embed=1` → layout DS ẩn sidebar + header của nó (EMBED_SCRIPT do sync-dmx-ds.mjs chèn).
 * - Bấm link trong iframe: iframe tự chuyển trang (mượt), báo `dmx-ds:path` → history.replaceState đổi URL workspace (usePathname của mục lục
 *   theo đó) — KHÔNG router.replace: đổi param [...path] là Next dựng lại page → iframe nạp lại
 * - Bấm mục lục: href đổi → đặt lại src iframe
 * - UI Annotate: engine trang cha bắc cầu vào iframe (src/lib/ui-annotate-bridge.ts) — chọn được element trong docs, A / Esc đồng bộ
 * - Theme: iframe theo data-theme của workspace (đổi theme workspace → đổi luôn trong iframe)
 */
import { useEffect, useRef } from 'react';
import { bridgeUiAnnotate } from '@/lib/ui-annotate-bridge';

export type DmxDsFrameProps = {
  /** Đường dẫn trang docs DS, vd /patterns/product-card */
  href: string;
  /** Tiền tố route workspace, vd /design-system/dmx-global */
  base: string;
  dataId?: string;
};

export function DmxDsFrame({ href, base, dataId = 'dmx-ds-frame' }: DmxDsFrameProps) {
  const ref = useRef<HTMLIFrameElement>(null);
  /** Trang iframe đang hiện (theo báo cáo của chính iframe) — trùng href thì không nạp lại */
  const shown = useRef<string | null>(null);

  useEffect(() => {
    const f = ref.current;
    if (!f || shown.current === href) return;
    shown.current = href;
    f.src = `${href}?embed=1`;
  }, [href]);

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      if (e.origin !== location.origin || e.source !== ref.current?.contentWindow) return;
      const d = e.data as { type?: string; path?: string };
      if (d?.type !== 'dmx-ds:path' || typeof d.path !== 'string') return;
      const path = d.path.split('#')[0];
      if (path === shown.current) return;
      shown.current = path;
      window.history.replaceState(null, '', `${base}${path}`);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [base]);

  /* UI Annotate (A + click) chọn được element trong docs + Esc thoát khi focus đang trong iframe (2026-11-30) */
  useEffect(() => {
    const f = ref.current;
    return f ? bridgeUiAnnotate(f) : undefined;
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const sync = () => {
      const doc = ref.current?.contentDocument;
      if (doc?.documentElement && html.dataset.theme) doc.documentElement.dataset.theme = html.dataset.theme;
    };
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
    return () => mo.disconnect();
  }, []);

  return (
    <main data-id={`${dataId}-scroll`} className="ws-float min-w-0 flex-1 overflow-hidden">
      <iframe ref={ref} data-id={`${dataId}-iframe`} title="Design System ĐMX" className="size-full border-0" />
    </main>
  );
}
