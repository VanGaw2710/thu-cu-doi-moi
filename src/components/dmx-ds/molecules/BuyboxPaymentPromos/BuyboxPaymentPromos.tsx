import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { CORE_PAY_PROMOS, type CoreProduct } from '@/data/dmx-ds/coreflow';

interface BuyboxPaymentPromosProps {
  /** SP đang xem — ưu đãi ngân hàng THẬT (`paymentOffers`) đứng trước cổng ví [Mock]. Bỏ trống = chỉ cổng ví */
  product?: CoreProduct;
}

/**
 * Khối "Ưu đãi thanh toán" trong thẻ buybox PDP (ngăn bằng đường kẻ trên, dời lên trên Gói dịch vụ — QC 2026-10-19): dải thẻ CUỘN NGANG, bắt điểm theo thẻ.
 * Mỗi thẻ: logo THẬT 40px (ngân hàng / Visa — cổng chưa có logo giữ ô chữ, KHÔNG bịa logo; chữ giữ sàn 12px nên ô nới ngang, prototype thu 10px) · tiêu đề 1 dòng · điều kiện tối đa 2 dòng · chevron;
 * thẻ ôm theo độ dài tiêu đề, dòng điều kiện không đẩy rộng thẻ (QC 2026-10-20); rê thẻ lên xanh (QC 2026-10-19).
 * Tách từ `PDPBuybox` (2026-10-28), viết lại từ `pdp-payment-promo` trong `dmx/DMXPDPBuybox.dc.html`.
 */
export function BuyboxPaymentPromos({ product }: BuyboxPaymentPromosProps) {
  const list = [...(product?.paymentOffers ?? []), ...CORE_PAY_PROMOS];
  return (
    <div data-id="pdp-payment-promo" className="mt-md border-t border-border-light pt-md">
      <div className="mb-sm text-cf-promo font-semibold">Ưu đãi thanh toán ({list.length})</div>
      {/* Tràn ra 2 mép thẻ (-mx-lg) để thẻ cuối lộ một phần — gợi ý còn cuộn được */}
      <div role="list" aria-label="Ưu đãi thanh toán" className="no-scrollbar -mx-lg flex snap-x snap-mandatory scroll-px-lg gap-sm overflow-x-auto px-lg">
        {list.map((x, i) => (
          <div
            key={x.gate + i}
            role="listitem"
            className="flex max-w-[calc(100%_-_24px)] flex-none cursor-pointer snap-start items-center gap-2.5 rounded-lg bg-cf-hover py-2.5 pr-sm pl-md transition-[background-color,box-shadow] duration-120 hover:bg-brand-subtle hover:ring-1 hover:ring-action hover:ring-inset"
          >
            {x.logo ? (
              <img src={x.logo} alt={`Logo ${x.gate}`} loading="lazy" className="size-10 flex-none rounded-md bg-bg-surface object-contain p-xs ring-1 ring-border-light ring-inset" />
            ) : (
              <span role="img" aria-label={`Logo ${x.gate}`} className="flex h-10 min-w-10 flex-none items-center justify-center rounded-md bg-bg-surface px-1 text-center text-xs leading-none font-bold whitespace-nowrap text-cf-ink-2 ring-1 ring-border-light ring-inset">
                {x.gate}
              </span>
            )}
            <span className="flex min-w-36 flex-auto flex-col gap-px">
              <span className="truncate text-cf-promo font-semibold">{x.title}</span>
              <span className="line-clamp-2 text-xs text-cf-ink-2 contain-inline-size">{x.cond}</span>
            </span>
            <IconChevronRightLineMedium className="size-4 flex-none text-text-secondary" />
          </div>
        ))}
      </div>
    </div>
  );
}
