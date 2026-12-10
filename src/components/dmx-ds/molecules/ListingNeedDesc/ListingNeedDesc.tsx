import { TIVI_NEEDS, needDescPoints } from '@/data/dmx-ds/coreflow/listing';

interface ListingNeedDescProps {
  /** slug nhu cầu đang bật (cùng `value` của ListingNeedTabs). Rỗng → không render */
  value: string[];
}

/**
 * Thẻ "Tiêu chí cho {nhu cầu}" ngay dưới hàng thẻ Nhu cầu trang ngành — CHỈ khi có nhu cầu đang bật (QC 2026-10-21): nền gradient nhạt xanh → hồng bo 16,
 * tiêu đề 14 đậm + danh sách tiêu chí 13. Chọn nhiều thẻ → GỘP 1 khối (tên nhu cầu nối "+"). QC 2026-11-02: tối đa 5 tiêu chí, KHÔNG cộng dồn — lấy xen kẽ
 * tiêu chí thứ i của từng nhu cầu (mỗi nhu cầu ≥ 1 dòng), bỏ trùng. Từ QC 2026-11-03 thẻ Nhu cầu chỉ chọn 1 → trang ngành luôn 1 nhu cầu; gộp còn cho URL cũ / docs.
 * Nội dung DỰNG (tivi viết riêng).
 * Viết lại từ `needDescs` trong `dmx/DMXListing.dc.html` (2026-10-29).
 */
export function ListingNeedDesc({ value }: ListingNeedDescProps) {
  const on = TIVI_NEEDS.filter((n) => value.includes(n.slug));
  if (!on.length) return null;
  const title = 'Tiêu chí cho ' + on.map((n) => n.title.replace(/^./, (c) => c.toLowerCase())).join(' + ');
  const points = needDescPoints(value);
  return (
    <section data-id={`listing-need-desc-${on.map((n) => n.slug).join('-')}`} aria-label={title} className="mt-sm rounded-2xl bg-linear-110 from-action/10 to-cf-ai-pink/8 px-lg py-md text-text-primary">
      <div className="text-sm font-semibold">{title}</div>
      <ul className="mt-1.5 flex list-disc flex-col gap-xs pl-4.5 text-cf-promo leading-4.75">
        {points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
    </section>
  );
}
