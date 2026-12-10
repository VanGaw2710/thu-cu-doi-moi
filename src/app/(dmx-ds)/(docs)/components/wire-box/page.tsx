import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { WireBox } from '@/components/dmx-ds/atoms/WireBox/WireBox';

export const metadata: Metadata = { title: 'WireBox' };

export default function Page() {
  return (
    <DocsPage href="/components/wire-box" title="WireBox" lead="Khung xám 2 đường chéo thay cho asset chưa có thật (banner, logo hãng, ảnh bài viết). Không bịa asset.">
      <DocsDemo id="vi-du" title="Ví dụ"
        source="src/components/atoms/WireBox/WireBox.tsx"
        dataId="wire-box-examples"
        code={`<WireBox label="Banner" className="aspect-[3/1] w-full" />
<WireBox label="Logo" className="size-20" />
<WireBox className="size-20 rounded-full" />`}
      >
        <WireBox label="Banner" dataId="wire-box-examples-banner" className="aspect-[3/1] w-full" />
        <WireBox label="Logo" dataId="wire-box-examples-logo" className="size-20" />
        <WireBox dataId="wire-box-examples-plain" className="size-20 rounded-full" />
      </DocsDemo>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="WireBox"
        dataId="wire-box"
        props={[
          { name: 'label', type: 'string', description: 'Nhãn mô tả khối. Bỏ trống = khối trơn.' },
          { name: 'className', type: 'string', description: 'Kích thước / tỉ lệ / bo góc.' },
          { name: 'dataId', type: 'string', description: 'Định danh vị trí theo quy ước data-id.' },
        ]}
      />
    </DocsPage>
  );
}
