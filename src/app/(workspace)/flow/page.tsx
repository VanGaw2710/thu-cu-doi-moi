import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { IconDataflow03Line } from '@/components/zen/atoms/Icon/icons';
import { TabPlaceholder } from '@/components/workspace/organisms/TabPlaceholder/TabPlaceholder';
import { getFlows } from '@/lib/store/flows';
import { getProject } from '@/lib/store/project';

export const metadata: Metadata = { title: 'Flow viewer' };

/** /flow → Tổng quan của flow đầu tiên (chưa có ảnh thì trang đó về màn đầu). Chưa có flow nào → hướng dẫn tạo project/flows/{flow}/flow.md */
export default async function FlowPage() {
  const [project, flows] = await Promise.all([getProject(), getFlows()]);
  const first = flows.find((f) => !f.hidden);
  if (first) redirect(`/flow/${first.id}`);
  return (
    <TabPlaceholder
      tab="flow"
      project={project}
      dataId="flow"
      icon={IconDataflow03Line}
      title="Chưa có flow nào"
      description="Tạo project/flows/{flow}/flow.md (schema: knowledge/PLAN-workspace.md §4) — prototype đặt trong project/demos/."
    />
  );
}
