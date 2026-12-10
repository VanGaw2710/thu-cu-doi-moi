import { IconGift01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import type { ScenarioComboItem } from '@/data/dmx-ds/coreflow/scenario';

interface ScenarioComboListProps {
  items: ScenarioComboItem[];
}

/** Giá trị quà rút gọn: 400.000 → "400k" · 1.450.000 → "1,45tr" (cắt xuống, tối đa 2 số lẻ — rule tổng DS) */
const shortVnd = (n: number) => (n >= 1e6 ? `${(Math.floor(n / 1e4) / 100).toString().replace('.', ',')}tr` : `${Math.floor(n / 1000)}k`);

/** Tag quà — cùng kiểu tag "Quà 500k" của ProductCard (nền `brand` bo 4 cao 18 · icon quà · chữ 12 đậm trắng) nhưng giá trị theo dữ liệu */
function GiftTag({ value, dataId }: { value: number; dataId: string }) {
  return (
    <span data-id={dataId} className="inline-flex h-4.5 flex-none items-center gap-0.5 rounded-sm bg-brand pr-1 pl-0.5 text-xs font-semibold whitespace-nowrap text-text-inverse">
      <IconGift01Solid className="size-3.5" />
      Quà {shortVnd(value)}
    </span>
  );
}

/** SKU con DỰNG → dạng `CoreProduct` tối thiểu để dùng ProductCard row (không ảnh → WireBox) */
function toProduct(it: ScenarioComboItem, i: number): CoreProduct {
  return {
    id: `combo-${i}`,
    cate: 'combo',
    name: it.name,
    shortName: it.name,
    brand: '',
    image: '',
    price: it.price,
    originalPrice: it.originalPrice,
    discount: Math.round((1 - it.price / it.originalPrice) * 100),
    rating: 0,
    sold: 0,
    imageFit: null,
    flash: false,
    specs: {},
    gallery: [],
    specList: [],
    year: null,
    highlights: [],
    commitments: [],
    installment: null,
    specImages: [],
    paymentOffers: [],
  };
}

/**
 * Khối "Sản phẩm thuộc Combo" của SP combo (bộ dàn loa, đồng hồ cặp): tiêu đề nền xám · mỗi SKU con = OSP NGANG của DS (`ProductCard variant="row"` — QC 2026-11-03)
 * — ảnh + nhãn Giảm · tên 2 dòng · tag "Quà X" · giá. Mua cả combo bằng nút "Mua ngay combo" ở thanh mua.
 * Ảnh SKU con chưa có asset → WireBox (KHÔNG bịa ảnh). Bố cục theo Figma New Core 2026 › "Combo loa" · "Đồng hồ" (node 1962:171558 · 1962:171574).
 */
export function ScenarioComboList({ items }: ScenarioComboListProps) {
  return (
    <section data-id="pdp-scn-combo" aria-label="Sản phẩm thuộc combo" className="mx-lg mb-lg overflow-hidden rounded-xl ring-1 ring-border-light ring-inset">
      <h3 className="bg-bg-subtle px-md py-sm text-cf-promo font-semibold">Sản phẩm thuộc Combo</h3>
      <ul className="flex flex-col gap-sm p-sm">
        {items.map((it, i) => (
          <li key={i} data-id={`pdp-scn-combo-item-${i}`}>
            <ProductCard
              product={toProduct(it, i)}
              variant="row"
              section="pdp-scn-combo"
              showCompare={false}
              tags={it.gift ? <GiftTag value={it.gift} dataId={`pdp-scn-combo-item-${i}-gift`} /> : undefined}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
