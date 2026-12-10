'use client';

import { useState } from 'react';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { HomeFolderTabs, folderPanelRadius } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { HOME_USED_TILES } from '@/data/dmx-ds/coreflow/home';

interface HomeUsedProps {
  /** Tab mở sẵn: `may-cu` · `trung-bay` */
  defaultTab?: string;
  onOpen?: (tab: string, slug: string) => void;
}

const TABS = [
  { id: 'may-cu', label: 'Máy cũ' },
  { id: 'trung-bay', label: 'Hàng trưng bày' },
];

/**
 * Khối "Máy cũ | Hàng trưng bày" trang chủ (QC 2026-10-14): tab folder trắng + thẻ ngành [ảnh] Tên ngành nền xám nhạt — desktop 7 ngành + "Xem thêm" (8 cột, ảnh 96),
 * mobile 5 ngành + "Xem thêm" (lưới 3 cột, ảnh 72 — QC 2026-10-21/22). "Xem thêm" chỉ còn chữ, chevron trung tính, mở trang máy đổi trả dienmayxanh.com tab mới.
 * Ảnh ngành THẬT (ảnh danh mục / SP bán chạy nhất ngành). Viết lại từ `home-used` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeUsed({ defaultTab = 'may-cu', onOpen }: HomeUsedProps) {
  const [tab, setTab] = useState(defaultTab);
  const tile = 'flex min-h-27 min-w-0 flex-col items-center justify-center gap-sm rounded-2xl bg-cf-hover px-sm py-md text-center hover:bg-bg-subtle lg:min-h-32';
  return (
    <section data-id="home-used" aria-label="Máy cũ và hàng trưng bày" className="text-text-primary">
      <HomeFolderTabs tabs={TABS} value={tab} onChange={setTab} dataId="home-used-tab" listDataId="home-used-tabs" ariaLabel="Máy cũ, hàng trưng bày" />
      <div data-id="home-used-panel" className={`grid grid-cols-3 gap-sm bg-bg-surface p-sm lg:grid-cols-8 ${folderPanelRadius(TABS, tab)}`}>
        {HOME_USED_TILES.map((u, i) => (
          // Mobile chỉ 5 ngành đầu
          <button key={u.slug} type="button" data-id={`home-used-${tab}-${u.slug}`} onClick={() => onOpen?.(tab, u.slug)} className={`${tile} cursor-pointer ${i >= 5 ? 'hidden lg:flex' : ''}`}>
            <img src={u.img} alt="" aria-hidden loading="lazy" className="block size-18 flex-none object-contain lg:size-24" />
            <span className="line-clamp-2 max-w-full min-w-0 text-cf-promo font-medium">{u.label}</span>
          </button>
        ))}
        <a
          data-id="home-used-more"
          href="https://www.dienmayxanh.com/may-doi-tra"
          target="_blank"
          rel="noopener"
          aria-label={tab === 'may-cu' ? 'Xem thêm máy cũ' : 'Xem thêm hàng trưng bày'}
          className={`${tile} text-cf-promo font-medium text-text-primary no-underline`}
        >
          <span aria-hidden className="flex size-10 items-center justify-center rounded-full bg-bg-subtle">
            <IconChevronRightLineMedium className="size-5" />
          </span>
          Xem thêm
        </a>
      </div>
    </section>
  );
}
