import type { Metadata } from 'next';
import { DsModeSwitch } from '@/components/workspace/molecules/DsModeSwitch/DsModeSwitch';
import { PanelStats } from '@/components/workspace/molecules/PanelStats/PanelStats';
import { AssetGrid } from '@/components/workspace/organisms/AssetGrid/AssetGrid';
import { AssetNavPanel } from '@/components/workspace/organisms/AssetNavPanel/AssetNavPanel';
import { SidePanel } from '@/components/workspace/organisms/SidePanel/SidePanel';
import { ICON_ITEMS } from '@/lib/asset-icons';
import { assetTree, fmtCount } from '@/lib/ds-nav';
import { getDsAssets } from '@/lib/store/ds-assets';
import { defaultLibrary, getLibraries } from '@/lib/store/libraries';
import { getProject } from '@/lib/store/project';
import { TAB_LABEL } from '@/lib/tabs';
import { libraryEntryHref } from '../entry';

export const metadata: Metadata = { title: 'Asset · Design System' };

// Bộ lọc ở query (?nhom=&loai=&q= — useSearchParams trong AssetNavPanel · AssetGrid) → trang động: SSR đúng bộ lọc ngay lần tải đầu, khỏi Suspense.
// Đọc public/zen · tokens.css · project/assets lúc chạy → next.config.ts khai outputFileTracingIncludes cho route này
export const dynamic = 'force-dynamic';

/** /design-system/asset — chế độ Asset của tab Design System (PLAN §5.11 B). Thư mục tĩnh thắng `[lib]` → id thư viện `asset` bị giữ chỗ.
 *  Không có LibrarySwitch (asset gộp mọi nhóm — chọn nhóm bằng dropdown ở vùng giữa) */
export default async function AssetPage() {
  const [project, libraries, assets] = await Promise.all([getProject(), getLibraries(), getDsAssets()]);
  const tree = assetTree([...ICON_ITEMS, ...assets]);

  return (
    <>
      <SidePanel
        collapsible={false} /* QC 2026-11-29 (đợt 9): tab DS không có nút thu side panel */
        dataId="design-system-panel"
        title={TAB_LABEL['design-system']}
        meta={project.name}
        toolbar={<DsModeSwitch dataId="design-system-mode" libraryHref={await libraryEntryHref(defaultLibrary(libraries))} />}
        footer={<PanelStats dataId="design-system-panel-stats" items={[`${fmtCount(tree.total)} asset`, `${tree.groups.length} nhóm`]} />}
      >
        <AssetNavPanel assets={assets} />
      </SidePanel>
      <AssetGrid assets={assets} />
    </>
  );
}
