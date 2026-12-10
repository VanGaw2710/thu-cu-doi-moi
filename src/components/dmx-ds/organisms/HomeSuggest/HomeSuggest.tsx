'use client';

import { useEffect, useRef, useState } from 'react';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { dealOf } from '@/data/dmx-ds/coreflow/deal'; // QC 2026-11-05: icon + giá sau ưu đãi trên ô SP
import { HomeFolderTabs, folderPanelRadius } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { HOME_CATE_LABEL, HOME_SUGGEST, homeProducts } from '@/data/dmx-ds/coreflow/home';

interface HomeSuggestProps {
  /** Tab mở sẵn: `all` · `giat-say` · `may-lanh` · `tu-lanh` · `tivi` */
  defaultTab?: string;
  /** Số lượt "Xem thêm" đã bấm sẵn (biến thể tĩnh) */
  defaultShown?: number;
  /** Đỉnh dính của dải tab = cao header (px) — dải tab dính dưới header khi cuộn qua khối */
  stickyTop?: number;
  onOpen?: (id: string) => void;
  /** Tab ngành đủ 24 SP → "Xem tất cả {ngành}": trang ngành chính của tab (tab "Sản phẩm nổi bật" không gọi — nút ẩn khi hết SP) */
  onViewAll?: (cate: string | null) => void;
}

/**
 * Khối "Gợi ý cho bạn" (Show sản phẩm) trang chủ: 5 tab folder chia đều theo tỉ trọng doanh thu Online ĐMX T9/2026 — Sản phẩm nổi bật (QC 2026-11-02, trước "Tất cả") ›
 * Máy giặt, sấy 19,7% › Máy lạnh 19,1% › Tủ lạnh, tủ đông 16,5% › Tivi 11,3% (RULE C, QC 2026-10-23). Lưới ProductCard desktop 6 cột · mobile 2 cột, lượt đầu 12 SP.
 * Tab "Sản phẩm nổi bật" (RULE D mới): xen kẽ theo thứ tự tab — Máy giặt 1 › Máy lạnh 1 › Tủ lạnh 1 › Tivi 1 › Máy giặt 2 …, mỗi tab theo lượt bán. Tab ngành: theo lượt bán.
 * "Xem thêm" (QC 2026-11-12): tab nổi bật mở thêm 12 SP / lượt tới HẾT rồi ẩn nút (bản DS dữ liệu cắt 96 SP) · tab ngành mở tới 24 SP (desktop +12 · mobile +4 / lượt — đúng code prototype),
 * đủ 24 thì nút thành "Xem tất cả {ngành}" → trang ngành. Dải tab dính dưới header khi cuộn, rời đi cùng hàng SP cuối.
 * Viết lại từ `home-suggest-grid` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeSuggest({ defaultTab = 'all', defaultShown = 0, stickyTop = 0, onOpen, onViewAll }: HomeSuggestProps) {
  const [tab, setTab] = useState(defaultTab);
  const [shown, setShown] = useState(defaultShown);
  const sticky = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const cur = HOME_SUGGEST.find((t) => t.id === tab) ?? HOME_SUGGEST[0];
  const all = homeProducts(cur.products);
  const featured = cur.id === 'all';
  // Bước "Xem thêm": tab nổi bật / desktop 12 · tab ngành mobile 4 (prototype `count`). Desktop / mobile đo theo số cột lưới — khung Xem thử docs giả lập thiết bị bằng data-device
  const [cols, setCols] = useState(6);
  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCols(getComputedStyle(el).gridTemplateColumns.split(' ').length));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const MAX = featured ? all.length : Math.min(24, all.length);
  const count = Math.min(MAX, 12 + shown * (featured || cols > 2 ? 12 : 4));
  const cateLabel = (cur.cate && HOME_CATE_LABEL[cur.cate]) || cur.label;

  // Dải tab rời đi cùng hàng SP cuối, không che hàng đó (DMXHome suggestSync)
  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      const s = sticky.current;
      const last = panel.current?.lastElementChild;
      if (!s || !last) return;
      s.style.top = Math.min(stickyTop, last.getBoundingClientRect().top - s.offsetHeight) + 'px';
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    on();
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      cancelAnimationFrame(raf);
    };
  }, [stickyTop, tab, count]);

  return (
    <section data-id="home-suggest-grid">
      <div ref={sticky} data-id="home-suggest-sticky" className="sticky z-5 bg-bg-page" style={{ top: stickyTop }}>
        <HomeFolderTabs
          tabs={HOME_SUGGEST}
          value={cur.id}
          onChange={(id) => {
            setTab(id);
            setShown(0);
          }}
          dataId="home-suggest-tab"
          listDataId="home-suggest-tabs"
          ariaLabel="Gợi ý cho bạn theo ngành"
          equal
        />
      </div>
      <div ref={panel} data-id="home-suggest-panel" className={`grid grid-cols-2 gap-sm bg-bg-surface p-sm lg:grid-cols-6 ${folderPanelRadius(HOME_SUGGEST, cur.id)}`}>
        {all.slice(0, count).map((p) => (
          <ProductCard key={p.id} product={p} edge={p.edge ?? undefined} showCompare={false} noFlash forceSix deal={dealOf(p, 'featured')} onOpen={() => onOpen?.(p.id)} />
        ))}
      </div>
      {(!featured || count < MAX) && (
        <div data-id="home-suggest-more" className="mt-md flex justify-center">
          <Button variant="neutral" shape="scaled" dataId="home-suggest-more-btn" onClick={() => (count < MAX ? setShown(shown + 1) : onViewAll?.(cur.cate))}>
            {count < MAX ? 'Xem thêm' : `Xem tất cả ${cateLabel.toLowerCase()}`}
            <IconChevronRightLineMedium className="size-4.5" />
          </Button>
        </div>
      )}
    </section>
  );
}
