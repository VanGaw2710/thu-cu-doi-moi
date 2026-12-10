'use client';

/**
 * DỰNG — gốc trang `/ds-preview/{lib}/{slug}` (iframe preview của trang component DS — PLAN §5.11 D, D14 2026-11-29).
 *   - Gốc gắn `data-ds="<Tên>"` (comp DS của Inspect — quy ước content.md)
 *   - Mode token: theo dõi <html> trang cha (SettingsPanel · ThemeToggle) → chép sang iframe → báo `mode` để Inspect quét lại
 *   - Báo chiều cao nội dung (`size`) → trang cha đặt cao iframe (không cuộn kép)
 *   - Chỉ `next dev`: gắn thêm `data-ds` cho comp ZEN LỒNG bên trong (dò React fiber — tên hàm chỉ còn ở dev, build bị rút gọn).
 *     Build: chỉ gốc có `data-ds` (giới hạn ghi ở PLAN §5.11 › Ghi chú Gói 2)
 *   - Xong lần đầu (đã hydrate + gắn) → báo `ready` → trang cha quét DOM
 */
import { useEffect, useRef, type ReactNode } from 'react';
import { MODE_ATTRS, PREVIEW_MSG, type PreviewMsg } from '@/lib/ds-preview';

const post = (msg: Omit<PreviewMsg, 'source'>) => {
  if (window.parent !== window) window.parent.postMessage({ source: PREVIEW_MSG, ...msg }, window.location.origin);
};

/** Fiber tag của nút DOM (HostComponent · HostRoot · HostPortal · HostHoistable · HostSingleton) — gặp là dừng leo */
const HOST_TAGS = new Set([3, 4, 5, 26, 27]);
type Fiber = { tag: number; type: unknown; return: Fiber | null };

/** Comp ZEN ngoài cùng render ra element này làm gốc (IconButton bọc Button → IconButton) */
function compOf(el: Element, names: Set<string>): string | null {
  const key = Object.keys(el).find((k) => k.startsWith('__reactFiber$'));
  let f = key ? ((el as unknown as Record<string, Fiber>)[key]?.return ?? null) : null;
  let found: string | null = null;
  while (f && !HOST_TAGS.has(f.tag)) {
    const t = f.type as { name?: string; displayName?: string; render?: { name?: string }; type?: { name?: string } } | null;
    const n = typeof f.type === 'function' ? (t?.displayName ?? t?.name) : (t?.render?.name ?? t?.type?.name);
    if (n && names.has(n)) found = n;
    f = f.return;
  }
  return found;
}

export function DsPreviewRoot({ name, components, children }: { name: string; components: string[]; children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const outer = outerRef.current;
    if (!root || !outer) return;
    const names = new Set(components);
    const tag = () => {
      if (process.env.NODE_ENV !== 'development') return;
      // Cả lớp nổi portal ra <body> (modal, popover, toast) — trừ chính gốc
      for (const el of Array.from(document.body.querySelectorAll('*'))) {
        if (el === root || el.hasAttribute('data-ds') || el.closest('[data-ws-dev-overlay]')) continue;
        const n = compOf(el, names);
        if (n) el.setAttribute('data-ds', n);
      }
    };
    let timer = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(tag, 120);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Cao nội dung (gốc + đệm của khung ngoài) → trang cha đặt cao iframe
    const size = () => {
      const cs = getComputedStyle(outer);
      post({ type: 'size', height: Math.ceil(root.getBoundingClientRect().height + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) });
    };
    const ro = new ResizeObserver(size);
    ro.observe(root);

    // Mode token theo trang cha
    let parentHtml: HTMLElement | null = null;
    try {
      parentHtml = window.parent !== window ? window.parent.document.documentElement : null;
    } catch {
      parentHtml = null;
    }
    const copyMode = () => {
      if (!parentHtml) return;
      for (const a of MODE_ATTRS) {
        const v = parentHtml.getAttribute(a);
        if (v && document.documentElement.getAttribute(a) !== v) document.documentElement.setAttribute(a, v);
      }
      post({ type: 'mode' });
    };
    const modeMo = parentHtml ? new MutationObserver(copyMode) : null;
    if (parentHtml) modeMo?.observe(parentHtml, { attributes: true, attributeFilter: [...MODE_ATTRS] });

    tag();
    size();
    post({ type: 'ready' });
    return () => {
      mo.disconnect();
      ro.disconnect();
      modeMo?.disconnect();
      window.clearTimeout(timer);
    };
  }, [components]);

  return (
    <div ref={outerRef} data-id="ds-preview" className="flex min-h-dvh items-center justify-center bg-bg-canvas-alt p-8">
      <div ref={rootRef} data-id="ds-preview-root" data-ds={name} className="flex max-w-full flex-col items-center">
        {children}
      </div>
    </div>
  );
}
