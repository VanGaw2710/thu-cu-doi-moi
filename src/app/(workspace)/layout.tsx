import { ChromeToggle } from '@/components/workspace/atoms/ChromeToggle/ChromeToggle';
import { WorkspaceRail } from '@/components/workspace/organisms/WorkspaceRail/WorkspaceRail';
import { getFlows } from '@/lib/store/flows';
import { defaultLibrary, getLibraries } from '@/lib/store/libraries';
import { libraryEntryHref } from './design-system/entry';

/**
 * Khung chung 4 tab (wireframe PLAN §1 + tab Research 2026-11-26). Tab Research không cần link riêng: /research chính là trang đích.
 * QC 2026-11-29: rail TÁCH KHỎI canvas — cột sát mép trái, cao hết màn, nền container + viền phải (trước: khối nổi ghép liền side panel).
 * Canvas be nhạt chỉ còn là `workspace-body`: mọi khối nổi (side panel, nội dung, panel phải) nằm TRONG canvas, bo góc, cách mép.
 * Flow viewer trải canvas cả `workspace-body` (khối định vị — `relative`) phía sau các khối nổi. QC 2026-11-29: canvas lùi 8px cả 4 cạnh,
 *   bo góc — trang có `[data-flow-canvas]` thì nền body = container (dải quanh canvas liền màu rail).
 * QC 2026-11-29 (đợt 8): khung canvas áp cho MỌI trang — `workspace-body` = dải trắng (nền container) 4px trên · phải · dưới, bỏ trái (sát rail);
 *   bên trong `workspace-canvas` = canvas be bo góc + viền + shadow nhẹ, khối nổi cách mép canvas 8px (trước 4px). Flow viewer trải canvas
 *   chấm `inset-0` trong khung này (khối định vị = `workspace-canvas`).
 * Cmd/Ctrl + \ ẩn / hiện mọi khối `data-chrome` (ChromeToggle).
 */
export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  // Link rail đi thẳng trang đích (2026-11-24): /flow → flow đầu · /design-system → trang đầu của thư viện mặc định (design-system/entry.ts).
  // Lỗi đọc → rail dùng link gốc (trang gốc tự redirect)
  const [flows, libs] = await Promise.all([getFlows().catch(() => []), getLibraries().catch(() => [])]);
  const lib = libs.length ? defaultLibrary(libs) : undefined;
  const firstFlow = flows.find((f) => !f.hidden); // như /flow (flow/page.tsx) — luồng `hidden` không nằm trong side panel
  const railHrefs = {
    flow: firstFlow ? `/flow/${firstFlow.id}` : undefined,
    'design-system': lib ? await libraryEntryHref(lib).catch(() => undefined) : undefined,
  };

  return (
    <div data-id="workspace" className="relative isolate flex h-dvh overflow-hidden bg-bg-container">
      <ChromeToggle />
      <WorkspaceRail hrefs={railHrefs} />
      <div data-id="workspace-body" className="flex min-w-0 flex-1 bg-bg-container py-1 pr-1">
        <div data-id="workspace-canvas" className="relative isolate flex min-w-0 flex-1 gap-3 rounded-lg border bg-ws-canvas p-2 shadow-bottom-1">
          {children}
        </div>
      </div>
    </div>
  );
}
