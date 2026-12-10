'use client';

/**
 * DỰNG — khung "Library" (wireframe Frame 1): tài liệu trong project/library.md, mới nhất trước.
 * 2026-11-22 (user): bỏ số đếm · file .md trong repo → click mở drawer phải (DocDrawer), không chuyển trang.
 *   URL ngoài / link trong app giữ như cũ (DocLink).
 */
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { IconFileDocLine } from '@/components/zen/atoms/Icon/icons';
import { DocLink } from '@/components/workspace/atoms/DocLink/DocLink';
import { useDocDrawer } from '@/components/workspace/organisms/DocDrawer/DocDrawer';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { formatDate } from '@/lib/format';
import { isRepoMarkdown } from '@/lib/store/doc-path';
import type { LibraryItem } from '@/lib/store/project';

export type OverviewLibraryProps = { items: LibraryItem[]; dataId?: string };

export function OverviewLibrary({ items, dataId = 'overview-library' }: OverviewLibraryProps) {
  const drawer = useDocDrawer();
  const sorted = [...items].sort((a, b) => b.date.localeCompare(a.date));
  return (
    // 2026-11-22 (user): cao đúng bằng khung Bối cảnh cùng hàng, dài hơn thì cuộn danh sách — nội dung nằm ở lớp tuyệt đối nên
    // không góp chiều cao cho hàng lưới (hàng cao theo Bối cảnh), section giãn theo hàng
    <section data-id={dataId} id="library" aria-labelledby={`${dataId}-title`} className="relative min-w-0 ws-float">
      <div className="absolute inset-0 flex flex-col gap-3 pt-(--zen-pad-xl)">
        <h2 id={`${dataId}-title`} data-id={`${dataId}-title`} className="px-(--zen-pad-xl) text-subheading font-bold text-content-neutral-strongest">
          Library
        </h2>
        {sorted.length ? (
          <ul data-id={`${dataId}-list`} className="flex min-h-0 flex-1 flex-col overflow-y-auto px-(--zen-pad-xl) pb-(--zen-pad-xl)">
            {sorted.map((d) => (
              <li key={d.id} data-id={`${dataId}-item-${d.id}`} className="flex items-center gap-3 border-b py-2 last:border-b-0">
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {isRepoMarkdown(d.href) ? (
                    <button
                      type="button"
                      data-id={`${dataId}-item-${d.id}-link`}
                      title={d.href}
                      onClick={() => drawer.open(d.id, d.title)}
                      className="inline-flex min-w-0 items-center gap-1 self-start rounded-xs text-left text-body-small text-content-hyperlink underline-offset-2 hover:underline"
                    >
                      <Icon glyph={IconFileDocLine} size={16} className="shrink-0" />
                      <span className="truncate">{d.title}</span>
                    </button>
                  ) : (
                    <DocLink href={d.href} icon={IconFileDocLine} dataId={`${dataId}-item-${d.id}-link`}>
                      {d.title}
                    </DocLink>
                  )}
                  {d.date && <span className="text-body-small text-content-neutral-light">{formatDate(d.date)}</span>}
                </div>
                {d.type && (
                  <Badge dataId={`${dataId}-item-${d.id}-type`} size="sm">
                    {d.type}
                  </Badge>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p data-id={`${dataId}-empty`} className="px-(--zen-pad-xl) text-body-base text-content-neutral-light">
            Chưa có tài liệu — thêm vào <code>project/library.md</code>.
          </p>
        )}
      </div>
    </section>
  );
}
