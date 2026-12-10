'use client';

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { IconBell01Solid, IconCheckLine, IconChevronRightLineMedium, IconPlusLine, IconStar01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { DeliveryBadge } from '@/components/dmx-ds/atoms/DeliveryBadge/DeliveryBadge';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { WireBox } from '@/components/dmx-ds/atoms/WireBox/WireBox';
import { PromoKindIcon, type PromoKind } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';
import { dealPrice } from '@/data/dmx-ds/coreflow/deal';
import { fmtPrice, fmtSold, hashIdx, type CoreProduct } from '@/data/dmx-ds/coreflow';
import { cardFeatures } from '@/data/dmx-ds/coreflow/card-features';

type Variant = 'grid' | 'row' | 'mini';
type BadgeKind = 'best' | 'hot' | 'new' | 'gift';

interface ProductCardProps {
  product: CoreProduct;
  /** grid = ô lưới (listing, trang chủ, khám phá) · row = ngang 80px "Sản phẩm đã xem" · mini = dòng gọn trong sheet / overlay Trợ lý */
  variant?: Variant;
  /** Khối chứa card — tiền tố `data-id` badge (`${section}-card-badge-hot`…). `listing-grid` / `explore-featured` bật hàng giao 6h */
  section?: string;
  /** Nhãn xếp hạng catalog ("Top 5 khuyến mãi HOT", "Sản phẩm vừa ra mắt"…) — quyết định tag Proof / Deal HOT. Bỏ trống = [Mock] băm theo id */
  edge?: string;
  /** Bật lối so sánh (chỉ grid). Lưới trang ngành (`section` = `listing-grid`) → nút chữ "+ So sánh" cuối thẻ, ẨN checkbox góc ảnh
   *  (QC 2026-11-10 / 11-16 #16); nơi khác → checkbox góc trên-phải hiện khi rê */
  showCompare?: boolean;
  compared?: boolean;
  onCompare?: () => void;
  /** Bấm card / tên → mở PDP */
  onOpen?: () => void;
  /** Chỉ row: nút X bỏ SP khỏi "Sản phẩm đã xem" */
  onRemove?: () => void;
  /** Trang chủ đã có khối Flash Sale riêng → không gắn tag Flash Sale (QC 2026-10-22) */
  noFlash?: boolean;
  /** Trang chủ: 100% card có badge 6h (QC 2026-10-21) */
  forceSix?: boolean;
  /** Mốc giờ cố định (ms) — demo / test trạng thái Flash Sale. Bỏ trống = đồng hồ thật, tick mỗi giây khi SP thuộc Flash Sale */
  now?: number;
  /** Chỉ row: tag thêm ở hàng tag dưới tên — vd tag "Quà 400k" của SKU trong combo PDP (PDPScenario, QC 2026-11-03) */
  tags?: ReactNode;
  /** Listing grid: khối "Tính năng nổi bật" (3 thông số THẬT) NGOÀI card, trượt ra dưới mép card — nền primary-50, rê thuật ngữ hiện giải thích (QC 2026-11-04 / 11-10) */
  showFeats?: boolean;
  /**
   * Ưu đãi đang áp (`dealOf(p, scope, loggedIn)` — `@/data/dmx-ds/coreflow/deal`). QC 2026-11-12: giá cuối CHỈ trừ voucher → icon cạnh giá chỉ còn Voucher, không tooltip:
   * `voucher` / `bundle` = giá trừ phiếu (`dealPrice(p, 'voucher')`) + icon Voucher 18px · `promotion` / bỏ trống = giá bán, không icon.
   * Giữ kiểu `PromoKind` để nơi gọi cũ không phải đổi
   */
  deal?: PromoKind;
  /** Trừ phiếu vào giá card — chế độ demo "PMH theo mức giỏ" của prototype (`app.vLevel` ≠ off). Mặc định TẮT như prototype:
   *  giá card = giá bán, chỉ hiện icon Voucher (đối chiếu song song 2026-11-17) */
  dealApplied?: boolean;
  /** Chỉ grid · QC 2026-11-29 (TGDĐ điện thoại): hàng chip dung lượng dưới tên (`on` = bản đang xem). Nhãn RAM/ROM dài → tối đa 2 chip, còn lại 3 — luôn giữ bản đang xem */
  storages?: { label: string; on?: boolean }[];
  /** Chỉ grid · QC 2026-11-29 (TGDĐ điện thoại): chấm màu THẬT (tối đa 5 + "+n") dưới hàng dung lượng */
  colors?: { name: string; hex: string; on?: boolean }[];
  /** Chỉ grid · QC 2026-11-29 (TGDĐ điện thoại): tên 1 dòng (chỉ tên máy — dung lượng + màu xuống hàng biến thể). Mặc định 2 dòng */
  nameOneLine?: boolean;
}

const BADGE: Record<BadgeKind, { src: string; alt: string; w: number }> = {
  new: { src: '/coreflow/card-badge-new.svg', alt: '#Sản phẩm mới', w: 83 },
  best: { src: '/coreflow/card-badge-best.svg', alt: '#Top 5 bán chạy', w: 89 },
  hot: { src: '/coreflow/card-badge-hot.svg', alt: '#Top 5 deal HOT', w: 90 },
  gift: { src: '/coreflow/card-badge-gift-value.svg', alt: 'Quà 500k', w: 73 },
};
const CHIP = {
  sale: { id: 'product-card-chip-1010', src: '/coreflow/card-chip-1010.svg', alt: 'Sale 10.10', w: 43 },
  voucher: { id: 'product-card-chip-voucher', src: '/coreflow/card-chip-voucher.svg', alt: 'Có voucher', w: 42 },
  gift: { id: 'product-card-chip-gift', src: '/coreflow/card-chip-gift.svg', alt: 'Có quà tặng', w: 43 },
  // QC 2026-11-06: chip Trả chậm 0% cuối hàng (SVG PO gửi) — 1 trạng thái
  bnpl: { id: 'product-card-chip-bnpl', src: '/coreflow/card-chip-bnpl.svg', alt: 'Trả chậm 0%', w: 43 },
};
/** QC 2026-11-11: chip co theo bề rộng ảnh với CÙNG tỉ lệ cho mọi SP — tính như hàng đủ 4 chip (171px gốc); ảnh ≥ 171px giữ cỡ gốc 24px */
const CHIP_FULL = CHIP.sale.w + CHIP.voucher.w + CHIP.gift.w + CHIP.bnpl.w;
/** Băm trộn (murmur3 finalizer) — id SP cùng tiền tố nên hashIdx % 10 dồn cục, trộn lại mới rải đều (prototype hasBnpl) */
const mix = (n: number) => {
  n = Math.imul(n ^ (n >>> 16), 2246822507);
  n = Math.imul(n ^ (n >>> 13), 3266489909);
  return (n ^ (n >>> 16)) >>> 0;
};
/**
 * Tag dưới tên PDP (`pdp-title-tags`, prototype QC 2026-11-03 — cùng RULE B của ô SP: tối đa 1 Promo + 1 Proof, cùng ảnh badge card, KHÔNG có Flash).
 * Cao 20px (QC 2026-11-05: 18 → 20, rộng phóng theo tỉ lệ ảnh badge 18px). Trạng thái quà / proof [Mock] băm theo id như `cardState`.
 */
export function productTitleTags(p: CoreProduct, edge?: string | null) {
  const e = edge ?? '';
  const ed = !e ? null : /khuyến mãi/i.test(e) ? 'hot' : /ra mắt/i.test(e) ? 'new' : 'best';
  const gift = hashIdx('gift' + p.id) % 3 === 0;
  const hot = p.discount > 20 || ed === 'hot';
  const proof = ed === 'best' || ed === 'new' ? ed : (['best', 'new', null] as const)[hashIdx('proof' + p.id) % 3];
  return [gift ? 'gift' : hot ? 'hot' : null, proof]
    .filter((k): k is BadgeKind => !!k)
    .map((k) => ({ kind: k, src: BADGE[k].src, alt: BADGE[k].alt, w: Math.round((BADGE[k].w * 20) / 18) }));
}

// Vật thể chiếm 0,648 cạnh khung như mẫu PO duyệt (QC 2026-10-22: ảnh từ 2 nguồn to nhỏ lệch nhau)
const FIT = 0.648;

const pad = (n: number) => String(n).padStart(2, '0');

/** Trạng thái tag / chip / badge của 1 SP — logic chép từ DMXProductCard.renderVals (nhánh không có app.osp) */
function cardState(p: CoreProduct, edge: string | undefined, now: number, noFlash: boolean, forceSix: boolean) {
  const e = edge ?? '';
  const ed = !e ? null : /khuyến mãi/i.test(e) ? 'hot' : /ra mắt/i.test(e) ? 'new' : 'best';
  const gift = hashIdx('gift' + p.id) % 3 === 0;
  const hot = p.discount > 20 || ed === 'hot';
  const proof = ed === 'best' || ed === 'new' ? ed : (['best', 'new', null] as const)[hashIdx('proof' + p.id) % 3];
  // Đếm ngược tới 0h ("Ưu đãi HOT mỗi ngày reset lúc 0h") — RULE B (QC 2026-10-23): Promo = Flash (còn ≤ 2 giờ) › Quà › Deal HOT · Proof = Bán chạy › Mới
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const left = Math.max(0, end.getTime() - now);
  const flashOn = p.flash && !noFlash;
  const promo = flashOn && left <= 2 * 3600000 ? 'flash' : gift ? 'gift' : hot ? 'hot' : null;
  const badges = [promo, proof].filter((k): k is BadgeKind => !!k && k !== 'flash');
  // Lớp đáy ảnh: CHỈ 1 trong 2 — sticker chiến dịch (SP không voucher, không quà) hoặc hàng chip 10.10 › Voucher › Quà [Mock 90% có voucher]
  const voucher = hashIdx('voucher' + p.id) % 10 !== 0;
  const sticker = !voucher && !gift;
  // [Mock] ~70% SP có trả chậm 0% (prototype hasBnpl)
  const bnpl = mix(hashIdx('bnpl' + p.id)) % 10 < 7;
  const chips = [CHIP.sale, voucher ? CHIP.voucher : null, gift ? CHIP.gift : null, bnpl ? CHIP.bnpl : null].filter((c) => !!c);
  return {
    flashOn,
    isFlash: promo === 'flash',
    flashCd: `${pad(Math.floor(left / 3600000))}:${pad(Math.floor(left / 60000) % 60)}:${pad(Math.floor(left / 1000) % 60)}`,
    badges,
    sticker,
    chips,
    // [Mock] ~40% SP không có badge 6h, cố định theo id
    has6h: forceSix || hashIdx('6h' + p.id) % 10 >= 4,
  };
}

/** Nhãn "Giảm x%" góc trên-trái ảnh. Chữ 10px theo prototype — cùng nhãn "Giảm" PO duyệt ngoại lệ sàn 12px (text-2xs) */
function DiscountLabel({ pct, small = false }: { pct: number; small?: boolean }) {
  return (
    <span
      data-id="product-card-discount"
      className={`absolute top-0 left-0 z-3 flex h-5.5 items-center rounded-br-md bg-cf-discount-bg px-2 font-medium whitespace-nowrap text-cf-discount ${small ? 'origin-top-left scale-80' : ''}`}
    >
      <span className="text-2xs">Giảm</span>
      <span className="pl-0.5 text-xs">{pct}%</span>
    </span>
  );
}

function FlashTag({ cd }: { cd: string }) {
  return (
    <span
      data-id="product-card-flash"
      aria-label={`Flash Sale còn ${cd}`}
      className="inline-flex h-4.5 flex-none items-center gap-0.5 rounded-sm bg-cf-flash pr-1 pl-0.5 text-xs font-semibold whitespace-nowrap text-text-inverse tabular-nums"
    >
      <IconBell01Solid className="size-3.5" />
      {cd}
    </span>
  );
}

/**
 * Product card Core Flow — viết lại TSX từ `dmx/DMXProductCard.dc.html` (DMX-AI-UI, 2026-10-27).
 * grid = Figma New Core 2026 › Inspiration bản B + C (PO chọn 14/10/2026): nhãn Giảm · hàng chip chiến dịch / sticker · tên 2 dòng ·
 * 1 hàng tag (tối đa 1 Promo + 1 Proof, RULE B QC 2026-10-23) · giá đen (QC 2026-10-22) · ★ đánh giá · đã bán, hoặc hàng giao 6h ở listing.
 * Lưới trang ngành: nút chữ "+ So sánh" cuối thẻ thay checkbox góc ảnh (QC 2026-11-10 / 11-16 #16) · `showFeats` → khối "Tính năng nổi bật" ngoài card (QC 2026-11-04).
 * Icon cạnh giá chỉ còn Voucher (QC 2026-11-12). Trạng thái quà / voucher / proof / 6h là [Mock] băm theo id SP như prototype. Lớp AI xem nhanh = `ProductCardAiPeek` (MỚI, current-staging). CHƯA port: video card tivi.
 * QC 2026-11-29 (soát listing 2 site): chip Trả chậm 0% · chip co cùng tỉ lệ (QC 11-11) · dải ảnh tự chạy khi rê (QC 11-06) · TGDĐ điện thoại: `nameOneLine` + `storages` / `colors` (hàng biến thể).
 */
export function ProductCard({
  product: p,
  variant = 'grid',
  section = 'listing-grid',
  edge,
  showCompare = true,
  compared = false,
  onCompare,
  onOpen,
  onRemove,
  noFlash = false,
  forceSix = false,
  now: fixedNow,
  tags,
  showFeats = false,
  deal,
  dealApplied = false,
  storages = [],
  colors = [],
  nameOneLine = false,
}: ProductCardProps) {
  const [tick, setTick] = useState(() => fixedNow ?? Date.now());
  const now = fixedNow ?? tick;
  const s = cardState(p, edge, now, noFlash, forceSix);

  // Đồng hồ chỉ chạy khi SP thuộc Flash Sale — để tag hiện đúng lúc còn 2 giờ
  useEffect(() => {
    if (fixedNow !== undefined || !s.flashOn) return;
    const t = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(t);
  }, [fixedNow, s.flashOn]);

  const name = p.shortName || p.name;
  // QC 2026-11-06: rê ô SP (desktop) → dải ảnh gallery THẬT tự chạy 1,2s / ảnh (tối đa 5) + chấm vị trí; rời chuột trả ảnh chính
  const shots = variant === 'grid' && p.gallery?.length > 1 ? p.gallery.slice(0, 5) : [];
  const [shot, setShot] = useState<number | null>(null);
  const shotT = useRef<ReturnType<typeof setInterval> | null>(null);
  const shotStart = () => {
    if (shots.length < 2 || shotT.current) return;
    setShot(0);
    shotT.current = setInterval(() => setShot((i) => ((i ?? 0) + 1) % shots.length), 1200);
  };
  const shotStop = () => {
    if (shotT.current) clearInterval(shotT.current);
    shotT.current = null;
    setShot(null);
  };
  useEffect(() => () => { if (shotT.current) clearInterval(shotT.current); }, []);
  const hasTags = s.isFlash || s.badges.length > 0;

  if (variant === 'mini') {
    return (
      <div data-id="product-card-mini" onClick={onOpen} className="flex min-h-16 cursor-pointer items-center gap-md py-sm hover:bg-bg-subtle">
        <div className="size-14 flex-none overflow-hidden rounded-xl bg-bg-surface ring-1 ring-border-light ring-inset">
          <img src={p.image} alt={p.name} loading="lazy" className="size-full object-contain" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="line-clamp-2 text-sm">{name}</div>
          <div className="mt-0.5 flex items-baseline gap-sm">
            {/* Giảm > 20% → giá đỏ (cùng rule buybox PDP, QC 2026-10-16) */}
            <span className={`text-base font-semibold ${p.discount > 20 ? 'text-price' : 'text-text-primary'}`}>{fmtPrice(p.price)}</span>
            {p.discount > 0 && <span className="text-xs font-medium text-error">-{p.discount}%</span>}
          </div>
        </div>
        <IconChevronRightLineMedium className="size-5 flex-none text-text-secondary" />
      </div>
    );
  }

  if (variant === 'row') {
    return (
      <div
        data-id="product-card-row"
        onClick={onOpen}
        className="relative flex h-full min-h-20 min-w-0 cursor-pointer items-stretch gap-2.5 overflow-hidden rounded-xl bg-bg-surface py-sm pr-sm transition-shadow duration-150 ease-zen hover:shadow-popover"
      >
        <div data-id="product-card-media" className="relative -my-sm min-h-20 w-20 flex-none overflow-hidden bg-bg-surface">
          {/* SP chưa có ảnh (vd SKU con combo DỰNG) → khung WireBox, KHÔNG bịa ảnh */}
          {p.image ? <img src={p.image} alt={p.name} loading="lazy" className="block size-full object-contain p-1" /> : <WireBox className="size-full rounded-none" />}
          {p.discount > 0 && <DiscountLabel pct={p.discount} small />}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-0.5">
          <div data-id="product-card-name" title={p.name} className="line-clamp-2 pr-5.5 text-sm">
            {name}
          </div>
          {(s.isFlash || tags) && (
            <div data-id={`${section}-card-tags`} className="flex h-4.5 min-w-0 gap-xs overflow-x-auto no-scrollbar">
              {s.isFlash && <FlashTag cd={s.flashCd} />}
              {tags}
            </div>
          )}
          <div data-id="product-card-price-row" className="flex min-w-0 items-center justify-between gap-sm whitespace-nowrap">
            <span data-id="product-card-price" className="text-base leading-5 font-semibold">
              {fmtPrice(p.price)}
            </span>
          </div>
        </div>
        {/* Viền vẽ lớp trên cùng — ảnh tràn mép che viền inset của khung */}
        <span aria-hidden data-id="product-card-row-border" className="pointer-events-none absolute inset-0 z-2 rounded-[inherit] ring-1 ring-border-light ring-inset" />
        {onRemove && (
          <button
            type="button"
            data-id="product-card-remove"
            aria-label={`Xóa ${p.name} khỏi danh sách đã xem`}
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="absolute top-1 right-1 z-3 flex size-6 cursor-pointer items-center justify-center rounded-full text-cf-ink-2 transition-colors duration-150 ease-zen hover:bg-bg-surface hover:text-text-primary hover:shadow-card"
          >
            <CloseIcon className="size-3.5" />
          </button>
        )}
      </div>
    );
  }

  const fit = p.imageFit;
  const k = fit ? FIT / fit[2] : 1;
  const shift = (c: number) => `calc((100% - 12px) * ${((0.5 - c) * k).toFixed(4)})`;
  const stop = (fn?: () => void) => (e: MouseEvent) => {
    e.stopPropagation();
    fn?.();
  };
  const listing = section === 'listing-grid' || section === 'explore-featured';
  const features = showFeats && listing ? cardFeatures(p) : [];
  // QC 2026-11-10 / 11-16 (#16): lưới trang ngành → nút chữ "So sánh" cuối thẻ, ẩn checkbox góc ảnh (trùng lối vào)
  const cmpText = showCompare && section === 'listing-grid';
  // QC 2026-11-12: chỉ còn icon Voucher cạnh giá — giá cuối chỉ trừ voucher
  const voucher = deal === 'voucher' || deal === 'bundle';

  const card = (
    <div
      data-id="product-card"
      className={`group relative z-1 flex flex-col overflow-hidden rounded-2xl bg-bg-surface transition-shadow duration-150 ease-zen hover:shadow-popover ${features.length ? 'flex-auto' : 'h-full'}`}
    >
      {showCompare && (
        <>
          {compared && (
            <span aria-hidden data-id="product-card-selected-ring" className="pointer-events-none absolute inset-0 z-4 rounded-[inherit] ring-2 ring-action ring-inset" />
          )}
          {/* Checkbox so sánh: hiện khi rê card / đã chọn / focus bàn phím; màn cảm ứng luôn hiện (QC 2026-10-21). Có nút chữ thì ẩn (QC 2026-11-16 #16) */}
          {!cmpText && (
          <button
            type="button"
            role="checkbox"
            data-id="product-card-compare"
            aria-checked={compared}
            aria-label={`${compared ? 'Bỏ so sánh' : 'So sánh'} ${p.name}`}
            onClick={stop(onCompare)}
            className={`absolute z-5 flex cursor-pointer items-center justify-center text-text-inverse transition-opacity duration-150 ease-zen before:absolute before:size-9 ${
              compared
                ? 'top-0 right-0 size-5.5 rounded-tr-2xl rounded-bl-md bg-action'
                : 'top-sm right-sm size-4 rounded-sm border border-control-border bg-bg-surface opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100'
            }`}
          >
            {compared && <IconCheckLine className="size-3" />}
          </button>
          )}
        </>
      )}

      <div data-id="product-card-media" onClick={onOpen} onMouseEnter={shotStart} onMouseLeave={shotStop} className="relative aspect-square cursor-pointer overflow-hidden bg-bg-surface">
        {/* Phóng + canh giữa theo khung vật thể đã đo — giá trị tính theo từng ảnh */}
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className="block size-full object-contain p-1.5"
          style={fit ? { transform: `translate(${shift(fit[0])}, ${shift(fit[1])}) scale(${k.toFixed(4)})` } : undefined}
        />
        {shot !== null && (
          <>
            <span data-id="product-card-shots" aria-hidden className="pointer-events-none absolute inset-0 z-1 overflow-hidden bg-bg-surface">
              <img data-id={`product-card-shot-${shot + 1}`} src={shots[shot]} alt="" className="block size-full object-contain p-1.5" />
            </span>
            <span data-id="product-card-shot-dots" aria-hidden className="pointer-events-none absolute inset-x-0 bottom-7 z-2 flex justify-center gap-[3px]">
              {shots.map((_, i) => (
                <span key={i} className={`block h-1 rounded-full transition-[width] duration-150 ${i === shot ? 'w-2.5 bg-action' : 'w-1 bg-cf-control-line'}`} />
              ))}
            </span>
          </>
        )}
        {s.sticker ? (
          <img
            data-id="product-card-sticker"
            src="/coreflow/card-campaign-sticker.png"
            alt="Tuần lễ ASUS — Sắm máy cân bài, giá hời cân ví"
            className="pointer-events-none absolute bottom-0 left-0 block h-7.5 w-full object-contain"
          />
        ) : (
          <div data-id="product-card-chips" className="pointer-events-none absolute bottom-0 left-0 z-3 flex w-full">
            {s.chips.map((c) => (
              <img key={c.id} data-id={c.id} src={c.src} alt={c.alt} width={c.w} height={24} className="block h-auto flex-none" style={{ width: `min(${c.w}px, ${((c.w / CHIP_FULL) * 100).toFixed(3)}%)` }} />
            ))}
          </div>
        )}
        {p.discount > 0 && <DiscountLabel pct={p.discount} />}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-1.5 p-sm">
        <div data-id="product-card-name" onClick={onOpen} title={nameOneLine ? p.name : undefined} className={`cursor-pointer text-sm ${nameOneLine ? 'min-h-5 truncate' : 'line-clamp-2 min-h-10'}`}>
          {name}
        </div>
        {(storages.length > 0 || colors.length > 0) && <Variants storages={storages} colors={colors} />}
        {hasTags && (
          // LUÔN 1 hàng, giữ cỡ gốc badge — thiếu chỗ thì cuộn ngang (QC 2026-10-21 đợt 7)
          <div data-id={`${section}-card-tags`} className="flex h-4.5 min-w-0 flex-nowrap gap-xs overflow-x-auto overflow-y-hidden no-scrollbar">
            {s.isFlash && <FlashTag cd={s.flashCd} />}
            {s.badges.map((b) => (
              <img
                key={b}
                data-id={`${section}-card-badge-${b}`}
                src={BADGE[b].src}
                alt={BADGE[b].alt}
                title={BADGE[b].alt}
                width={BADGE[b].w}
                height={18}
                className="block h-4.5 flex-none"
              />
            ))}
          </div>
        )}
        <div data-id="product-card-price-row" className="mt-auto flex min-w-0 items-center justify-between gap-xs whitespace-nowrap">
          <span className="inline-flex min-w-0 items-center gap-xs">
            <span data-id="product-card-price" className="flex-none text-base leading-5 font-semibold text-text-primary">
              {fmtPrice(voucher && dealApplied ? dealPrice(p, 'voucher') : p.price)}
            </span>
            {voucher && <PromoKindIcon kind="voucher" dataId="product-card-price-voucher" className="size-4.5" />}
          </span>
        </div>
        {listing ? (
          // Listing + Khám phá: badge giao 6h trái, đánh giá + đã bán phải (QC 2026-10-21)
          // Hàng có badge 6h mà hẹp (< 168px) → bỏ chữ "đã bán", giữ số (QC 2026-10-21 / 2026-10-22). Card không badge luôn đủ chỗ
          <div className="@container flex h-6 min-w-0 items-center gap-xs">
            {s.has6h && <DeliveryBadge label="6h" dataId={`${section}-card-delivery-6h`} />}
            <Meta p={p} className="ml-auto" shortSold={s.has6h} />
          </div>
        ) : (
          (p.sold > 0 || p.rating > 0) && <Meta p={p} />
        )}
        {cmpText && (
          // Nút chữ cùng thao tác với checkbox — cách badge 6h 8px (margin âm như prototype, QC 2026-11-10)
          <button
            type="button"
            data-id="product-card-compare-text"
            aria-pressed={compared}
            aria-label={`${compared ? 'Bỏ so sánh' : 'So sánh'} ${p.name}`}
            onClick={stop(onCompare)}
            className="-mt-sm -mb-1.5 inline-flex min-h-8 cursor-pointer items-center gap-xs self-start text-cf-promo font-medium whitespace-nowrap text-link hover:text-cf-link-hover"
          >
            {compared ? <IconCheckLine className="size-4" /> : <IconPlusLine className="size-4" />}
            {compared ? 'Đã thêm so sánh' : 'So sánh'}
          </button>
        )}
      </div>
      {/* Viền vẽ thành lớp phủ trên cùng — ảnh JPEG nền trắng phóng tràn mép (bù khung vật thể) che mất ring-inset của khung (QC 2026-11-03 "thiếu stroke"), giống bản dòng. z-3: dưới viền xanh đang so sánh (z-4) */}
      <span aria-hidden data-id="product-card-border" className="pointer-events-none absolute inset-0 z-3 rounded-[inherit] ring-1 ring-border-light ring-inset" />
    </div>
  );

  if (!features.length) return card;
  // QC 2026-11-04: biến thể Product-card-Feature — 1. card · 2. khối "Tính năng nổi bật" NGOÀI card, trượt xuống từ dưới mép (card z-1 đè lên)
  return (
    <div data-id="product-card-feature" data-feat="on" className="relative flex h-full flex-col">
      {card}
      <Feats features={features} />
    </div>
  );
}

type Feature = ReturnType<typeof cardFeatures>[number];

/**
 * Khối "Tính năng nổi bật" dưới ô SP (prototype `product-card-feats-clip`): khung cắt -16px chui dưới mép card, giãn 0fr → 1fr cùng lúc khối trượt xuống 300ms
 * (QC 2026-11-10 — lưới không nhảy) · nền primary-50 (`brand-subtle` #E3F1FE) · tiêu đề + chấm đầu dòng, cắt chữ ở span (overflow trên li cắt mất chấm).
 * Thuật ngữ có giải thích (`termTip`, họp SEO 2026-11-10) → rê / focus hiện tooltip nền tối phía trên dòng; tooltip đặt ngoài khung cắt để không bị cắt.
 */
function Feats({ features }: { features: Feature[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [tip, setTip] = useState<{ text: string; top: number } | null>(null);
  const show = (e: { currentTarget: HTMLElement }, text: string) => {
    const box = wrap.current?.getBoundingClientRect();
    if (!box || !text) return;
    // Chia hệ số thu nhỏ — khung Xem thử docs scale bằng transform
    const scale = wrap.current!.offsetHeight ? box.height / wrap.current!.offsetHeight : 1;
    setTip({ text, top: (e.currentTarget.getBoundingClientRect().top - box.top) / (scale || 1) });
  };
  return (
    <div ref={wrap} className="relative">
      <div data-id="product-card-feats-clip" className="-mt-4 grid animate-cf-feat-expand grid-rows-[1fr] overflow-hidden rounded-b-2xl motion-reduce:animate-none">
        {/* grid item KHÔNG padding: track 0fr co được về 0 */}
        <div className="min-h-0">
          <div data-id="product-card-feats-box" className="min-w-0 animate-cf-feat-slide rounded-b-2xl bg-brand-subtle px-md pt-xl pb-2.5 motion-reduce:animate-none">
            <div data-id="product-card-feats-title" className="text-xs font-semibold">
              Tính năng nổi bật
            </div>
            <ul data-id="product-card-feats" className="mt-xs flex min-w-0 list-disc flex-col gap-0.5 pl-lg text-cf-ink-2">
              {features.map((f, i) => (
                <li
                  key={f.full}
                  data-id={`product-card-feat-${i + 1}`}
                  title={f.tip ? undefined : f.full}
                  tabIndex={f.tip ? 0 : undefined}
                  aria-describedby={f.tip && tip?.text === f.tip ? `product-card-feat-tip-${i + 1}` : undefined}
                  onMouseEnter={(e) => show(e, f.tip)}
                  onMouseLeave={() => setTip(null)}
                  onFocus={(e) => show(e, f.tip)}
                  onBlur={() => setTip(null)}
                  className={`min-w-0 text-xs ${f.tip ? 'cursor-help' : ''}`}
                >
                  <span className="block truncate">
                    {f.label}
                    <b className="font-medium text-text-primary">{f.value}</b>
                  </span>
                  {f.tip && tip?.text === f.tip && (
                    <span id={`product-card-feat-tip-${i + 1}`} role="tooltip" className="sr-only">
                      {f.tip}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {tip && (
        <div
          aria-hidden
          data-id="product-card-feat-tooltip"
          style={{ top: tip.top }}
          className="pointer-events-none absolute inset-x-0 z-30 -translate-y-[calc(100%_+_0.5rem)] rounded-lg bg-cf-tooltip px-md py-sm text-xs text-text-inverse shadow-popover"
        >
          {tip.text}
        </div>
      )}
    </div>
  );
}


/**
 * Hàng biến thể ô SP điện thoại TGDĐ (prototype `product-card-variants`, QC 2026-11-29): chip dung lượng cao 20 bo 4 (đang xem viền + chữ đậm,
 * còn lại viền nhạt chữ xám) · chấm màu 14px THẬT, đang xem có vòng trắng + vòng đen (`shadow-cf-color-dot-on`), quá 5 màu → "+n".
 */
function Variants({ storages, colors }: { storages: { label: string; on?: boolean }[]; colors: { name: string; hex: string; on?: boolean }[] }) {
  const max = storages.some((v) => v.label.includes('/')) ? 2 : 3;
  const head = storages.slice(0, max);
  const pick = head.some((v) => v.on) ? head : storages.slice(0, max - 1).concat(storages.filter((v) => v.on).slice(0, 1));
  return (
    <div data-id="product-card-variants" className="flex min-w-0 flex-col gap-1.5">
      {pick.length > 0 && (
        <div data-id="product-card-variants-storage" className="flex min-w-0 flex-nowrap gap-1 overflow-hidden">
          {pick.map((v) => (
            <span
              key={v.label}
              className={`inline-flex h-5 flex-none items-center rounded-sm border px-1.5 text-cf-chip-xs font-medium whitespace-nowrap ${v.on ? 'border-text-primary text-text-primary' : 'border-cf-chip-border text-cf-ink-2'}`}
            >
              {v.label}
            </span>
          ))}
        </div>
      )}
      {colors.length > 0 && (
        <div data-id="product-card-variants-color" aria-label={`${colors.length} màu: ${colors.map((c) => c.name).join(', ')}`} className="flex min-w-0 items-center gap-1">
          {colors.slice(0, 5).map((c) => (
            <span key={c.name} title={c.name} style={{ background: c.hex }} className={`block size-3.5 flex-none rounded-full ${c.on ? 'shadow-cf-color-dot-on' : 'shadow-cf-color-dot'}`} />
          ))}
          {colors.length > 5 && <span className="text-cf-chip-xs text-text-secondary">+{colors.length - 5}</span>}
        </div>
      )}
    </div>
  );
}

/** ★ 4,5 · 46k+ đã bán — chưa bán thì ẩn số đã bán (QC 2026-10-21 đợt 7) */
function Meta({ p, className = '', shortSold = false }: { p: CoreProduct; className?: string; shortSold?: boolean }) {
  return (
    <div data-id="product-card-meta" className={`flex min-w-0 items-center gap-0.5 text-xs whitespace-nowrap text-cf-ink-2 ${className}`}>
      {p.rating > 0 && (
        <span data-id="product-card-rating" className="inline-flex flex-none items-center gap-0.5 font-medium text-text-primary">
          <IconStar01Solid className="size-3 text-cf-star" />
          {String(p.rating).replace('.', ',')}
        </span>
      )}
      {p.rating > 0 && p.sold > 0 && (
        <span aria-hidden className="text-cf-separator">
          ·
        </span>
      )}
      {p.sold > 0 && (
        <span data-id="product-card-sold" aria-label={fmtSold(p.sold)} className="min-w-0 truncate">
          {fmtSold(p.sold).replace(/ đã bán$/, '')}
          <span aria-hidden className={shortSold ? '@max-cf-six:hidden' : ''}>
            {' '}
            đã bán
          </span>
        </span>
      )}
    </div>
  );
}
