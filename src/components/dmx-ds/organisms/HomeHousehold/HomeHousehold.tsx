'use client';

import { useState } from 'react';
import { IconChevronRightLineMedium, IconStar01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { HomeFolderTabs, folderPanelRadius } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { HOME_BRAND_LOGOS, HOME_HOUSEHOLD_TABS, homeProducts } from '@/data/dmx-ds/coreflow/home';

interface HomeHouseholdProps {
  /** Tab mở sẵn: `hh-nha` (Nhà cửa, mặc định) · `hh-bep` (Nhà bếp) */
  defaultTab?: string;
  /** Ngành chọn sẵn trong dải ô (slug) — bỏ trống = "Sản phẩm nổi bật" (biến thể tĩnh ở docs) */
  defaultCate?: string;
  /** Bấm SP → PDP */
  onOpen?: (id: string) => void;
  /** Chip hãng → listing ngành (đang chọn, hoặc ngành có nhiều SP của hãng nhất trong dải) lọc sẵn hãng */
  onBrand?: (cate: string, brand: string) => void;
  /** "Xem tất cả": đã chọn ngành → slug ngành (listing mở bộ lọc Hãng) · đang ở "Sản phẩm nổi bật" → null (trang Gia dụng). Ô "Xem thêm" cuối dải ngành cũng gọi null */
  onMore?: (cate: string | null) => void;
}

// data-id ô ngành = nhãn bỏ dấu (prototype `D.norm(label)`)
const slugOf = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const CHIP = 'flex h-10 flex-none cursor-pointer items-center gap-sm rounded-lg border pr-md pl-1.5 text-sm whitespace-nowrap lg:h-12 lg:pr-3.5 lg:pl-sm';
const CHIP_ON = 'border-action bg-brand-subtle font-semibold text-link';
const CHIP_OFF = 'border-bg-subtle bg-bg-subtle font-medium text-text-primary';
const BRAND = 'flex h-8 min-w-18 flex-none cursor-pointer items-center justify-center rounded-md border px-md text-cf-promo whitespace-nowrap';

/**
 * Khối "Đồ gia dụng" trang chủ — bản v2 mặc định của prototype (`hhVer` v2, QC 2026-11-02): tab folder Nhà cửa | Nhà bếp (QC 2026-11-10: Nhà cửa trước), cùng UI tab khối Gợi ý.
 * Khung trắng nối liền tab: desktop = banner 240 (gradient xanh, tiêu đề vàng DỰNG, "Giảm đến X%", nút "Khám phá ngay") + cột nội dung · mobile 1 cột, không banner.
 * Cột nội dung: dải ô ngành — "Sản phẩm nổi bật" chọn sẵn (SP bán chạy nhất lần lượt từng ngành, xen kẽ — QC 2026-11-09) · tối đa 8 ngành có SP · ô cuối "Xem thêm" → trang Gia dụng;
 * ô cao 48 ảnh 32 desktop · 40 ảnh 24 mobile (QC 2026-11-11). Chip hãng lấy theo SP ĐANG HIỆN (≤ 10 hãng, logo THẬT) — bấm sang listing lọc hãng (rule note AB);
 * "Xem tất cả" desktop là link chữ cuối hàng hãng, mobile là chip cuối dải hãng (QC 2026-11-11). Dải ProductCard ≤ 15 SP cuộn ngang 4,5 thẻ / màn desktop · 2,2 mobile,
 * chevron desktop ẩn ở đầu / cuối. Ngành, SP, ảnh, hãng THẬT (catalog). Viết lại từ `home-household` (`hhSections` · `mkCe`) trong `dmx/DMXHome.dc.html`.
 * Bản v1 (2 thẻ banner 6:1 + lưới ô ngành) ĐÃ THAY — prototype chỉ giữ làm cấu hình demo.
 */
export function HomeHousehold({ defaultTab = 'hh-nha', defaultCate, onOpen, onBrand, onMore }: HomeHouseholdProps) {
  const [tabId, setTabId] = useState(defaultTab);
  const [cate, setCate] = useState<string | null>(defaultCate ?? null);
  const [badLogo, setBadLogo] = useState<Record<string, boolean>>({});
  const tab = HOME_HOUSEHOLD_TABS.find((t) => t.id === tabId) ?? HOME_HOUSEHOLD_TABS[0];
  const cur = tab.cates.find((c) => c.slug === cate) ?? null;
  const products = homeProducts(cur ? cur.products : tab.featured);
  // Chip hãng theo SP đang hiện — đếm, xếp giảm dần, tối đa 10
  const count: Record<string, number> = {};
  for (const p of products) if (p.brand) count[p.brand] = (count[p.brand] ?? 0) + 1;
  const brands = Object.keys(count)
    .sort((a, b) => count[b] - count[a])
    .slice(0, 10);
  const brandCate = (b: string) => {
    if (cur) return cur.slug;
    const n: Record<string, number> = {};
    for (const p of products) if (p.brand === b) n[p.cate] = (n[p.cate] ?? 0) + 1;
    return Object.keys(n).sort((x, y) => n[y] - n[x])[0] ?? tab.cates[0].slug;
  };
  const pre = 'home-household-list';
  const more = () => onMore?.(cur ? cur.slug : null);

  return (
    <section data-id="home-household" aria-labelledby="home-household-title" className="text-text-primary">
      <div className="mb-sm flex min-w-0 items-center gap-md">
        <h2 id="home-household-title" className="flex-none text-lg leading-6 font-semibold uppercase">
          Đồ gia dụng
        </h2>
      </div>
      <div data-id={pre}>
        <HomeFolderTabs
          tabs={HOME_HOUSEHOLD_TABS}
          value={tab.id}
          onChange={(id) => {
            setTabId(id);
            setCate(null);
          }}
          dataId={`${pre}-tab`}
          listDataId={`${pre}-tabs`}
          ariaLabel="Nhóm gia dụng"
          equal
        />
        <div data-id={`${pre}-panel`} className={`flex flex-col gap-md bg-bg-surface p-md lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-lg lg:p-lg ${folderPanelRadius(HOME_HOUSEHOLD_TABS, tab.id)}`}>
          <button
            type="button"
            data-id={`${pre}-banner`}
            onClick={more}
            aria-label={`Xem tất cả ${tab.label}`}
            className="relative hidden min-h-75 cursor-pointer flex-col items-start gap-xs overflow-hidden rounded-2xl bg-linear-160 from-action to-cf-banner-deep p-lg text-left text-text-inverse lg:flex"
          >
            <img src={tab.bannerImg} alt="" aria-hidden loading="lazy" className="absolute bottom-29 left-sm block h-[45%] w-[calc(100%_-_16px)] object-contain object-bottom" />
            <span className="relative z-1 text-sm font-semibold">{tab.label}</span>
            <span className="relative z-1 text-cf-banner font-extrabold whitespace-pre-line text-cf-banner-cta">{tab.headline}</span>
            <span className="relative z-1 text-xs leading-4.5 font-medium whitespace-pre-line">{tab.tagline}</span>
            <span className="absolute bottom-17 left-lg z-1 inline-flex h-7 items-center rounded-md bg-bg-surface px-sm text-sm font-bold text-price">
              {tab.best ? `Giảm đến ${tab.best}%` : 'Sắp có hàng'}
            </span>
            <span aria-hidden className="absolute inset-x-lg bottom-5 z-1 flex h-9 items-center justify-center rounded-md bg-cf-banner-cta text-sm font-bold text-heading">
              Khám phá ngay
            </span>
          </button>
          <div className="flex min-w-0 flex-col gap-md">
            <div data-id={`${pre}-sizes`} role="group" aria-label="Ngành hàng" className="no-scrollbar flex gap-sm overflow-x-auto">
              <button type="button" data-id={`${pre}-size-noi-bat`} aria-pressed={!cur} onClick={() => setCate(null)} className={`${CHIP} ${!cur ? CHIP_ON : CHIP_OFF}`}>
                <span aria-hidden className="flex size-6 flex-none items-center justify-center rounded-full bg-bg-surface text-link lg:size-8">
                  <IconStar01Solid className="size-4.5" />
                </span>
                Sản phẩm nổi bật
              </button>
              {tab.cates.slice(0, 8).map((c) => {
                const on = cur?.slug === c.slug;
                return (
                  <button
                    key={c.slug}
                    type="button"
                    data-id={`${pre}-size-${slugOf(c.label)}`}
                    aria-pressed={on}
                    onClick={() => setCate(on ? null : c.slug)}
                    className={`${CHIP} ${on ? CHIP_ON : CHIP_OFF}`}
                  >
                    {c.img && <img src={c.img} alt="" aria-hidden loading="lazy" className="block size-6 flex-none object-contain lg:size-8" />}
                    {c.label}
                  </button>
                );
              })}
              <button type="button" data-id={`${pre}-size-more`} onClick={() => onMore?.(null)} className={`${CHIP} border-rating-empty bg-bg-surface font-semibold text-link`}>
                <span aria-hidden className="flex size-6 flex-none items-center justify-center rounded-full bg-bg-surface text-link lg:size-8">
                  <IconChevronRightLineMedium className="size-4.5" />
                </span>
                Xem thêm
              </button>
            </div>
            <div className="flex min-w-0 items-center gap-md">
              {brands.length > 0 && (
                <div data-id={`${pre}-brands`} role="group" aria-label="Hãng" className="no-scrollbar flex min-w-0 flex-1 gap-sm overflow-x-auto">
                  {brands.map((b) => {
                    const logo = !badLogo[b] && HOME_BRAND_LOGOS[b];
                    return (
                      <button
                        key={b}
                        type="button"
                        data-id={`${pre}-brand-${slugOf(b)}`}
                        aria-label={b}
                        onClick={() => onBrand?.(brandCate(b), b)}
                        className={`${BRAND} border-rating-empty bg-bg-surface font-medium hover:border-action`}
                      >
                        {logo ? (
                          <img src={logo} alt="" aria-hidden loading="lazy" onError={() => setBadLogo({ ...badLogo, [b]: true })} className="block h-4.5 w-auto max-w-18 object-contain" />
                        ) : (
                          b
                        )}
                      </button>
                    );
                  })}
                  {/* QC 2026-11-11: mobile — "Xem tất cả" thành chip cuối dải hãng */}
                  <button type="button" data-id={`${pre}-more`} onClick={more} className={`${BRAND} gap-0.5 border-rating-empty bg-bg-surface pr-sm font-semibold text-link lg:hidden`}>
                    Xem tất cả
                    <IconChevronRightLineMedium className="size-4" />
                  </button>
                </div>
              )}
              <button
                type="button"
                data-id={`${pre}-more`}
                onClick={more}
                className={`ml-auto flex-none cursor-pointer items-center gap-0.5 text-sm font-medium text-link ${brands.length > 0 ? 'hidden lg:flex' : 'flex'}`}
              >
                Xem tất cả
                <IconChevronRightLineMedium className="size-4" />
              </button>
            </div>
            {products.length > 0 ? (
              <HomeRail
                key={`${tab.id}-${cate}`}
                dataId={`${pre}-rail`}
                prevId={`${pre}-prev`}
                nextId={`${pre}-next`}
                step="card"
                railClassName="gap-sm scroll-smooth auto-cols-[calc((100%_-_8px)/2.2)] lg:auto-cols-[calc((100%_-_32px)/4.5)]"
              >
                {products.map((p) => (
                  <div key={p.id} className="min-w-0 snap-start">
                    <ProductCard product={p} showCompare={false} noFlash forceSix onOpen={() => onOpen?.(p.id)} />
                  </div>
                ))}
              </HomeRail>
            ) : (
              <div data-id={`${pre}-empty`} className="flex min-h-75 items-center justify-center rounded-2xl bg-cf-hover px-lg text-center text-sm text-text-secondary">
                Chưa có sản phẩm khớp bộ lọc — bỏ bớt một lựa chọn để xem thêm.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
