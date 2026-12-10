'use client';

import { useState } from 'react';
import { PDPGallery } from '@/components/dmx-ds/organisms/PDPGallery/PDPGallery';
import { PDPSpecs } from '@/components/dmx-ds/organisms/PDPSpecs/PDPSpecs';
import { PDPInfo } from '@/components/dmx-ds/organisms/PDPInfo/PDPInfo';
import { PDPReviews } from '@/components/dmx-ds/organisms/PDPReviews/PDPReviews';
import { ReviewSummary } from '@/components/dmx-ds/molecules/ReviewSummary/ReviewSummary';
import { ReviewToolbar } from '@/components/dmx-ds/molecules/ReviewToolbar/ReviewToolbar';
import { ReviewCard } from '@/components/dmx-ds/molecules/ReviewCard/ReviewCard';
import { ReviewFilterSheet } from '@/components/dmx-ds/molecules/ReviewFilterSheet/ReviewFilterSheet';
import { PDPUsed } from '@/components/dmx-ds/molecules/PDPUsed/PDPUsed';
import { PDPNotes } from '@/components/dmx-ds/molecules/PDPNotes/PDPNotes';
import { PDPSimilar } from '@/components/dmx-ds/organisms/PDPSimilar/PDPSimilar';
import { notesFor, usedFor } from '@/data/dmx-ds/coreflow/pdp';
import { CTX_FILTERS, filterReviews, reviewsFor, starDist } from '@/data/dmx-ds/coreflow/trust';
import { PDPBuyBar } from '@/components/dmx-ds/molecules/PDPBuyBar/PDPBuyBar';
import { PDPBuybox } from '@/components/dmx-ds/organisms/PDPBuybox/PDPBuybox';
import { BuyboxWarrantyCompare, type WarrantyPlan } from '@/components/dmx-ds/molecules/BuyboxWarrantyCompare/BuyboxWarrantyCompare';
import { BuyboxAddons } from '@/components/dmx-ds/molecules/BuyboxAddons/BuyboxAddons';
import { BuyboxStores } from '@/components/dmx-ds/molecules/BuyboxStores/BuyboxStores';
import { BuyboxAddonSheet } from '@/components/dmx-ds/molecules/BuyboxAddonSheet/BuyboxAddonSheet';
import { PDPVoucherSheet } from '@/components/dmx-ds/molecules/PDPVoucherSheet/PDPVoucherSheet';
import { PDP_WALLET } from '@/data/dmx-ds/coreflow/wallet';
import { BuyboxPromoSheet } from '@/components/dmx-ds/molecules/BuyboxPromoSheet/BuyboxPromoSheet';
import { PROMO_DEMO } from '@/data/dmx-ds/coreflow/promo';
import { ListingNeedTabs } from '@/components/dmx-ds/molecules/ListingNeedTabs/ListingNeedTabs';
import { ListingSortBar } from '@/components/dmx-ds/molecules/ListingSortBar/ListingSortBar';
import { ListingEmptyState } from '@/components/dmx-ds/molecules/ListingEmptyState/ListingEmptyState';
import { ListingFilterPanel } from '@/components/dmx-ds/organisms/ListingFilterPanel/ListingFilterPanel';
import { ListingHero } from '@/components/dmx-ds/organisms/ListingHero/ListingHero';
import { ListingProductGrid } from '@/components/dmx-ds/organisms/ListingProductGrid/ListingProductGrid';
import { ListingNeedDesc } from '@/components/dmx-ds/molecules/ListingNeedDesc/ListingNeedDesc';
import { ListingToolbar } from '@/components/dmx-ds/molecules/ListingToolbar/ListingToolbar';
import { Breadcrumb } from '@/components/dmx-ds/molecules/Breadcrumb/Breadcrumb';
import { CORE_PRODUCTS } from '@/data/dmx-ds/coreflow';
import { addonGroups, type AddonGroup, type AddonItem } from '@/data/dmx-ds/coreflow/pdp';
import { BRAND_LOGO, LISTING_TIVI, TIVI_FACETS, applyFilters, type ListingFilters, type ListingSortKey } from '@/data/dmx-ds/coreflow/listing';

/**
 * Demo docs cho component port đợt 3 (2026-10-28: khối PDP / Buybox còn thiếu, Listing — chỉ component có trên 3 trang chốt home · listing tivi · PDP).
 * Client vì component nhận handler / tự gắn handler. Dữ liệu SP THẬT (`products.json`), phần còn lại [Mock] như prototype.
 */

const AC = CORE_PRODUCTS.find((p) => p.cate === 'may-lanh' && p.specs.hp === '1.5 HP' && p.specs.power) ?? CORE_PRODUCTS.find((p) => p.cate === 'may-lanh')!;
// Tivi có số chênh gói 1 đổi 1 (SWAP_PLAN) — Toshiba 32 inch THẬT
const SWAP_TV = CORE_PRODUCTS.find((p) => p.id === '3041094002226') ?? CORE_PRODUCTS[0];
const BIG_TV = CORE_PRODUCTS.find((p) => p.cate === 'tivi' && p.gallery.length > 4) ?? CORE_PRODUCTS[0];

export function DocsGalleryDemo({ view = 'photo' }: { view?: 'photo' | '360' | 'real' }) {
  return (
    <div className="w-full">
      <PDPGallery product={BIG_TV} edge={{ text: 'Top 5 bán chạy trong tháng', icon: '/coreflow/edge-best.svg' }} video="/videos/tivi-samsung.mp4" autoplay={false} defaultView={view} />
    </div>
  );
}

export function DocsSpecsDemo({ open }: { open: boolean }) {
  return (
    <div className="w-full">
      <PDPSpecs product={BIG_TV} defaultOpen={open} position="contained" />
    </div>
  );
}

// SP của trang PDP chốt (#/pdp/3041094002208) — tivi LG QNED 43 inch THẬT
const PDP_TV = CORE_PRODUCTS.find((p) => p.id === '3041094002208') ?? BIG_TV;

export function DocsInfoDemo({ open }: { open: boolean }) {
  return (
    <div className="w-full">
      <PDPInfo product={PDP_TV} defaultOpen={open} position="contained" />
    </div>
  );
}

export function DocsReviewsDemo({ filtered = false }: { filtered?: boolean }) {
  return (
    <div className="relative w-full">
      <PDPReviews product={AC} pageSize={3} position="contained" defaultFilter={filtered ? { people: '3-4', area: '15-20' } : {}} />
    </div>
  );
}

// ── Molecule đánh giá (tách từ PDPReviews 2026-10-28) — kho bài [Mock] tất định của máy lạnh mẫu
const AC_REVIEWS = reviewsFor(AC);

export function DocsReviewSummaryDemo({ ai = false }: { ai?: boolean }) {
  return (
    <div className="w-full rounded-cf-section bg-bg-surface p-lg">
      <ReviewSummary total={AC_REVIEWS.length} rating={AC.rating} dist={starDist(AC_REVIEWS)} photos={17} aiOverview={ai} />
    </div>
  );
}

export function DocsReviewToolbarDemo() {
  const [sort, setSort] = useState('new');
  const [ctx, setCtx] = useState<Record<string, string | undefined>>({ people: '3-4', area: '15-20' });
  const chips = CTX_FILTERS.flatMap((f) => {
    const o = f.opts.find((x) => x.id === ctx[f.id]);
    return o ? [{ id: f.id, label: o.label }] : [];
  });
  return (
    <div className="w-full rounded-cf-section bg-bg-surface p-lg pt-0">
      <ReviewToolbar sort={sort} onSort={setSort} chips={chips} onOpenFilter={() => {}} onRemoveChip={(id) => setCtx({ ...ctx, [id]: undefined })} onClearAll={() => setCtx({})} />
    </div>
  );
}

export function DocsReviewCardDemo({ kind }: { kind: 'photos' | 'low' }) {
  const [liked, setLiked] = useState(false);
  const r = kind === 'photos' ? AC_REVIEWS[0] : (AC_REVIEWS.find((x) => x.stars <= 2) ?? AC_REVIEWS[1]);
  return (
    <div className="w-full rounded-cf-section bg-bg-surface p-lg">
      <ReviewCard review={r} photos={kind === 'photos' ? 4 : 0} liked={liked} onLike={() => setLiked(!liked)} />
    </div>
  );
}

export function DocsReviewFilterSheetDemo({ mobile = false }: { mobile?: boolean }) {
  const [ctx, setCtx] = useState<Record<string, string | undefined>>({ people: '3-4' });
  // Mobile = bottom sheet phủ khung 1 màn hình (QC UI 2026-11-17 #9) — không bọc khung `relative` để sheet neo theo khung Xem thử
  if (mobile) return <ReviewFilterSheet value={ctx} onChange={setCtx} resultCount={filterReviews(AC_REVIEWS, ctx).length} onClose={() => {}} position="contained" />;
  return (
    // Lớp lọc xổ dưới hàng lọc (QC 2026-11-05) — khung `relative` thay hàng lọc, chừa chỗ cho lớp xổ
    <div className="relative min-h-150 w-full">
      <ReviewFilterSheet value={ctx} onChange={setCtx} resultCount={filterReviews(AC_REVIEWS, ctx).length} onClose={() => {}} position="contained" />
    </div>
  );
}

// ── Thân PDP tách khối (2026-11-16): Đã qua sử dụng · Lưu ý · SP tương tự — SP tivi có máy cũ DỰNG + dòng lưu ý THẬT
const USED_TV = CORE_PRODUCTS.find((p) => p.cate === 'tivi' && usedFor(p).length > 0 && notesFor(p).length > 0) ?? PDP_TV;

export function DocsUsedDemo() {
  return (
    <div className="w-full">
      <PDPUsed product={USED_TV} />
    </div>
  );
}

export function DocsNotesDemo() {
  return (
    <div className="w-full">
      <PDPNotes product={USED_TV} />
    </div>
  );
}

export function DocsSimilarDemo() {
  return (
    <div className="w-full">
      <PDPSimilar product={PDP_TV} pool={LISTING_TIVI} cateLabel="Tivi" />
    </div>
  );
}

export function DocsBuyBarDemo(
{ installment = true }: { installment?: boolean }) {
  const [adding, setAdding] = useState(false);
  return (
    <div className="relative h-44 w-full lg:h-30">
      <PDPBuyBar
        product={BIG_TV}
        total={BIG_TV.price}
        discount={BIG_TV.discount}
        adding={adding}
        position="contained"
        installment={installment}
        onAddToCart={() => {
          setAdding(true);
          setTimeout(() => setAdding(false), 900);
        }}
      />
    </div>
  );
}

export function DocsBuyboxAddonsDemo() {
  return (
    <div className="w-full">
      <PDPBuybox product={SWAP_TV} variantLabel="Kích thước" withAddons />
    </div>
  );
}

export function DocsWarrantyDemo() {
  const [v, setV] = useState<WarrantyPlan>('maker');
  return (
    <div className="w-full rounded-cf-section bg-bg-surface p-lg">
      <BuyboxWarrantyCompare productId={SWAP_TV.id} value={v} onChange={setV} />
    </div>
  );
}

function useAddons(groups: AddonGroup[]) {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (g: AddonGroup, it: AddonItem) =>
    setSel((cur) => (cur.includes(it.id) ? cur.filter((x) => x !== it.id) : [...cur.filter((x) => !g.single || !g.items.some((i) => i.id === x)), it.id]));
  return [sel, toggle] as const;
}

export function DocsAddonsDemo({ part }: { part: 'wall' | 'context' }) {
  const groups = addonGroups(BIG_TV);
  const [sel, toggle] = useAddons(groups);
  const [sheet, setSheet] = useState(false);
  return (
    <div className={`w-full ${part === 'wall' ? 'rounded-cf-section bg-bg-surface p-lg' : ''}`}>
      <BuyboxAddons part={part} groups={groups} selected={sel} onToggle={toggle} onMore={() => setSheet(true)} />
      {sheet && (
        <BuyboxAddonSheet
          groups={groups}
          selected={sel}
          onClose={() => setSheet(false)}
          onSubmit={(ids) => {
            // Demo: áp nháp popup = thay toàn bộ lựa chọn (giữ khung treo đang chọn)
            groups.flatMap((g) => g.items.map((i) => ({ g, i }))).forEach(({ g, i }) => (sel.includes(i.id) !== ids.includes(i.id) && g.id !== 'treo' ? toggle(g, i) : null));
            setSheet(false);
          }}
        />
      )}
    </div>
  );
}

/** Popup Mua kèm — dựng `contained` trong khung Xem thử. `tab` = nhãn tab mở sẵn */
export function DocsAddonSheetDemo({ tab }: { tab?: string }) {
  const groups = addonGroups(BIG_TV);
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full">
      {open ? (
        <BuyboxAddonSheet groups={groups} selected={[]} defaultTab={tab} position="contained" onSubmit={() => setOpen(false)} onClose={() => setOpen(false)} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Mở lại popup Mua kèm
        </button>
      )}
    </div>
  );
}

export function DocsStoresDemo({ empty, popup, dropdown }: { empty: boolean; popup?: boolean; dropdown?: 'province' | 'ward' }) {
  const variants = [{ label: '55 inch' }, { label: '65 inch' }, { label: '75 inch' }];
  return (
    <div className="w-full">
      <BuyboxStores productId={BIG_TV.id} variants={variants} stores={empty ? [] : undefined} defaultPopup={popup} defaultDropdown={dropdown} position={popup ? 'contained' : 'fixed'} />
    </div>
  );
}

export function DocsVoucherSheetDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full">
      {open ? (
        <PDPVoucherSheet vouchers={PDP_WALLET} position="contained" onClose={() => setOpen(false)} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Mở lại popup phiếu mua hàng
        </button>
      )}
    </div>
  );
}

export function DocsPromoSheetDemo({ all = false }: { all?: boolean }) {
  const [open, setOpen] = useState(true);
  const [pick, setPick] = useState(1);
  const tv = BIG_TV;
  return (
    <div className="w-full">
      {open ? (
        <BuyboxPromoSheet position="contained" discount={tv.discount} listPrice={tv.originalPrice} pick={pick} onPick={setPick} programs={all ? PROMO_DEMO.overflow : undefined} onClose={() => setOpen(false)} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Mở lại sheet Khuyến mãi
        </button>
      )}
    </div>
  );
}

// ── Trang ngành
const TIVIS = CORE_PRODUCTS.filter((p) => p.cate === 'tivi');

export function DocsNeedTabsDemo({ active = true }: { active?: boolean }) {
  const [v, setV] = useState<string | null>(active ? 'bong-da' : null);
  return (
    <div className="w-full">
      <ListingNeedTabs value={v} onChange={setV} />
    </div>
  );
}

export function DocsFilterDemo({ variant }: { variant: 'sidebar' | 'sheet' }) {
  const [f, setF] = useState<ListingFilters>({ brand: ['Samsung'] });
  const [open, setOpen] = useState(true);
  // Bộ facet THẬT của trang ngành tivi + đủ 98 tivi (QC 2026-10-29)
  const groups = TIVI_FACETS;
  const n = applyFilters(LISTING_TIVI, f).length;
  if (variant === 'sidebar')
    return (
      // Cột lọc 280px đúng như trang ngành desktop — khung Xem thử dựng đúng bề ngang này (canvas 280)
      <ListingFilterPanel groups={groups} value={f} onChange={setF} />
    );
  return (
    <div className="w-full">
      {open ? (
        <ListingFilterPanel variant="sheet" position="contained" groups={groups} value={f} onChange={setF} resultCount={n} onClose={() => setOpen(false)} />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Mở lại bộ lọc
        </button>
      )}
    </div>
  );
}

export function DocsSortBarDemo({ priceOpen = false, filtered = false }: { priceOpen?: boolean; filtered?: boolean }) {
  const [s, setS] = useState<ListingSortKey>('bestsell');
  // Đồng bộ 2026-11-16: chip xu hướng (chip hãng = logo) khi chưa lọc · bộ lọc đã chọn khi có lọc · công tắc tự bật khi có lọc
  const [sel, setSel] = useState<string[]>(filtered ? ['Samsung', '55 inch'] : []);
  const [feat, setFeat] = useState(filtered);
  const trends = ['Samsung', 'LG', '55 inch', '120Hz', '4K'].map((l) => ({ id: l, label: l, on: sel.includes(l), logo: BRAND_LOGO[l] }));
  const pick = (id: string) => {
    const next = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id];
    if (!sel.length !== !next.length) setFeat(next.length > 0);
    setSel(next);
  };
  return (
    <div className="relative h-40 w-full">
      <ListingSortBar
        value={s}
        onChange={setS}
        filterCount={sel.length}
        trends={trends}
        onToggleTrend={pick}
        active={sel.map((x) => ({ id: x, label: x }))}
        onRemoveActive={pick}
        featureOn={feat}
        onToggleFeatures={() => setFeat(!feat)}
        defaultPriceOpen={priceOpen}
      />
    </div>
  );
}

export function DocsListingEmptyDemo() {
  return (
    <div className="w-full">
      <ListingEmptyState
        cateLower="tivi"
        reason="Không có tivi OLED nào dưới 8 triệu trong khu vực bạn chọn."
        relax={[
          { id: 'price', label: 'Bỏ khoảng giá' },
          { id: 'panel', label: 'Bỏ "OLED"' },
        ]}
      />
    </div>
  );
}

// ── Trang ngành — section port 2026-10-29 (banner, breadcrumb, tiêu chí nhu cầu, tiêu đề, lưới SP)
export function DocsBreadcrumbDemo({ level }: { level: 'listing' | 'pdp' }) {
  // QC 2026-11-04 / 11-05: bỏ "Khám phá Tivi" ở listing + PDP (Trang chủ › Ngành › SP)
  const items = [{ label: 'Trang chủ', href: '#/home' }, { label: 'Tivi', href: '#/listing/tivi' }];
  return <Breadcrumb dataId="listing-breadcrumb" items={level === 'pdp' ? [...items, { label: LISTING_TIVI[0].name }] : items} />;
}
export function DocsListingHeroDemo() {
  return (
    <div className="w-full bg-bg-page px-sm py-sm lg:px-lg">
      <ListingHero />
    </div>
  );
}
export function DocsNeedDescDemo({ multi = false }: { multi?: boolean }) {
  return <ListingNeedDesc value={multi ? ['bong-da', 'oled'] : ['bong-da']} />;
}
export function DocsListingToolbarDemo() {
  return <ListingToolbar title="Tivi mới" count={LISTING_TIVI.length} />;
}
export function DocsProductGridDemo({ kind = 'default' }: { kind?: 'default' | 'more' | 'end' }) {
  const [cmp, setCmp] = useState<string[]>([]);
  const list = kind === 'end' ? LISTING_TIVI.slice(0, 12) : LISTING_TIVI;
  return (
    <div className="w-full bg-bg-page">
      <ListingProductGrid products={list} defaultMore={kind === 'more' ? 1 : 0} autoLoad={false} compared={cmp} onCompare={(id) => setCmp(cmp.includes(id) ? cmp.filter((x) => x !== id) : [...cmp, id])} />
    </div>
  );
}
