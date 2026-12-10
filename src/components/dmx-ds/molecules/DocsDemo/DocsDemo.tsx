import type { ReactNode } from 'react';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsVariantValues } from '@/components/dmx-ds/molecules/DocsVariantValues/DocsVariantValues';
import { DocsSource } from '@/components/dmx-ds/molecules/DocsSource/DocsSource';
import { sourceBundle } from '@/data/dmx-ds/docs/source';

interface DocsDemoProps {
  /** Tiền tố `data-id` — sinh `${dataId}-demo` · `${dataId}-code` · `${dataId}-tab-*` */
  dataId: string;
  /** Code mẫu (tab Code) */
  code: string;
  /** Nội dung tab Giá trị tự chọn. Bỏ trống mà có `source` → tự sinh từ file component */
  values?: ReactNode;
  /** File component đang minh hoạ — sinh tab Giá trị (map biến thể → token → giá trị) + khối Source cuối tab Code */
  source?: string;
  /** `subtle` = nền xám (cho component nền trắng) · `inverse` = nền tối */
  surface?: 'surface' | 'subtle' | 'inverse';
  /** Nền Xem thử theo sáng / tối của docs (QC 2026-10-29) — chỉ cho demo không phải màu component (logo trên nền riêng…) */
  followTheme?: boolean;
  /** Khung ZEN Kaiz (2026-11-22): tiêu đề mục CHUNG HÀNG dải Segmented — `id` = neo + mục "Trong trang này". Bỏ trống = dải đứng riêng */
  id?: string;
  title?: ReactNode;
  /** Đoạn mô tả ngay dưới hàng tiêu đề */
  note?: ReactNode;
  children: ReactNode;
}

const SURFACE = {
  surface: 'bg-bg-surface',
  subtle: 'bg-bg-subtle',
  inverse: 'bg-bg-inverse text-text-inverse',
};

/** Mục demo 3 tab: Xem thử (component sống) · Giá trị (token thật trong source) · Code (code mẫu + Source nguyên văn). Khung Xem thử luôn sáng (data-light-scope) — DS chỉ có light */
export function DocsDemo({ dataId, code, values, source, surface = 'surface', followTheme = false, id, title, note, children }: DocsDemoProps) {
  const v = values ?? (source ? <DocsVariantValues file={source} code={code} dataId={dataId} /> : null);
  const tabs = (
    <DocsTabs
      dataId={dataId}
      title={id && title ? <DocsHeading id={id} flush>{title}</DocsHeading> : undefined}
      note={note}
      previewFlush
      previewFollowsTheme={followTheme}
      tabs={[
        {
          id: 'preview',
          content: (
            <div data-id={`${dataId}-demo`} className={`flex flex-wrap items-center gap-md p-xl ${SURFACE[surface]}`}>
              {children}
            </div>
          ),
        },
        ...(v ? [{ id: 'values' as const, content: v }] : []),
        {
          id: 'code',
          content: (
            <>
              <DocsCode code={code} dataId={dataId} flush />
              {source && <DocsSource dataId={`${dataId}-source`} bundle={sourceBundle(source)} />}
            </>
          ),
        },
      ]}
    />
  );
  // Mục có tiêu đề: cách trên như DocsHeading (mt-12) — giống mục của trang Pattern
  return id && title ? (
    <section data-id={`${dataId}-section`} className="mt-12">
      {tabs}
    </section>
  ) : (
    tabs
  );
}
