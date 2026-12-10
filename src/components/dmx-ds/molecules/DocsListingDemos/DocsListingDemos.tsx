'use client';

import { useState } from 'react';
import { ListingFeatured } from '@/components/dmx-ds/organisms/ListingFeatured/ListingFeatured';
import { ListingFilterPanel } from '@/components/dmx-ds/organisms/ListingFilterPanel/ListingFilterPanel';
import { ListingProductGrid } from '@/components/dmx-ds/organisms/ListingProductGrid/ListingProductGrid';
import { ListingSeries } from '@/components/dmx-ds/molecules/ListingSeries/ListingSeries';
import { ListingActiveChips } from '@/components/dmx-ds/molecules/ListingActiveChips/ListingActiveChips';
import { ListingEmptyState } from '@/components/dmx-ds/molecules/ListingEmptyState/ListingEmptyState';
import { PHONE_TGDD_FACETS, PHONE_TGDD_LOGO } from '@/data/dmx-ds/coreflow/listing-phone-tgdd';
import { LISTING_TIVI, TIVI_FACETS, activeFilterChips, featuredOf, seriesOptions, type ListingFilters } from '@/data/dmx-ds/coreflow/listing';

/**
 * Demo docs nhóm Trang ngành — component mới / biến thể mới khi đồng bộ prototype 2026-11-16 (DMXListing.dc.html, worktree run-b05da5).
 * Demo cũ của trang ngành vẫn ở `DocsFlowDemos`.
 */

const FEATURED = featuredOf(LISTING_TIVI);

export function DocsListingFeaturedDemo({ live = false }: { live?: boolean }) {
  return (
    <div className="w-full bg-bg-page px-sm py-sm lg:px-lg">
      <ListingFeatured products={FEATURED} still={!live} />
    </div>
  );
}

export function DocsListingSeriesDemo({ picked = false }: { picked?: boolean }) {
  const brands = ['LG'];
  const opts = seriesOptions(LISTING_TIVI, brands);
  const [v, setV] = useState<string[]>(picked && opts[0] ? [opts[0].label] : []);
  return (
    <div className="w-full">
      <ListingSeries options={opts} value={v} onToggle={(s) => setV(v.includes(s) ? v.filter((x) => x !== s) : [...v, s])} />
    </div>
  );
}

export function DocsListingActiveChipsDemo() {
  const [f, setF] = useState<ListingFilters>({ brand: ['Samsung'], size: ['55 inch'], price: ['6000000', '20000000'] });
  const chips = activeFilterChips(f, TIVI_FACETS).map((c) => ({ id: `${c.key}:${c.value}`, label: c.label }));
  return (
    <div className="flex w-full">
      <ListingActiveChips
        chips={chips}
        onRemove={(id) => {
          const [k, ...rest] = id.split(':');
          const val = rest.join(':');
          setF({ ...f, [k]: k === 'price' ? undefined : (f[k] ?? []).filter((x) => x !== val) });
        }}
      />
      {!chips.length && (
        <button type="button" onClick={() => setF({ brand: ['Samsung'], size: ['55 inch'] })} className="cursor-pointer text-sm text-link hover:underline">
          Chọn lại bộ lọc
        </button>
      )}
    </div>
  );
}

export function DocsListingEmptyInstallDemo() {
  return (
    <div className="w-full">
      <ListingEmptyState cateLower="tivi" install="today" />
    </div>
  );
}

/** Sidebar mở với `focusGroup="brand"` — nhóm Thương hiệu nháy nền xanh nhạt (QC 2026-11-09 `?focus=brand`) */
export function DocsFilterFocusDemo() {
  const [f, setF] = useState<ListingFilters>({});
  return <ListingFilterPanel groups={TIVI_FACETS} value={f} onChange={setF} focusGroup="brand" />;
}

/** QC 2026-11-29: cột lọc trang ngành điện thoại site TGDĐ — nhóm + logo hãng THẬT theo site (QC 2026-11-25) */
export function DocsFilterPhoneTgddDemo() {
  const [f, setF] = useState<ListingFilters>({});
  return <ListingFilterPanel groups={PHONE_TGDD_FACETS} value={f} onChange={setF} logos={PHONE_TGDD_LOGO} />;
}

/** Lưới tự nạp khi cuộn chạm đáy (QC 2026-10-20) — chỉ ở "Xem tương tác" */
export function DocsProductGridLiveDemo() {
  const [cmp, setCmp] = useState<string[]>([]);
  return (
    <div className="w-full bg-bg-page">
      <ListingProductGrid products={LISTING_TIVI} compared={cmp} onCompare={(id) => setCmp(cmp.includes(id) ? cmp.filter((x) => x !== id) : [...cmp, id])} />
    </div>
  );
}
