'use client';

import { useState } from 'react';
import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { HomeTrustLine } from '@/components/dmx-ds/molecules/HomeTrustLine/HomeTrustLine';
import { HOME_BRAND_MALL } from '@/data/dmx-ds/coreflow/home';

interface HomeBrandMallProps {
  /** Bấm ảnh / tiêu đề thẻ → trang ngành chính của hãng (lọc hãng) */
  onOpen?: (brand: string, cate: string) => void;
}

/**
 * Khối "Fan club hãng" trang chủ (QC 2026-11-01, họp 27/10 — trước: "Gian hàng chính hãng"): tiêu đề + dải 3 cam kết (desktop; mobile ẨN — QC 2026-11-10) ·
 * 1 dải thẻ lớn cuộn ngang kiểu Coolblue (QC 2026-10-22) — desktop 3 thẻ / màn, mobile thẻ rộng 240 + ló thẻ sau (QC 2026-11-12: giảm 1 size, trước ~277);
 * chevron trượt 1 màn, ẩn ở đầu / cuối (QC 2026-10-21 đợt 5–6). 20 hãng bán chạy nhất catalog.
 * Thẻ: ảnh cụm SP minh hoạ 160 desktop · 136 mobile (DỰNG, QC 2026-10-22 · 11-12), đệm / chữ mobile nhỏ 1 cỡ (tiêu đề 14 · chữ 13) + logo hãng THẬT trên ô trắng (logo hỏng → tên hãng) · "Xem thế giới của {hãng}" · mô tả tối đa 3 dòng
 * (DỰNG theo mẫu PO) · 3 ngành nhiều SP nhất của hãng (THẬT) ngăn bằng "|". Viết lại từ `home-brand-mall` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeBrandMall({ onOpen }: HomeBrandMallProps) {
  const [bad, setBad] = useState<Record<string, boolean>>({});
  return (
    <section data-id="home-brand-mall" className="rounded-dialog bg-bg-surface p-lg text-text-primary">
      <div className="mb-md flex flex-wrap items-center justify-between gap-sm">
        <h2 className="text-lg leading-6 font-semibold uppercase">Fan club hãng</h2>
        {/* QC 2026-11-10: mobile ẩn cụm cam kết (HomeTrustLine tự ẩn) */}
        <HomeTrustLine dataId="home-brand-mall-trust" />
      </div>
      <div data-id="home-brand-mall-body">
        <HomeRail
          dataId="home-brand-mall-grid"
          prevId="home-brand-mall-prev"
          nextId="home-brand-mall-next"
          prevLabel="Hãng trước"
          nextLabel="Xem thêm hãng"
          step="card"
          railClassName="h-full gap-sm auto-cols-[240px] lg:auto-cols-[calc((100%_-_16px)/3)]"
        >
          {HOME_BRAND_MALL.map((b) => (
            <div key={b.thumb} data-id={`home-brand-mall-${b.slug}`} className="flex min-w-0 snap-start flex-col overflow-hidden rounded-2xl bg-cf-hover">
              <button type="button" data-id={`home-brand-mall-${b.slug}-thumb`} aria-label={`Xem thế giới của ${b.brand}`} onClick={() => onOpen?.(b.brand, b.cate)} className="relative block h-34 cursor-pointer bg-cf-brand-thumb lg:h-40">
                <img src={b.thumb} alt="" aria-hidden loading="lazy" className="block size-full object-contain" />
                <span className="absolute top-md left-md flex h-8 items-center rounded-md bg-bg-surface px-2.5 shadow-card">
                  {b.logo && !bad[b.brand] ? (
                    <img src={b.logo} alt={b.brand} loading="lazy" onError={() => setBad({ ...bad, [b.brand]: true })} className="block h-5 w-auto max-w-24 object-contain" />
                  ) : (
                    <span className="text-cf-promo font-bold">{b.brand}</span>
                  )}
                </span>
              </button>
              <div className="flex flex-1 flex-col gap-1.5 px-md pt-2.5 pb-md lg:gap-sm lg:px-lg lg:pt-md lg:pb-lg">
                <button type="button" data-id={`home-brand-mall-${b.slug}-title`} onClick={() => onOpen?.(b.brand, b.cate)} className="cursor-pointer text-left text-sm font-semibold hover:text-link lg:text-base">
                  Xem thế giới của {b.brand}
                </button>
                <p data-id={`home-brand-mall-${b.slug}-desc`} className="line-clamp-3 text-cf-promo text-cf-ink-2 lg:text-sm">
                  {b.desc}
                </p>
                <div data-id={`home-brand-mall-${b.slug}-cates`} className="flex flex-wrap items-center gap-x-sm gap-y-xs text-cf-promo lg:text-sm">
                  {b.cates.map((c, i) => (
                    <span key={c.slug} className="contents">
                      {i > 0 && (
                        <span aria-hidden className="text-rating-empty">
                          |
                        </span>
                      )}
                      <button type="button" data-id={`home-brand-mall-${b.slug}-cate-${c.slug}`} onClick={() => onOpen?.(b.brand, c.slug)} className="cursor-pointer font-medium text-link hover:underline">
                        {c.label}
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </HomeRail>
      </div>
    </section>
  );
}
