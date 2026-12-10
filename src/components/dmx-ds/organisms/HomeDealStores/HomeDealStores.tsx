import { HOME_DEAL_STORES } from '@/data/dmx-ds/coreflow/home';

/**
 * Khối "Gian hàng ưu đãi" trang chủ (QC 2026-11-02 đợt 5) — ngay dưới banner thương hiệu (QC 2026-11-09), trên Quyền lợi (4).
 * THẬT: 4 banner dọc 656×1064 + link của dienmayxanh.com (crawl trang chủ live 02/11/2026), ảnh dẫn thẳng CDN cdnv2.tgdd.vn.
 * Desktop 4 cột · mobile cuộn ngang 2,2 ô, bắt điểm theo ô. Bấm mở trang thật trên dienmayxanh.com ở tab mới (bản dựng chưa có các trang này) — `<a href>` thật,
 * trong trang mẫu vùng đang mở chuyển lệnh qua `onNavigate`. Viết lại từ `home-deal-stores` trong `dmx/DMXHome.dc.html`.
 */
export function HomeDealStores() {
  return (
    <section data-id="home-deal-stores" aria-labelledby="home-deal-stores-title" className="text-text-primary">
      <h2 id="home-deal-stores-title" className="mb-sm text-lg leading-6 font-semibold uppercase">
        Gian hàng ưu đãi
      </h2>
      <div
        data-id="home-deal-stores-list"
        className="no-scrollbar grid snap-x snap-mandatory auto-cols-[calc((100%_-_16px)/2.2)] grid-flow-col gap-sm overflow-x-auto lg:grid-flow-row lg:grid-cols-4 lg:overflow-visible"
      >
        {HOME_DEAL_STORES.map((d) => (
          <a
            key={d.slug}
            data-id={`home-deal-stores-${d.slug}`}
            href={d.href}
            target="_blank"
            rel="noopener"
            aria-label={`Gian hàng ưu đãi ${d.label} (mở dienmayxanh.com)`}
            className="block aspect-[656/1064] snap-start overflow-hidden rounded-2xl bg-bg-subtle hover:shadow-popover"
          >
            <img src={d.img} alt="" aria-hidden loading="lazy" className="block size-full object-cover" />
          </a>
        ))}
      </div>
    </section>
  );
}
