interface ListingSeriesProps {
  /** Dòng SP của các hãng đang chọn (`seriesOptions(list, brands)`) — rỗng → không render */
  options: { label: string; count: number }[];
  /** Dòng đang lọc — chọn nhiều được */
  value: string[];
  onToggle: (label: string) => void;
}

/**
 * Cụm "Dòng sản phẩm" trang ngành (QC 2026-11-10): khách đã chọn Hãng → hiện các dòng của hãng đó NGAY TRÊN thanh sắp xếp (vd "LG QNED (4)" · "LG OLED (3)"),
 * bấm = lọc SP cùng dòng (chọn nhiều). Chỉ hiện khi lọc ra được tập con (≥ 2 dòng, hoặc 1 dòng không phủ hết — QC 2026-11-12). Bỏ hãng → bỏ luôn lọc dòng.
 * Chip cao 32 bo 8 (rule nút Core Flow ≤ 36), chữ 13: chọn = nền xanh nhạt viền xanh · chưa chọn = nền trắng viền xám; số SP chữ xám.
 * Dòng SP suy từ tên SP THẬT (`seriesOf`, catalog-data.js). Viết lại từ `listing-series` trong `dmx/DMXListing.dc.html` (2026-11-16).
 */
export function ListingSeries({ options, value, onToggle }: ListingSeriesProps) {
  if (!options.length) return null;
  return (
    <div data-id="listing-series" role="group" aria-label="Dòng sản phẩm của hãng" className="no-scrollbar -mx-0.5 flex gap-sm overflow-x-auto px-0.5 pt-sm">
      {options.map((o, k) => {
        const on = value.includes(o.label);
        return (
          <button
            key={o.label}
            type="button"
            data-id={`listing-series-chip-${k + 1}`}
            aria-pressed={on}
            onClick={() => onToggle(o.label)}
            className={`flex h-8 flex-none cursor-pointer items-center gap-xs rounded-md px-md text-cf-promo font-medium whitespace-nowrap ring-1 ring-inset ${
              on ? 'bg-brand-subtle text-link ring-action' : 'bg-bg-surface text-text-primary ring-cf-control-line'
            }`}
          >
            {o.label}
            <span className="font-normal text-text-secondary">({o.count})</span>
          </button>
        );
      })}
    </div>
  );
}
