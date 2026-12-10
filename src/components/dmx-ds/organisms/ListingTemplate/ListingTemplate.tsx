'use client';

import { useEffect, useRef, useState } from 'react';
import { CoreHeader } from '@/components/dmx-ds/organisms/CoreHeader/CoreHeader';
import { CoreFooter } from '@/components/dmx-ds/organisms/CoreFooter/CoreFooter';
import { CoreBottomNav } from '@/components/dmx-ds/organisms/CoreBottomNav/CoreBottomNav';
import { CoreAssistant } from '@/components/dmx-ds/organisms/CoreAssistant/CoreAssistant';
import { CoreQuiz } from '@/components/dmx-ds/organisms/CoreQuiz/CoreQuiz';
import { ListingHero } from '@/components/dmx-ds/organisms/ListingHero/ListingHero';
import { ListingFeatured } from '@/components/dmx-ds/organisms/ListingFeatured/ListingFeatured';
import { ListingFilterPanel } from '@/components/dmx-ds/organisms/ListingFilterPanel/ListingFilterPanel';
import { ListingProductGrid } from '@/components/dmx-ds/organisms/ListingProductGrid/ListingProductGrid';
import { Breadcrumb } from '@/components/dmx-ds/molecules/Breadcrumb/Breadcrumb';
import { PolicyStrip } from '@/components/dmx-ds/molecules/PolicyStrip/PolicyStrip';
import { ListingNeedTabs } from '@/components/dmx-ds/molecules/ListingNeedTabs/ListingNeedTabs';
import { ListingNeedDesc } from '@/components/dmx-ds/molecules/ListingNeedDesc/ListingNeedDesc';
import { ListingToolbar } from '@/components/dmx-ds/molecules/ListingToolbar/ListingToolbar';
import { ListingSortBar } from '@/components/dmx-ds/molecules/ListingSortBar/ListingSortBar';
import { ListingSeries } from '@/components/dmx-ds/molecules/ListingSeries/ListingSeries';
import { ListingEmptyState } from '@/components/dmx-ds/molecules/ListingEmptyState/ListingEmptyState';
import { LiveStream } from '@/components/dmx-ds/molecules/LiveStream/LiveStream';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import {
  BRAND_LOGO,
  LISTING_TIVI,
  TIVI_FACETS,
  TIVI_FILTER_GROUPS,
  TIVI_NEEDS,
  activeFilterChips,
  applyFilters,
  featuredOf,
  needOn,
  selectNeed,
  seriesOptions,
  sortProducts,
  trendOptions,
  type ListingCateGroup,
  type ListingFilters,
  type ListingSortKey,
} from '@/data/dmx-ds/coreflow/listing';
import { HOME_LIVE } from '@/data/dmx-ds/coreflow/home';

// DỰNG (QC 2026-10-19) — chip xu hướng mobile = giá trị khớp nhiều SP nhất ngành (hãng 2, nhóm khác 1, tối đa 8). Tính 1 lần trên 98 tivi
const TRENDS = trendOptions(LISTING_TIVI, TIVI_FACETS);
// QC 2026-11-06: 10 SP bán chạy nhất ngành
const FEATURED = featuredOf(LISTING_TIVI);
const countFilters = (f: ListingFilters) => Object.entries(f).reduce((n, [k, v]) => n + (k === 'price' ? (v?.length ? 1 : 0) : (v?.length ?? 0)), 0);

interface ListingTemplateProps extends TemplateProps {
  /** Nhóm ngành — `ict` (Điện thoại · Camera · Tai nghe) ẩn banner + "Sản phẩm nổi bật" (chưa có banner thật — 2026-11-05 / QC 2026-11-10). Mặc định `ce` (tivi) */
  cateGroup?: ListingCateGroup;
}

/**
 * Trang ngành tivi mẫu (QC 2026-10-29, đồng bộ prototype 2026-11-16) — ghép đủ `#/listing/tivi` của `DMX Core Flow v-pre-AI.dc.html` (DMXListing.dc.html):
 * breadcrumb (Trang chủ › Tivi) › Sản phẩm nổi bật › banner › chính sách › [cột lọc 280 | nhu cầu › tiêu chí › Tư vấn nhanh › tiêu đề › dòng SP › sắp xếp › lưới 98 tivi THẬT].
 * Khung 1280, lề 8/16, khoảng cách hàng 12 desktop / 8 mobile. Ngành ICT (`cateGroup="ict"`) ẩn Sản phẩm nổi bật + banner.
 * Thẻ Nhu cầu = BỘ LỌC, chỉ chọn 1 (QC 2026-11-03). Công tắc "Xem điểm nổi bật" mặc định tắt, tự bật khi có bộ lọc, tự tắt khi bỏ hết, không nhớ (QC 2026-11-16 U.2/U.3).
 * Mặc định đóng băng, chỉ vùng trong `active` tương tác — lọc / nhu cầu / sắp xếp chạy thật trên dữ liệu khi vùng đó mở. Vùng: `LISTING_ZONES`.
 */
export function ListingTemplate({ active = [], onNavigate, loggedIn = false, contained = false, cateGroup = 'ce' }: ListingTemplateProps) {
  const { rootRef, rootClass, wide } = useTemplateShell(contained);
  const [filters, setRawFilters] = useState<ListingFilters>({});
  const [sort, setSort] = useState<ListingSortKey>('bestsell');
  const [sheet, setSheet] = useState(false);
  const [quiz, setQuiz] = useState(true);
  const [compared, setCompared] = useState<string[]>([]);
  const [live, setLive] = useState(true);
  const [showFeats, setShowFeats] = useState(false);
  const go = (href: string) => onNavigate?.(href);
  const pdp = (id: string) => go(`#/pdp/${id}`);
  // QC 2026-11-10: bỏ hãng → bỏ luôn lọc dòng SP
  const setFilters = (f: ListingFilters) => setRawFilters(f.brand?.length ? f : { ...f, series: undefined });

  const list = sortProducts(applyFilters(LISTING_TIVI, filters), sort);
  const filterCount = countFilters(filters);
  // QC 2026-11-16 (rule U.2 + U.3): chưa có bộ lọc → TẮT · có bộ lọc → TỰ BẬT. Chỉ đổi khi số bộ lọc qua mốc 0 ↔ ≥ 1 (bật / tắt tay giữ tới lần qua mốc kế tiếp)
  const hasFilters = filterCount > 0;
  const lastHas = useRef(hasFilters);
  useEffect(() => {
    if (lastHas.current === hasFilters) return;
    lastHas.current = hasFilters;
    setShowFeats(hasFilters);
  }, [hasFilters]);
  const toggle = (xs: string[], x: string) => (xs.includes(x) ? xs.filter((y) => y !== x) : [...xs, x]);
  const toggleValue = (key: string, value: string) => setFilters({ ...filters, [key]: toggle(filters[key] ?? [], value) });
  const panel = { groups: TIVI_FILTER_GROUPS /* + Nhà bạn thế nào · Tình trạng hàng (đối chiếu 2026-11-17) */, value: filters, onChange: setFilters };
  const need = TIVI_NEEDS.find((n) => needOn(filters, n))?.slug ?? null;
  const needsOn = TIVI_NEEDS.filter((n) => needOn(filters, n)).map((n) => n.slug);
  const series = seriesOptions(LISTING_TIVI, filters.brand ?? []);
  const activeChips = activeFilterChips(filters, TIVI_FILTER_GROUPS).map((c) => ({ id: `${c.key}:${c.value}`, label: c.label }));
  const splitId = (id: string) => {
    const [key, ...rest] = id.split(':');
    return [key, rest.join(':')] as const;
  };
  const removeChip = (id: string) => {
    const [key, value] = splitId(id);
    setFilters(key === 'price' ? { ...filters, price: undefined } : { ...filters, [key]: (filters[key] ?? []).filter((x) => x !== value) });
  };

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="listing-template" className={`bg-bg-page ${rootClass}`}>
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

        <main data-id="catalog-listing" className="mx-auto flex max-w-320 flex-col gap-sm px-sm pt-sm lg:gap-md lg:px-lg">
          <TemplateZone id="breadcrumb">
            {/* QC 2026-11-04 / 11-05: bỏ "Khám phá Tivi" — trang Khám phá là trang riêng, không phải cấp cha */}
            <Breadcrumb dataId="listing-breadcrumb" items={[{ label: 'Trang chủ', href: '#/home' }, { label: 'Tivi' }]} />
          </TemplateZone>
          {cateGroup !== 'ict' && FEATURED.length > 0 && (
            <TemplateZone id="featured">
              <ListingFeatured products={FEATURED} onOpen={pdp} />
            </TemplateZone>
          )}
          {cateGroup !== 'ict' && (
            <TemplateZone id="hero">
              <ListingHero />
            </TemplateZone>
          )}
          <TemplateZone id="policy">
            <PolicyStrip dataId="listing-policy" label="Chính sách mua hàng" size="auto" />
          </TemplateZone>

          <div className="flex items-start gap-lg" /* cột lọc 280 + khoảng 16 như prototype (đối chiếu 2026-11-17) */>
            {wide && (
              <TemplateZone id="filter">
                <div data-id="listing-filter-sidebar-wrap" className="sticky top-30 w-70 flex-none">
                  <ListingFilterPanel {...panel} />
                </div>
              </TemplateZone>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-sm lg:gap-md">
              <TemplateZone id="needs">
                <ListingNeedTabs value={need} onChange={(s) => setFilters(selectNeed(filters, s))} />
                {needsOn.length > 0 && <ListingNeedDesc value={needsOn} />}
              </TemplateZone>
              {quiz && (
                <TemplateZone id="quiz">
                  <CoreQuiz onClose={() => setQuiz(false)} onOpenProduct={(p) => pdp(p.id)} onCompare={(ps) => go(`#/compare?ids=${ps.map((p) => p.id).join(',')}`)} />
                </TemplateZone>
              )}
              <TemplateZone id="products">
                <ListingToolbar title="Tivi mới" count={list.length} />
              </TemplateZone>
              {series.length > 0 && (
                <TemplateZone id="series">
                  <ListingSeries options={series} value={filters.series ?? []} onToggle={(v) => toggleValue('series', v)} />
                </TemplateZone>
              )}
              {/* Mobile: thanh sắp xếp chứa nút "Lọc" + chip xu hướng / bộ lọc đã chọn → thuộc cả vùng filter */}
              <TemplateZone id={wide ? 'sort' : ['sort', 'filter']}>
                <ListingSortBar
                  value={sort}
                  onChange={setSort}
                  filterCount={filterCount}
                  onOpenFilter={() => setSheet(true)}
                  trends={TRENDS.map((t) => ({ id: `${t.key}:${t.value}`, label: t.value, on: (filters[t.key] ?? []).includes(t.value), logo: t.key === 'brand' ? BRAND_LOGO[t.value] : undefined }))}
                  onToggleTrend={(id) => toggleValue(...splitId(id))}
                  active={activeChips}
                  onRemoveActive={removeChip}
                  featureOn={showFeats}
                  onToggleFeatures={() => setShowFeats(!showFeats)}
                />
              </TemplateZone>
              <TemplateZone id="products">
                {list.length ? (
                  <ListingProductGrid key={list.length} products={list} compared={compared} onCompare={(id) => setCompared(toggle(compared, id))} onOpen={pdp} showFeats={showFeats} />
                ) : (
                  <ListingEmptyState cateLower="tivi" onClear={() => setFilters({})} />
                )}
              </TemplateZone>
            </div>
          </div>
        </main>

        <TemplateZone id="footer">
          <div className="mt-lg lg:mt-7">
            <CoreFooter />
          </div>
        </TemplateZone>
        {!wide && <div aria-hidden className="h-24" />}
        {!wide && sheet && (
          <TemplateZone id="filter">
            <ListingFilterPanel {...panel} variant="sheet" position={contained ? 'contained' : 'fixed'} resultCount={list.length} onClose={() => setSheet(false)} />
          </TemplateZone>
        )}
        {live && (
          <TemplateZone id="live">
            <LiveStream variant="overlay" live={HOME_LIVE} position={contained ? 'contained' : 'fixed'} bottom={wide ? 24 : 92} onOpen={() => go('#/live')} onClose={() => setLive(false)} />
          </TemplateZone>
        )}
        {!wide && (
          <TemplateZone id="bottom-nav">
            <CoreBottomNav current="catalog" onSelect={(id) => go(`#/${id}`)} notiCount={3} />
          </TemplateZone>
        )}
        <TemplateZone id="assistant">
          <CoreAssistant position={contained ? 'contained' : 'fixed'} aboveNavbar={!wide} nudge="views" onOpenProduct={(p) => pdp(p.id)} onExpand={() => go('#/tro-ly')} />
        </TemplateZone>
      </div>
    </TemplateZoneProvider>
  );
}
