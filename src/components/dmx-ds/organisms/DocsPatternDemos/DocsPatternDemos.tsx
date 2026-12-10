import type { ReactNode } from 'react';
import {
  DocsAssistantChatHeaderDemo,
  DocsAssistantComposerDemo,
  DocsAssistantLauncherDemo,
  DocsAssistantMessageDemo,
  DocsAssistantWelcomeDemo,
  DocsBottomNavDemo,
  DocsBuyboxDemo,
  DocsBuyboxGuaranteeDemo,
  DocsBuyboxPaymentDemo,
  DocsBuyboxPriceDemo,
  DocsBuyboxPromoListDemo,
  DocsBuyboxServicesDemo,
  DocsBuyboxVariantDemo,
  DocsBuyboxServiceSheetDemo,
  DocsBuyboxVoucherDemo,
  DocsQuizDemo,
  DocsProductCardDemo,
  DocsSheetDemo,
} from '@/components/dmx-ds/molecules/DocsCoreDemos/DocsCoreDemos';
import * as F from '@/components/dmx-ds/molecules/DocsFlowDemos/DocsFlowDemos';
import * as H from '@/components/dmx-ds/molecules/DocsHomeDemos/DocsHomeDemos';
import * as L from '@/components/dmx-ds/molecules/DocsListingDemos/DocsListingDemos';
import { CoreAssistant } from '@/components/dmx-ds/organisms/CoreAssistant/CoreAssistant';
import { BuyboxVoucherChips } from '@/components/dmx-ds/molecules/BuyboxVoucherChips/BuyboxVoucherChips';
import { BuyboxBanner } from '@/components/dmx-ds/molecules/BuyboxBanner/BuyboxBanner';
import { BuyboxCondPromo } from '@/components/dmx-ds/molecules/BuyboxCondPromo/BuyboxCondPromo';
import { PROMO_DEMO } from '@/data/dmx-ds/coreflow/promo';
import { VoucherTicket } from '@/components/dmx-ds/molecules/VoucherTicket/VoucherTicket';
import { PDP_WALLET } from '@/data/dmx-ds/coreflow/wallet';
import * as S from '@/components/dmx-ds/molecules/DocsScenarioDemos/DocsScenarioDemos';
import { PDPScenario } from '@/components/dmx-ds/organisms/PDPScenario/PDPScenario';
import { PDPTabBar } from '@/components/dmx-ds/molecules/PDPTabBar/PDPTabBar';
import { ScenarioBuyBar } from '@/components/dmx-ds/molecules/ScenarioBuyBar/ScenarioBuyBar';
import { ScenarioCampaignBar } from '@/components/dmx-ds/molecules/ScenarioCampaignBar/ScenarioCampaignBar';
import { ScenarioComboList } from '@/components/dmx-ds/molecules/ScenarioComboList/ScenarioComboList';
import { ScenarioDeliveryInfo } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { ScenarioPrice } from '@/components/dmx-ds/molecules/ScenarioPrice/ScenarioPrice';
import { ScenarioStatusNotice } from '@/components/dmx-ds/molecules/ScenarioStatusNotice/ScenarioStatusNotice';
import { SCENARIOS, SCENARIO_COMBO, SCENARIO_NOTES, SCENARIO_SERVICE, scenarioFees } from '@/data/dmx-ds/coreflow/scenario';

import { DocsCartDemo } from '@/components/dmx-ds/molecules/DocsCartDemos/DocsCartDemos';
import { CART_PATTERNS } from '@/data/dmx-ds/docs/patterns-cart';
import { DocsAuthDemo } from '@/components/dmx-ds/molecules/DocsAuthDemos/DocsAuthDemos';
import { AUTH_PATTERNS } from '@/data/dmx-ds/docs/patterns-auth';
import { CoreFooter } from '@/components/dmx-ds/organisms/CoreFooter/CoreFooter';
import { CoreHeader } from '@/components/dmx-ds/organisms/CoreHeader/CoreHeader';


/**
 * Demo sống cho từng mục ở trang docs `/patterns/{slug}` — render thẳng trong khung Xem thử (không iframe) và ở route `/preview/{slug}?s={section}`.
 * Khoá ngoài = tên component, khoá trong = id section ở `PATTERNS` (1 biến thể / trạng thái = 1 khung riêng, QC 2026-10-28).
 */
export const PATTERN_DEMOS: Record<string, Record<string, () => ReactNode>> = {
  // ── Giỏ hàng · Thanh toán · Thankyou (2026-11-04): 1 demo client chung, chọn theo tên + id mục
  ...Object.fromEntries(CART_PATTERNS.map((p) => [p.name, Object.fromEntries(p.sections.map((s) => [s.id, () => <DocsCartDemo name={p.name} section={s.id} />]))])),
  // ── Đăng nhập (2026-11-30): demo client chung + mục Xem tương tác chạy đủ luồng
  ...Object.fromEntries(AUTH_PATTERNS.map((p) => [p.name, { interactive: () => <DocsAuthDemo name={p.name} section="interactive" />, ...Object.fromEntries(p.sections.map((s) => [s.id, () => <DocsAuthDemo name={p.name} section={s.id} />])) }])),
  ProductCard: {
    'grid-listing': () => <DocsProductCardDemo kind="grid-listing" />,
    'grid-listing-feats': () => <DocsProductCardDemo kind="grid-listing-feats" />,
    'grid-home': () => <DocsProductCardDemo kind="grid-home" />,
    'grid-tgdd-phone': () => <DocsProductCardDemo kind="grid-tgdd-phone" />,
    row: () => <DocsProductCardDemo kind="row" />,
    mini: () => <DocsProductCardDemo kind="mini" />,
  },
  CoreHeader: {
    'logged-in': () => <CoreHeader loggedIn cartCount={2} voucherCount={3} />,
    guest: () => <CoreHeader />,
    mega: () => <CoreHeader loggedIn cartCount={2} voucherCount={3} defaultMega="tivi-loa" />,
    menu: () => <CoreHeader loggedIn cartCount={2} voucherCount={3} defaultMenu />,
  },
  CoreFooter: { default: () => <CoreFooter /> },
  CoreBottomNav: { default: () => <DocsBottomNavDemo /> },
  // ── Trang chủ
  HomeWinterBanner: { default: () => <H.DocsHomeWinter /> },
  HomeCategoryMenu: { default: () => <H.DocsHomeCategory />, 'no-live': () => <H.DocsHomeCategory noLive /> },
  HomeFlashSale: { interactive: () => <H.DocsHomeFlash live />, default: () => <H.DocsHomeFlash /> },
  HomeSeasonal: { interactive: () => <H.DocsHomeSeasonal live />, rain: () => <H.DocsHomeSeasonal />, hot: () => <H.DocsHomeSeasonal tab="hot" />, new: () => <H.DocsHomeSeasonal tab="new" /> },
  HomeSuggest: { all: () => <H.DocsHomeSuggest />, tivi: () => <H.DocsHomeSuggest tab="tivi" />, more: () => <H.DocsHomeSuggest shown={1} />, 'cate-max': () => <H.DocsHomeSuggest tab="tivi" shown={1} /> },
  HomeHousehold: { default: () => <H.DocsHomeHousehold />, bep: () => <H.DocsHomeHousehold tab="hh-bep" />, cate: () => <H.DocsHomeHousehold cate="may-loc-nuoc" /> },
  HomeIct: { default: () => <H.DocsHomeIct /> },
  HomeDealStores: { default: () => <H.DocsHomeDealStores /> },
  HomeBestSeller: { interactive: () => <H.DocsHomeBest live />, default: () => <H.DocsHomeBest /> },
  HomeUsed: { 'may-cu': () => <H.DocsHomeUsed />, 'trung-bay': () => <H.DocsHomeUsed tab="trung-bay" /> },
  HomeBrandBanner: { default: () => <H.DocsHomeBrandBanner /> },
  HomeSpecials: { default: () => <H.DocsHomeSpecials /> },
  HomeBrandMall: { default: () => <H.DocsHomeBrandMall /> },
  HomeSocial: { all: () => <H.DocsHomeSocial />, youtube: () => <H.DocsHomeSocial tab="YouTube" /> },
  HomeTagCloud: { default: () => <H.DocsHomeTags /> },
  HomeRecentlyViewed: { default: () => <H.DocsHomeViewed /> },
  // Popup · Bottom sheet dùng chung (QC 2026-11-05)
  BottomSheet: {
    default: () => <DocsSheetDemo kind="sheet" />,
    'desktop-popup': () => <DocsSheetDemo kind="responsive" />,
    plain: () => <DocsSheetDemo kind="plain" />,
  },
  Popup: { confirm: () => <DocsSheetDemo kind="confirm" />, content: () => <DocsSheetDemo kind="content" /> },
  PolicyStrip: { home: () => <H.DocsPolicyStrip />, listing: () => <H.DocsPolicyStrip listing />, pdp: () => <DocsBuyboxGuaranteeDemo /> },
  LiveStream: { interactive: () => <H.DocsLiveOverlay />, tile: () => <H.DocsLiveTile />, 'tile-empty': () => <H.DocsLiveTile empty />, overlay: () => <H.DocsLiveOverlay />, 'overlay-peek': () => <H.DocsLiveOverlay state="peek" /> },
  HomeFolderTabs: { default: () => <H.DocsHomeFolderTabs /> },
  HomeRail: { default: () => <H.DocsHomeRail /> },
  HomeTrustLine: { default: () => <H.DocsHomeTrust /> },
  CoreQuiz: { default: () => <DocsQuizDemo />, question: () => <DocsQuizDemo step={1} />, result: () => <DocsQuizDemo step={5} /> },
  PDPBuybox: { default: () => <DocsBuyboxDemo />, 'logged-in': () => <DocsBuyboxDemo loggedIn />, addons: () => <F.DocsBuyboxAddonsDemo /> },
  BuyboxVariantPicker: { default: () => <DocsBuyboxVariantDemo />, colors: () => <DocsBuyboxVariantDemo colors /> },
  BuyboxPrice: {
    default: () => <DocsBuyboxPriceDemo kind="default" />,
    hot: () => <DocsBuyboxPriceDemo kind="hot" />,
    voucher: () => <DocsBuyboxPriceDemo kind="voucher" />,
    'voucher-only': () => <DocsBuyboxPriceDemo kind="voucher-only" />,
    detail: () => <DocsBuyboxPriceDemo kind="detail" />,
    why: () => <DocsBuyboxPriceDemo kind="why" />,
  },
  BuyboxPromoList: {
    default: () => <DocsBuyboxPromoListDemo />,
    gift: () => <DocsBuyboxPromoListDemo kind="gift" />,
    overflow: () => <DocsBuyboxPromoListDemo kind="overflow" />,
    nopick: () => <DocsBuyboxPromoListDemo kind="nopick" />,
    priority: () => <DocsBuyboxPromoListDemo kind="priority" />,
    single: () => <DocsBuyboxPromoListDemo kind="single" />,
    open: () => <DocsBuyboxPromoListDemo kind="open" />,
    seen: () => <DocsBuyboxPromoListDemo kind="seen" />,
  },
  BuyboxVoucherChips: {
    default: () => <BuyboxVoucherChips amounts={[1000000, 500000, 300000]} />,
    overflow: () => <BuyboxVoucherChips amounts={[1000000, 900000, 500000, 300000, 291000, 200000]} />,
  },
  VoucherTicket: {
    applied: () => <VoucherTicket voucher={PDP_WALLET[0]} applied />,
    available: () => <VoucherTicket voucher={PDP_WALLET[1]} />,
    locked: () => <VoucherTicket voucher={PDP_WALLET[2]} />,
    blocked: () => <VoucherTicket voucher={PDP_WALLET[1]} blockedBy="Voucher giảm 500.000đ" />,
    claim: () => <VoucherTicket voucher={PDP_WALLET[8]} />,
    detail: () => <VoucherTicket voucher={PDP_WALLET[4]} applied open />,
  },
  PDPVoucherSheet: { default: () => <F.DocsVoucherSheetDemo /> },
  BuyboxVoucherRow: { guest: () => <DocsBuyboxVoucherDemo /> },
  BuyboxGuarantee: { default: () => <DocsBuyboxGuaranteeDemo />, base: () => <DocsBuyboxGuaranteeDemo base /> },
  BuyboxPaymentPromos: { default: () => <DocsBuyboxPaymentDemo /> },
  BuyboxServicePackages: {
    default: () => <DocsBuyboxServicesDemo />,
    picked: () => <DocsBuyboxServicesDemo picked="care" />,
    'ac-default': () => <DocsBuyboxServicesDemo ac />,
    install: () => <DocsBuyboxServicesDemo ac picked="lapdat" />,
  },
  BuyboxPromoSheet: { default: () => <F.DocsPromoSheetDemo />, all: () => <F.DocsPromoSheetDemo all /> },
  BuyboxBanner: { default: () => <BuyboxBanner /> },
  BuyboxCondPromo: { default: () => <BuyboxCondPromo />, many: () => <BuyboxCondPromo programs={PROMO_DEMO.priority} edu /> },
  BuyboxServiceSheet: { default: () => <DocsBuyboxServiceSheetDemo /> },
  // Khung 1 màn hình thật (viewport) — nút nổi / khung chat neo theo màn hình giả lập
  CoreAssistant: {
    launcher: () => <CoreAssistant position="contained" />,
    chat: () => <CoreAssistant defaultOpen position="contained" />,
  },
  AssistantLauncher: {
    nudge: () => (
      <div className="relative h-60 w-full">
        <DocsAssistantLauncherDemo withNudge />
      </div>
    ),
    plain: () => (
      <div className="relative h-40 w-full">
        <DocsAssistantLauncherDemo withNudge={false} />
      </div>
    ),
  },
  AssistantChatHeader: { default: () => <DocsAssistantChatHeaderDemo /> },
  AssistantWelcome: { default: () => <DocsAssistantWelcomeDemo /> },
  AssistantMessage: {
    user: () => <DocsAssistantMessageDemo kind="user" />,
    pending: () => <DocsAssistantMessageDemo kind="pending" />,
    reply: () => <DocsAssistantMessageDemo kind="reply" />,
  },
  AssistantComposer: { default: () => <DocsAssistantComposerDemo />, typing: () => <DocsAssistantComposerDemo kind="typing" />, busy: () => <DocsAssistantComposerDemo kind="busy" /> },

  // ── Đợt 3 (2026-10-28)
  PDPGallery: { default: () => <F.DocsGalleryDemo />, '360': () => <F.DocsGalleryDemo view="360" />, real: () => <F.DocsGalleryDemo view="real" /> },
  PDPSpecs: { bento: () => <F.DocsSpecsDemo open={false} />, dialog: () => <F.DocsSpecsDemo open /> },
  PDPInfo: { card: () => <F.DocsInfoDemo open={false} />, dialog: () => <F.DocsInfoDemo open /> },
  PDPReviews: { default: () => <F.DocsReviewsDemo />, filtered: () => <F.DocsReviewsDemo filtered /> },
  ReviewSummary: { default: () => <F.DocsReviewSummaryDemo />, ai: () => <F.DocsReviewSummaryDemo ai /> },
  // 2026-11-16: khối thân PDP tách riêng
  PDPUsed: { default: () => <F.DocsUsedDemo /> },
  PDPNotes: { default: () => <F.DocsNotesDemo /> },
  PDPSimilar: { default: () => <F.DocsSimilarDemo /> },

  ReviewToolbar: { default: () => <F.DocsReviewToolbarDemo /> },
  ReviewCard: { photos: () => <F.DocsReviewCardDemo kind="photos" />, low: () => <F.DocsReviewCardDemo kind="low" /> },
  ReviewFilterSheet: { default: () => <F.DocsReviewFilterSheetDemo />, mobile: () => <F.DocsReviewFilterSheetDemo mobile /> },
  PDPTabBar: { default: () => <div className="w-full"><PDPTabBar defaultTab="gallery" /></div>, specs: () => <div className="w-full"><PDPTabBar defaultTab="specs" /></div> },
  PDPBuyBar: { default: () => <F.DocsBuyBarDemo />, 'no-installment': () => <F.DocsBuyBarDemo installment={false} /> },
  BuyboxWarrantyCompare: { default: () => <F.DocsWarrantyDemo /> },
  BuyboxAddons: { wall: () => <F.DocsAddonsDemo part="wall" />, context: () => <F.DocsAddonsDemo part="context" /> },
  BuyboxAddonSheet: { default: () => <F.DocsAddonSheetDemo />, headphone: () => <F.DocsAddonSheetDemo tab="Tai nghe Sony" /> },
  BuyboxStores: {
    default: () => <F.DocsStoresDemo empty={false} />,
    empty: () => <F.DocsStoresDemo empty />,
    popup: () => <F.DocsStoresDemo empty={false} popup />,
    dropdown: () => <F.DocsStoresDemo empty={false} popup dropdown="province" />,
  },
  Breadcrumb: { listing: () => <F.DocsBreadcrumbDemo level="listing" />, pdp: () => <F.DocsBreadcrumbDemo level="pdp" /> },
  ListingHero: { default: () => <F.DocsListingHeroDemo /> },
  ListingNeedDesc: { one: () => <F.DocsNeedDescDemo /> },
  ListingToolbar: { default: () => <F.DocsListingToolbarDemo /> },
  ListingProductGrid: { interactive: () => <L.DocsProductGridLiveDemo />, default: () => <F.DocsProductGridDemo />, more: () => <F.DocsProductGridDemo kind="more" />, end: () => <F.DocsProductGridDemo kind="end" /> },
  ListingNeedTabs: { default: () => <F.DocsNeedTabsDemo active={false} />, active: () => <F.DocsNeedTabsDemo /> },
  ListingSortBar: { default: () => <F.DocsSortBarDemo />, filtered: () => <F.DocsSortBarDemo filtered />, 'price-menu': () => <F.DocsSortBarDemo priceOpen /> },
  ListingFilterPanel: { sidebar: () => <F.DocsFilterDemo variant="sidebar" />, 'focus-brand': () => <L.DocsFilterFocusDemo />, sheet: () => <F.DocsFilterDemo variant="sheet" />, 'tgdd-phone': () => <L.DocsFilterPhoneTgddDemo /> },
  ListingEmptyState: { default: () => <F.DocsListingEmptyDemo />, install: () => <L.DocsListingEmptyInstallDemo /> },
  // Đồng bộ prototype 2026-11-16 — component mới
  ListingFeatured: { interactive: () => <L.DocsListingFeaturedDemo live />, default: () => <L.DocsListingFeaturedDemo /> },
  ListingSeries: { default: () => <L.DocsListingSeriesDemo />, picked: () => <L.DocsListingSeriesDemo picked /> },
  ListingActiveChips: { default: () => <L.DocsListingActiveChipsDemo /> },

  // ── Kịch bản bán hàng PDP (Figma New Core 2026 › "Giá - Kịch bản", 2026-11-03)
  PDPScenario: {
    interactive: () => <S.DocsScenarioPickerDemo />,
    ...Object.fromEntries(Object.keys(SCENARIOS).map((id) => [id, () => <PDPScenario scenario={id} position="contained" />])),
    'restock-list': () => (
      <div className="relative h-160 w-full">
        <PDPScenario scenario="restock-form" defaultListOpen position="contained" />
      </div>
    ),
  },
  ScenarioPrice: {
    interactive: () => <ScenarioPrice fees={scenarioFees(29590000)} price={29590000} originalPrice={34990000} discount={15} installment={{ monthly: 1590000, months: 24, zeroLabel: true }} priceTabs />,
    preorder: () => <ScenarioPrice fees={scenarioFees(29590000)} price={29590000} originalPrice={34990000} discount={15} status="CHỈ BÁN ONLINE" preorder="Giao từ 7 - 15 ngày" />,
    'after-promo': () => <ScenarioPrice fees={scenarioFees(29190000, 0, 300000)} price={29190000} originalPrice={34990000} discount={15} defaultOpen status="TẠM HẾT HÀNG" />,
    expected: () => <ScenarioPrice fees={scenarioFees(29190000, 0, 300000)} price={29190000} expected status="HÀNG SẮP VỀ, DỰ KIẾN T11/2024" />,
    tabs: () => <ScenarioPrice fees={scenarioFees(29590000)} price={29590000} originalPrice={34990000} discount={15} installment={{ monthly: 1590000, months: 24, zeroLabel: true }} priceTabs />,
    notes: () => <ScenarioPrice fees={scenarioFees(29590000)} price={29590000} originalPrice={34990000} discount={15} notes={SCENARIO_NOTES} defaultOpen />,
    hot: () => (
      <ScenarioPrice fees={scenarioFees(27590000)} price={27590000} originalPrice={34990000} discount={15} tone="hot">
        <ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: '00:33:11' }} quota={{ left: 100, total: 100 }} />
      </ScenarioPrice>
    ),
  },
  ScenarioCampaignBar: {
    'quota-countdown': () => <ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: '00:33:11' }} quota={{ left: 100, total: 100 }} />,
    'quota-date': () => <ScenarioCampaignBar label="Flash sale" end={{ type: 'date', value: '22:00 | 31/07' }} quota={{ left: 100, total: 100 }} />,
    countdown: () => <ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: '00:33:11' }} />,
    date: () => <ScenarioCampaignBar label="Ưu đãi online" end={{ type: 'date', value: '22:00 | 31/07' }} />,
    plain: () => <ScenarioCampaignBar label="Ưu đãi online" />,
    burnt: () => <ScenarioCampaignBar label="Flash sale" burnt />,
  },
  ScenarioPriceTabs: {
    both: () => <S.DocsScenarioTabsDemo mode="both" />,
    tip: () => <S.DocsScenarioTabsDemo mode="both" tip />,
    'regular-only': () => <S.DocsScenarioTabsDemo mode="regular-only" />,
    'clearance-only': () => <S.DocsScenarioTabsDemo mode="clearance-only" />,
  },
  ScenarioStatusNotice: {
    stop: () => <ScenarioStatusNotice kind="stop" />,
    none: () => <ScenarioStatusNotice kind="none" />,
    rumor: () => <ScenarioStatusNotice kind="rumor" />,
    new: () => <ScenarioStatusNotice kind="new" />,
  },
  ScenarioInstallmentPrice: { default: () => <S.DocsScenarioInstallmentDemo />, open: () => <S.DocsScenarioInstallmentDemo open /> },
  ScenarioRestock: { form: () => <S.DocsScenarioRestockDemo />, done: () => <S.DocsScenarioRestockDemo done /> },
  ScenarioRestockList: { default: () => <S.DocsScenarioRestockListDemo /> },
  ScenarioComboList: { default: () => <ScenarioComboList items={SCENARIO_COMBO} /> },
  ScenarioDeliveryInfo: {
    interactive: () => <S.DocsScenarioDeliveryDemo />,
    // QC 2026-11-11: chọn giao CHỈ còn 1 dòng (bỏ 2 thẻ `cards`). Bản menu (ScenarioShipRow cũ) đã gỡ 2026-11-05
    'shipping-line-standard': () => <S.DocsScenarioDeliveryDemo />,
    'shipping-line-fast': () => <S.DocsScenarioDeliveryDemo mode="fast" />,
    'shipping-line-open': () => <S.DocsScenarioDeliveryDemo open />,
  },
  ScenarioBuyBar: {
    full: () => <ScenarioBuyBar mode="full" total={29590000} />,
    buy: () => <ScenarioBuyBar mode="buy" total={29590000} />,
    notify: () => <ScenarioBuyBar mode="notify" total={29590000} expected />,
  },
};
