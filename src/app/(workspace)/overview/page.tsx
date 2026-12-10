import type { Metadata } from 'next';
import { DocDrawerProvider } from '@/components/workspace/organisms/DocDrawer/DocDrawer';
import { OverviewContext } from '@/components/workspace/organisms/OverviewContext/OverviewContext';
import { OverviewLibrary } from '@/components/workspace/organisms/OverviewLibrary/OverviewLibrary';
import { OverviewTimeline, type TimelineRow } from '@/components/workspace/organisms/OverviewTimeline/OverviewTimeline';
import { formatDate } from '@/lib/format';
import { getLibrary, getProject, getTimeline } from '@/lib/store/project';

export const metadata: Metadata = { title: 'Tổng quan dự án' };

/**
 * Tab Tổng quan (wireframe Frame 1 `4012:99131`) — đọc project/ ở server, Timeline là client island.
 * 2026-11-22 (user): bỏ side panel "Tên dự án" (wireframe Frame 1 không có) — chỉ rail + nội dung.
 * v3 (2026-11-29): tên dự án · chủ dự án · ngày tạo hiện dưới tiêu đề (dời từ đầu side panel các tab — side panel giờ ghi tên tab).
 * 2026-11-22 (user): tài liệu .md (Library + cột PRD/SAS/Note Timeline) mở drawer phải — DocDrawerProvider bọc nội dung.
 */
export default async function OverviewPage() {
  const [project, library, timeline] = await Promise.all([getProject(), getLibrary(), getTimeline()]);

  const docById = new Map(library.map((d) => [d.id, d]));
  const rows: TimelineRow[] = timeline.map((t, index) => ({
    ...t,
    index,
    // id không có trong library.md → vẫn hiện id để thấy chỗ sai
    docs: t.docs.map((id) => ({ id, title: docById.get(id)?.title ?? id, href: docById.get(id)?.href ?? '', type: docById.get(id)?.type ?? '' })),
  }));

  return (
    <main data-id="overview-content" className="-my-3 min-w-0 flex-1 overflow-y-auto">
      <DocDrawerProvider dataId="overview-doc-drawer">
        <div className="flex flex-col gap-4 py-3">
          <h1 data-id="overview-title" className="text-heading-4 font-bold text-content-neutral-strongest">
            Tổng quan dự án
          </h1>
          <p data-id="overview-meta" className="-mt-3 text-body-base text-content-neutral-base">
            <span data-id="overview-meta-name" className="font-medium text-content-neutral-strongest">{project.name}</span>
            {project.owner && <span data-id="overview-meta-owner"> · {project.owner}</span>}
            {project.created && <span data-id="overview-meta-created"> · Tạo {formatDate(project.created)}</span>}
          </p>
          {/* Hàng cao theo Bối cảnh — Library giãn bằng, dài thì tự cuộn (OverviewLibrary) */}
          <div className="grid grid-cols-[minmax(0,4fr)_minmax(0,3fr)] gap-4">
            <OverviewContext markdown={project.context} />
            <OverviewLibrary items={library} />
          </div>
          {/* Ghi file từ UI chỉ ở next dev (content.md › Data rule) */}
          <OverviewTimeline
            items={rows}
            editable={process.env.NODE_ENV === 'development'}
            docOptions={library.map((d) => ({ id: d.id, title: d.title }))}
          />
        </div>
      </DocDrawerProvider>
    </main>
  );
}
