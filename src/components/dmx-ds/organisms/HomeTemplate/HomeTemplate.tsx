'use client';

import { useState } from 'react';
import { CoreHeader } from '@/components/dmx-ds/organisms/CoreHeader/CoreHeader';
import { CoreFooter } from '@/components/dmx-ds/organisms/CoreFooter/CoreFooter';
import { CoreBottomNav } from '@/components/dmx-ds/organisms/CoreBottomNav/CoreBottomNav';
import { CoreAssistant } from '@/components/dmx-ds/organisms/CoreAssistant/CoreAssistant';
import { HomeWinterBanner } from '@/components/dmx-ds/organisms/HomeWinterBanner/HomeWinterBanner';
import { HomeCategoryMenu } from '@/components/dmx-ds/organisms/HomeCategoryMenu/HomeCategoryMenu';
import { HomeRecentlyViewed } from '@/components/dmx-ds/organisms/HomeRecentlyViewed/HomeRecentlyViewed';
import { HomeFlashSale } from '@/components/dmx-ds/organisms/HomeFlashSale/HomeFlashSale';
import { HomeSeasonal } from '@/components/dmx-ds/organisms/HomeSeasonal/HomeSeasonal';
import { HomeSuggest } from '@/components/dmx-ds/organisms/HomeSuggest/HomeSuggest';
import { HomeHousehold } from '@/components/dmx-ds/organisms/HomeHousehold/HomeHousehold';
import { HomeIct } from '@/components/dmx-ds/organisms/HomeIct/HomeIct';
import { HomeDealStores } from '@/components/dmx-ds/organisms/HomeDealStores/HomeDealStores';
import { HomeBrandMall } from '@/components/dmx-ds/organisms/HomeBrandMall/HomeBrandMall';
import { HomeBestSeller } from '@/components/dmx-ds/organisms/HomeBestSeller/HomeBestSeller';
import { HomeUsed } from '@/components/dmx-ds/organisms/HomeUsed/HomeUsed';
import { HomeBrandBanner } from '@/components/dmx-ds/organisms/HomeBrandBanner/HomeBrandBanner';
import { HomeSpecials } from '@/components/dmx-ds/organisms/HomeSpecials/HomeSpecials';
import { HomeSocial } from '@/components/dmx-ds/organisms/HomeSocial/HomeSocial';
import { HomeTagCloud } from '@/components/dmx-ds/organisms/HomeTagCloud/HomeTagCloud';
import { PolicyStrip } from '@/components/dmx-ds/molecules/PolicyStrip/PolicyStrip';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import { HOME_BEST_SELLERS, homeProducts } from '@/data/dmx-ds/coreflow/home';

interface HomeTemplateProps extends TemplateProps {
  /** Id SP "Sản phẩm đã xem" — mặc định 6 SP bán chạy ([Mock] lịch sử xem). `[]` = ẩn khối như khách chưa xem gì */
  viewed?: string[];
}

/**
 * Trang chủ mẫu (QC 2026-10-29) — ghép đủ section `#/home` của `DMX Core Flow v-pre-AI.dc.html` (DMXHome.dc.html) theo đúng thứ tự, khung 1280,
 * thứ tự đồng bộ QC 2026-11-01 / 11-03 / 11-09: … Gợi ý → Đồ gia dụng → Điện thoại, Laptop → Gia dụng giá rẻ → Quyền lợi (2) → Fan club hãng → Máy cũ → Chuyên trang →
 * Banner thương hiệu → Gian hàng ưu đãi → Quyền lợi (4) → Mạng xã hội → Mọi người cũng tìm kiếm. Bấm dải Quyền lợi mở popup / sheet chính sách (QC 2026-11-10).
 * lề 8/16 · khoảng cách section 28 desktop / 16 mobile. Mặc định cả trang đóng băng (`inert`), chỉ vùng trong `active` tương tác được — copy sang dự án khác
 * để dựng 1 luồng (vd `active={['used']}` cho "Trang chủ > Máy cũ"). Vùng: `HOME_ZONES` (src/data/coreflow/templates.ts).
 * Không có thẻ Livestream nổi: prototype giấu khi ô Livestream trong Danh mục còn trên màn hình. CHƯA port: hero cũ, khối CE tách tab, cấu hình demo Gia dụng v1 / v3 · ICT v2.
 * Bài tin đã gỡ khỏi trang chủ (QC 2026-11-12).
 */
export function HomeTemplate({ active = [], onNavigate, loggedIn = false, contained = false, viewed = HOME_BEST_SELLERS.slice(0, 6) }: HomeTemplateProps) {
  const [seen, setSeen] = useState(viewed);
  const { rootRef, rootClass, wide, headerH } = useTemplateShell(contained);
  // Callback của component → href đích; chỉ gọi khi vùng chứa nó đang mở (vùng đóng là `inert`, không nhận bấm)
  const go = (href: string) => onNavigate?.(href);
  const pdp = (id: string) => go(`#/pdp/${id}`);
  const cate = (slug: string | null) => go(slug ? `#/listing/${slug}` : '#/hub/gia-dung');

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="home-template" className={`bg-bg-page ${rootClass}`}>
        <TemplateZone id="header">
          <CoreHeader
            sticky
            loggedIn={loggedIn}
            cartCount={loggedIn ? 2 : 0}
            voucherCount={loggedIn ? 3 : 0}
            onSearch={() => go('#/search')}
            onCart={() => go('#/cart')}
            onLogin={() => go('#/dang-nhap')}
            onAccountSelect={(id) => go(`#/account/${id}`)}
            onCategory={(id) => go(`#/listing/${id}`)}
            onExplore={(q) => go(`#/search?q=${encodeURIComponent(q)}`)}
          />
        </TemplateZone>

        <main data-id="home" className="mx-auto flex max-w-320 flex-col gap-lg px-sm pt-sm lg:gap-7 lg:px-lg">
          <h1 className="sr-only">Điện Máy Xanh — mua điện máy online, giá đã gồm giao lắp</h1>
          <TemplateZone id="winter">
            <HomeWinterBanner onOpen={cate} />
          </TemplateZone>
          <TemplateZone id="benefits-1">
            <PolicyStrip />
          </TemplateZone>
          <TemplateZone id="category">
            <HomeCategoryMenu onOpen={cate} onLive={() => go('#/live')} onViewAll={() => go('#/danh-muc')} />
          </TemplateZone>
          {seen.length > 0 && (
            <TemplateZone id="recently-viewed">
              <HomeRecentlyViewed products={homeProducts(seen)} onOpen={pdp} onRemove={(id) => setSeen(seen.filter((x) => x !== id))} onClear={() => setSeen([])} />
            </TemplateZone>
          )}
          <TemplateZone id="flash-sale">
            <HomeFlashSale onOpen={pdp} onMore={() => go('#/flash-sale')} />
          </TemplateZone>
          <TemplateZone id="seasonal">
            <HomeSeasonal onOpen={pdp} onMore={(tab) => go(`#/seasonal/${tab}`)} />
          </TemplateZone>
          <TemplateZone id="benefits-3">
            <PolicyStrip dataId="home-benefits-3" />
          </TemplateZone>
          <TemplateZone id="suggest">
            <HomeSuggest stickyTop={headerH} onOpen={pdp} onViewAll={cate} />
          </TemplateZone>
          <TemplateZone id="household">
            <HomeHousehold
              onOpen={pdp}
              onBrand={(c, brand) => go(`#/listing/${c}?brand=${encodeURIComponent(brand)}`)}
              onMore={(c) => go(c ? `#/listing/${c}?focus=brand` : '#/hub/gia-dung')}
            />
          </TemplateZone>
          <TemplateZone id="ict">
            <HomeIct onOpen={(slug, label, listing) => go(listing ? `#/listing/${slug}` : `#/search?q=${encodeURIComponent(label)}`)} onViewAll={() => go('#/listing/dien-thoai')} />
          </TemplateZone>
          <TemplateZone id="best-seller">
            <HomeBestSeller onOpen={pdp} />
          </TemplateZone>
          <TemplateZone id="benefits-2">
            <PolicyStrip dataId="home-benefits-2" />
          </TemplateZone>
          <TemplateZone id="brand-mall">
            <HomeBrandMall onOpen={(brand, c) => go(`#/listing/${c}?brand=${encodeURIComponent(brand)}`)} />
          </TemplateZone>
          <TemplateZone id="used">
            <HomeUsed onOpen={(tab, slug) => go(`#/${tab}/${slug}`)} />
          </TemplateZone>
          <TemplateZone id="specials">
            <HomeSpecials onOpen={(id) => go(`#/special/${id}`)} />
          </TemplateZone>
          <TemplateZone id="brand-banner">
            <HomeBrandBanner />
          </TemplateZone>
          <TemplateZone id="deal-stores">
            <HomeDealStores />
          </TemplateZone>
          <TemplateZone id="benefits-4">
            <PolicyStrip dataId="home-benefits-4" />
          </TemplateZone>
          <TemplateZone id="social">
            <HomeSocial onOpen={(id) => go(`#/social/${id}`)} />
          </TemplateZone>
          <TemplateZone id="tag-cloud">
            <HomeTagCloud onSearch={(q) => go(`#/search?q=${encodeURIComponent(q)}`)} />
          </TemplateZone>
        </main>

        <TemplateZone id="footer">
          <div className="mt-lg lg:mt-7">
            <CoreFooter />
          </div>
        </TemplateZone>
        {/* Chừa chỗ cho thanh điều hướng nổi mobile (cao 64 + cách đáy 16) */}
        {!wide && <div aria-hidden className="h-24" />}
        {!wide && (
          <TemplateZone id="bottom-nav">
            <CoreBottomNav current="home" onSelect={(id) => go(`#/${id}`)} notiCount={3} />
          </TemplateZone>
        )}
        <TemplateZone id="assistant">
          <CoreAssistant position={contained ? 'contained' : 'fixed'} aboveNavbar={!wide} onOpenProduct={(p) => pdp(p.id)} onExpand={() => go('#/tro-ly')} />
        </TemplateZone>
      </div>
    </TemplateZoneProvider>
  );
}
