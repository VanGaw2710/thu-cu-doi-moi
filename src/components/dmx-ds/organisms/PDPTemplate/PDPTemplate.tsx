'use client';

import { useState } from 'react';
import { CoreHeader } from '@/components/dmx-ds/organisms/CoreHeader/CoreHeader';
import { CoreFooter } from '@/components/dmx-ds/organisms/CoreFooter/CoreFooter';
import { CoreAssistant } from '@/components/dmx-ds/organisms/CoreAssistant/CoreAssistant';
import { PDPGallery } from '@/components/dmx-ds/organisms/PDPGallery/PDPGallery';
import { PDPBuybox } from '@/components/dmx-ds/organisms/PDPBuybox/PDPBuybox';
import { PDPSpecs } from '@/components/dmx-ds/organisms/PDPSpecs/PDPSpecs';
import { PDPInfo } from '@/components/dmx-ds/organisms/PDPInfo/PDPInfo';
import { PDPReviews } from '@/components/dmx-ds/organisms/PDPReviews/PDPReviews';
import { PDPUsed } from '@/components/dmx-ds/molecules/PDPUsed/PDPUsed';
import { PDPNotes } from '@/components/dmx-ds/molecules/PDPNotes/PDPNotes';
import { PDPSimilar } from '@/components/dmx-ds/organisms/PDPSimilar/PDPSimilar';
import { Breadcrumb } from '@/components/dmx-ds/molecules/Breadcrumb/Breadcrumb';
import { BuyboxStores } from '@/components/dmx-ds/molecules/BuyboxStores/BuyboxStores';
import { PDPBuyBar } from '@/components/dmx-ds/molecules/PDPBuyBar/PDPBuyBar';
import { PDPTabBar } from '@/components/dmx-ds/molecules/PDPTabBar/PDPTabBar';
import { productTitleTags } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { LiveStream } from '@/components/dmx-ds/molecules/LiveStream/LiveStream';
import { IconArrowLeftLine, IconCheckLine, IconShare01Line, IconStar01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import { CORE_PRODUCTS, fmtSold, type CoreProduct } from '@/data/dmx-ds/coreflow';
import { LISTING_TIVI } from '@/data/dmx-ds/coreflow/listing';
import { HOME_LIVE } from '@/data/dmx-ds/coreflow/home';
import { reviewsFor } from '@/data/dmx-ds/coreflow/trust';
import { notesFor, usedFor } from '@/data/dmx-ds/coreflow/pdp';

// SP của trang PDP chốt (#/pdp/3041094002208) — tivi LG QNED 43 inch THẬT
const PDP_ID = '3041094002208';

interface PDPTemplateProps extends TemplateProps {
  /** SP hiển thị — mặc định SP trang chốt. Đổi SP: truyền 1 SP trong `CORE_PRODUCTS` */
  product?: CoreProduct;
}

/**
 * Trang chi tiết mẫu (QC 2026-10-29) — ghép `#/pdp/3041094002208` của `DMX Core Flow v-pre-AI.dc.html` (DMXPDP.dc.html).
 * Desktop: lưới [cột trái | buybox 400], cột trái breadcrumb › ảnh › Thông số (lồng Thông tin) › Đánh giá › hàng [Đã qua sử dụng | Lưu ý] (QC 2026-11-09/10, họp SEO 11-10), cột phải tên SP › buybox.
 * Mobile: ảnh lên đầu, rồi breadcrumb › tên SP › buybox › Thông số › Lưu ý (QC 2026-11-10) › Đánh giá › Đã qua sử dụng; KHÔNG có thanh điều hướng `CoreBottomNav` (prototype QC 2026-11-05, thay QC 11-02) — thay bằng thanh mua dính sát đáy.
 * Không có máy cũ → ẩn khối (desktop Lưu ý giãn hết hàng; không còn khối nào thì ẩn cả hàng — QC 2026-11-16 #18). Gallery không còn nhãn xếp hạng (QC 2026-11-03 — nhãn xuống `pdp-title-tags`).
 * Dưới cùng: `PDPSimilar` "{Ngành} tương tự" (cùng ngành, giá ±30%, không có thì ẩn — QC 2026-11-16 #17). Mặc định đóng băng, chỉ vùng trong `active` tương tác. Vùng: `PDP_ZONES`.
 * CHƯA port: nút "Trở về" / chia sẻ chỉ trình bày, khối "Khách mua … thường lấy thêm", AI tổng quan + ô chat nổi,
 * (khối siêu thị mobile đã tách ra dưới hàng Đã qua SD — vùng `stores`, 2026-11-17).
 */
export function PDPTemplate({ active = [], onNavigate, loggedIn = false, contained = false, product }: PDPTemplateProps) {
  const p = product ?? CORE_PRODUCTS.find((x) => x.id === PDP_ID) ?? LISTING_TIVI[0];
  const { rootRef, rootClass, wide } = useTemplateShell(contained);
  const [adding, setAdding] = useState(false);
  const [total, setTotal] = useState(p.price);
  const [live, setLive] = useState(true);
  const go = (href: string) => onNavigate?.(href);
  const pos = contained ? 'contained' : 'fixed';
  // Prototype `reviewCountText` (QC 2026-11-05): số THẬT catalog `rc`, rút gọn như số đã bán — 20.490 → "20k+"
  const rc = p.reviewCount || reviewsFor(p).length;
  const reviewCount = rc >= 1000 ? `${Math.floor(rc / 1000)}k+` : String(rc);
  const [compared, setCompared] = useState(false);
  // Nhãn xếp hạng THẬT của SP trong ngành (catalog `EDGE`, BRD BR-06) — từ QC 2026-11-03 chỉ hiện ở tag dưới tên (gallery bỏ nhãn)
  const edgeText = p.edge ?? LISTING_TIVI.find((x) => x.id === p.id)?.edge;
  const titleTags = productTitleTags(p, edgeText);
  const hasUsed = usedFor(p).length > 0;
  const hasNotes = notesFor(p).length > 0;
  const toReviews = () => document.getElementById('pdp-reviews')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="pdp-template" className={`bg-bg-page ${rootClass}`}>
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

        <main data-id="pdp-shell" className="mx-auto grid max-w-320 grid-cols-1 items-start gap-x-lg gap-y-sm px-sm pt-sm lg:grid-cols-[minmax(0,1fr)_400px] lg:px-lg">
          <TemplateZone id="breadcrumb">
            <div data-id="pdp-crumb-row" className="-my-xs flex min-w-0 items-center gap-sm lg:col-start-1">
              {/* Chỉ trình bày — prototype quay lại trang trước */}
              <span className="flex h-8 flex-none items-center gap-xs rounded-full pr-2.5 pl-1.5 text-cf-promo font-medium lg:h-9">
                <IconArrowLeftLine className="size-5" />
                Trở về
              </span>
              <span aria-hidden className="h-5 w-px flex-none bg-border-light" />
              <div data-id="pdp-crumbs" className="no-scrollbar min-w-0 flex-1 overflow-x-auto">
                <Breadcrumb
                  dataId="pdp-breadcrumb"
                  items={[{ label: 'Trang chủ', href: '#/home' }, { label: 'Tivi', href: '#/listing/tivi' }, { label: p.name }]}
                />
              </div>
              <span data-id="pdp-share" aria-label="Gửi cho người nhà" className="flex size-8 flex-none items-center justify-center rounded-full lg:size-9">
                <IconShare01Line className="size-5" />
              </span>
            </div>
          </TemplateZone>

          {/* Mobile: tabbar dính đầu trang, trên ảnh (QC 2026-11-05 — prototype pdp-tabbar) · tràn mép như ảnh. Desktop không có */}
          <div className="sticky top-0 z-30 order-first -mx-sm -mt-sm min-w-0 lg:hidden">
            <PDPTabBar />
          </div>

          {/* Mobile ảnh lên đầu trang (prototype galOrder −1), tràn sát mép trên + 2 bên (bù px-sm / pt-sm — prototype galM −8px) */}
          <div className="order-first -mx-sm -mt-sm min-w-0 lg:order-none lg:col-start-1 lg:mx-0 lg:mt-0">
            <TemplateZone id="gallery">
              <PDPGallery product={p} video={p.cate === 'tivi' ? '/videos/tivi-samsung.mp4' : undefined} onReviews={toReviews} />
            </TemplateZone>
          </div>

          {/* Cột mua: desktop cột phải trải mọi hàng của cột trái */}
          <div className="flex min-w-0 flex-col gap-sm lg:col-start-2 lg:row-span-6 lg:row-start-1">
            <TemplateZone id="title">
              <section data-id="pdp-title" className="rounded-cf-section bg-bg-surface p-lg">
                <h1 className="text-lg font-semibold lg:text-xl">{p.name}</h1>
                {/* Tag dưới tên (prototype QC 2026-11-03) — cao 20px (QC 2026-11-05) */}
                {titleTags.length > 0 && (
                  <div data-id="pdp-title-tags" className="mt-1.5 flex flex-wrap gap-xs">
                    {titleTags.map((t) => (
                      <img key={t.kind} data-id={`pdp-title-tag-${t.kind}`} src={t.src} alt={t.alt} title={t.alt} width={t.w} height={20} className="block h-5 flex-none" />
                    ))}
                  </div>
                )}
                <div className="mt-1.5 flex items-center gap-1.5 text-cf-promo text-text-secondary">
                  <IconStar01Solid className="size-3.5 flex-none text-cf-star" />
                  <span className="font-semibold text-text-primary">{p.rating}</span>
                  {/* Prototype: mobile có "·" + link cuộn tới Đánh giá · desktop chỉ chữ, không chấm */}
                  <span className="lg:hidden">·</span>
                  <a href="#pdp-reviews" onClick={(e) => (e.preventDefault(), toReviews())} className="hover:underline">
                    {reviewCount} đánh giá
                  </a>
                  <span>·</span>
                  <span>{fmtSold(p.sold)}</span>
                  {/* QC 2026-10-19 (prototype `pdp-compare`): So sánh cạnh hàng đánh giá — cùng kiểu ô tick của card */}
                  <button
                    type="button"
                    data-id="pdp-compare"
                    aria-pressed={compared}
                    aria-label={compared ? 'Bỏ khỏi so sánh' : 'Thêm vào so sánh'}
                    onClick={() => setCompared((v) => !v)}
                    className="ml-auto flex min-h-6 flex-none cursor-pointer items-center gap-1.5 text-cf-promo font-medium"
                  >
                    <span className={`flex size-4 items-center justify-center rounded-xs border ${compared ? 'border-action bg-action text-text-inverse' : 'border-control-border bg-bg-surface'}`}>
                      {compared && <IconCheckLine className="size-3" />}
                    </span>
                    So sánh
                  </button>
                </div>
              </section>
            </TemplateZone>
            <TemplateZone id="buybox">
              <PDPBuybox product={p} variantLabel="Kích thước" loggedIn={loggedIn} withAddons storesOutside onTotalChange={setTotal} onLogin={() => go('#/dang-nhap')} />
            </TemplateZone>
          </div>

          <div className="flex min-w-0 flex-col gap-sm lg:col-start-1">
            {/* Thông tin sản phẩm nằm TRONG khối Thông số như prototype (pdp-info margin-top 16). Vùng ngoài nhận cả 'info' —
                `inert` của cha phủ cả con, mở riêng 'info' vẫn phải bỏ inert khung Thông số */}
            <TemplateZone id={['specs', 'info']}>
              <PDPSpecs product={p} position={pos}>
                <TemplateZone id="info">
                  <PDPInfo product={p} position={pos} />
                </TemplateZone>
              </PDPSpecs>
            </TemplateZone>
            {/* QC 2026-11-10 (mobile): Lưu ý ngay DƯỚI Thông số — desktop nằm trong hàng Đã qua SD | Lưu ý */}
            {hasNotes && (
              <div className="min-w-0 lg:hidden">
                <TemplateZone id="notes">
                  <PDPNotes product={p} />
                </TemplateZone>
              </div>
            )}
            <TemplateZone id="reviews">
              <PDPReviews product={p} position={pos} />
            </TemplateZone>
            {/* QC 2026-11-05 → 11-16 (#18): hàng 2 khối riêng dưới Đánh giá — desktop 2 cột gap 8 (Đã qua SD | Lưu ý), 1 khối thì giãn hết hàng; mobile chỉ Đã qua SD */}
            {(hasUsed || hasNotes) && (
              <div data-id="pdp-used-notes" className={`${hasUsed ? 'grid' : 'hidden lg:grid'} gap-sm ${hasUsed && hasNotes ? 'lg:grid-cols-2' : ''}`}>
                {hasUsed && (
                  <TemplateZone id="used">
                    <PDPUsed product={p} />
                  </TemplateZone>
                )}
                {hasNotes && (
                  <div className="hidden min-w-0 lg:block">
                    <TemplateZone id="notes">
                      <PDPNotes product={p} />
                    </TemplateZone>
                  </div>
                )}
              </div>
            )}
            {/* Prototype PDP mobile (`pdp-store-wrap`): "Siêu thị có hàng trưng bày" ra ngoài buybox, dưới hàng Đã qua SD | Lưu ý — desktop vẫn trong buybox (`storesOutside`) */}
            <div className="min-w-0 lg:hidden">
              <TemplateZone id="stores">
                <BuyboxStores productId={p.id} position={pos} />
              </TemplateZone>
            </div>
          </div>
        </main>

        <TemplateZone id="related">
          <PDPSimilar product={p} pool={LISTING_TIVI} cateLabel="Tivi" onOpen={(r) => go(`#/pdp/${r.id}`)} />
        </TemplateZone>


        <TemplateZone id="footer">
          <div className="mt-lg lg:mt-7">
            <CoreFooter />
          </div>
        </TemplateZone>
        {/* Chừa chỗ cho thanh mua dính đáy — mobile luôn 2 hàng (QC 2026-11-05) */}
        <div aria-hidden className="h-36 lg:h-24" />
        <TemplateZone id="buybar">
          <PDPBuyBar
            product={p}
            revealTotal
            total={total} /* = tổng dự kiến của buybox (prototype dùng chung `totalText`) */
            discount={p.discount}
            adding={adding}
            position={pos}
            onAddToCart={() => {
              setAdding(true);
              setTimeout(() => setAdding(false), 900);
            }}
            onBuy={() => go('#/cart')}
            installment={!!p.installment} /* QC 2026-11-05: mọi PDP có trả chậm đều hiện nút (trước: chỉ tổng ≥ 3 triệu) */
            onInstallment={() => go('#/tai-khoan/tra-cham?bnpl=1')}
          />
        </TemplateZone>
        {live && (
          <TemplateZone id="live">
            <LiveStream variant="overlay" live={HOME_LIVE} position={pos} bottom={wide ? 104 : 96} onOpen={() => go('#/live')} onClose={() => setLive(false)} />
          </TemplateZone>
        )}
        <TemplateZone id="assistant">
          <CoreAssistant position={pos} aboveNavbar nudge="specs" onOpenProduct={(x) => go(`#/pdp/${x.id}`)} onExpand={() => go('#/tro-ly')} />
        </TemplateZone>
      </div>
    </TemplateZoneProvider>
  );
}
