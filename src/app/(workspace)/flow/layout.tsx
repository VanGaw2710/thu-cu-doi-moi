import { BreakpointProvider } from '@/components/workspace/molecules/BreakpointSwitch/BreakpointSwitch';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import { DocDrawerProvider } from '@/components/workspace/organisms/DocDrawer/DocDrawer';
import { FlowPanel, FlowPanelFooter } from '@/components/workspace/organisms/FlowPanel/FlowPanel';
import { flowNav } from '@/lib/flow-nav';
import { getFlows } from '@/lib/store/flows';
import { getProject } from '@/lib/store/project';
import { flowsWithShots } from '@/lib/store/shots';
import { TAB_LABEL } from '@/lib/tabs';

/**
 * Khung chung tab Flow viewer: side panel (cây Nhóm → Flow → Màn) nằm ở LAYOUT → đổi màn / luồng không dựng lại (giữ cuộn, nhánh mở).
 * v3 (2026-11-29, D13): đầu panel = tên tab + tên dự án · chân panel = keycap ← → (breakpoint dời lên hàng điều khiển trên canvas,
 * BreakpointProvider vẫn bọc ở đây — giá trị theo URL). Chưa có flow nào → trang /flow tự hiện hướng dẫn (không side panel).
 */
export default async function FlowLayout({ children }: { children: React.ReactNode }) {
  const [project, flows] = await Promise.all([getProject(), getFlows()]);
  if (!flows.length) return children;
  const nav = flowNav(flows, await flowsWithShots(flows));
  return (
    <DocDrawerProvider dataId="flow-doc-drawer">
      <BreakpointProvider flows={nav}>
        <SidePanel dataId="flow-panel" title={TAB_LABEL.flow} meta={project.name} footer={<FlowPanelFooter dataId="flow-panel-keys" />}>
          <FlowPanel flows={nav} />
        </SidePanel>
        {children}
      </BreakpointProvider>
    </DocDrawerProvider>
  );
}
