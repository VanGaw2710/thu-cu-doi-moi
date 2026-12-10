import Link from 'next/link';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { DOCS_PAGES } from '@/data/dmx-ds/docs/nav';

/** Nút Trang trước / Trang sau cuối mỗi trang docs — thứ tự theo `DOCS_NAV`. */
export function DocsPager({ href }: { href: string }) {
  const i = DOCS_PAGES.findIndex((p) => p.href === href);
  const prev = i > 0 ? DOCS_PAGES[i - 1] : null;
  const next = i >= 0 && i < DOCS_PAGES.length - 1 ? DOCS_PAGES[i + 1] : null;

  // ZEN Kaiz (2026-11-03): nút chữ không khung, rê nền pale · mũi tên nhích theo hướng chuyển trang.
  // `min-w-0`: nút là flex item của <nav> — thiếu thì không co dưới bề rộng chữ, tên dài (vd "ScenarioInstallmentPrice") đẩy trang tràn ngang ở 375 thay vì `truncate`
  const link = 'group/pg flex min-w-0 items-center gap-sm rounded-2xl px-md py-sm transition-colors duration-200 ease-zen hover:bg-docs-pale';
  return (
    <nav data-id="docs-pager" aria-label="Chuyển trang" className="mt-16 flex items-center justify-between gap-lg border-t border-docs-line pt-xl">
      {prev ? (
        <Link href={prev.href} data-id="docs-pager-prev" className={link}>
          <IconChevronLeftLineMedium className="size-5 flex-none transition-transform duration-300 ease-docs-spring group-hover/pg:-translate-x-1" />
          <span className="min-w-0">
            <span className="block text-xs text-docs-ink-3">Trước</span>
            <span className="block truncate text-sm font-medium text-docs-ink">{prev.title}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link href={next.href} data-id="docs-pager-next" className={`${link} text-right`}>
          <span className="min-w-0">
            <span className="block text-xs text-docs-ink-3">Tiếp</span>
            <span className="block truncate text-sm font-medium text-docs-ink">{next.title}</span>
          </span>
          <IconChevronRightLineMedium className="size-5 flex-none transition-transform duration-300 ease-docs-spring group-hover/pg:translate-x-1" />
        </Link>
      )}
    </nav>
  );
}
