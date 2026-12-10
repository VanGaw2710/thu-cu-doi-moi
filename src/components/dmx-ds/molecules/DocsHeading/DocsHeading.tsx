import type { ReactNode } from 'react';

interface DocsHeadingProps {
  /** Neo `#id` — cũng là mục trong cột "Trong trang này" */
  id: string;
  level?: 2 | 3;
  /** Bỏ lề trên / dưới — tiêu đề nằm chung hàng với dải Segmented của DocsTabs (ZEN DocSection) */
  flush?: boolean;
  children: ReactNode;
}

/** Tiêu đề mục có neo. DocsToc đọc `h2[id]` / `h3[id]` trong `[data-toc-root]` để dựng mục lục. */
export function DocsHeading({ id, level = 2, flush = false, children }: DocsHeadingProps) {
  const Tag = level === 2 ? 'h2' : 'h3';
  // ZEN Kaiz (2026-11-03): h2 20 đậm 600 · rê hiện dấu # neo
  const cls = `${level === 2 ? 'text-xl' : 'text-base'} font-semibold text-docs-ink ${flush ? '' : level === 2 ? 'mt-12 mb-md' : 'mt-xl mb-sm'}`;
  return (
    <Tag id={id} data-id={`docs-heading-${id}`} className={`scroll-mt-24 ${cls}`}>
      <a href={`#${id}`} className="group/h inline-flex items-center gap-sm">
        {children}
        <span aria-hidden className="text-docs-ink-3 opacity-0 transition-opacity duration-200 ease-zen group-hover/h:opacity-100">
          #
        </span>
      </a>
    </Tag>
  );
}
