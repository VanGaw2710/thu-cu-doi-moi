'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { IconChevronRightLineSmall } from '@/components/dmx-ds/atoms/Icon/icons';
import { DOCS_NAV, type DocsPage } from '@/data/dmx-ds/docs/nav';

interface DocsSidebarProps {
  /** Bấm 1 mục → đóng drawer mobile */
  onNavigate?: () => void;
}

const FLAT = DOCS_NAV.filter((g) => !g.section);
// Khối có nhóm thu gọn: Components (Cơ bản · Thành phần Core Flow · Khối theo trang · Trang mẫu) — tầng thứ 3 của khung ZEN Kaiz (2026-11-22)
const SECTIONS = [...new Set(DOCS_NAV.flatMap((g) => (g.section ? [g.section] : [])))].map((title) => ({ title, groups: DOCS_NAV.filter((g) => g.section === title) }));

/** 1 dòng trang (ZEN Kaiz Sidebar, 2026-11-03): cao 36 bo 12 · đang mở nền subtle chữ đậm · rê nền pale + nhích phải. `nested` = trong nhóm thu gọn */
function Item({ p, active, nested, onNavigate }: { p: DocsPage; active: boolean; nested?: boolean; onNavigate?: () => void }) {
  const slug = p.href.split('/').pop();
  return (
    <li>
      <Link
        href={p.href}
        data-id={`docs-sidebar-link-${slug}`}
        aria-current={active ? 'page' : undefined}
        onClick={onNavigate}
        // Tên dài bị cắt ở nhóm con cấp 3 → rê xem đủ tên
        title={nested ? p.title : undefined}
        className={`flex h-9 items-center truncate rounded-lg text-sm transition-[translate,background-color,color] duration-300 ease-docs-spring ${nested ? 'pr-sm pl-md' : 'px-md'} ${
          active ? 'bg-docs-subtle font-medium text-docs-ink' : 'text-docs-ink-2 hover:translate-x-0.5 hover:bg-docs-pale hover:text-docs-ink'
        }`}
      >
        {p.title}
      </Link>
    </li>
  );
}

/** Nút mở / thu nhóm (cấp 2) hoặc nhóm con (cấp 3, `sub`): chevron › xoay ⌄ · tên · số mục. Nhóm chứa trang đang mở chữ đậm */
function GroupToggle({ id, title, count, on, current, sub, onToggle }: { id: string; title: string; count: number; on: boolean; current: boolean; sub?: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      aria-expanded={on}
      aria-controls={`docs-sidebar-${id}`}
      data-id={`docs-sidebar-toggle-${id}`}
      onClick={onToggle}
      className={`flex h-9 w-full cursor-pointer items-center gap-xs rounded-lg text-left text-sm transition-colors duration-200 ease-zen hover:bg-docs-pale ${sub ? 'pr-sm pl-sm' : 'px-md'} ${current ? 'font-medium text-docs-ink' : 'text-docs-ink-2'}`}
    >
      <IconChevronRightLineSmall className={`size-4 flex-none text-docs-ink-3 transition-transform duration-300 ease-docs-emphasized ${on ? 'rotate-90' : ''}`} />
      <span className="min-w-0 flex-1 truncate">{title}</span>
      <span className="flex-none rounded-full bg-docs-subtle px-1.5 text-xs text-docs-ink-3 tabular-nums">{count}</span>
    </button>
  );
}

/**
 * Menu trái docs. Tái cấu trúc QC 2026-10-29 (lần 2): Bắt đầu · Nền tảng phẳng; khối "Component" = Cơ bản (atom) + Thành phần Core Flow (molecule) —
 * thành phần dùng ở nhiều trang như PolicyStrip không còn bị xếp vào 1 trang; khối "Khối theo trang" = organism gom theo tag vị trí.
 * Mỗi nhóm THU GỌN ĐƯỢC kèm số lượng, chỉ nhóm chứa trang đang mở tự mở. Tag vị trí xem ở đầu trang Pattern + kết quả tìm kiếm (gõ "trang ngành").
 * QC 2026-11-05: "Thành phần Core Flow" quá dài → thêm cấp nhóm con theo tính năng (Card · Trang chủ · Trang ngành · PDP · Buybox · Kịch bản bán hàng · Trợ lý ·
 * Giỏ hàng · Thanh toán · Thankyou — `DocsGroup.subgroups`), cũng thu gọn được + số lượng; nhóm con chứa trang đang mở tự mở cùng nhóm cha.
 * Giao diện theo ZEN Kaiz Sidebar (2026-11-03): nhãn nhóm chữ hoa 12 + số lượng · mục cao 36 bo 12, đang mở nền subtle.
 * 2026-11-22 (khung ZEN, user DMX-AI-UI): 3 tầng như ZEN Kaiz — Bắt đầu · Foundation (phẳng) · Components (Cơ bản · Thành phần Core Flow ·
 * Khối theo trang · Trang mẫu, mỗi nhóm thu gọn được; Thành phần + Khối có nhóm con). Trước: khối "Component" + khối "Khối theo trang" + Trang mẫu phẳng.
 */
export function DocsSidebar({ onNavigate }: DocsSidebarProps) {
  const pathname = usePathname();
  const group = DOCS_NAV.find((g) => g.section && g.pages.some((p) => p.href === pathname));
  const current = group?.id;
  const currentSub = group?.subgroups?.find((s) => s.pages.some((p) => p.href === pathname))?.id;
  const [open, setOpen] = useState<Record<string, boolean>>(() => Object.fromEntries([current, currentSub].filter(Boolean).map((k) => [k, true])));
  // Sang trang thuộc nhóm / nhóm con khác → mở nhóm đó (giữ các nhóm khách đã mở)
  useEffect(() => {
    setOpen((o) => {
      const add = [current, currentSub].filter((k): k is string => !!k && !o[k]);
      return add.length ? { ...o, ...Object.fromEntries(add.map((k) => [k, true])) } : o;
    });
  }, [current, currentSub]);
  const toggle = (id: string) => setOpen((o) => ({ ...o, [id]: !o[id] }));

  return (
    <nav data-id="docs-sidebar" aria-label="Mục lục tài liệu" className="flex flex-col gap-5 pt-sm pb-xl">
      {FLAT.map((g) => (
        <div key={g.id} data-id={`docs-sidebar-group-${g.id}`}>
          <p className="mb-xs px-md text-xs font-medium tracking-wide text-docs-ink-3 uppercase">
            {g.title} <span className="text-docs-ink-3/70">{g.pages.length}</span>
          </p>
          <ul className="flex flex-col gap-0.5">
            {g.pages.map((p) => (
              <Item key={p.href} p={p} active={pathname === p.href} onNavigate={onNavigate} />
            ))}
          </ul>
        </div>
      ))}

      {SECTIONS.map((sec) => (
        <div key={sec.title} data-id={`docs-sidebar-section-${sec.groups[0].id}`}>
          <p className="mb-xs px-md text-xs font-medium tracking-wide text-docs-ink-3 uppercase">{sec.title}</p>
          <ul className="flex flex-col gap-0.5">
            {sec.groups.map((g) => {
              const on = !!open[g.id];
              return (
                <li key={g.id} data-id={`docs-sidebar-group-${g.id}`}>
                  <GroupToggle id={g.id} title={g.title} count={g.pages.length} on={on} current={g.id === current} onToggle={() => toggle(g.id)} />
                  {on && (
                    <ul id={`docs-sidebar-${g.id}`} className="mt-0.5 mb-sm ml-5.5 flex flex-col gap-0.5 border-l border-docs-line pl-xs">
                      {g.subgroups
                        ? g.subgroups.map((s) => {
                            const subOn = !!open[s.id];
                            return (
                              <li key={s.id} data-id={`docs-sidebar-group-${s.id}`}>
                                <GroupToggle id={s.id} title={s.title} count={s.pages.length} on={subOn} current={s.id === currentSub} sub onToggle={() => toggle(s.id)} />
                                {subOn && (
                                  // Vạch dọc cấp 3 thẳng dưới chevron nhóm con (pl-sm 8 + nửa icon 8 = 16)
                                  <ul id={`docs-sidebar-${s.id}`} className="mt-0.5 mb-xs ml-4 flex flex-col gap-0.5 border-l border-docs-line pl-xs">
                                    {s.pages.map((p) => (
                                      <Item key={p.href} p={p} active={pathname === p.href} nested onNavigate={onNavigate} />
                                    ))}
                                  </ul>
                                )}
                              </li>
                            );
                          })
                        : g.pages.map((p) => <Item key={p.href} p={p} active={pathname === p.href} nested onNavigate={onNavigate} />)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
