'use client';

import { useRef, useState } from 'react';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { HomeFolderTabs, folderPanelRadius } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { HomeRail } from '@/components/dmx-ds/molecules/HomeRail/HomeRail';
import { HOME_SEASONAL, homeProducts } from '@/data/dmx-ds/coreflow/home';

interface HomeSeasonalProps {
  /** Tab mở sẵn: `rain` Mùa mưa · `hot` HOT trend · `new` Hàng mới về */
  defaultTab?: string;
  onOpen?: (id: string) => void;
  /** Bấm / kéo đủ vòng "Xem thêm" cuối dải → sang trang của tab */
  onMore?: (tab: string) => void;
  /** Tắt tự cuộn (biến thể tĩnh ở docs) */
  autoplay?: boolean;
}

/**
 * Khối "Chương trình theo mùa" trang chủ: tab folder MÙA MƯA · HOT TREND · HÀNG MỚI VỀ (QC 2026-10-14) + dải ProductCard (QC 2026-10-23: đổi sang card OSP)
 * desktop 6 thẻ / màn · mobile 2,15 thẻ, tự cuộn 1 thẻ / 5s, chevron desktop. Mùa mưa = máy giặt giảm sâu trước rồi lọc nước / tủ lạnh; HOT trend = giảm sâu nhất,
 * Hàng mới về = ra mắt / đời mới — tối đa 2 SP / ngành, không trùng SP giữa tab và với Flash Sale. Cuối dải: ô "Xem thêm" — kéo / cuộn tiếp khi đã tới cuối thì
 * vòng tròn chạy tiến trình, đủ 100% = sang trang của tab (QC 2026-10-14). Viết lại từ `home-seasonal-grid` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeSeasonal({ defaultTab = 'rain', onOpen, onMore, autoplay = true }: HomeSeasonalProps) {
  const [tab, setTab] = useState(defaultTab);
  const [pull, setPull] = useState({ v: 0, live: false });
  const rail = useRef<HTMLDivElement>(null);
  const decay = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touch = useRef<{ end: number | null }>({ end: null });
  const cur = HOME_SEASONAL.find((t) => t.id === tab) ?? HOME_SEASONAL[0];
  const list = homeProducts(cur.products);

  const atEnd = () => {
    const el = rail.current;
    return !!el && el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
  };
  const setP = (v: number, live: boolean) => {
    const x = Math.max(0, Math.min(1, v));
    if (x >= 1) {
      setPull({ v: 0, live: false });
      onMore?.(cur.id);
      return;
    }
    setPull({ v: x, live });
  };

  return (
    <section data-id="home-seasonal-grid">
      <HomeFolderTabs
        tabs={HOME_SEASONAL}
        value={cur.id}
        onChange={(id) => {
          setTab(id);
          if (rail.current) rail.current.scrollLeft = 0;
        }}
        dataId="home-seasonal-tab"
        listDataId="home-seasonal-tabs"
        ariaLabel="Chương trình theo mùa"
      />
      <div data-id="home-seasonal-panel" className={`bg-bg-surface p-sm ${folderPanelRadius(HOME_SEASONAL, cur.id)}`}>
        <HomeRail
          dataId="home-seasonal-rail"
          prevId="home-seasonal-prev"
          nextId="home-seasonal-next"
          railRef={rail}
          autoplayMs={autoplay ? 5000 : undefined}
          // Cột thẻ cùng bề rộng + ô "Xem thêm" 100px; vùng cuộn tràn ra padding 8px của khung để không cắt bóng / mép thẻ — số cột động theo tab
          style={{ gridTemplateColumns: `repeat(${list.length}, var(--col)) 100px` }}
          railClassName="-m-sm scroll-px-sm gap-sm p-sm scroll-smooth [--col:calc((100%_-_24px)/2.15)] lg:gap-md lg:[--col:calc((100%_-_76px)/6)]"
          railProps={{
            onWheel: (e) => {
              const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
              if (dx <= 0 || !atEnd()) return;
              setP(pull.v + dx / 500, true);
              if (decay.current) clearTimeout(decay.current);
              decay.current = setTimeout(() => setP(0, false), 450);
            },
            onTouchStart: (e) => (touch.current.end = atEnd() ? e.touches[0].clientX : null),
            onTouchMove: (e) => {
              const x = e.touches[0].clientX;
              if (touch.current.end == null) {
                if (atEnd()) touch.current.end = x;
                return;
              }
              setP((touch.current.end - x) / 140, true);
            },
            onTouchEnd: () => {
              touch.current.end = null;
              if (pull.v > 0) setP(0, false);
            },
          }}
        >
          {list.map((p) => (
            <div key={p.id} className="min-w-0 snap-start">
              <ProductCard product={p} edge={p.edge ?? undefined} showCompare={false} noFlash forceSix onOpen={() => onOpen?.(p.id)} />
            </div>
          ))}
          <div data-id="home-seasonal-more" className="flex snap-end items-center justify-center">
            <button
              type="button"
              data-id="home-seasonal-more-btn"
              aria-label={`Xem thêm ${cur.label}`}
              onClick={() => onMore?.(cur.id)}
              className="flex cursor-pointer flex-col items-center gap-sm p-md text-sm font-semibold text-link hover:text-action-hover"
            >
              <span aria-hidden className="relative flex size-10 items-center justify-center rounded-full bg-bg-surface shadow-cf-chevron">
                <IconChevronRightLineMedium className="size-5" />
                {/* Vòng tiến trình kéo quá cuối dải — giá trị động */}
                <svg data-id="home-seasonal-more-ring" viewBox="0 0 40 40" className="pointer-events-none absolute inset-0 size-10 -rotate-90">
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    pathLength={100}
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="100"
                    className={`stroke-action ${pull.live ? '' : 'transition-[stroke-dashoffset] duration-250'}`}
                    style={{ strokeDashoffset: 100 - Math.round(pull.v * 100), opacity: pull.v > 0 ? 1 : 0 }}
                  />
                </svg>
              </span>
              Xem thêm
            </button>
          </div>
        </HomeRail>
      </div>
    </section>
  );
}
