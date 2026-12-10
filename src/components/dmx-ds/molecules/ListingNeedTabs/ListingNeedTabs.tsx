import { TIVI_NEEDS } from '@/data/dmx-ds/coreflow/listing';

interface ListingNeedTabsProps {
  /** Nhu cầu đang chọn (slug) — CHỈ CHỌN 1 (QC 2026-11-03). `null` = chưa chọn */
  value: string | null;
  /** Bấm thẻ khác → slug thẻ đó (cha gỡ bộ lọc của thẻ cũ, bật bộ lọc thẻ mới) · bấm lại thẻ đang chọn → `null` */
  onChange: (slug: string | null) => void;
  needs?: typeof TIVI_NEEDS;
  /** Số thẻ hiện 1–4 (QC 2026-11-10: Content khai báo theo Cấu hình; Họp SEO 2026-11-10: tối đa 4). Mặc định 4 */
  count?: 1 | 2 | 3 | 4;
}

/**
 * Hàng thẻ "Bộ lọc nhanh" theo nhu cầu trên trang ngành: ảnh minh hoạ 112px bo 12 + tên nhu cầu; bấm bật đúng bộ lọc của thẻ (vd "Tivi xem bóng đá" → 120Hz).
 * · QC 2026-11-03: CHỈ CHỌN 1 — chọn thẻ mới thì bỏ thẻ cũ, bấm lại thẻ đang chọn = bỏ chọn.
 * · QC 2026-11-10: thẻ rộng CỐ ĐỊNH = khổ 4 thẻ (desktop `(100% − 3 × 12) / 4`, mobile 168) — 1–4 thẻ đều không giãn; mobile tràn thì cuộn ngang.
 * · Thẻ đang chọn: nền xanh nhạt + viền xanh 2px · chưa chọn: nền trắng viền xám 1px.
 * Ảnh minh hoạ AI của prototype (`listing-tivi-needs-v1`). Viết lại từ `listing-need-tabs` trong `dmx/DMXListing.dc.html` (đồng bộ 2026-11-16).
 */
export function ListingNeedTabs({ value, onChange, needs = TIVI_NEEDS, count = 4 }: ListingNeedTabsProps) {
  return (
    <div data-id="listing-need-tabs" className="no-scrollbar -m-xs flex gap-sm overflow-x-auto p-xs lg:gap-md">
      {needs.slice(0, count).map((n) => {
        const on = value === n.slug;
        return (
          <button
            key={n.slug}
            type="button"
            data-id={`listing-need-${n.slug}`}
            aria-pressed={on}
            onClick={() => onChange(on ? null : n.slug)}
            className={`flex w-42 min-w-42 flex-none cursor-pointer flex-col gap-sm rounded-2xl p-1.5 text-left text-text-primary ring-inset lg:w-[calc((100%_-_36px)/4)] ${
              on ? 'bg-brand-subtle ring-2 ring-action' : 'bg-bg-surface ring-1 ring-border-light'
            }`}
          >
            <img src={n.image} alt={n.alt} width={434} height={224} decoding="async" className="block h-28 w-full rounded-xl object-cover" />
            <span className="block px-xs pb-0.5 text-sm font-medium text-pretty">{n.title}</span>
          </button>
        );
      })}
    </div>
  );
}
