import Link from 'next/link';
import type { ReactNode } from 'react';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsPropsTable, type DocsProp } from '@/components/dmx-ds/molecules/DocsPropsTable/DocsPropsTable';
import { STRUCTURE } from '@/data/dmx-ds/docs/structure';
import { docHref } from '@/data/dmx-ds/docs/patterns';

interface DocsStructureProps {
  /** Tên component — khoá `STRUCTURE[name]` (src/data/docs/structure.ts) */
  name: string;
  /** Tiền tố `data-id` — sinh `${dataId}-structure` (khung tab) · `${dataId}-anatomy` · `${dataId}-api` (bảng props) */
  dataId: string;
  props: DocsProp[];
  /** Khung ZEN Kaiz (2026-11-22): tiêu đề mục chung hàng dải Segmented (thường "Cấu trúc", id `cau-truc`) */
  id?: string;
  title?: ReactNode;
}

const TH = 'px-lg py-sm font-medium';

/**
 * Mục "Cấu trúc" của trang component (QC 2026-10-29): tab mặc định "Thành phần" = component tổ hợp từ vùng nào
 * (Header · Body · Footer · Overlay — thành phần gì, mô tả) · tab "Props" = bảng props. Chưa khai `STRUCTURE` → chỉ còn tab Props.
 */
export function DocsStructure({ name, dataId, props, id, title }: DocsStructureProps) {
  const heading = id && title ? <DocsHeading id={id} flush>{title}</DocsHeading> : undefined;
  // Mục có tiêu đề: cách trên như DocsHeading (mt-12)
  const wrap = (tabs: ReactNode) => (heading ? <section data-id={`${dataId}-structure-section`} className="mt-12">{tabs}</section> : tabs);
  const parts = STRUCTURE[name]?.parts ?? [];
  const propsTab = {
    id: 'props' as const,
    content: props.length ? (
      <DocsPropsTable dataId={`${dataId}-api`} rows={props} flush />
    ) : (
      <p data-id={`${dataId}-api`} className="p-lg text-sm text-text-secondary">
        Không nhận prop — tự đọc dữ liệu từ @/data/coreflow và context.
      </p>
    ),
  };
  if (!parts.length) return wrap(<DocsTabs dataId={`${dataId}-structure`} title={heading} tabs={[propsTab]} />);
  return wrap(
    <DocsTabs
      dataId={`${dataId}-structure`}
      title={heading}
      tabs={[
        {
          id: 'anatomy',
          content: (
            <div data-id={`${dataId}-anatomy`} className="overflow-x-auto bg-bg-surface">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="text-xs text-docs-ink-3">
                  <tr>
                    <th className={TH}>Vùng</th>
                    <th className={TH}>Thành phần</th>
                    <th className={TH}>Mô tả</th>
                  </tr>
                </thead>
                <tbody>
                  {parts.map((r, i) => {
                    const href = docHref(r.part);
                    return (
                      <tr key={`${r.zone}-${r.part}-${i}`} data-id={`${dataId}-anatomy-row-${i + 1}`} className="border-t border-border-light align-top">
                        <td className="px-lg py-md font-mono text-xs font-semibold whitespace-nowrap text-docs-ink-3">{r.zone}</td>
                        <td className="px-lg py-md font-semibold">
                          {href ? (
                            <Link href={href} className="font-mono text-xs text-link hover:underline">
                              {r.part}
                            </Link>
                          ) : (
                            r.part
                          )}
                        </td>
                        <td className="px-lg py-md text-text-primary">{r.desc}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ),
        },
        propsTab,
      ]}
    />,
  );
}
