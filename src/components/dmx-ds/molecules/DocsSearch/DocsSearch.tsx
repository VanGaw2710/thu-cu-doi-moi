'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IconSearchMdLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { DOCS_SEARCH, normVi } from '@/data/dmx-ds/docs/nav';
import { PAGE_TAG_LABEL } from '@/data/dmx-ds/docs/patterns';

/** Khớp mọi từ của câu tìm (không dấu); tên trang chứa câu tìm xếp trước, rồi tên bắt đầu bằng, rồi khớp ở mô tả */
function search(q: string) {
  const n = normVi(q.trim());
  if (!n) return [];
  const words = n.split(/\s+/);
  return DOCS_SEARCH.filter((x) => words.every((w) => x.key.includes(w)))
    // Xếp: tên bắt đầu bằng câu tìm › tên chứa câu tìm › tên chứa đủ các từ › khớp tag vị trí › chỉ khớp ở mô tả / rule; cùng hạng thì tên ngắn trước
    .map((x) => {
      const t = x.titleKey;
      const tier = t.startsWith(n) || t.replace(/ /g, '').startsWith(n.replace(/ /g, '')) ? 0 : t.includes(n) ? 1 : words.every((w) => t.includes(w)) ? 2 : x.tagKey.includes(n) ? 3 : 4;
      return { x, score: tier * 100 + x.title.length };
    })
    .sort((a, b) => a.score - b.score)
    // Tìm theo tag ("trang chủ") ra cả chục component — để đủ, danh sách tự cuộn
    .slice(0, 40)
    .map((r) => r.x);
}

/**
 * Ô tìm component trên header docs (QC 2026-10-29): gõ tên (HomeFlashSale), tên biến thể ("bottom sheet"), mục đích ("flash sale", "gian hàng"), tag vị trí ("trang ngành") — so khớp không dấu.
 * Phím tắt ⌘K / Ctrl+K / "/" mở · ↑ ↓ chọn · Enter mở trang · Esc đóng. Desktop: ô trên header, kết quả thả xuống · mobile: nút kính lúp mở khung tìm phủ đầu trang.
 */
export function DocsSearch() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [cur, setCur] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const list = useMemo(() => search(q), [q]);
  const open = (focus || mobile) && q.trim().length > 0;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        if (window.innerWidth < 768) setMobile(true);
        input.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => {
    if (mobile) input.current?.focus();
  }, [mobile]);
  useEffect(() => setCur(0), [q]);
  // Bấm ra ngoài → đóng danh sách
  useEffect(() => {
    if (!focus) return;
    const onDown = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setFocus(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [focus]);

  const go = (href: string) => {
    router.push(href);
    setQ('');
    setFocus(false);
    setMobile(false);
    input.current?.blur();
  };

  return (
    <>
      <button
        type="button"
        data-id="docs-search-open"
        aria-label="Tìm component"
        onClick={() => setMobile(true)}
        className="flex size-9 cursor-pointer items-center justify-center rounded-full text-text-primary hover:bg-bg-subtle md:hidden"
      >
        <IconSearchMdLine className="size-5" />
      </button>
      <div
        ref={box}
        data-id="docs-search"
        className={`${mobile ? 'fixed inset-x-0 top-0 z-50 flex h-16 items-center gap-sm border-b border-border-light bg-bg-surface px-lg' : 'relative hidden w-full md:block'}`}
      >
        <div className="relative min-w-0 flex-1">
          <IconSearchMdLine className="pointer-events-none absolute top-1/2 left-lg size-4.5 -translate-y-1/2 text-docs-ink-3" />
          <input
            ref={input}
            type="search"
            role="combobox"
            aria-expanded={open}
            aria-controls="docs-search-list"
            aria-activedescendant={open && list[cur] ? `docs-search-opt-${cur}` : undefined}
            aria-label="Tìm component"
            placeholder="Tìm component…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onFocus={() => setFocus(true)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setCur((c) => Math.min(list.length - 1, c + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setCur((c) => Math.max(0, c - 1));
              } else if (e.key === 'Enter' && list[cur]) {
                go(list[cur].href);
              } else if (e.key === 'Escape') {
                setQ('');
                setFocus(false);
                setMobile(false);
                input.current?.blur();
              }
            }}
            className="h-10 w-full rounded-full bg-bg-surface pr-14 pl-11 text-sm text-docs-ink ring-1 ring-docs-line transition-shadow duration-200 ease-zen placeholder:text-docs-ink-3 hover:ring-border-light focus:ring-docs-ink-3 [&::-webkit-search-cancel-button]:appearance-none"
          />
          <kbd className="pointer-events-none absolute top-1/2 right-md hidden -translate-y-1/2 rounded-sm border border-border-light px-1.5 font-sans text-xs text-docs-ink-3 md:block">⌘K</kbd>
          {open && (
            <ul
              id="docs-search-list"
              role="listbox"
              aria-label="Kết quả tìm component"
              className="absolute inset-x-0 top-[calc(100%_+_6px)] z-50 max-h-[min(70dvh,480px)] overflow-y-auto rounded-2xl bg-bg-surface p-xs shadow-popover ring-1 ring-docs-line"
            >
              {list.length ? (
                list.map((x, i) => (
                  <li
                    key={x.href}
                    id={`docs-search-opt-${i}`}
                    role="option"
                    aria-selected={i === cur}
                    data-id="docs-search-result"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      go(x.href);
                    }}
                    onMouseEnter={() => setCur(i)}
                    className={`cursor-pointer rounded-lg px-md py-sm ${i === cur ? 'bg-docs-subtle' : ''}`}
                  >
                    <div className="flex items-baseline justify-between gap-sm">
                      <span className={`truncate text-sm font-semibold ${i === cur ? 'text-docs-nav-active' : 'text-text-primary'}`}>{x.title}</span>
                      {x.tags ? (
                        <span data-id="docs-search-result-tags" className="flex flex-none gap-xs">
                          {x.tags.map((t) => (
                            <span key={t} className="rounded-sm bg-bg-subtle px-1.5 text-xs text-text-secondary">
                              {PAGE_TAG_LABEL[t]}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="flex-none text-xs text-text-secondary">{x.group}</span>
                      )}
                    </div>
                    <div className="truncate text-xs text-text-secondary">{x.hint}</div>
                  </li>
                ))
              ) : (
                <li className="px-md py-sm text-sm text-text-secondary">Không thấy component nào khớp “{q.trim()}”.</li>
              )}
            </ul>
          )}
        </div>
        {mobile && (
          <button
            type="button"
            aria-label="Đóng tìm kiếm"
            onClick={() => {
              setMobile(false);
              setQ('');
            }}
            className="flex size-9 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle"
          >
            <CloseIcon className="size-5" />
          </button>
        )}
      </div>
    </>
  );
}
