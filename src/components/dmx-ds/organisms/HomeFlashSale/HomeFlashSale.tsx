'use client';

import { useEffect, useState } from 'react';
import { IconBell01Solid, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { HOME_FLASH, homeProduct, type HomeFlashItem } from '@/data/dmx-ds/coreflow/home';

interface HomeFlashSaleProps {
  onOpen?: (id: string) => void;
  /** "Xem thêm" — trang Flash Sale */
  onMore?: () => void;
  /** Mốc giờ cố định (ms) cho biến thể tĩnh — bỏ trống = đồng hồ thật, đếm ngược tới 0h */
  now?: number;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** Cánh cong chữ S 2 bên tab xanh (cùng hình tab folder) */
function Wing({ side }: { side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 36 56" preserveAspectRatio="none" aria-hidden className={`absolute top-0 block h-full w-6 lg:w-11 ${side === 'left' ? '-left-3 lg:-left-5.5' : '-right-3 -scale-x-100 lg:-right-5.5'}`}>
      <path fill="url(#home-promo-fold)" d="M0 56C10 56 13 51 15 42L21 14C23 5 27 0 36 0V56Z" />
    </svg>
  );
}

/** Thẻ Flash Sale: ảnh + nhãn % · tên 2 dòng · giá đỏ 20 · thanh suất (Vừa mở bán · Còn x/y suất · Hết suất — Figma "Flashsale") */
function FlashCard({ f, onOpen }: { f: HomeFlashItem; onOpen?: (id: string) => void }) {
  const p = homeProduct(f.id);
  const out = f.state === 'out';
  return (
    <button type="button" data-id="flashsale-card" onClick={() => onOpen?.(p.id)} className="flex snap-start cursor-pointer flex-col gap-1.5 rounded-2xl bg-bg-surface p-2.5 text-left text-text-primary">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-lg bg-bg-surface">
        <img src={p.image} alt={p.name} loading="lazy" className="size-full object-contain p-1.5" />
        <span className="absolute top-1.5 left-1.5 rounded-full bg-price px-sm py-0.5 text-xs font-semibold text-text-inverse">-{p.discount}%</span>
      </div>
      <div className="line-clamp-2 min-h-10 text-sm">{p.name}</div>
      <div className="text-center text-xl leading-6.5 font-bold text-price">{fmtPrice(p.price)}</div>
      <div data-id="flashsale-progress" className="relative flex h-5.5 flex-col justify-end">
        <div className={`relative h-4 rounded-full ${out ? 'bg-bg-subtle' : 'bg-cf-slot-track'}`}>
          {f.state === 'mid' && (
            // Phần suất còn lại — giá trị động
            <div className="absolute top-0 left-0 h-4 rounded-l-full bg-linear-to-r from-cf-slot-track from-2% to-cf-slot-fill" style={{ width: `${Math.max(12, Math.round((f.left / f.total) * 100))}%` }} />
          )}
          <img src="/coreflow/home/icon-fire.svg" alt="" aria-hidden className={`absolute -top-1.5 left-0 block h-5.5 w-4.5 ${out ? 'mix-blend-luminosity' : ''}`} />
          <span className="absolute inset-x-0 -top-px h-4.5 text-center text-xs leading-4.5 whitespace-nowrap text-text-primary">
            {f.state === 'new' ? 'Vừa mở bán' : `Còn ${f.left}/${f.total} suất`}
          </span>
        </div>
      </div>
    </button>
  );
}

/**
 * Khối "Khuyến mãi online" trang chủ — chỉ còn tab Flash Sale (QC 2026-10-14). Tab xanh kiểu folder cạnh cong chữ S, chân gradient đậm → màu khối;
 * desktop cao 72 chữ 18 IN HOA + đồng hồ cùng hàng · mobile cao 56 chữ 12, đồng hồ dưới nhãn. Đồng hồ đếm ngược tới 0h (ưu đãi reset mỗi ngày).
 * Khung xanh ảnh nền: 12 SP giảm ≥ 10% khác 6 SP giảm sâu nhất, mỗi ngành 1 SP trước (QC 2026-10-21) — desktop 6 thẻ / màn, mobile 2; tự cuộn 1 thẻ / 3s
 * (rê dừng, chạm nghỉ 6s); chevron 2 bên cả mobile (QC 2026-10-21 đợt 5); ô "Xem thêm" cuối dải + nút "Xem thêm" dưới khối.
 * Viết lại từ `home-promo-online` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeFlashSale({ onOpen, onMore, now: fixedNow }: HomeFlashSaleProps) {
  const [tick, setTick] = useState<number | null>(fixedNow ?? null);
  useEffect(() => {
    if (fixedNow !== undefined) return;
    setTick(Date.now());
    const t = setInterval(() => setTick(Date.now()), 1000);
    return () => clearInterval(t);
  }, [fixedNow]);
  const now = fixedNow ?? tick;
  let cd = ['--', '--', '--'];
  if (now !== null) {
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    const left = Math.max(0, end.getTime() - now);
    cd = [pad(Math.floor(left / 3600000)), pad(Math.floor(left / 60000) % 60), pad(Math.floor(left / 1000) % 60)];
  }
  const box = 'inline-flex h-4.5 min-w-5 items-center justify-center rounded-md bg-bg-surface px-0.75 font-bold text-cf-flash-ink lg:h-7.5 lg:min-w-8.5';

  return (
    <section data-id="home-promo-online" aria-label="Khuyến mãi online">
      <svg aria-hidden width="0" height="0" className="absolute">
        <defs>
          <linearGradient id="home-promo-fold" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" className="[stop-color:var(--color-cf-flash-deep)]" />
            <stop offset="0.7" className="[stop-color:var(--color-cf-flash-panel)]" />
          </linearGradient>
        </defs>
      </svg>
      <div role="tablist" data-id="home-promo-online-tabs" className="flex px-9 lg:px-12">
        <button
          type="button"
          role="tab"
          aria-selected
          data-id="home-promo-tab-flash"
          className="relative isolate z-1 flex min-h-14 min-w-0 flex-1 basis-0 cursor-pointer items-center justify-center px-sm font-extrabold text-text-inverse uppercase lg:min-h-18"
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 -z-1">
            <Wing side="left" />
            <span className="absolute inset-y-0 left-2.75 right-2.75 bg-linear-to-t from-cf-flash-deep to-cf-flash-panel to-70% lg:left-5.25 lg:right-5.25" />
            <Wing side="right" />
          </span>
          <span className="flex flex-col items-center justify-center gap-0.5 text-xs lg:flex-row lg:gap-md lg:text-lg">
            <span className="inline-flex items-center gap-1.5">
              <IconBell01Solid className="size-3.5 flex-none lg:size-5.5" />
              <span className="whitespace-nowrap">Flash Sale</span>
            </span>
            <span data-id="home-flashsale-countdown" role="timer" aria-label={`Kết thúc sau ${cd[0]} giờ ${cd[1]} phút ${cd[2]} giây`} className="inline-flex items-center gap-0.75 tabular-nums">
              <span aria-hidden className={box}>{cd[0]}</span>
              <span aria-hidden>:</span>
              <span aria-hidden className={box}>{cd[1]}</span>
              <span aria-hidden>:</span>
              <span aria-hidden className={box}>{cd[2]}</span>
            </span>
          </span>
        </button>
      </div>
      <div data-id="home-promo-online-panel" className="overflow-hidden rounded-dialog bg-cf-flash-panel bg-[url(/coreflow/home/flashsale-bg.png)] bg-auto bg-top bg-no-repeat p-sm text-text-inverse [background-size:auto_100%] lg:p-lg">
        <HomeRail
          dataId="home-flashsale"
          prevId="home-flashsale-prev"
          nextId="home-flashsale-next"
          chevrons="always"
          inset="sm"
          autoplayMs={3000}
          railClassName="gap-sm rounded-2xl auto-cols-[minmax(150px,1fr)] [grid-template-columns:repeat(12,calc((100%_-_8px)/2))_max-content] lg:[grid-template-columns:repeat(12,calc((100%_-_40px)/6))_max-content]"
        >
          {HOME_FLASH.map((f) => (
            <FlashCard key={f.id} f={f} onOpen={onOpen} />
          ))}
          <button type="button" data-id="home-flashsale-more" aria-label="Xem thêm Flash Sale" onClick={onMore} className="flex snap-end cursor-pointer flex-col items-center gap-sm self-center justify-self-start p-md text-sm font-semibold whitespace-nowrap text-text-inverse hover:opacity-85">
            <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-bg-surface text-text-primary shadow-card">
              <IconChevronRightLineMedium className="size-5" />
            </span>
            Xem thêm
          </button>
        </HomeRail>
        <div data-id="home-flashsale-more-btn" className="mt-md flex justify-center">
          <Button variant="neutral" shape="scaled" dataId="home-flashsale-more-cta" onClick={onMore}>
            Xem thêm
            <IconChevronRightLineMedium className="size-4.5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
