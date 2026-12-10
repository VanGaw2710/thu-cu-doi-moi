import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { IconButton } from '@/components/dmx-ds/atoms/IconButton/IconButton';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium, IconSearchMdLine } from '@/components/dmx-ds/atoms/Icon/icons';

export const metadata: Metadata = { title: 'IconButton' };

export default function Page() {
  return (
    <DocsPage href="/components/icon-button" title="IconButton" lead="Nút tròn chỉ có icon. label bắt buộc — đó là tên nút cho trình đọc màn hình.">
      <DocsDemo id="variant" title="Biến thể"
        source="src/components/atoms/IconButton/IconButton.tsx"
        dataId="icon-button-variants"
        surface="subtle"
        code={`<IconButton label="Đóng" dataId="demo-close"><CloseIcon className="size-5" /></IconButton>
<IconButton label="Sau" variant="raised" dataId="demo-next">
  <IconChevronRightLineMedium className="size-5" />
</IconButton>`}
      >
        <IconButton label="Đóng" dataId="icon-button-variants-ghost">
          <CloseIcon className="size-5" />
        </IconButton>
        <IconButton label="Trước" variant="raised" dataId="icon-button-variants-raised-prev">
          <IconChevronLeftLineMedium className="size-5" />
        </IconButton>
        <IconButton label="Sau" variant="raised" dataId="icon-button-variants-raised-next">
          <IconChevronRightLineMedium className="size-5" />
        </IconButton>
      </DocsDemo>

      <DocsDemo id="inverse" title="Trên nền tối"
        source="src/components/atoms/IconButton/IconButton.tsx"
        dataId="icon-button-inverse"
        surface="inverse"
        code={`<IconButton label="Đóng" variant="ghost-inverse" dataId="demo-close-inverse">
  <CloseIcon className="size-5" />
</IconButton>`}
      >
        <IconButton label="Đóng" variant="ghost-inverse" dataId="icon-button-inverse-close">
          <CloseIcon className="size-5" />
        </IconButton>
        <IconButton label="Tìm kiếm" variant="ghost-inverse" dataId="icon-button-inverse-search">
          <IconSearchMdLine className="size-5" />
        </IconButton>
      </DocsDemo>

      <DocsDemo id="size" title="Kích thước"
        source="src/components/atoms/IconButton/IconButton.tsx"
        dataId="icon-button-sizes"
        surface="subtle"
        code={`<IconButton size="xs" … />  {/* 24 */}
<IconButton size="sm" … />  {/* 36 */}
<IconButton size="md" … />  {/* 40 */}
<IconButton size="lg" … />  {/* 44 — vùng chạm mobile */}`}
      >
        {(['xs', 'sm', 'md', 'lg'] as const).map((s) => (
          <IconButton key={s} label={`Tìm kiếm ${s}`} size={s} variant="raised" dataId={`icon-button-sizes-${s}`}>
            <IconSearchMdLine className="size-4" />
          </IconButton>
        ))}
      </DocsDemo>
      <p>
        Ẩn / hiện theo màn hình: <InlineCode>className=&quot;hidden lg:flex&quot;</InlineCode> chạy được vì gốc là <InlineCode>flex</InlineCode>.
      </p>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="IconButton"
        dataId="icon-button"
        props={[
          { name: 'label', type: 'string', description: 'Bắt buộc khi as="button". Thành aria-label.' },
          { name: 'dataId', type: 'string', description: 'Bắt buộc. Gắn nguyên văn vào data-id.' },
          { name: 'variant', type: "'ghost' | 'ghost-inverse' | 'raised'", defaultValue: "'ghost'", description: 'ghost = nền sáng · ghost-inverse = nền tối · raised = tròn nổi viền + bóng.' },
          { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", defaultValue: "'sm'", description: '24 / 36 / 40 / 44px.' },
          { name: 'as', type: "'button' | 'span'", defaultValue: "'button'", description: 'span = mũi tên chỉ trình bày, aria-hidden, không có label.' },
          { name: 'children', type: 'ReactNode', description: 'Icon — component icon (<IconSearchMdLine />) hoặc CloseIcon.' },
        ]}
      />
    </DocsPage>
  );
}
