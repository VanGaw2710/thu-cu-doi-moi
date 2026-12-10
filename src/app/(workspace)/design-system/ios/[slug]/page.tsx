import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconChevronLeftLineSmall, IconChevronRightLineSmall } from '@/components/zen/atoms/Icon/icons';
import { DocSection } from '@/components/zen/docs/DocSection';
import { DsModeSwitch } from '@/components/workspace/molecules/DsModeSwitch/DsModeSwitch';
import { libraryEntryHrefs } from '../../entry';
import { LibrarySwitch } from '@/components/workspace/molecules/LibrarySwitch/LibrarySwitch';
import { PanelStats } from '@/components/workspace/molecules/PanelStats/PanelStats';
import { DsNavPanel } from '@/components/workspace/organisms/DsNavPanel/DsNavPanel';
import { IosDocPreview } from '@/components/workspace/organisms/IosDocPreview/IosDocPreview';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import { DS_TIER } from '@/lib/ds-nav';
import { IOS_ENTRIES, IOS_LIB, iosTiers } from '@/lib/ios-ds';
import { getLibraries } from '@/lib/store/libraries';
import { getProject } from '@/lib/store/project';
import { TAB_LABEL } from '@/lib/tabs';

type Params = { slug: string };

export function generateStaticParams() {
  return IOS_ENTRIES.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const e = IOS_ENTRIES.find((x) => x.slug === slug);
  return { title: e ? `${e.name} · Design System` : 'Design System', description: e?.description };
}

/** Thư viện iOS · Device (QC 2026-11-29): cùng khung trang docs ZEN — mục lục trái · tiêu đề + mô tả · section Hiển thị | Rule | Code · Trước / Tiếp */
export default async function IosDocPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = IOS_ENTRIES.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const e = IOS_ENTRIES[i];
  const [prev, next] = [IOS_ENTRIES[i - 1], IOS_ENTRIES[i + 1]];
  const [project, libraries] = await Promise.all([getProject(), getLibraries()]);
  const library = libraries.find((l) => l.id === IOS_LIB);
  const d = 'design-system-doc';

  return (
    <>
      <SidePanel
        collapsible={false} /* QC 2026-11-29 (đợt 9): tab DS không có nút thu side panel */
        dataId="design-system-panel"
        title={TAB_LABEL['design-system']}
        meta={project.name}
        actions={<LibrarySwitch dataId="design-system-library" libraries={libraries} active={IOS_LIB} hrefs={await libraryEntryHrefs(libraries)} />}
        toolbar={<DsModeSwitch dataId="design-system-mode" libraryHref={`/design-system/${IOS_LIB}`} />}
        footer={<PanelStats dataId="design-system-panel-stats" items={[`${IOS_ENTRIES.length} component`, `${IOS_ENTRIES.reduce((n, x) => n + x.sections.length, 0)} ví dụ`]} />}
      >
        <DsNavPanel tiers={iosTiers()} placeholder="Tìm component iOS…" />
      </SidePanel>
      <main data-id={`${d}-scroll`} className="ws-float min-w-0 flex-1 overflow-y-auto">
        <article data-id={`${d}-${e.slug}`} className="mx-auto max-w-5xl px-8 pt-6 pb-16">
          <nav aria-label="Breadcrumb" data-id={`${d}-breadcrumb`} className="mb-3 flex items-center gap-1 text-body-small text-content-neutral-light">
            <span>{library?.label ?? 'iOS'}</span>
            <Icon glyph={IconChevronRightLineSmall} size={16} />
            <span>{DS_TIER.component}</span>
            <Icon glyph={IconChevronRightLineSmall} size={16} />
            <span className="text-content-neutral-strongest">{e.name}</span>
          </nav>
          <header data-id={`${d}-header`} className="mb-8">
            <h2 data-id={`${d}-title`} className="text-heading-1 font-semibold text-content-neutral-strongest">{e.name}</h2>
            <p className="mt-2 max-w-2xl text-body-extra text-content-neutral-base">{e.description}</p>
            <div data-id={`${d}-meta`} className="mt-4 flex flex-wrap gap-2 text-body-small">
              <span className="rounded-full bg-bg-neutral-subtle px-2.5 py-0.5 font-medium">{e.level}</span>
              <span className="rounded-full border border-border-neutral-subtle px-2.5 py-0.5 text-content-neutral-base">Apple iOS</span>
            </div>
          </header>
          <div className="flex flex-col gap-12">
            {e.sections.map((s, idx) => (
              <DocSection key={s.id} id={s.id} index={idx} title={s.title} ruleHtml={s.rule} code={s.code}>
                <IosDocPreview slug={e.slug} id={s.id} />
              </DocSection>
            ))}
          </div>
          <div data-id={`${d}-pager`} className="mt-16 flex items-center justify-between gap-4 border-t border-border-neutral-pale pt-6">
            {prev ? (
              <Link data-id={`${d}-prev`} href={`/design-system/${IOS_LIB}/${prev.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                <Icon glyph={IconChevronLeftLineSmall} />
                <span><span className="block text-body-small text-content-neutral-light">Trước</span><span className="font-medium">{prev.name}</span></span>
              </Link>
            ) : <span />}
            {next && (
              <Link data-id={`${d}-next`} href={`/design-system/${IOS_LIB}/${next.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 text-right transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
                <span><span className="block text-body-small text-content-neutral-light">Tiếp</span><span className="font-medium">{next.name}</span></span>
                <Icon glyph={IconChevronRightLineSmall} />
              </Link>
            )}
          </div>
        </article>
      </main>
    </>
  );
}
