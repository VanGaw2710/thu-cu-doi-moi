'use client';

import { Fragment, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { IconChevronRightLineSmall, IconDotsHorizontalLine, IconHome03Line } from '@/components/zen/atoms/Icon/icons';

export type BreadcrumbItem = { label: ReactNode; href?: string; icon?: IconGlyph; onClick?: () => void };

export type BreadcrumbsProps = {
  items: BreadcrumbItem[];
  /** Mục đầu (Master) có icon home */
  homeIcon?: boolean;
  /** Emphasis Medium: mục hiện tại đậm hơn (font-medium) */
  emphasis?: 'default' | 'medium';
  /** Quá số mục này → thu gọn giữa thành "…" (bấm để mở) */
  maxItems?: number;
  className?: string;
  dataId?: string;
};

/* Nguồn: Breadcrumbs › .Primitives/Breadcrumbs/Item — cao 28, pad 4/8, radius 8, hover Neutral/Flat/Hover */
const ITEM = 'pressable inline-flex h-7 items-center gap-2 rounded-sm px-2 text-body-base whitespace-nowrap transition-colors duration-(--motion-fast) hover:bg-bg-neutral-flat-hover active:bg-bg-neutral-flat-pressed';

/**
 * Breadcrumbs — vị trí hiện tại trong cây phân cấp. Animation: nền hover 200ms · nhấn co 0.95 ·
 * mở "…" thì các mục ẩn trượt ra (slide-in-right, so le 40ms) · icon home nâng nhẹ khi hover.
 */
export function Breadcrumbs({ items, homeIcon = true, emphasis = 'medium', maxItems = 0, className, dataId = 'breadcrumbs' }: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const collapse = maxItems > 2 && items.length > maxItems && !expanded;
  const shown: Array<BreadcrumbItem | 'more'> = collapse ? [items[0], 'more', ...items.slice(items.length - (maxItems - 2))] : items;

  return (
    <nav aria-label="Breadcrumb" data-id={dataId} className={cn('min-w-0', className)}>
      <ol className="flex flex-wrap items-center gap-0.5">
        {shown.map((it, i) => {
          const last = i === shown.length - 1;
          return (
            <Fragment key={i}>
              <li className={cn('flex items-center', expanded && i > 0 && 'animate-slide-in-right')} style={expanded ? { animationDelay: `${i * 40}ms` } : undefined}>
                {it === 'more' ? (
                  <button type="button" aria-label="Hiện đường dẫn đầy đủ" onClick={() => setExpanded(true)} className={cn(ITEM, 'text-content-neutral-light')}>
                    <Icon glyph={IconDotsHorizontalLine} size={16} />
                  </button>
                ) : last ? (
                  <span aria-current="page" className={cn('inline-flex h-7 items-center px-2 text-body-base text-content-neutral-strongest', emphasis === 'medium' && 'font-medium')} data-id={`${dataId}-current`}>
                    {it.label}
                  </span>
                ) : (
                  <a href={it.href ?? '#'} onClick={it.onClick} className={cn(ITEM, 'group/bc text-content-neutral-base hover:text-content-neutral-strongest', i === 0 && homeIcon && 'pl-1')}>
                    {i === 0 && homeIcon && <Icon glyph={it.icon ?? IconHome03Line} className="transition-transform duration-(--motion-base) ease-smooth group-hover/bc:-translate-y-0.5" />}
                    {it.label}
                  </a>
                )}
              </li>
              {!last && (
                <li aria-hidden className="flex items-center text-content-neutral-light">
                  <Icon glyph={IconChevronRightLineSmall} size={16} />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
