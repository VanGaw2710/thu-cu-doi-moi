import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { DeliveryBadge } from '@/components/dmx-ds/atoms/DeliveryBadge/DeliveryBadge';

export const metadata: Metadata = { title: 'DeliveryBadge' };

export default function Page() {
  return (
    <DocsPage
      href="/components/delivery-badge"
      title="DeliveryBadge"
      lead="Badge giao hàng trên card sản phẩm: đuôi cong + xe tải SVG, phần chữ là text thật trên nền gradient đỏ cam."
    >
      <DocsDemo id="size" title="Kích thước"
        source="src/components/atoms/DeliveryBadge/DeliveryBadge.tsx"
        dataId="delivery-badge-sizes"
        code={`<DeliveryBadge label="2 giờ" />
<DeliveryBadge label="6 giờ" />
<DeliveryBadge label="2 giờ" size="lg" />`}
      >
        <DeliveryBadge label="2 giờ" dataId="delivery-badge-sizes-sm-2h" />
        <DeliveryBadge label="6 giờ" dataId="delivery-badge-sizes-sm-6h" />
        <DeliveryBadge label="2 giờ" size="lg" dataId="delivery-badge-sizes-lg" />
      </DocsDemo>
      <p>
        &quot;2 giờ&quot; cho nhóm không lắp đặt · &quot;6 giờ&quot; cho nhóm CE. Badge giao hàng <strong>luôn nằm hàng riêng</strong> dưới hàng sao · đã
        bán (PO chốt 2026-10-07). Gradient lấy từ token <InlineCode>delivery-from / mid / to</InlineCode>.
      </p>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="DeliveryBadge"
        dataId="delivery-badge"
        props={[
          { name: 'label', type: 'string', description: 'Bắt buộc. Thời gian giao, co giãn theo độ dài chữ.' },
          { name: 'size', type: "'sm' | 'lg'", defaultValue: "'sm'", description: 'sm = 18px card lưới · lg = 24px chữ 16 (Product Card trang chủ v2).' },
          { name: 'dataId', type: 'string', description: 'Gắn nguyên văn vào data-id.' },
        ]}
      />
    </DocsPage>
  );
}
