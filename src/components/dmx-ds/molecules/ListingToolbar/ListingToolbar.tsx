interface ListingToolbarProps {
  /** Tiêu đề trang ngành — "{Ngành} mới" */
  title: string;
  /** Số SP khớp bộ lọc hiện tại */
  count: number;
}

/**
 * Hàng tiêu đề trang ngành: h1 "{Ngành} mới" 20/28 đậm · bên phải "{n} sản phẩm phù hợp" (đọc lại khi đổi lọc — aria-live).
 * Nằm dưới "Tư vấn nhanh", trên thanh sắp xếp (QC 2026-10-18/21); không padding đáy để sát hàng sắp xếp (QC 2026-10-22).
 * Viết lại từ `listing-toolbar` trong `dmx/DMXListing.dc.html` (2026-10-29).
 */
export function ListingToolbar({ title, count }: ListingToolbarProps) {
  return (
    <div data-id="listing-toolbar" className="flex items-baseline justify-between gap-sm pt-sm text-text-primary">
      <h1 className="text-xl font-semibold">{title}</h1>
      <span aria-live="polite" className="text-cf-promo text-cf-ink-2">
        {count} sản phẩm phù hợp
      </span>
    </div>
  );
}
