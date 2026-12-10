/**
 * DỰNG — mảnh cây điều hướng side panel có kẻ dọc nối cấp (mẫu FlowPanel v3, 2026-11-29 — ZEN FREE không có Tree / Sidebar nav).
 * NAV_ROW = class dòng (thường · đang xem nền brand nhạt · số đếm · tiêu đề chữ hoa) · NavToggle = dòng có chevron mở / đóng nhánh ·
 * NavBranch = nhánh con (cao 0fr → 1fr, nhanh, không nảy — ui.md › ngoại lệ workspace; kẻ dọc trái).
 * Dùng ở DsNavPanel · AssetNavPanel (PLAN §5.11). FlowPanel còn bản riêng cùng class — gộp khi tiện.
 */
import type { ReactNode } from 'react';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconChevronRight01Line } from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';

export const NAV_ROW = {
  base: 'flex w-full min-w-0 items-center gap-2 rounded-sm px-2 py-1.5 text-left transition-colors duration-(--motion-fast) ease-standard',
  idle: 'text-content-neutral-base hover:bg-bg-neutral-flat-hover hover:text-content-neutral-strongest',
  active: 'bg-bg-accent-subtle font-medium text-content-neutral-strongest',
  count: 'ml-auto shrink-0 text-body-small font-regular tabular-nums text-content-neutral-light',
  caps: 'min-w-0 truncate text-caps-s font-bold uppercase tracking-wide text-content-neutral-light',
} as const;

export function NavChevron({ open }: { open: boolean }) {
  return <Icon glyph={IconChevronRight01Line} size={16} className={cn('transition-transform duration-(--motion-fast) ease-standard', open && 'rotate-90')} />;
}

export function NavToggle({ open, onToggle, children, title, dataId }: { open: boolean; onToggle: () => void; children: ReactNode; title: string; dataId: string }) {
  return (
    <button type="button" data-id={dataId} aria-expanded={open} title={title} onClick={onToggle} className={cn(NAV_ROW.base, NAV_ROW.idle)}>
      <NavChevron open={open} />
      {children}
    </button>
  );
}

export function NavBranch({ open, children, dataId }: { open: boolean; children: ReactNode; dataId: string }) {
  return (
    <div className={cn('grid transition-[grid-template-rows] duration-(--motion-fast) ease-standard', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')} inert={!open}>
      <ul data-id={dataId} className="ml-3 flex min-h-0 flex-col gap-0.5 overflow-hidden border-l pl-2">
        {children}
      </ul>
    </div>
  );
}
