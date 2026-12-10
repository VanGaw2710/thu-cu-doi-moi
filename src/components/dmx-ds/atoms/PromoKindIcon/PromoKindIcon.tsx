export type PromoKind = 'voucher' | 'promotion' | 'bundle';

const SRC: Record<PromoKind, string> = {
  voucher: '/brands/promo-icons/IconVoucher.svg',
  promotion: '/brands/promo-icons/IconPromotion.svg',
  bundle: '/brands/promo-icons/IconBundleDeals.svg',
};

interface PromoKindIconProps {
  /** `voucher` = phiếu mua hàng (vé tick) · `promotion` = khuyến mãi theo giá trị giỏ / giảm tiền (huy hiệu tick) · `bundle` = áp đồng thời cả 2 (BundleDeals) */
  kind: PromoKind;
  /** Cỡ — Tailwind class, mặc định `size-4` (dòng "Đã áp dụng …" dưới giá buybox) */
  className?: string;
  dataId?: string;
}

/**
 * Icon loại ưu đãi ĐMX (QC 2026-11-05, file Figma do PO gửi) — dùng đồng bộ ô SP (OSP) và buybox PDP.
 * Icon nhiều màu (gradient xanh ĐMX cứng) → file SVG `public/brands/promo-icons/` + `<img>` (Icon rule: không đưa màu cứng vào src/).
 * Để ngoài `public/brands/icons/` vì thư mục đó do `gen-icons.mjs` xoá + sinh lại. `<img>` cũng tránh bẫy trùng id `linearGradient` khi nhiều icon cùng trang.
 * Chỉ trang trí (`alt=""`) — nghĩa nằm ở chữ đi kèm ("Đã áp dụng voucher" …).
 */
export function PromoKindIcon({ kind, className = 'size-4', dataId }: PromoKindIconProps) {
  return <img src={SRC[kind]} alt="" aria-hidden width={24} height={24} data-id={dataId} data-kind={kind} className={`block flex-none ${className}`} />;
}
