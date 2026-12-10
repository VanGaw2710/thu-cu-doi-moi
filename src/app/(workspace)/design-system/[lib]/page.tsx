import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { IconPaletteLine } from '@/components/zen/atoms/Icon/icons';
import { nav } from '@/components/zen/docs/data/nav.generated';
import { EmptyState } from '@/components/zen/organisms/EmptyState/EmptyState';
import { DsModeSwitch } from '@/components/workspace/molecules/DsModeSwitch/DsModeSwitch';
import { libraryEntryHrefs } from '../entry';
import { LibrarySwitch } from '@/components/workspace/molecules/LibrarySwitch/LibrarySwitch';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import { getLibraries } from '@/lib/store/libraries';
import { getProject } from '@/lib/store/project';
import { TAB_LABEL } from '@/lib/tabs';

type Params = { lib: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { lib } = await params;
  const l = (await getLibraries()).find((x) => x.id === lib);
  return { title: l ? `${l.label} · Design System` : 'Design System' };
}

/** /design-system/{lib}: thư viện có docs → trang đầu · placeholder → báo chưa có nội dung (D9).
 *  Rail link thẳng trang đầu qua `../entry.ts` — đổi trang đầu ở đây thì đổi cả bên đó */
export default async function LibraryPage({ params }: { params: Promise<Params> }) {
  const { lib } = await params;
  const [project, libraries] = await Promise.all([getProject(), getLibraries()]);
  const library = libraries.find((l) => l.id === lib);
  if (!library) notFound();
  if (!library.placeholder && nav[0]) redirect(`/design-system/${lib}/${nav[0].slug}`);

  return (
    <>
      <SidePanel
        collapsible={false} /* QC 2026-11-29 (đợt 9): tab DS không có nút thu side panel */
        dataId="design-system-panel"
        title={TAB_LABEL['design-system']} meta={project.name}
        actions={<LibrarySwitch dataId="design-system-library" libraries={libraries} active={lib} hrefs={await libraryEntryHrefs(libraries)} />}
        toolbar={<DsModeSwitch dataId="design-system-mode" libraryHref={`/design-system/${lib}`} />}
      />
      <main data-id="design-system-content" className="ws-float flex min-w-0 flex-1 items-center justify-center overflow-auto p-6">
        <EmptyState
          dataId="design-system-empty"
          icon={IconPaletteLine}
          title={`${library.label} — chưa có nội dung`}
          description="Thư viện này mới là placeholder. Hiện chỉ ZEN Kaiz có docs — chọn lại ở dropdown góc trên bên phải."
        />
      </main>
    </>
  );
}
