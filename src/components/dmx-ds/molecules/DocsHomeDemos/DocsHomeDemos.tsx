'use client';

import { useState, type ReactNode } from 'react';
import { HomeWinterBanner } from '@/components/dmx-ds/organisms/HomeWinterBanner/HomeWinterBanner';
import { HomeCategoryMenu } from '@/components/dmx-ds/organisms/HomeCategoryMenu/HomeCategoryMenu';
import { HomeFlashSale } from '@/components/dmx-ds/organisms/HomeFlashSale/HomeFlashSale';
import { HomeSeasonal } from '@/components/dmx-ds/organisms/HomeSeasonal/HomeSeasonal';
import { HomeSuggest } from '@/components/dmx-ds/organisms/HomeSuggest/HomeSuggest';
import { HomeHousehold } from '@/components/dmx-ds/organisms/HomeHousehold/HomeHousehold';
import { HomeIct } from '@/components/dmx-ds/organisms/HomeIct/HomeIct';
import { HomeDealStores } from '@/components/dmx-ds/organisms/HomeDealStores/HomeDealStores';
import { HomeBestSeller } from '@/components/dmx-ds/organisms/HomeBestSeller/HomeBestSeller';
import { HomeUsed } from '@/components/dmx-ds/organisms/HomeUsed/HomeUsed';
import { HomeBrandBanner } from '@/components/dmx-ds/organisms/HomeBrandBanner/HomeBrandBanner';
import { HomeSpecials } from '@/components/dmx-ds/organisms/HomeSpecials/HomeSpecials';
import { HomeBrandMall } from '@/components/dmx-ds/organisms/HomeBrandMall/HomeBrandMall';
import { HomeSocial } from '@/components/dmx-ds/organisms/HomeSocial/HomeSocial';
import { HomeTagCloud } from '@/components/dmx-ds/organisms/HomeTagCloud/HomeTagCloud';
import { HomeRecentlyViewed } from '@/components/dmx-ds/organisms/HomeRecentlyViewed/HomeRecentlyViewed';
import { PolicyStrip } from '@/components/dmx-ds/molecules/PolicyStrip/PolicyStrip';
import { HomeFolderTabs, folderPanelRadius } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { HomeTrustLine } from '@/components/dmx-ds/molecules/HomeTrustLine/HomeTrustLine';
import { LiveStream } from '@/components/dmx-ds/molecules/LiveStream/LiveStream';
import { HOME_BEST_SELLERS, HOME_LIVE, HOME_SEASONAL, homeProducts } from '@/data/dmx-ds/coreflow/home';

/**
 * Demo docs cho section trang chủ Core Flow (2026-10-28). Client vì section nhận / tự gắn handler.
 * Khung trang chủ: nền xám, lề 8/16 (desktop) · 8 (mobile) như `home` trong DMXHome — khung Xem thử dựng đúng bề ngang trang 1280.
 */
function Page({ children }: { children: ReactNode }) {
  return <div className="w-full bg-bg-page px-sm py-sm lg:px-lg">{children}</div>;
}

// Mốc giờ cố định cho đồng hồ Flash Sale ở biến thể tĩnh — 21:14:30
const NOW = new Date(2026, 9, 28, 21, 14, 30).getTime();

export const DocsHomeWinter = () => (
  <Page>
    <HomeWinterBanner />
  </Page>
);
export const DocsHomeCategory = ({ noLive = false }: { noLive?: boolean }) => (
  <Page>
    <HomeCategoryMenu noLive={noLive} />
  </Page>
);
export const DocsHomeFlash = ({ live = false }: { live?: boolean }) => (
  <Page>
    <HomeFlashSale now={live ? undefined : NOW} />
  </Page>
);
export const DocsHomeSeasonal = ({ tab = 'rain', live = false }: { tab?: string; live?: boolean }) => (
  <Page>
    <HomeSeasonal defaultTab={tab} autoplay={live} />
  </Page>
);
export const DocsHomeSuggest = ({ tab = 'all', shown = 0 }: { tab?: string; shown?: number }) => (
  <Page>
    <HomeSuggest defaultTab={tab} defaultShown={shown} />
  </Page>
);
export const DocsHomeHousehold = ({ tab, cate }: { tab?: string; cate?: string }) => (
  <Page>
    <HomeHousehold defaultTab={tab} defaultCate={cate} />
  </Page>
);
export const DocsHomeIct = () => (
  <Page>
    <HomeIct />
  </Page>
);
export const DocsHomeDealStores = () => (
  <Page>
    <HomeDealStores />
  </Page>
);
export const DocsHomeBest = ({ live = false }: { live?: boolean }) => (
  <Page>
    <HomeBestSeller noAutoplay={!live} />
  </Page>
);
export const DocsHomeUsed = ({ tab = 'may-cu' }: { tab?: string }) => (
  <Page>
    <HomeUsed defaultTab={tab} />
  </Page>
);
export const DocsHomeBrandBanner = () => (
  <Page>
    <HomeBrandBanner />
  </Page>
);
export const DocsHomeSpecials = () => (
  <Page>
    <HomeSpecials />
  </Page>
);
export const DocsHomeBrandMall = () => (
  <Page>
    <HomeBrandMall />
  </Page>
);
export const DocsHomeSocial = ({ tab = 'Tất cả' }: { tab?: string }) => (
  <Page>
    <HomeSocial defaultTab={tab} />
  </Page>
);
export const DocsHomeTags = () => (
  <Page>
    <HomeTagCloud />
  </Page>
);
export const DocsPolicyStrip = ({ listing = false }: { listing?: boolean }) => (
  <Page>{listing ? <PolicyStrip dataId="listing-policy" label="Chính sách mua hàng" /> : <PolicyStrip />}</Page>
);
export function DocsHomeViewed() {
  // DỰNG — lịch sử xem mẫu: 6 SP bán chạy trang chủ
  const [ids, setIds] = useState(HOME_BEST_SELLERS.slice(0, 6));
  return (
    <Page>
      {ids.length ? (
        <HomeRecentlyViewed products={homeProducts(ids)} onRemove={(id) => setIds(ids.filter((x) => x !== id))} onClear={() => setIds([])} />
      ) : (
        <button type="button" onClick={() => setIds(HOME_BEST_SELLERS.slice(0, 6))} className="cursor-pointer text-sm text-link hover:underline">
          Hiện lại lịch sử xem mẫu
        </button>
      )}
    </Page>
  );
}
export function DocsHomeFolderTabs() {
  const tabs = HOME_SEASONAL.map((t) => ({ id: t.id, label: t.label }));
  const [v, setV] = useState('hot');
  return (
    <Page>
      <HomeFolderTabs tabs={tabs} value={v} onChange={setV} dataId="docs-folder-tab" listDataId="docs-folder-tabs" ariaLabel="Ví dụ tab folder" />
      <div className={`bg-bg-surface p-lg text-sm text-text-secondary ${folderPanelRadius(tabs, v)}`}>Khung nội dung — góc trên phía tab đầu / cuối đang chọn vuông để tab nối liền.</div>
    </Page>
  );
}
export function DocsHomeRail() {
  return (
    <Page>
      <HomeRail dataId="docs-rail" prevId="docs-rail-prev" nextId="docs-rail-next" railClassName="gap-sm auto-cols-[calc((100%_-_8px)/2.3)] lg:auto-cols-[calc((100%_-_40px)/6)]">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="flex aspect-square snap-start items-center justify-center rounded-2xl bg-bg-surface text-sm text-text-secondary">
            Thẻ {i + 1}
          </div>
        ))}
      </HomeRail>
    </Page>
  );
}
export const DocsHomeTrust = () => (
  <Page>
    <div className="flex">
      <HomeTrustLine dataId="docs-trust" />
    </div>
  </Page>
);

// Livestream — ô trong Danh mục (cột 1/6 trang 1280) · thẻ nổi trên khung 1 màn hình
export const DocsLiveTile = ({ empty = false }: { empty?: boolean }) => (
  <div className="w-50 p-lg">
    <LiveStream variant="tile" live={empty ? null : HOME_LIVE} />
  </div>
);
export function DocsLiveOverlay({ state = 'open' }: { state?: 'open' | 'peek' }) {
  const [closed, setClosed] = useState(false);
  return (
    <div className="size-full">
      {closed ? (
        <button type="button" onClick={() => setClosed(false)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Hiện lại thẻ livestream
        </button>
      ) : (
        <LiveStream variant="overlay" live={HOME_LIVE} state={state} position="contained" bottom={12} onClose={() => setClosed(true)} />
      )}
    </div>
  );
}
