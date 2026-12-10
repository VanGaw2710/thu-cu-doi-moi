import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { AiAvatar } from '@/components/dmx-ds/atoms/AiAvatar/AiAvatar';

export const metadata: Metadata = { title: 'AiAvatar' };

export default function Page() {
  return (
    <DocsPage
      href="/components/ai-avatar"
      title="AiAvatar"
      lead="Icon AI chung: MỌI icon AI / Trợ lý ĐMX dùng avatar mascot thay glyph sao lấp lánh (QC 2026-10-14)."
    >
      <DocsDemo id="size" title="Kích thước"
        source="src/components/atoms/AiAvatar/AiAvatar.tsx"
        dataId="ai-avatar-sizes"
        code={`<AiAvatar />                    {/* mặc định 24px */}
<AiAvatar className="size-8" />
<AiAvatar className="size-12" />`}
      >
        <AiAvatar dataId="ai-avatar-sizes-24" />
        <AiAvatar dataId="ai-avatar-sizes-32" className="size-8" />
        <AiAvatar dataId="ai-avatar-sizes-48" className="size-12" />
      </DocsDemo>

      <DocsDemo id="facing" title="Hướng nhìn" note={<>SVG gốc nhìn sang trái. Avatar đứng <strong>trước</strong> chữ / nội dung (đầu khung chat, màn chào, nhãn) → <InlineCode>facing=&quot;right&quot;</InlineCode> để
        mascot nhìn vào nội dung (QC 2026-10-28).</>}
        source="src/components/atoms/AiAvatar/AiAvatar.tsx"
        dataId="ai-avatar-facing"
        code={`<AiAvatar className="size-12" />                 {/* left — SVG gốc */}
<AiAvatar facing="right" className="size-12" />`}
      >
        <AiAvatar dataId="ai-avatar-facing-left" className="size-12" />
        <AiAvatar dataId="ai-avatar-facing-right" facing="right" className="size-12" />
      </DocsDemo>

      <DocsDemo id="trong-dong" title="Trong dòng chữ"
        source="src/components/atoms/AiAvatar/AiAvatar.tsx"
        dataId="ai-avatar-inline"
        code={`<span className="flex items-center gap-sm text-sm font-semibold">
  <AiAvatar facing="right" />
  Trợ lý ĐMX tóm tắt
</span>`}
      >
        <span data-id="ai-avatar-inline-label" className="flex items-center gap-sm text-sm font-semibold text-heading">
          <AiAvatar facing="right" />
          Trợ lý ĐMX tóm tắt
        </span>
      </DocsDemo>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="AiAvatar"
        dataId="ai-avatar"
        props={[
          { name: 'facing', type: "'left' | 'right'", defaultValue: "'left'", description: 'left = SVG gốc · right = lật ngang, dùng khi avatar đứng trước chữ.' },
          { name: 'className', type: 'string', defaultValue: "'size-6'", description: 'Chỉ class kích thước / bố cục.' },
          { name: 'dataId', type: 'string', description: 'Gắn nguyên văn vào data-id.' },
        ]}
      />
    </DocsPage>
  );
}
