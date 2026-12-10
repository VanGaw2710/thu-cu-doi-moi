'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

/** Props chung của 3 trang mẫu (HomeTemplate · ListingTemplate · PDPTemplate) */
export interface TemplateProps {
  /** Vùng được tương tác — id trong `*_ZONES` (src/data/coreflow/templates.ts). Bỏ trống = cả trang đóng băng · `'all'` = mở hết */
  active?: string[] | 'all';
  /** Vùng đang mở bấm link / chọn SP / chuyển trang → gọi hàm này với href đích (`#/listing/tivi`, `#/pdp/{id}`, link ngoài…) thay vì tự chuyển trang.
   * Bỏ trống = link chạy như thường */
  onNavigate?: (href: string) => void;
  /** Đã đăng nhập (header, buybox) */
  loggedIn?: boolean;
  /** CHỈ cho docs: trang cuộn trong khung 1 màn hình, popup / sheet neo theo khung (`position="contained"`) */
  contained?: boolean;
}

interface ZoneCtx {
  active: string[] | 'all';
  onNavigate?: (href: string) => void;
}
const Ctx = createContext<ZoneCtx>({ active: [] });

/** Bọc cả trang mẫu — truyền danh sách vùng đang mở + `onNavigate` xuống mọi `TemplateZone` */
export function TemplateZoneProvider({ active = [], onNavigate, children }: { active?: string[] | 'all'; onNavigate?: (href: string) => void; children: ReactNode }) {
  return <Ctx.Provider value={{ active, onNavigate }}>{children}</Ctx.Provider>;
}

/**
 * Khung chung của trang mẫu: đo bề ngang (≥ 1024 = desktop — đo theo khung thật nên đúng cả trong khung Xem thử docs) + cao header dính (khối dính bên dưới neo theo).
 * `contained` (docs) → trang tự cuộn trong khung 1 màn hình; lớp nổi `fixed` neo theo khung (khung có `transform`).
 */
export function useTemplateShell(contained: boolean) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(true);
  const [headerH, setHeaderH] = useState(0);
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      setWide(el.clientWidth >= 1024);
      setHeaderH(el.querySelector<HTMLElement>('[data-id="main-header"]')?.offsetHeight ?? 0);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { rootRef, wide, headerH, rootClass: contained ? 'h-full overflow-y-auto' : 'min-h-dvh' };
}

interface TemplateZoneProps {
  /** Id vùng — khớp `*_ZONES`. Sinh `data-id="template-zone-{id}"`. Mảng = khối thuộc nhiều vùng, mở khi 1 trong các vùng mở
   * (vd thanh sắp xếp mobile chứa luôn nút "Lọc" → `['sort', 'filter']`) */
  id: string | string[];
  children: ReactNode;
}

/**
 * 1 khu vực của trang mẫu (QC 2026-10-29 — "copy cả trang, chỉ khu được mô tả hoạt động").
 * Vùng không nằm trong `active` → `inert`: vẫn hiển thị y nguyên, chuyển động tự chạy (marquee, rail tự cuộn, đồng hồ, video) vẫn chạy,
 * nhưng không bấm / rê / focus được. Vùng đang mở → link `<a href>` bên trong gọi `onNavigate` thay vì tự chuyển (link neo `#id` trong trang giữ nguyên).
 * Bọc `display: contents` — không đổi bố cục trang.
 */
export function TemplateZone({ id, children }: TemplateZoneProps) {
  const { active, onNavigate } = useContext(Ctx);
  const ids = typeof id === 'string' ? [id] : id;
  const on = active === 'all' || ids.some((x) => active.includes(x));
  return (
    <div
      data-id={`template-zone-${ids.join('-')}`}
      data-zone-active={on || undefined}
      inert={!on}
      className="contents"
      onClickCapture={(e) => {
        if (!on || !onNavigate) return;
        const a = (e.target as Element).closest('a[href]');
        const href = a?.getAttribute('href');
        if (!href || (href.startsWith('#') && !href.startsWith('#/'))) return;
        e.preventDefault();
        onNavigate(href);
      }}
    >
      {children}
    </div>
  );
}
