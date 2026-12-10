import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { Badge } from '@/components/dmx-ds/atoms/Badge/Badge';

export const metadata: Metadata = { title: 'Badge' };

export default function Page() {
  return (
    <DocsPage href="/components/badge" title="Badge" lead="Nhãn / tag 1 dòng, chữ 12px, bo 4px.">
      <DocsDemo id="tone" title="Tông màu"
        source="src/components/atoms/Badge/Badge.tsx"
        dataId="badge-tones"
        code={`<Badge>Trả góp 0%</Badge>
<Badge tone="neutral-strong">Online giá rẻ</Badge>
<Badge tone="price">-25%</Badge>`}
      >
        <Badge dataId="badge-tones-neutral">Trả góp 0%</Badge>
        <Badge tone="neutral-strong" dataId="badge-tones-neutral-strong">Online giá rẻ</Badge>
        <Badge tone="price" dataId="badge-tones-price">-25%</Badge>
      </DocsDemo>
      <p>
        Ngoại lệ không dùng Badge: <InlineCode>pdp-gallery-badge</InlineCode> (BRD khoá — pill + shadow-edge-badge). Nhãn{' '}
        <InlineCode>text-[10px]</InlineCode> hiện có là câu hỏi mở, chưa đưa vào Badge.
      </p>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="Badge"
        dataId="badge"
        props={[
          { name: 'tone', type: "'neutral' | 'neutral-strong' | 'price'", defaultValue: "'neutral'", description: 'neutral = nền xám chữ phụ · neutral-strong = chữ chính đậm · price = nền đỏ giá chữ trắng.' },
          { name: 'dataId', type: 'string', description: 'Gắn nguyên văn vào data-id.' },
          { name: 'className', type: 'string', description: 'Chỉ class bố cục (self-start, shrink-0…).' },
          { name: 'children', type: 'ReactNode', description: 'Nội dung nhãn.' },
        ]}
      />
    </DocsPage>
  );
}
