/**
 * DỰNG — 1 mục kho trong vùng nội dung tab Research (port trang chi tiết kho aid-ideation-workflow, phân cấp D-013 kho cũ — lùi 1 cấp
 * vì H1 là tên dự án ở side panel): H2 tên mục › H3 nhóm (Phân tích · Ảnh tham chiếu · Nguồn & phương pháp) › H4 khối nền riêng › H5 khối con.
 * Khoảng cách: giữa nhóm 64 › giữa khối 16 › trong khối 24. Phải: mục lục "Trong trang này" (Toc của ZEN docs, scroll-spy).
 * Bấm ảnh / chip dẫn chứng → ResearchLightbox. Tìm chữ trong trang: Cmd/Ctrl + F của trình duyệt.
 */
import { Fragment } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconArrowUpRightLine, IconChevronRightLineSmall } from '@/components/zen/atoms/Icon/icons';
import { Tag } from '@/components/zen/atoms/Tag/Tag';
import { Toc } from '@/components/zen/docs/Toc';
import { ResearchCard } from '@/components/workspace/molecules/ResearchCard/ResearchCard';
import { ResearchBlock } from '@/components/workspace/molecules/ResearchBlock/ResearchBlock';
import { analysisBlocks } from '@/components/workspace/organisms/ResearchAnalysis/ResearchAnalysis';
import { ResearchLightbox } from '@/components/workspace/organisms/ResearchLightbox/ResearchLightbox';
import { formatDate } from '@/lib/format';
import { CATEGORY_LABEL, indexItems, shortTitle, type ResearchEntry } from '@/lib/research-view';

export type ResearchArticleProps = {
  entry: ResearchEntry;
  /** slug → tiêu đề mọi mục trong kho (link "Hiện trạng" của case) */
  titles: Record<string, string>;
  dataId?: string;
};

function Group({ id, title, meta, children }: { id: string; title: string; meta?: string; children: React.ReactNode }) {
  return (
    <section data-id={`research-doc-${id}`} className="flex flex-col gap-4">
      <header data-id={`research-doc-${id}-head`} className="flex items-baseline justify-between gap-3">
        <h3 className="text-heading-3 font-bold text-content-neutral-strongest">{title}</h3>
        {meta && <span className="shrink-0 font-mono text-body-small text-content-neutral-light">{meta}</span>}
      </header>
      {children}
    </section>
  );
}

export function ResearchArticle({ entry: d, titles, dataId = 'research-doc' }: ResearchArticleProps) {
  const lk = indexItems(d.sections);
  const blocks = analysisBlocks(d, lk, titles).map((b) => ({ ...b, id: `phan-tich-${b.key}` }));
  let counter = 0;
  const sections = d.sections.map((s, n) => {
    const start = counter;
    counter += s.items.length;
    return { ...s, id: `anh-${String(n + 1).padStart(2, '0')}`, num: String(n + 1).padStart(2, '0'), start };
  });
  const toc = [
    ...blocks.map((b) => ({ id: b.id, title: b.num ? `${b.num} · ${b.title}` : b.title })),
    ...sections.map((s) => ({ id: s.id, title: `${s.num} · ${s.name}` })),
    ...(d.sources?.length ? [{ id: 'nguon', title: 'Nguồn & phương pháp' }] : []),
  ];

  return (
    <main data-id={`${dataId}-scroll`} className="ws-float min-w-0 flex-1 overflow-y-auto">
      <ResearchLightbox items={lk.items} dataId={`${dataId}-lightbox`}>
        <div className="mx-auto flex max-w-6xl gap-10 px-8 pt-6 pb-16">
          <article data-id={`${dataId}-${d.slug}`} className="flex min-w-0 flex-1 flex-col gap-16">
            <header data-id={`${dataId}-header`} className="flex flex-col gap-3">
              <nav aria-label="Breadcrumb" data-id={`${dataId}-breadcrumb`} className="flex items-center gap-1 text-body-small text-content-neutral-light">
                <Link href="/research" className="hover:text-content-neutral-strongest">
                  Research
                </Link>
                <Icon glyph={IconChevronRightLineSmall} size={16} />
                <span>{CATEGORY_LABEL[d.category]}</span>
                <Icon glyph={IconChevronRightLineSmall} size={16} />
                <span className="truncate text-content-neutral-strongest">{shortTitle(d)}</span>
              </nav>
              <div data-id={`${dataId}-eyebrow`} className="flex flex-wrap items-center gap-1.5">
                <Badge tone="neutral" variant="solid" size="sm">
                  {CATEGORY_LABEL[d.category]}
                </Badge>
                <Badge size="sm">{formatDate(d.date)}</Badge>
                {d.tags.map((t) => (
                  <Tag key={t} size="sm" dataId={`${dataId}-tag-${t}`}>{`#${t}`}</Tag>
                ))}
              </div>
              <h2 data-id={`${dataId}-title`} className="text-heading-1 font-bold text-content-neutral-strongest">
                {d.title}
              </h2>
              {d.subtitle && (
                <p data-id={`${dataId}-subtitle`} className="max-w-3xl text-body-extra text-content-neutral-base">
                  {d.subtitle}
                </p>
              )}
            </header>

            {blocks.length > 0 && (
              <Group id="analysis" title="Phân tích">
                {blocks.map((b) => (
                  <ResearchBlock key={b.id} id={b.id} num={b.num} title={b.title} meta={b.meta} summary={b.summary} dataId={`${dataId}-analysis-${b.key}`}>
                    {b.body}
                  </ResearchBlock>
                ))}
              </Group>
            )}

            {sections.length > 0 && (
              <Group id="gallery" title="Ảnh tham chiếu" meta={`${sections.length} nhóm · ${lk.items.length} ảnh`}>
                {sections.map((s) => {
                  const flow = s.layout === 'flow';
                  return (
                    <ResearchBlock key={s.id} id={s.id} num={s.num} title={s.name} meta={`${s.items.length} ảnh`} dataId={`${dataId}-section-${s.num}`}>
                      <div
                        data-id={`${dataId}-section-${s.num}-grid`}
                        className={
                          flow
                            ? 'flex gap-4 overflow-x-auto pb-2'
                            : 'grid grid-cols-2 gap-x-4 gap-y-6 xl:grid-cols-3 2xl:grid-cols-4'
                        }
                      >
                        {s.items.map((it, i) => (
                          <Fragment key={i}>
                            <ResearchCard item={it} index={s.start + i} flow={flow} dataId={`${dataId}-card-${it.id ?? `${s.num}-${String(i + 1).padStart(2, '0')}`}`} />
                          </Fragment>
                        ))}
                      </div>
                    </ResearchBlock>
                  );
                })}
              </Group>
            )}

            {d.sources?.length ? (
              <Group id="sources" title="Nguồn & phương pháp">
                <ul id="nguon" data-id={`${dataId}-sources-list`} className="flex scroll-mt-6 list-disc flex-col gap-2 pl-5 text-body-base text-content-neutral-base marker:text-content-neutral-light">
                  {d.sources.map((s, i) => (
                    <li key={i}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-0.5 text-content-hyperlink hover:underline">
                        {s.label}
                        <Icon glyph={IconArrowUpRightLine} size={12} />
                      </a>
                      {s.note && <span> — {s.note}</span>}
                    </li>
                  ))}
                </ul>
              </Group>
            ) : null}
          </article>

          {toc.length > 1 && (
            <aside data-id={`${dataId}-toc`} className="no-scrollbar sticky top-6 hidden max-h-[calc(100dvh-6rem)] w-56 shrink-0 self-start overflow-y-auto xl:block">
              <Toc items={toc} />
            </aside>
          )}
        </div>
      </ResearchLightbox>
    </main>
  );
}
