import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DOCS_PAGES } from '@/data/dmx-ds/docs/nav';
import { LibrarySwitch } from '@/components/workspace/molecules/LibrarySwitch/LibrarySwitch';
import { DmxDsFrame } from '@/components/workspace/organisms/DmxDsFrame/DmxDsFrame';
import { DsNavPanel } from '@/components/workspace/organisms/DsNavPanel/DsNavPanel';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import { formatDate } from '@/lib/format';
import { getLibraries } from '@/lib/store/libraries';
import { getProject } from '@/lib/store/project';
import { DMX_DS_NAV as NAV, dmxTiers } from '../nav';

type Params = { path: string[] };
const LIB = 'dmx-global';

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const href = '/' + (await params).path.join('/');
  const page = DOCS_PAGES.find((p) => p.href === href);
  return { title: page ? `${page.title} · DMX-Global · Design System` : 'DMX-Global · Design System' };
}

/**
 * Tab Design System › DMX-Global (Phase 4, 2026-11-22): side panel = mục lục docs DS ĐMX · vùng nội dung = trang docs thật
 * (src/app/(dmx-ds), root layout + token ĐMX riêng) trong iframe cùng origin ở chế độ nhúng. Token ĐMX trùng tên token ZEN → không render chung 1 trang.
 */
export default async function DmxGlobalDocPage({ params }: { params: Promise<Params> }) {
  const href = '/' + (await params).path.join('/');
  if (!DOCS_PAGES.some((p) => p.href === href)) notFound();
  const [project, libraries] = await Promise.all([getProject(), getLibraries()]);

  return (
    <>
      <SidePanel
        dataId="design-system-panel"
        title={project.name}
        meta={[project.owner, formatDate(project.created)].filter(Boolean).join(' · ')}
        actions={<LibrarySwitch dataId="design-system-library" libraries={libraries} active={LIB} />}
      >
        <DsNavPanel tiers={dmxTiers(NAV, `/design-system/${LIB}`)} placeholder="Tìm component, trang…" label="Mục lục design system ĐMX" />
      </SidePanel>
      <DmxDsFrame dataId="design-system-dmx" base={`/design-system/${LIB}`} href={href} />
    </>
  );
}
