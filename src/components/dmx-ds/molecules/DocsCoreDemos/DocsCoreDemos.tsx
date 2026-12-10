'use client';

import { useState, type ReactNode } from 'react';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { PHONE_TGDD_CARDS } from '@/data/dmx-ds/coreflow/listing-phone-tgdd';
import { CoreBottomNav } from '@/components/dmx-ds/organisms/CoreBottomNav/CoreBottomNav';
import { CoreQuiz } from '@/components/dmx-ds/organisms/CoreQuiz/CoreQuiz';
import { PDPBuybox } from '@/components/dmx-ds/organisms/PDPBuybox/PDPBuybox';
import { AssistantLauncher } from '@/components/dmx-ds/molecules/AssistantLauncher/AssistantLauncher';
import { AssistantChatHeader } from '@/components/dmx-ds/molecules/AssistantChatHeader/AssistantChatHeader';
import { AssistantWelcome } from '@/components/dmx-ds/molecules/AssistantWelcome/AssistantWelcome';
import { AssistantMessage } from '@/components/dmx-ds/molecules/AssistantMessage/AssistantMessage';
import { AssistantComposer } from '@/components/dmx-ds/molecules/AssistantComposer/AssistantComposer';
import { BuyboxVariantPicker } from '@/components/dmx-ds/molecules/BuyboxVariantPicker/BuyboxVariantPicker';
import { BuyboxPrice, type BuyboxFeeRow } from '@/components/dmx-ds/molecules/BuyboxPrice/BuyboxPrice';
import { BuyboxPromoList } from '@/components/dmx-ds/molecules/BuyboxPromoList/BuyboxPromoList';
import { BuyboxVoucherRow } from '@/components/dmx-ds/molecules/BuyboxVoucherRow/BuyboxVoucherRow';
import { BuyboxGuarantee } from '@/components/dmx-ds/molecules/BuyboxGuarantee/BuyboxGuarantee';
import { BuyboxPaymentPromos } from '@/components/dmx-ds/molecules/BuyboxPaymentPromos/BuyboxPaymentPromos';
import { BuyboxServicePackages } from '@/components/dmx-ds/molecules/BuyboxServicePackages/BuyboxServicePackages';
import { BuyboxServiceSheet } from '@/components/dmx-ds/molecules/BuyboxServiceSheet/BuyboxServiceSheet';
import { PDP_DEMO_IPHONE, PDP_SVC_PKGS, PDP_SVC_PKGS_AC, svcDefault, type SvcPkg } from '@/data/dmx-ds/coreflow/pdp';
import { CORE_PRODUCTS, CORE_PROMO_PICKS, fmtPrice, hashIdx, type CoreNavId } from '@/data/dmx-ds/coreflow';
import { cardFeatures } from '@/data/dmx-ds/coreflow/card-features';
import { DocsAnatomy } from '@/components/dmx-ds/molecules/DocsAnatomy/DocsAnatomy';
import { IconHeartLine, IconShoppingCartLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { PLAYBOOK } from '@/data/dmx-ds/docs/playbook';
import { PROMO_DEMO } from '@/data/dmx-ds/coreflow/promo';
import { NUDGE_TEXT, WELCOME_CHIPS, reply } from '@/data/dmx-ds/coreflow/assistant';
import { QUIZ } from '@/data/dmx-ds/coreflow/evaluate';
import { SCENARIO_FAST_FEE } from '@/data/dmx-ds/coreflow/scenario';
import type { ScenarioShipMode } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { Popup } from '@/components/dmx-ds/molecules/Popup/Popup';
import { POLICY_BASE } from '@/data/dmx-ds/coreflow/policy';

/** Demo docs cho component Core Flow cần state cha (so sánh, mục đang chọn) — để bấm thử được trong preview. */

// 22:30 hôm nay — còn 1,5 giờ tới 0h → SP Flash Sale hiện tag đếm ngược (chỉ hiện khi ≤ 2 giờ)
// SP của trang PDP chốt (#/pdp/3041094002208) — tivi LG QNED 43 inch THẬT
const PDP_TV = CORE_PRODUCTS.find((p) => p.id === '3041094002208') ?? CORE_PRODUCTS[0];

/**
 * QC 2026-11-24 (user): mọi demo ProductCard (biến thể, hero, giải phẩu, Nên / Không nên) dùng SP TIVI cho dễ hiểu — trước trộn máy xay, nồi cơm, tivi.
 * products.json có 17 tivi THẬT nhưng không tivi nào thuộc Flash Sale → 2 tivi Toshiba (32 · 43 inch) bật cờ Flash Sale + giảm 20% / 15% [DỰNG, chỉ trong demo docs]
 */
const CARD_TV: typeof CORE_PRODUCTS = (() => {
  const tv = CORE_PRODUCTS.filter((p) => p.cate === 'tivi');
  const flashMock: Record<string, number> = { '3041094002226': 20, '3041094002224': 15 };
  const mocked = tv
    .filter((p) => flashMock[p.id])
    .map((p) => {
      const d = flashMock[p.id];
      return { ...p, flash: true, discount: d, originalPrice: p.price, price: Math.round((p.price * (100 - d)) / 100 / 10000) * 10000 };
    });
  return [...mocked, ...tv.filter((p) => !flashMock[p.id])];
})();

const DEMO_NOW = (() => {
  const d = new Date();
  d.setHours(22, 30, 0, 0);
  return d.getTime();
})();

/** 1 biến thể card / 1 mục docs — `kind` khớp id section ở `PATTERNS` */
export function DocsProductCardDemo({ kind }: { kind: 'grid-listing' | 'grid-listing-feats' | 'grid-home' | 'grid-tgdd-phone' | 'row' | 'mini' }) {
  const [compared, setCompared] = useState<string[]>([]);
  const toggle = (id: string) => setCompared((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const flash = CARD_TV.filter((p) => p.flash);
  if (kind === 'grid-listing')
    return (
      <div data-id="docs-demo-card-listing" className="grid w-full grid-cols-2 gap-xs md:grid-cols-4">
        {[flash[0], ...CARD_TV.filter((p) => !p.flash).slice(0, 3)].map((p) => (
          <ProductCard key={p.id} product={p} section="listing-grid" now={DEMO_NOW} compared={compared.includes(p.id)} onCompare={() => toggle(p.id)} />
        ))}
      </div>
    );
  if (kind === 'grid-listing-feats')
    return (
      <div data-id="docs-demo-card-listing-feats" className="grid w-full grid-cols-2 gap-xs md:grid-cols-4">
        {CARD_TV.filter((p) => p.cate === 'tivi' && cardFeatures(p).length === 3).slice(0, 4).map((p) => (
          <ProductCard key={p.id} product={p} section="listing-grid" showFeats now={DEMO_NOW} />
        ))}
      </div>
    );
  if (kind === 'grid-tgdd-phone')
    // QC 2026-11-29: điện thoại THẬT site TGDĐ — tên 1 dòng + hàng biến thể (dung lượng · chấm màu). Rê ảnh → dải ảnh gallery tự chạy
    return (
      <div data-id="docs-demo-card-tgdd-phone" className="grid w-full grid-cols-2 gap-xs md:grid-cols-4">
        {PHONE_TGDD_CARDS.map((c) => (
          <ProductCard key={c.product.id} product={c.product} section="listing-grid" now={DEMO_NOW} nameOneLine storages={c.storages} colors={c.colors} compared={compared.includes(c.product.id)} onCompare={() => toggle(c.product.id)} />
        ))}
      </div>
    );
  if (kind === 'grid-home')
    return (
      <div data-id="docs-demo-card-home" className="grid w-full grid-cols-2 gap-xs md:grid-cols-4">
        {CARD_TV.filter((p) => !p.flash).slice(6, 10).map((p) => (
          <ProductCard key={p.id} product={p} section="home-suggest" now={DEMO_NOW} noFlash showCompare={false} />
        ))}
      </div>
    );
  if (kind === 'row')
    // QC 2026-11-03: demo 5 thẻ desktop · mobile lộ 1,5 thẻ, cuộn ngang. Khối thật HomeRecentlyViewed GIỮ 4,5 thẻ desktop (user chốt 2026-11-03)
    return (
      <div
        data-id="docs-demo-card-row"
        className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%_-_8px)/1.5)] grid-flow-col gap-sm overflow-x-auto p-lg lg:auto-cols-[calc((100%_-_32px)/5)]"
      >
        {[flash[1] ?? flash[0], ...CARD_TV.slice(12, 16)].map((p) => (
          <div key={p.id} className="snap-start">
            <ProductCard product={p} variant="row" now={DEMO_NOW} onRemove={() => {}} />
          </div>
        ))}
      </div>
    );
  return (
    <div data-id="docs-demo-card-mini" className="w-full max-w-96 rounded-lg bg-bg-surface px-md">
      {CARD_TV.slice(-2).map((p) => (
        <ProductCard key={p.id} product={p} variant="mini" />
      ))}
    </div>
  );
}

// ── Playbook ProductCard (khung eBay, QC 2026-11-03) — chọn SP đủ phần tử theo cùng phép băm [Mock] của ProductCard
const hasChips = (id: string) => hashIdx('voucher' + id) % 10 !== 0 || hashIdx('gift' + id) % 3 === 0;
const has6h = (id: string) => hashIdx('6h' + id) % 10 >= 4;
const isGift = (id: string) => hashIdx('gift' + id) % 3 === 0;

/** Ảnh hero đầu trang ProductCard (kiểu eBay Playbook): 3 card lưới listing thật — 1 Flash Sale, 1 quà, 1 deal HOT */
export function DocsProductCardHero() {
  const flashP = CARD_TV.find((x) => x.flash && x.discount > 0) ?? CARD_TV[0];
  const giftP = CARD_TV.find((x) => !x.flash && isGift(x.id)) ?? CARD_TV[1];
  const hotP = CARD_TV.find((x) => !x.flash && !isGift(x.id) && x.discount > 20) ?? CARD_TV[2];
  return (
    <div data-id="docs-hero-product-card" className="flex justify-center gap-md">
      {[
        [flashP, 'Top 5 bán chạy'],
        [giftP, 'Sản phẩm vừa ra mắt'],
        [hotP, 'Top 5 bán chạy'],
      ].map(([p, edge], i) => (
        <div key={(p as (typeof CARD_TV)[number]).id} className={`w-36 flex-none sm:w-48 ${i === 2 ? 'hidden sm:block' : ''}`}>
          <ProductCard product={p as (typeof CARD_TV)[number]} section="listing-grid" edge={edge as string} now={DEMO_NOW} showCompare={false} />
        </div>
      ))}
    </div>
  );
}

/** Hình Giải phẫu: card lưới listing đủ 9 phần (giảm · so sánh đã chọn · chip · tag Flash Sale + Proof · 6h · đánh giá) */
export function DocsProductCardAnatomy() {
  const p =
    CARD_TV.find((x) => x.flash && x.discount > 0 && x.rating > 0 && x.sold > 0 && has6h(x.id) && hasChips(x.id)) ??
    CARD_TV.find((x) => x.flash) ??
    CARD_TV[0];
  return (
    <DocsAnatomy dataId="playbook-anatomy" markers={PLAYBOOK.ProductCard.anatomy}>
      <div className="w-60">
        <ProductCard product={p} section="listing-grid" edge="Top 5 bán chạy" now={DEMO_NOW} compared />
      </div>
    </DocsAnatomy>
  );
}

const isVoucher = (id: string) => hashIdx('voucher' + id) % 10 !== 0;
const noFlash = CARD_TV.filter((x) => !x.flash);
const pick = (f: (x: (typeof CARD_TV)[number]) => boolean, i = 0) => noFlash.filter(f)[i] ?? noFlash[i];

/** Card lưới trang chủ cố định bề ngang — hình minh hoạ Nên / Không nên */
function Tile({ p, edge, listing = false, narrow = false }: { p: (typeof CARD_TV)[number]; edge?: string; listing?: boolean; /** Cặp 2 card cạnh nhau: giữ 144 ở mọi cỡ để không bị cắt mép khung hình */ narrow?: boolean }) {
  return (
    <div className={`w-36 flex-none ${narrow ? '' : 'sm:w-44'}`}>
      <ProductCard product={p} section={listing ? 'listing-grid' : 'home-suggest'} edge={edge} now={DEMO_NOW} noFlash showCompare={listing} />
    </div>
  );
}

/** Lớp chip đè đáy ảnh — mock sai cho "Không nên" (chỉ docs). Neo theo khung ảnh vuông (aspect-square) nên đúng ở mọi bề ngang card */
function ChipOverlay({ reverse = false, bottom }: { reverse?: boolean; bottom: 'image' | 'above-sticker' }) {
  const chips = [
    ['/coreflow/card-chip-1010.svg', 43],
    ['/coreflow/card-chip-voucher.svg', 42],
    ['/coreflow/card-chip-gift.svg', 43],
  ] as const;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-6 aspect-square">
      <div className={`absolute left-0 flex ${bottom === 'image' ? 'bottom-0' : 'bottom-7.5'}`}>
        {(reverse ? [...chips].reverse() : chips).map(([src, w]) => (
          <img key={src} src={src} alt="" width={w} height={24} className="block h-6" />
        ))}
      </div>
    </div>
  );
}

/**
 * Hình minh hoạ 6 cặp Nên / Không nên của Playbook ProductCard (QC 2026-11-03: mọi cặp có hình 2 bên như eBay Best practices).
 * Mỗi hình 1 card (QC 2026-11-03 lần 2: "1 thẻ là được") — trừ cặp Giá thẳng hàng cần 2 card cạnh nhau để thấy giá lệch / thẳng.
 * "Nên" = card THẬT đúng rule. "Không nên" = card thật bị chỉnh sai có chủ đích bằng class đè / lớp phủ — CHỈ để minh hoạ, không có trong component.
 */
export function DocsProductCardPractice({ id }: { id: string }) {
  const short = [...noFlash].sort((a, b) => a.shortName.length - b.shortName.length);
  const chipCard = pick((x) => isVoucher(x.id) && !isGift(x.id));
  const stickerCard = pick((x) => !isVoucher(x.id) && !isGift(x.id));
  const giftCard = pick((x) => isGift(x.id));
  const hotCard = pick((x) => !isGift(x.id) && x.discount > 20);
  const featureCard = CARD_TV.find((x) => x.cate === 'tivi' && cardFeatures(x).length === 3) ?? CARD_TV[0];
  const row = 'flex items-start justify-center gap-sm';
  switch (id) {
    case 'align-do':
      return (
        <div className={`${row} items-stretch`}>
          <Tile p={short[0]} narrow />
          <Tile p={short[short.length - 1]} narrow />
        </div>
      );
    case 'align-dont':
      // Bỏ chỗ giữ 2 dòng tên + card cao theo nội dung → giá 2 card lệch nhau
      return (
        <div className={`${row} [&_[data-id=product-card-name]]:min-h-0`}>
          <Tile p={short[0]} narrow />
          <Tile p={short[short.length - 1]} narrow />
        </div>
      );
    case 'tags-do':
      return (
        <div className={row}>
          <Tile p={giftCard} edge="Top 5 bán chạy" />
        </div>
      );
    case 'tags-dont':
      // Mock tĩnh (chỉ docs): card nhồi 4 tag — 2 Promo + 2 Proof — xuống 2 hàng, đẩy giá lệch khỏi đường chung
      return (
        <div className={row}>
          <div className="flex w-36 flex-none flex-col overflow-hidden rounded-2xl bg-bg-surface ring-1 ring-border-light ring-inset sm:w-44">
            <img src={hotCard.image} alt="" className="block aspect-square w-full object-contain p-1.5" />
            <div className="flex flex-col gap-1.5 p-sm">
              <div className="line-clamp-2 min-h-10 text-sm">{hotCard.shortName}</div>
              <div className="flex flex-wrap gap-xs">
                {['card-badge-gift-value', 'card-badge-hot', 'card-badge-best', 'card-badge-new'].map((b) => (
                  <img key={b} src={`/coreflow/${b}.svg`} alt="" height={18} className="block h-4.5" />
                ))}
              </div>
              <span className="text-base leading-5 font-semibold">{fmtPrice(hotCard.price)}</span>
            </div>
          </div>
        </div>
      );
    case 'label-do':
      return (
        <div className={row}>
          <Tile p={chipCard} />
        </div>
      );
    case 'label-dont':
      return (
        <div className={row}>
          <div className="relative">
            <Tile p={stickerCard} />
            <ChipOverlay bottom="above-sticker" />
          </div>
        </div>
      );
    case 'price-do':
      return (
        <div className={row}>
          <Tile p={hotCard} />
        </div>
      );
    case 'price-dont':
      return (
        <div className={`${row} [&_[data-id=product-card-price]]:text-price`}>
          <Tile p={hotCard} />
        </div>
      );
    case 'action-do':
      // Ô so sánh đã chọn — hành động phụ duy nhất, không che ảnh
      return (
        <div className={row}>
          <div className="w-36 flex-none sm:w-44">
            <ProductCard product={chipCard} section="listing-grid" now={DEMO_NOW} noFlash compared />
          </div>
        </div>
      );
    case 'action-dont':
      return (
        <div className={row}>
          <div className="relative">
            <Tile p={chipCard} listing />
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-6 flex aspect-square flex-col justify-between p-sm">
              <div className="flex justify-end gap-xs">
                <span className="flex size-8 items-center justify-center rounded-full bg-bg-surface shadow-card">
                  <IconHeartLine className="size-4" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-full bg-bg-surface shadow-card">
                  <IconShoppingCartLine className="size-4" />
                </span>
              </div>
              <span className="flex h-8 items-center justify-center rounded-md bg-action text-xs font-semibold text-text-inverse">Mua ngay</span>
            </div>
          </div>
        </div>
      );
    case 'wrap-do':
      return (
        <div className={row}>
          <div className="w-40">
            <ProductCard product={giftCard} section="listing-grid" edge="Top 5 bán chạy" now={DEMO_NOW} forceSix showCompare={false} />
          </div>
        </div>
      );
    case 'wrap-dont':
      // Cho hàng tag + hàng giao 6h xuống dòng → card cao lệch, vỡ nhịp lưới
      return (
        <div className={`${row} [&_[data-id$=-card-tags]]:h-auto [&_[data-id$=-card-tags]]:flex-wrap [&_div:has(>[data-id=product-card-meta])]:h-auto [&_div:has(>[data-id=product-card-meta])]:flex-wrap`}>
          <div className="w-40">
            <ProductCard product={giftCard} section="listing-grid" edge="Top 5 bán chạy" now={DEMO_NOW} forceSix showCompare={false} />
          </div>
        </div>
      );
    case 'features-do':
    case 'features-dont':
      return (
        <div className="flex flex-col items-center gap-sm">
          <span className="text-xs font-medium text-cf-ink-2">Công tắc: {id === 'features-do' ? 'Bật' : 'Tắt'}</span>
          <div className="w-44">
            <ProductCard product={featureCard} section="listing-grid" showFeats now={DEMO_NOW} showCompare={false} />
          </div>
        </div>
      );
    default:
      return null;
  }
}

export function DocsBottomNavDemo() {
  const [cur, setCur] = useState<CoreNavId>('home');
  return (
    <div className="w-full max-w-96">
      <CoreBottomNav current={cur} onSelect={setCur} notiCount={3} position="static" />
    </div>
  );
}

// 3 cỡ tivi THẬT cùng hãng làm phiên bản (prototype lấy từ variants của 1 SP — dữ liệu mẫu chưa có trục này)
const DEMO_TVS = CORE_PRODUCTS.filter((p, i, a) => p.cate === 'tivi' && p.specs.size && a.findIndex((x) => x.cate === 'tivi' && x.specs.size === p.specs.size) === i)
  .sort((a, b) => parseInt(a.specs.size ?? '') - parseInt(b.specs.size ?? ''))
  .slice(-3);
const DEMO_VARIANTS = DEMO_TVS.map((p, i) => ({ label: p.specs.size ?? '', price: p.price, originalPrice: p.originalPrice, inStock: i !== 2 }));

export function DocsBuyboxDemo({ loggedIn = false }: { loggedIn?: boolean }) {
  const host = DEMO_TVS[0];
  return (
    <div className="w-full">
      <PDPBuybox
        product={host}
        variantLabel="Kích thước"
        variants={DEMO_VARIANTS}
        loggedIn={loggedIn}
        wallet={loggedIn ? { count: 2, discount: 300000 } : undefined}
      />
    </div>
  );
}

export function DocsQuizDemo({ step = -1 }: { step?: number }) {
  const [shown, setShown] = useState(true);
  // Biến thể tĩnh "Kết quả": chọn lựa chọn đầu mỗi câu → quizResult ra 3 tivi THẬT
  const answers = step > 0 ? QUIZ.slice(0, step).map((q) => q.opts[0]) : [];
  return (
    <div className="w-full">
      {shown ? (
        <CoreQuiz onClose={() => setShown(false)} defaultStep={step} defaultAnswers={answers} />
      ) : (
        <button type="button" onClick={() => setShown(true)} className="cursor-pointer text-sm text-link hover:underline">
          Hiện lại khối tư vấn nhanh
        </button>
      )}
    </div>
  );
}

export function DocsAssistantLauncherDemo({ withNudge }: { withNudge: boolean }) {
  const [nudge, setNudge] = useState<string | null>(withNudge ? NUDGE_TEXT.default : null);
  const [opened, setOpened] = useState(0);
  return (
    <div className="relative h-full min-h-40 w-full">
      {opened > 0 && <p className="p-lg text-sm text-text-secondary">Đã bấm mở khung chat {opened} lần</p>}
      <AssistantLauncher nudge={nudge} position="contained" onOpen={() => setOpened((n) => n + 1)} onDismissNudge={() => setNudge(null)} />
    </div>
  );
}

export function DocsAssistantChatHeaderDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl">
      <AssistantChatHeader />
    </div>
  );
}

export function DocsAssistantWelcomeDemo() {
  const [picked, setPicked] = useState('');
  return (
    <div className="w-full rounded-2xl bg-bg-page px-lg pb-lg">
      <AssistantWelcome chips={WELCOME_CHIPS} onPick={setPicked} />
      {picked && <p className="mt-md text-sm text-text-secondary">Gửi: {picked}</p>}
    </div>
  );
}

export function DocsAssistantMessageDemo({ kind }: { kind: 'user' | 'pending' | 'reply' }) {
  return (
    <div className="flex w-full flex-col rounded-2xl bg-bg-page p-lg">
      {kind === 'user' && <AssistantMessage role="user" text={WELCOME_CHIPS[0]} />}
      {kind === 'pending' && <AssistantMessage role="ai" pending />}
      {kind === 'reply' && <AssistantMessage role="ai" reply={reply(WELCOME_CHIPS[0])} />}
    </div>
  );
}

export function DocsAssistantComposerDemo({ kind = 'empty' }: { kind?: 'empty' | 'typing' | 'busy' }) {
  const [value, setValue] = useState(kind === 'empty' ? '' : 'Tivi 55 inch xem bóng đá dưới 15 triệu');
  const [sent, setSent] = useState('');
  return (
    <div className="w-full rounded-2xl bg-bg-page">
      {sent && <p className="px-lg pt-md text-sm text-text-secondary">Đã gửi: {sent}</p>}
      <AssistantComposer
        value={value}
        busy={kind === 'busy'}
        onChange={setValue}
        onSend={(v) => {
          if (!v.trim()) return;
          setSent(v.trim());
          setValue('');
        }}
      />
    </div>
  );
}

/** Khung trắng như khối giá buybox — molecule buybox nằm trong đó ở trang thật */
function BuyboxSurface({ children }: { children: ReactNode }) {
  return <div className="flex w-full flex-col gap-sm rounded-cf-section bg-bg-surface p-lg">{children}</div>;
}

export function DocsBuyboxVariantDemo({ colors = false }: { colors?: boolean }) {
  const [vi, setVi] = useState(0);
  const [ci, setCi] = useState(0);
  return (
    <div className="w-full">
      {colors ? (
        // THẬT staging — iPhone 17 Pro Max (#/pdp/0131491004723)
        <BuyboxVariantPicker label={PDP_DEMO_IPHONE.label} variants={PDP_DEMO_IPHONE.variants} value={vi} onChange={setVi} colors={PDP_DEMO_IPHONE.colors} color={ci} onColorChange={setCi} />
      ) : (
        <BuyboxVariantPicker label="Kích thước" variants={DEMO_VARIANTS} value={vi} onChange={setVi} />
      )}
    </div>
  );
}

export function DocsBuyboxPriceDemo({ kind }: { kind: 'default' | 'hot' | 'voucher' | 'voucher-only' | 'detail' | 'why' }) {
  // DỰNG — bảng phí mẫu theo công thức PDPBuybox (giá tivi THẬT + phí giao 0 + lắp miễn phí − KM 200.000đ)
  const v = DEMO_VARIANTS[0];
  const disc = kind === 'hot' ? 28 : v.originalPrice > v.price ? Math.round((1 - v.price / v.originalPrice) * 100) : 0;
  const walletOff = kind === 'voucher' || kind === 'voucher-only' ? 300000 : 0;
  // QC 2026-11-05: nhóm chọn 1 mặc định chọn Giảm 200.000đ → "Đã áp dụng khuyến mãi"; biến thể voucher-only = khách chọn quà (không trừ tiền) + có phiếu
  const promoOff = kind === 'voucher-only' ? 0 : 200000;
  const fees: BuyboxFeeRow[] = [
    { id: 'goods', label: 'Giá sản phẩm', value: v.price, why: 'Giá bán cuối của máy, đã trừ khuyến mãi đang chạy.' },
    { id: 'ship', label: 'Phí giao', value: 0, free: true, strike: 50000, why: 'Nội thành 0đ, ngoại thành 50.000đ, tỉnh 150.000đ.' },
    { id: 'install', label: 'Phí lắp cơ bản', value: 0, free: true, strike: 200000, why: 'Gói bạn đang chọn đã gồm công lắp cơ bản.' },
    ...(promoOff ? [{ id: 'promo-pick', label: 'Khuyến mãi · Giảm 200.000đ', value: -200000, minus: true, why: 'Ưu đãi bạn chọn trong nhóm "Chọn 1 trong 3".' }] : []),
    ...(walletOff ? [{ id: 'wallet', label: 'Phiếu mua hàng (2)', value: -walletOff, minus: true, why: 'Phiếu trong ví tự áp khi đủ điều kiện.' }] : []),
  ];
  return (
    <BuyboxSurface>
      <BuyboxPrice
        total={v.price - promoOff - walletOff}
        originalPrice={kind === 'hot' ? Math.round((v.price - 200000) / 0.72 / 100000) * 100000 : v.originalPrice}
        discount={disc}
        fees={fees}
        vouchers={walletOff ? 2 : 0}
        promo={promoOff > 0}
        defaultOpen={kind === 'detail' || kind === 'why'}
        defaultWhy={kind === 'why' ? 'ship' : undefined}
        now={DEMO_NOW}
        eta={false} /* QC UI 2026-11-17 #2: dòng giao hàng nằm DƯỚI khối Khuyến mãi (PDPBuybox), không thuộc khối giá · #3: giá đỏ chỉ trong kịch bản bán hàng (PDPScenario) */
      />
    </BuyboxSurface>
  );
}

/** Case rule khung Khuyến mãi (QC 2026-11-02) — dữ liệu DỰNG `PROMO_DEMO` */
export type PromoListDemoKind = 'default' | 'gift' | 'overflow' | 'nopick' | 'priority' | 'single' | 'open' | 'seen';
const PROMO_DEMO_BASE = 34000000; // giá tivi demo trước khoản giảm của nhóm chọn 1 → dải ghi "Giá 33.800.000đ" khi chọn giảm tiền

export function DocsBuyboxPromoListDemo({ kind = 'default' }: { kind?: PromoListDemoKind }) {
  const [pick, setPick] = useState(kind === 'gift' ? 1 : 0);
  const noPick = kind === 'nopick' || kind === 'priority';
  const programs = kind === 'overflow' ? PROMO_DEMO.overflow : kind === 'nopick' ? PROMO_DEMO.noPick : kind === 'priority' ? PROMO_DEMO.priority : kind === 'single' ? [] : PROMO_DEMO.base;
  return (
    <BuyboxSurface>
      <BuyboxPromoList
        pick={pick}
        onPick={setPick}
        total={PROMO_DEMO_BASE - CORE_PROMO_PICKS[pick].off}
        picks={noPick ? [] : CORE_PROMO_PICKS}
        programs={programs}
        defaultOpen={kind === 'open'}
        defaultSeen={kind !== 'default' && kind !== 'gift'}
      />
    </BuyboxSurface>
  );
}

export function DocsBuyboxVoucherDemo() {
  return (
    <BuyboxSurface>
      <BuyboxVoucherRow loggedIn={false} />
    </BuyboxSurface>
  );
}

/** Dải cam kết (QC 2026-11-05): `base` = SP chưa có cam kết → 7 quyền lợi chung. `pt-16` chừa chỗ tooltip nổi phía trên dải */
export function DocsBuyboxGuaranteeDemo({ base = false }: { base?: boolean }) {
  return (
    <BuyboxSurface>
      <div className="pt-16">
        <BuyboxGuarantee items={base ? [] : PDP_TV.commitments} />
      </div>
    </BuyboxSurface>
  );
}

export function DocsBuyboxPaymentDemo() {
  return (
    <div className="w-full">
      <BuyboxSurface>
        <BuyboxPaymentPromos product={PDP_TV} />
      </BuyboxSurface>
    </div>
  );
}

function useSvc(picked: string, pkgs: SvcPkg[] = PDP_SVC_PKGS) {
  const [pkgId, setPkgId] = useState(picked);
  const pkgOf = (id: string) => pkgs.find((k) => k.id === id) ?? pkgs[0];
  const [items, setItems] = useState<string[]>(svcDefault(pkgOf(picked)));
  const pick = (id: string) => {
    setPkgId(id);
    setItems(svcDefault(pkgOf(id)));
  };
  const toggle = (id: string) => setItems((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  return { pkgId, pkg: pkgOf(pkgId), items, pick, toggle };
}

/** `ac` = bộ gói máy lạnh (Chỉ giao · Lắp đặt trọn bộ · An tâm — Figma ServiceBundle, QC 2026-11-24) */
export function DocsBuyboxServicesDemo({ picked = 'standard', ac = false }: { picked?: string; ac?: boolean }) {
  const pkgs = ac ? PDP_SVC_PKGS_AC : PDP_SVC_PKGS;
  const svc = useSvc(picked, pkgs);
  const [sheet, setSheet] = useState(false);
  return (
    <BuyboxSurface>
      <BuyboxServicePackages pkgs={pkgs} value={svc.pkgId} onChange={svc.pick} items={svc.items} onToggleItem={svc.toggle} onOpenSheet={() => setSheet(true)} />
      {sheet && <BuyboxServiceSheet pkg={svc.pkg} items={svc.items} onToggleItem={svc.toggle} onClose={() => setSheet(false)} />}
    </BuyboxSurface>
  );
}

/** Popup tuỳ chỉnh gói An tâm — dựng `contained` trong khung Xem thử, chọn sẵn thêm dịch vụ vệ sinh */
export function DocsBuyboxServiceSheetDemo() {
  const svc = useSvc('care');
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full">
      {open ? (
        <BuyboxServiceSheet pkg={svc.pkg} items={svc.items} onToggleItem={svc.toggle} onClose={() => setOpen(false)} position="contained" />
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="m-lg cursor-pointer text-sm text-link hover:underline">
          Mở lại popup tuỳ chỉnh gói
        </button>
      )}
    </div>
  );
}

/** Nội dung mẫu sheet / popup — 7 quyền lợi + mô tả (DỰNG, cùng dải cam kết PDP) — đủ dài để thân cuộn */
const SheetPolicyList = () => (
  <ul data-id="docs-sheet-demo-list" className="flex flex-col gap-md">
    {POLICY_BASE.map((b) => (
      <li key={b.id} className="flex flex-col gap-0.5">
        <span className="text-sm font-semibold text-link">{b.title}</span>
        <span className="text-xs text-text-secondary">{b.tip}</span>
      </li>
    ))}
  </ul>
);

/**
 * BottomSheet · Popup (QC 2026-11-05) — dựng `contained` trong khung Xem thử (khung 1 màn hình). Đóng xong hiện nút "Mở lại".
 * `sheet` bottom sheet mobile · `responsive` desktopPopup · `plain` không thanh nắm, không đáy · `confirm` popup 2 nút · `content` popup thân cuộn
 */
export function DocsSheetDemo({ kind }: { kind: 'sheet' | 'responsive' | 'plain' | 'confirm' | 'content' }) {
  const [open, setOpen] = useState(true);
  const close = () => setOpen(false);
  if (!open)
    return (
      <div className="p-lg">
        <Button dataId="docs-sheet-demo-reopen" variant="outline" size="md" shape="scaled" onClick={() => setOpen(true)}>
          Mở lại
        </Button>
      </div>
    );
  const ok = (
    <Button dataId="docs-sheet-demo-ok" size="lg" shape="scaled" onClick={close}>
      Đã hiểu
    </Button>
  );
  if (kind === 'confirm')
    return (
      <Popup
        title="Xoá sản phẩm khỏi giỏ?"
        description="Quà tặng và ưu đãi đi kèm sản phẩm cũng bị bỏ."
        onClose={close}
        position="contained"
        footer={
          <>
            <Button dataId="docs-sheet-demo-cancel" variant="outline" size="lg" shape="scaled" onClick={close}>
              Huỷ
            </Button>
            <Button dataId="docs-sheet-demo-delete" size="lg" shape="scaled" onClick={close}>
              Xoá
            </Button>
          </>
        }
      />
    );
  if (kind === 'content')
    return (
      <Popup title="Quyền lợi khi mua tại Điện máy XANH" onClose={close} position="contained" footer={ok}>
        <SheetPolicyList />
      </Popup>
    );
  return (
    <BottomSheet
      title="Quyền lợi khi mua tại Điện máy XANH"
      description={kind === 'plain' ? undefined : 'Áp dụng cho đơn hàng mua online và tại siêu thị.'}
      onClose={close}
      position="contained"
      handle={kind !== 'plain'}
      desktopPopup={kind === 'responsive'}
      footer={kind === 'plain' ? undefined : ok}
    >
      <SheetPolicyList />
    </BottomSheet>
  );
}
