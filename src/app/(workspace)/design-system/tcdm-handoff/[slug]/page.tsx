import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconChevronLeftLineSmall, IconChevronRightLineSmall } from '@/components/zen/atoms/Icon/icons';
import { InlineMessage } from '@/components/zen/molecules/InlineMessage/InlineMessage';
import { Toc } from '@/components/zen/docs/Toc';
import { DsModeSwitch } from '@/components/workspace/molecules/DsModeSwitch/DsModeSwitch';
import { LibrarySwitch } from '@/components/workspace/molecules/LibrarySwitch/LibrarySwitch';
import { PanelStats } from '@/components/workspace/molecules/PanelStats/PanelStats';
import { SfPreview } from '@/components/workspace/organisms/SfPreview/SfPreview';
import { DsNavPanel } from '@/components/workspace/organisms/DsNavPanel/DsNavPanel';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import type { DsNavTier } from '@/lib/ds-nav';
import { getHandoffDocs, HANDOFF_LIB, type HandoffDoc } from '@/lib/store/handoff';
import { getLibraries } from '@/lib/store/libraries';
import { getProject } from '@/lib/store/project';
import { TAB_LABEL } from '@/lib/tabs';
import { libraryEntryHrefs } from '../../entry';

type Params = { slug: string };

const title = (e: HandoffDoc) => (e.code ? `${e.code} · ${e.name}` : e.name);
const href = (slug: string) => `/design-system/${HANDOFF_LIB}/${slug}`;

/** Mục lục: Bắt đầu (Cấu trúc · Danh mục) · Feature (FT-nn, 2026-12-12) · Snowflake (SF-nn) — cùng DsNavPanel với ZEN */
function handoffTiers(docs: HandoffDoc[]): DsNavTier[] {
  const item = (e: HandoffDoc) => ({
    id: e.slug,
    name: title(e),
    href: href(e.slug),
    keywords: [e.code, e.name, e.description, ...e.sections.map((s) => s.title)].join(' '),
  });
  return [
    { id: 'start', title: 'Bắt đầu', sections: [{ id: 'start-list', items: docs.filter((d) => d.kind === 'structure' || d.kind === 'catalog').map(item) }] },
    { id: 'feature', title: 'Feature', sections: [{ id: 'feature-trade-in', title: 'Thu cũ đổi mới', items: docs.filter((d) => d.kind === 'feature').map(item) }] },
    { id: 'snowflake', title: 'Snowflake', sections: [{ id: 'snowflake-trade-in', title: 'Popup định giá thu cũ', items: docs.filter((d) => d.kind === 'snowflake').map(item) }] },
  ];
}

export async function generateStaticParams() {
  return (await getHandoffDocs()).map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const e = (await getHandoffDocs()).find((x) => x.slug === slug);
  return { title: e ? `${title(e)} · Design System` : 'Design System', description: e?.description };
}

/**
 * Thư viện TCDM Hand-off (2026-12-12): trang bàn giao Snowflake dựng theo khung docs ZEN — mục lục trái · breadcrumb · tiêu đề + câu kiểm tra ·
 * chip (bản, tiến độ, phạm vi, owner) · mục 2 "Bản xem thử" nhúng preview chạy thật (iframe cùng origin /proto/handoff/…) · các mục spec ·
 * cột "Trong trang này" · Trước / Tiếp. Nội dung đọc từ project/docs/handoff/*.md (src/lib/store/handoff.ts) — sửa spec ở file .md.
 */
export default async function HandoffDocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const [project, libraries, docs] = await Promise.all([getProject(), getLibraries(), getHandoffDocs()]);
  const i = docs.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = docs[i];
  const [prev, next] = [docs[i - 1], docs[i + 1]];
  const library = libraries.find((l) => l.id === HANDOFF_LIB);
  const d = 'design-system-doc';
  const sf = docs.filter((x) => x.kind === 'snowflake');
  const ft = docs.filter((x) => x.kind === 'feature');
  const KIND = { structure: 'Bắt đầu', catalog: 'Bắt đầu', feature: 'Feature', snowflake: 'Snowflake' } as const;
  const toc = e.sections.map((s) => ({ id: s.id, title: s.title }));
  /* QC 2026-12-12: chữ tối thiểu ở trang hand-off = 14px (text-body-base) — 12px chỉ cho caption */
  const chip = 'rounded-full border border-border-neutral-subtle px-2.5 py-0.5 text-content-neutral-base';

  return (
    <>
      <SidePanel
        collapsible={false}
        dataId="design-system-panel"
        title={TAB_LABEL['design-system']}
        meta={project.name}
        actions={<LibrarySwitch dataId="design-system-library" libraries={libraries} active={HANDOFF_LIB} hrefs={await libraryEntryHrefs(libraries)} />}
        toolbar={<DsModeSwitch dataId="design-system-mode" libraryHref={`/design-system/${HANDOFF_LIB}`} />}
        footer={<PanelStats dataId="design-system-panel-stats" items={[`${ft.length} Feature`, `${sf.length} Snowflake`, `${[...ft, ...sf].reduce((n, x) => n + x.meta.blockers.length, 0)} điểm chặn`]} />}
      >
        <DsNavPanel tiers={handoffTiers(docs)} placeholder="Tìm khối, mục spec…" />
      </SidePanel>
      <main data-id={`${d}-scroll`} className="ws-float min-w-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex max-w-6xl gap-10 px-8 pt-6 pb-16">
          <article data-id={`${d}-${e.slug}`} className="min-w-0 flex-1">
            <nav aria-label="Breadcrumb" data-id={`${d}-breadcrumb`} className="mb-3 flex items-center gap-1 text-body-base text-content-neutral-light">
              <span>{library?.label ?? 'TCDM Hand-off'}</span>
              <Icon glyph={IconChevronRightLineSmall} size={16} />
              <span>{KIND[e.kind]}</span>
              <Icon glyph={IconChevronRightLineSmall} size={16} />
              <span className="text-content-neutral-strongest">{title(e)}</span>
            </nav>

            <header data-id={`${d}-header`} className="mb-8">
              <h2 data-id={`${d}-title`} className="text-heading-1 font-semibold text-content-neutral-strongest">{title(e)}</h2>
              {e.description && <p className="mt-2 text-body-extra text-content-neutral-base">{e.description}</p>}
              {(e.kind === 'feature' || e.kind === 'snowflake') && (
                <div data-id={`${d}-meta`} className="mt-4 flex flex-wrap gap-2 text-body-base">
                  <span className="rounded-full bg-bg-neutral-subtle px-2.5 py-0.5 font-medium">{e.meta.version}</span>
                  {e.meta.status && <span className={chip}>Tiến độ: {e.meta.status}</span>}
                  {e.meta.release && <span className={chip}>Đợt: {e.meta.release}</span>}
                  {e.meta.scope && <span className={chip}>Phạm vi: {e.meta.scope}</span>}
                  {e.meta.owner && <span className={chip}>Owner: {e.meta.owner}</span>}
                  {e.meta.approver && <span className={chip}>Người duyệt: {e.meta.approver}</span>}
                  {e.meta.updated && <span className={chip}>Cập nhật: {e.meta.updated}</span>}
                </div>
              )}
              {e.meta.blockers.length > 0 && (
                <InlineMessage dataId={`${d}-blockers`} tone="warning" className="mt-4" title={`${e.meta.blockers.length} điểm chặn`}>
                  {e.meta.blockers.join(' · ')}
                </InlineMessage>
              )}
              {e.introHtml && <div data-id={`${d}-intro`} className="zen-prose mt-6 max-w-none [&_.handoff-table]:mx-0 [&_.handoff-table]:px-0 text-body-base [&_table]:table [&_table]:w-full [&_th]:min-w-56 [&_th:first-child]:min-w-12 [&_td]:text-body-base [&_th]:text-body-base [&_code]:text-body-base" dangerouslySetInnerHTML={{ __html: e.introHtml }} />}
            </header>

            <div className="flex flex-col gap-12">
              {e.sections.map((s, idx) => (
                <section key={s.id} id={s.id} data-id={`doc-section-${s.id}`} className="scroll-mt-24 animate-slide-up" style={{ animationDelay: `${Math.min(idx, 6) * 60}ms` }}>
                  <h2 className="mb-3 text-heading-4 font-semibold">
                    <a href={`#${s.id}`} className="group/h inline-flex items-center gap-2">
                      {s.title}
                      <span className="text-content-neutral-light opacity-0 transition-opacity duration-(--motion-fast) group-hover/h:opacity-100">#</span>
                    </a>
                  </h2>
                  <div className="overflow-hidden rounded-2xl border border-border-container-subtle bg-bg-surface">
                    {s.preview && (
                      <div>
                        <SfPreview dir={`/proto/handoff/${e.slug}`} dataId={`${d}-preview`} />
                      </div>
                    )}
                    {/* QC 2026-12-12 #3: mục Bản xem thử (Snowflake) chỉ còn preview — ẩn đoạn mô tả. Feature giữ mô tả dưới bản chạy (giả lập, kịch bản) */}
                    {(!s.preview || e.kind === 'feature') && (
                      <div className={`zen-prose max-w-none p-6 text-body-base sm:p-8 ${s.preview ? 'border-t border-border-container-subtle' : ''} [&_table]:table [&_table]:w-full [&_th]:min-w-56 [&_th:first-child]:min-w-12 [&_td]:text-body-base [&_th]:text-body-base [&_code]:text-body-base [&_td_img]:my-0 [&_td_img]:max-h-14 [&_td_img]:w-auto [&_td_img]:max-w-48 [&_td_img]:rounded-lg [&_td_img]:border [&_td_img]:border-border-container-subtle`} dangerouslySetInnerHTML={{ __html: s.html }} />
                    )}
                  </div>
                </section>
              ))}
            </div>

            <div data-id={`${d}-pager`} className="mt-16 flex items-center justify-between gap-4 border-t border-border-neutral-pale pt-6">
              {prev ? (
                <Link data-id={`${d}-prev`} href={href(prev.slug)} className="flex items-center gap-2 rounded-2xl px-3 py-2 transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                  <Icon glyph={IconChevronLeftLineSmall} />
                  <span><span className="block text-body-base text-content-neutral-light">Trước</span><span className="font-medium">{title(prev)}</span></span>
                </Link>
              ) : <span />}
              {next && (
                <Link data-id={`${d}-next`} href={href(next.slug)} className="flex items-center gap-2 rounded-2xl px-3 py-2 text-right transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                  <span><span className="block text-body-base text-content-neutral-light">Tiếp</span><span className="font-medium">{title(next)}</span></span>
                  <Icon glyph={IconChevronRightLineSmall} />
                </Link>
              )}
            </div>
          </article>
          {toc.length > 1 && (
            <aside data-id={`${d}-toc`} className="sticky top-6 hidden h-fit w-52 shrink-0 xl:block [&>nav]:text-body-base">
              <Toc items={toc} />
            </aside>
          )}
        </div>
      </main>
    </>
  );
}
