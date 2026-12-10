/**
 * Banner hãng "Nâng tầm tổ ấm cùng Điện Máy XANH" trang chủ: 1 ảnh 3:1 toàn bề ngang, bo 24 desktop / 12 mobile, nền xanh khi ảnh chưa tải. Ảnh DỰNG (chiến dịch 2026-10-15).
 * Viết lại từ `home-brand-banner` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeBrandBanner() {
  return (
    <section data-id="home-brand-banner" role="img" aria-label="Nâng tầm tổ ấm cùng Điện Máy XANH — Giảm giá đến 50%" className="aspect-3/1 w-full overflow-hidden rounded-lg bg-action lg:rounded-dialog">
      <img data-id="home-brand-banner-image" src="/coreflow/home/campaign/brand.webp" alt="" aria-hidden loading="lazy" className="block size-full object-contain" />
    </section>
  );
}
