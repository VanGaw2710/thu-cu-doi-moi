'use client';

import { useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { IconCode02Line, IconEyeLine, IconFileCheckLine } from '@/components/zen/atoms/Icon/icons';
import { CodeBlock } from './CodeBlock';

type Tab = 'preview' | 'rule' | 'code';

/** 1 section = 1 biến thể: tab Hiển thị | Rule | Code (đúng yêu cầu: AI đọc được rule + code) */
export function DocSection({
  id,
  index,
  title,
  ruleHtml,
  code,
  children,
  previewClassName,
}: {
  id: string;
  index: number;
  title: string;
  ruleHtml: string;
  code: string;
  children: ReactNode;
  previewClassName?: string;
}) {
  const [tab, setTab] = useState<Tab>('preview');
  return (
    <section id={id} data-id={`doc-section-${id}`} className="scroll-mt-24 animate-slide-up" style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-heading-4 font-semibold">
          <a href={`#${id}`} className="group/h inline-flex items-center gap-2">
            {title}
            <span className="text-content-neutral-light opacity-0 transition-opacity duration-(--motion-fast) group-hover/h:opacity-100">#</span>
          </a>
        </h2>
        <Segmented
          size="sm"
          aria-label={`Chế độ xem ${title}`}
          value={tab}
          onChange={(v) => setTab(v as Tab)}
          options={[
            { value: 'preview', label: 'Hiển thị', icon: IconEyeLine },
            { value: 'rule', label: 'Rule', icon: IconFileCheckLine },
            { value: 'code', label: 'Code', icon: IconCode02Line },
          ]}
        />
      </div>
      <div className="overflow-hidden rounded-2xl border border-border-container-subtle bg-bg-surface">
        <div key={tab} className="animate-fade-in">
          {tab === 'preview' && (
            <div className={cn('flex min-h-48 flex-wrap items-center justify-center gap-4 p-6 sm:p-8', previewClassName)}>{children}</div>
          )}
          {tab === 'rule' && (
            <div className="zen-prose max-w-none p-6 sm:p-8" dangerouslySetInnerHTML={{ __html: ruleHtml || '<p>Chưa có rule.</p>' }} />
          )}
          {tab === 'code' && <CodeBlock code={code || '// Chưa có code'} className="rounded-none" />}
        </div>
      </div>
    </section>
  );
}
