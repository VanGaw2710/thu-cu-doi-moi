/**
 * DỰNG — 1 trang docs ZEN trong vùng nội dung tab Design System. Chuyển từ ~/ZEN-KAIZ-DS/src/app/docs/[slug]/page.tsx,
 * bỏ DocsShell (khung workspace thay thế). Server component: mỗi section = DocSection (Hiển thị · Rule · Code),
 * example nạp ở client theo slug (DocExample — KHÔNG import loaders ở đây, xem DocExample). Phải: mục lục "Trong trang này".
 * Đầu trang: nút mode token (SettingsPanel của ZEN).
 * DS v2 (2026-11-29, D14 — PLAN §5.11 C): trang `kind: component` → DsComponentArticle (bố cục của thầy: import · Tổng quan | Properties ·
 * preview + Inspect phải, bỏ "Trong trang này"). Trang Bắt đầu / Foundation giữ nguyên trang ZEN dưới đây.
 */
import Link from 'next/link';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconChevronLeftLineSmall, IconChevronRightLineSmall, IconLinkExternalLine } from '@/components/zen/atoms/Icon/icons';
import { ZenLogo } from '@/components/zen/atoms/ZenLogo/ZenLogo';
import { DocSection } from '@/components/zen/docs/DocSection';
import { SettingsPanel } from '@/components/zen/docs/SettingsPanel';
import { Toc } from '@/components/zen/docs/Toc';
import type { DocEntry } from '@/components/zen/docs/data/types';
import { DocExample } from '@/components/workspace/atoms/DocExample/DocExample';
import { DsComponentArticle } from '@/components/workspace/organisms/DsComponentArticle/DsComponentArticle';

const KIND = { start: 'Bắt đầu', foundation: 'Foundation', component: 'Components' } as const;

export type DocsArticleProps = {
  lib: string;
  libLabel: string;
  entry: DocEntry;
  prev?: Pick<DocEntry, 'slug' | 'name'>;
  next?: Pick<DocEntry, 'slug' | 'name'>;
  dataId?: string;
};

export function DocsArticle({ lib, libLabel, entry: e, prev, next, dataId = 'design-system-doc' }: DocsArticleProps) {
  if (e.kind === 'component') return <DsComponentArticle lib={lib} libLabel={libLabel} entry={e} prev={prev} next={next} dataId={dataId} />;
  const toc = e.sections.map((s) => ({ id: s.id, title: s.title }));

  return (
    <main data-id={`${dataId}-scroll`} className="ws-float min-w-0 flex-1 overflow-y-auto">
      <div className="mx-auto flex max-w-6xl gap-10 px-8 pt-6 pb-16">
        <article className="min-w-0 flex-1" data-id={`${dataId}-${e.slug}`}>
          <div className="mb-3 flex items-center justify-between gap-3">
            <nav aria-label="Breadcrumb" data-id={`${dataId}-breadcrumb`} className="flex items-center gap-1 text-body-small text-content-neutral-light">
              <span>{libLabel}</span>
              <Icon glyph={IconChevronRightLineSmall} size={16} />
              <span>{KIND[e.kind]}</span>
              <Icon glyph={IconChevronRightLineSmall} size={16} />
              <span className="text-content-neutral-strongest">{e.name}</span>
            </nav>
            <div data-id={`${dataId}-settings`}>
              <SettingsPanel />
            </div>
          </div>

          <header data-id={`${dataId}-header`} className="mb-8">
            <h2 data-id={`${dataId}-title`} className="text-heading-1 font-semibold text-content-neutral-strongest">{e.name}</h2>
            {e.description && <p className="mt-2 max-w-2xl text-body-extra text-content-neutral-base">{e.description}</p>}
            <div data-id={`${dataId}-meta`} className="mt-4 flex flex-wrap gap-2 text-body-small">
              {e.level && <span className="rounded-full bg-bg-neutral-subtle px-2.5 py-0.5 font-medium">{e.level}</span>}
              {e.figma && <span className="rounded-full border border-border-neutral-subtle px-2.5 py-0.5 text-content-neutral-base">Figma: {e.figma}</span>}
              {e.sections.length > 0 && <span className="rounded-full border border-border-neutral-subtle px-2.5 py-0.5 text-content-neutral-base">{e.sections.length} section</span>}
            </div>
            {e.notice && (
              <a
                href={e.notice.href}
                target="_blank"
                rel="noopener noreferrer"
                data-id={`${dataId}-notice`}
                className="group/notice mt-6 flex w-full items-center gap-4 rounded-3xl border border-border-accent-subtle bg-bg-accent-subtle p-4 transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-accent-subtle-hover"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-bg-surface shadow-bottom-1">
                  <ZenLogo size={24} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-heading-4 font-semibold text-content-neutral-strongest">{e.notice.title}</span>
                    {e.notice.badge && <span className="rounded-full bg-bg-surface px-2 py-0.5 text-body-small font-medium text-content-accent-base">{e.notice.badge}</span>}
                  </span>
                  <span className="text-body-base text-content-neutral-base">{e.notice.text}</span>
                </span>
                <span className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-bg-accent-solid px-4 text-button-m font-semibold text-content-on-accent transition-colors duration-(--motion-fast) group-hover/notice:bg-bg-accent-solid-hover">
                  {e.notice.label}
                  <Icon glyph={IconLinkExternalLine} size={16} />
                </span>
              </a>
            )}
          </header>

          {e.overviewHtml && !e.sections.length && <div className="zen-prose mb-10 max-w-3xl" dangerouslySetInnerHTML={{ __html: e.overviewHtml }} />}

          <div className="flex flex-col gap-12">
            {e.sections.map((s, idx) => {
              const ruleHtml = idx === 0 && e.overviewHtml ? e.overviewHtml + '<hr/>' + s.ruleHtml : s.ruleHtml;
              return (
                <DocSection key={s.id} id={s.id} index={idx} title={s.title} ruleHtml={ruleHtml} code={s.code}>
                  <DocExample slug={e.slug} id={s.id} />
                </DocSection>
              );
            })}
          </div>

          <div data-id={`${dataId}-pager`} className="mt-16 flex items-center justify-between gap-4 border-t border-border-neutral-pale pt-6">
            {prev ? (
              <Link data-id={`${dataId}-prev`} href={`/design-system/${lib}/${prev.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                <Icon glyph={IconChevronLeftLineSmall} />
                <span><span className="block text-body-small text-content-neutral-light">Trước</span><span className="font-medium">{prev.name}</span></span>
              </Link>
            ) : <span />}
            {next && (
              <Link data-id={`${dataId}-next`} href={`/design-system/${lib}/${next.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 text-right transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                <span><span className="block text-body-small text-content-neutral-light">Tiếp</span><span className="font-medium">{next.name}</span></span>
                <Icon glyph={IconChevronRightLineSmall} />
              </Link>
            )}
          </div>
        </article>
        {toc.length > 1 && (
          <aside data-id={`${dataId}-toc`} className="sticky top-6 hidden h-fit w-52 shrink-0 xl:block">
            <Toc items={toc} />
          </aside>
        )}
      </div>
    </main>
  );
}
