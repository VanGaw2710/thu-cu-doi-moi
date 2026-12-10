import type { ReactNode } from 'react';
import Link from 'next/link';
import { DocsPager } from '@/components/dmx-ds/molecules/DocsPager/DocsPager';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { docsTier } from '@/data/dmx-ds/docs/nav';

interface DocsPageProps {
  /** Đường dẫn trang — khớp `DOCS_NAV`, dùng cho nhãn nhóm + nút Trước / Sau */
  href: string;
  title: string;
  lead: ReactNode;
  children: ReactNode;
}

// Chip ZEN Kaiz (như trang Pattern): đặc = cấp
const CHIP_SOLID = 'rounded-full bg-docs-subtle px-2.5 py-0.5 font-medium text-docs-ink';
/** Chip cấp đầu trang như ZEN Kaiz — trang Pattern / Trang mẫu tự hiện chip riêng (cấp · vị trí · runtime) nên không lặp */
const levelOf = (href: string) => (href.startsWith('/components/') ? 'Atom' : href.startsWith('/foundations/') ? 'Foundation' : null);

/**
 * Thân 1 trang docs (ZEN Kaiz, 2026-11-03): breadcrumb · H1 32 · đoạn dẫn 16 · nội dung (gốc mục lục) · Trước / Tiếp.
 * 2026-11-22 (khung ZEN — user DMX-AI-UI): breadcrumb theo ZEN "ĐMX › {tầng} › {trang}" (tầng = Bắt đầu · Foundation · Components, thay nhóm dài) ·
 * chip cấp dưới đoạn dẫn (Atom · Foundation).
 */
export function DocsPage({ href, title, lead, children }: DocsPageProps) {
  const level = levelOf(href);
  return (
    <article data-id="docs-page">
      <nav data-id="docs-page-group" aria-label="Breadcrumb" className="mb-md flex items-center gap-1 text-xs text-docs-ink-3">
        <Link href="/getting-started/overview" className="transition-colors duration-200 ease-zen hover:text-docs-ink">
          ĐMX
        </Link>
        <IconChevronRightLineMedium className="size-4" />
        <span>{docsTier(href)}</span>
        <IconChevronRightLineMedium className="size-4" />
        <span className="truncate text-docs-ink">{title}</span>
      </nav>
      <h1 data-id="docs-page-title" className="animate-v2-fade text-3xl font-semibold tracking-tight text-docs-ink">
        {title}
      </h1>
      <p data-id="docs-page-lead" className="mt-sm max-w-168 text-base text-docs-ink-2">
        {lead}
      </p>
      {level && (
        <div data-id="docs-page-meta" className="mt-lg flex flex-wrap items-center gap-sm text-xs">
          <span data-id="docs-page-meta-level" className={CHIP_SOLID}>
            {level}
          </span>
        </div>
      )}
      <div data-toc-root data-id="docs-page-body" className="text-base leading-relaxed text-text-primary">
        {children}
      </div>
      <DocsPager href={href} />
    </article>
  );
}
