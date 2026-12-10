import { IconChevronRightLineSmall } from '@/components/dmx-ds/atoms/Icon/icons';

interface BreadcrumbProps {
  /** Mục cuối = trang hiện tại (không link). `href` bỏ trống = chữ thường */
  items: { label: string; href?: string }[];
  /** Tiền tố `data-id` — sinh `${dataId}-{i}` */
  dataId?: string;
}

/**
 * Breadcrumb — component cơ bản (đổi tên từ `CoreBreadcrumb`, QC UI 2026-11-17). Đường dẫn trang đầu trang ngành / PDP: Trang chủ › {ngành} › {SP} (bỏ "Khám phá {ngành}" QC 2026-11-04/05). Mục trước = link xám rê xanh,
 * mục cuối = chữ đậm, `aria-current="page"`. 1 dòng, tràn thì cuộn ngang. Viết lại từ `Breadcrumbs` trong `dmx/DMXListing.dc.html` (2026-10-29).
 */
export function Breadcrumb({ items, dataId = 'breadcrumb' }: BreadcrumbProps) {
  return (
    <nav aria-label="Đường dẫn" data-id={dataId} className="no-scrollbar overflow-x-auto">
      <ol className="flex min-h-6 items-center gap-xs text-cf-promo whitespace-nowrap">
        {items.map((it, i) => {
          const last = i === items.length - 1;
          return (
            <li key={it.label} data-id={`${dataId}-${i}`} className="flex items-center gap-xs">
              {i > 0 && <IconChevronRightLineSmall className="size-4 flex-none text-text-muted" />}
              {last || !it.href ? (
                <span aria-current={last ? 'page' : undefined} className={last ? 'font-medium text-text-primary' : 'text-text-secondary'}>
                  {it.label}
                </span>
              ) : (
                <a href={it.href} className="text-text-secondary hover:text-link">
                  {it.label}
                </a>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
