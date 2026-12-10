'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Cột phải "Trong trang này" (chữ của ZEN Kaiz — 2026-11-22, trước "Trên trang này") — tự dựng từ `h2[id]` / `h3[id]` trong `[data-toc-root]` (DocsHeading),
 * mục đang đọc tô màu theo vị trí cuộn. Dựng lại mỗi lần đổi trang.
 */
export function DocsToc() {
  const pathname = usePathname();
  const [items, setItems] = useState<TocItem[]>([]);
  const [active, setActive] = useState('');

  // Đổi tab cấp trang (DocsPageTabs) → dựng lại theo tab đang hiện
  const [rev, setRev] = useState(0);
  useEffect(() => {
    const on = () => setRev((r) => r + 1);
    window.addEventListener('docs-toc-refresh', on);
    return () => window.removeEventListener('docs-toc-refresh', on);
  }, []);

  useEffect(() => {
    // Bỏ tiêu đề nằm trong tab đang ẩn (offsetParent null)
    const heads = Array.from(document.querySelectorAll<HTMLElement>('[data-toc-root] h2[id], [data-toc-root] h3[id]')).filter((h) => h.offsetParent !== null);
    setItems(heads.map((h) => ({ id: h.id, text: (h.textContent ?? '').replace(/#\s*$/, '').trim(), level: h.tagName === 'H2' ? 2 : 3 })));
    setActive(heads[0]?.id ?? '');
    if (!heads.length) return;

    // Mục đang đọc = tiêu đề cuối cùng đã qua mép trên (dưới header 64px + đệm)
    const onScroll = () => {
      let cur = heads[0].id;
      for (const h of heads) {
        if (h.getBoundingClientRect().top <= 140) cur = h.id;
        else break;
      }
      // Cuộn tới đáy trang → chọn mục cuối dù tiêu đề chưa chạm mép trên
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = heads[heads.length - 1].id;
      setActive(cur);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname, rev]);

  if (!items.length) return null;
  // ZEN Kaiz Toc (2026-11-03): vạch đen 2px trượt tới mục đang đọc trên đường kẻ nhạt — mỗi mục cao 28 cố định nên vị trí = thứ tự × 28
  const idx = Math.max(0, items.findIndex((it) => it.id === active));
  return (
    <nav data-id="docs-toc" aria-label="Trong trang này" className="text-xs">
      <p className="mb-sm text-sm font-semibold text-docs-ink">Trong trang này</p>
      <div className="relative pl-md">
        <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-docs-line" />
        <span
          aria-hidden
          data-id="docs-toc-indicator"
          className="absolute top-0 left-0 h-7 w-0.5 rounded-full bg-docs-ink transition-transform duration-500 ease-docs-emphasized"
          style={{ transform: `translateY(${idx * 28}px)` }}
        />
        <ul>
          {items.map((it) => (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                data-id={`docs-toc-link-${it.id}`}
                className={`flex h-7 items-center truncate text-sm transition-colors duration-200 ease-zen ${it.level === 3 ? 'pl-md' : ''} ${
                  active === it.id ? 'font-medium text-docs-ink' : 'text-docs-ink-3 hover:text-docs-ink'
                }`}
              >
                <span className="truncate">{it.text}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
