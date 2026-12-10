'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/dmx-ds/atoms/Logo/Logo';
import { IconButton } from '@/components/dmx-ds/atoms/IconButton/IconButton';
import { IconMenu01Line, IconMoon01Line, IconSunLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { DocsSidebar } from '@/components/dmx-ds/organisms/DocsSidebar/DocsSidebar';
import { DocsToc } from '@/components/dmx-ds/organisms/DocsToc/DocsToc';
import { DocsSearch } from '@/components/dmx-ds/molecules/DocsSearch/DocsSearch';

/**
 * Khung docs theo ZEN Kaiz DS (zen-kaiz-ds.vercel.app — user 2026-11-03, thay bố cục 3 cột kiểu MUI): sidebar NỔI bo 28 cách mép 8 trên nền canvas xám (lg+,
 * dưới lg thành drawer) · header dính nền canvas mờ (ô tìm component ⌘K · đổi sáng / tối) · nội dung + "Trên trang này" (xl+) trong lưới 1280.
 * `data-docs` đổi neutral dùng chung sang bảng ZEN cho mọi molecule Docs*; vùng `data-light-scope` (component sản phẩm) giữ màu ĐMX.
 */
export function DocsShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [dark, setDark] = useState(false);

  // Đọc theme script ở layout đã gắn; bấm đổi → lưu localStorage
  useEffect(() => setDark(document.documentElement.dataset.theme === 'dark'), []);
  const toggleTheme = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('ds-theme', next);
    } catch {
      // trình duyệt chặn storage — vẫn đổi trong phiên
    }
    setDark(!dark);
  };

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // Cụm thương hiệu đầu sidebar (ZEN: brand trong sidebar, không ở header). QC 2026-11-03: 2 hàng — logo trên, tên DS + phiên bản dưới (1 hàng bị cắt chữ)
  const brand = (
    <Link href="/getting-started/overview" data-id="docs-header-home" className="flex min-w-0 flex-col items-start gap-sm rounded-2xl p-sm transition-colors duration-200 ease-zen hover:bg-docs-pale">
      <span className="flex-none rounded-lg bg-header px-sm py-1.5">
        <Logo className="h-5" />
      </span>
      <span className="flex min-w-0 items-baseline gap-sm">
        <span className="truncate text-sm font-semibold text-docs-ink">Design System</span>
        <span data-id="docs-header-version" className="flex-none text-xs text-docs-ink-3">
          ĐMX · v0.1
        </span>
      </span>
    </Link>
  );

  return (
    <div data-id="docs" data-docs className="min-h-dvh bg-docs-canvas text-docs-ink">
      {/* Sidebar desktop — nổi, cách mép 8 như template ZEN */}
      <aside
        data-id="docs-sidebar-desktop"
        className="fixed inset-y-2 left-2 z-30 hidden w-64 flex-col overflow-hidden rounded-docs-panel border border-docs-line bg-bg-surface lg:flex"
      >
        <div className="p-sm">{brand}</div>
        <div className="min-h-0 flex-1 overflow-y-auto px-sm">
          <DocsSidebar />
        </div>
      </aside>

      <div className="lg:pl-68">
        <header data-id="docs-header" className="sticky top-0 z-20 bg-docs-canvas/80 px-lg backdrop-blur-md sm:px-xl">
          <div className="mx-auto flex h-16 max-w-320 items-center gap-sm">
            <IconButton label="Mở menu" dataId="docs-header-menu-btn" className="lg:hidden" onClick={() => setOpen(true)}>
              <IconMenu01Line className="size-5" />
            </IconButton>
            <div className="min-w-0 flex-1 sm:w-96 sm:flex-none">
              <DocsSearch />
            </div>
            <div className="ml-auto flex items-center gap-sm">
              <IconButton label={dark ? 'Chuyển giao diện sáng' : 'Chuyển giao diện tối'} dataId="docs-header-theme-btn" onClick={toggleTheme}>
                {dark ? <IconSunLine className="size-5" /> : <IconMoon01Line className="size-5" />}
              </IconButton>
            </div>
          </div>
        </header>

        <div className="mx-auto flex max-w-320 gap-10 px-lg pt-lg pb-24 sm:px-xl">
          <main data-id="docs-main" className="min-w-0 flex-1">
            {children}
          </main>
          <aside data-id="docs-toc-col" className="sticky top-20 hidden h-fit max-h-[calc(100dvh-var(--spacing)*24)] w-52 shrink-0 overflow-y-auto xl:block">
            <DocsToc />
          </aside>
        </div>
      </div>

      {/* Drawer mobile — nổi như sidebar desktop */}
      {open && (
        <div data-id="docs-drawer" className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Đóng menu" className="absolute inset-0 animate-v2-fade bg-bg-inverse/40" onClick={() => setOpen(false)} />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Menu tài liệu"
            className="absolute inset-y-2 left-2 flex w-72 max-w-[85vw] animate-docs-drawer flex-col overflow-hidden rounded-docs-panel bg-bg-surface shadow-overlay"
          >
            <div className="flex items-center justify-between gap-sm p-sm">
              {brand}
              <IconButton label="Đóng menu" dataId="docs-drawer-close-btn" onClick={() => setOpen(false)}>
                <CloseIcon className="size-5" />
              </IconButton>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-sm">
              <DocsSidebar onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
