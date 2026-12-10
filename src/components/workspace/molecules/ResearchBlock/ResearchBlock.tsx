/**
 * DỰNG — 1 khối trong trang Research = 1 section nền riêng (port `qBlock` / `.section` của kho, phân cấp D-013 kho cũ):
 * tiêu đề H4 (số tròn + tên, tuỳ chọn đếm bên phải) · thân cách 24px. `summary` = nền nhấn (khối Tóm tắt luôn đứng đầu nhóm Phân tích).
 * `id` = neo cho mục lục "Trong trang này".
 */
import type { ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

export type ResearchBlockProps = {
  id: string;
  title: string;
  /** Số / ký hiệu trước tên (1, 2, +, 01…) */
  num?: string;
  /** Góc phải tiêu đề, vd "8 ảnh" */
  meta?: string;
  summary?: boolean;
  children: ReactNode;
  dataId?: string;
};

export function ResearchBlock({ id, title, num, meta, summary, children, dataId = 'research-block' }: ResearchBlockProps) {
  return (
    <section
      id={id}
      data-id={dataId}
      className={cn(
        'scroll-mt-6 rounded-2xl p-6 ring-1 ring-border-neutral-pale ring-inset',
        summary ? 'bg-bg-canvas-accent' : 'bg-bg-surface shadow-action',
      )}
    >
      <header className="mb-6 flex items-baseline justify-between gap-3">
        <h4 data-id={`${dataId}-title`} className="flex min-w-0 items-baseline gap-3 text-heading-4 font-bold text-content-neutral-strongest">
          {num && <span className="shrink-0 font-mono text-body-base font-medium text-content-neutral-light">{num}</span>}
          <span className="min-w-0">{title}</span>
        </h4>
        {meta && <span className="shrink-0 font-mono text-body-small text-content-neutral-light">{meta}</span>}
      </header>
      <div data-id={`${dataId}-body`} className="flex flex-col gap-6 text-body-base text-content-neutral-base">
        {children}
      </div>
    </section>
  );
}
