import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconShoppingCartLine, IconArrowRightLine } from '@/components/dmx-ds/atoms/Icon/icons';

export const metadata: Metadata = { title: 'Button' };

export default function Page() {
  return (
    <DocsPage
      href="/components/button"
      title="Button"
      lead="Nút hành động. Mặc định bo pill, cao 40px. Focus dùng rule global :focus-visible — không tự vẽ ring."
    >
      <DocsDemo id="variant" title="Biến thể" note={<><InlineCode>primary</InlineCode> cho hành động chính (1 nút / khối) · <InlineCode>outline</InlineCode> hành động phụ ·{' '}
        <InlineCode>neutral</InlineCode> &quot;Xem thêm&quot; · <InlineCode>text</InlineCode> link-nút · <InlineCode>buy</InlineCode> nền cam &quot;Mua
        ngay&quot; sticky bar mobile PDP.</>}
        source="src/components/atoms/Button/Button.tsx"
        dataId="button-variants"
        code={`<Button dataId="demo-primary">Thêm vào giỏ</Button>
<Button variant="outline" dataId="demo-outline">Trả góp 0%</Button>
<Button variant="neutral" dataId="demo-neutral">Xem thêm 24 sản phẩm</Button>
<Button variant="text" dataId="demo-text">Xem chi tiết</Button>
<Button variant="buy" dataId="demo-buy">Mua ngay</Button>`}
      >
        <Button dataId="button-variants-primary">Thêm vào giỏ</Button>
        <Button variant="outline" dataId="button-variants-outline">Trả góp 0%</Button>
        <Button variant="neutral" dataId="button-variants-neutral">Xem thêm 24 sản phẩm</Button>
        <Button variant="text" dataId="button-variants-text">Xem chi tiết</Button>
        <Button variant="buy" dataId="button-variants-buy">Mua ngay</Button>
      </DocsDemo>

      <DocsDemo id="size" title="Kích thước"
        source="src/components/atoms/Button/Button.tsx"
        dataId="button-sizes"
        code={`<Button size="sm" dataId="demo-sm">Nhỏ · 32</Button>
<Button size="md" dataId="demo-md">Vừa · 40</Button>
<Button size="lg" dataId="demo-lg">Lớn · 48</Button>`}
      >
        <Button size="sm" dataId="button-sizes-sm">Nhỏ · 32</Button>
        <Button size="md" dataId="button-sizes-md">Vừa · 40</Button>
        <Button size="lg" dataId="button-sizes-lg">Lớn · 48</Button>
      </DocsDemo>

      <DocsDemo id="shape" title="Hình dạng"
        source="src/components/atoms/Button/Button.tsx"
        dataId="button-shapes"
        code={`<Button shape="pill" dataId="demo-pill">Pill</Button>
<Button shape="rounded" dataId="demo-rounded">Rounded 8px</Button>
<Button shape="scaled" size="lg" dataId="demo-scaled">Scaled (48 → bo 12)</Button>
<Button shape="block" variant="outline" dataId="demo-block">
  Block — nút nhiều dòng<br />bo 8px, cao theo nội dung
</Button>`}
      >
        <Button shape="pill" dataId="button-shapes-pill">Pill</Button>
        <Button shape="rounded" dataId="button-shapes-rounded">Rounded 8px</Button>
        <Button shape="scaled" size="lg" dataId="button-shapes-scaled">Scaled (48 → bo 12)</Button>
        <Button shape="block" variant="outline" dataId="button-shapes-block">
          Block — nút nhiều dòng
          <br />
          bo 8px, cao theo nội dung
        </Button>
      </DocsDemo>

      <DocsDemo id="icon" title="Kèm icon"
        source="src/components/atoms/Button/Button.tsx"
        dataId="button-icons"
        code={`<Button dataId="demo-cart">
  <IconShoppingCartLine className="size-4" />
  Thêm vào giỏ
</Button>
<Button variant="outline" dataId="demo-next">
  Tiếp tục
  <IconArrowRightLine className="size-4" />
</Button>`}
      >
        <Button dataId="button-icons-cart">
          <IconShoppingCartLine className="size-4" />
          Thêm vào giỏ
        </Button>
        <Button variant="outline" dataId="button-icons-next">
          Tiếp tục
          <IconArrowRightLine className="size-4" />
        </Button>
      </DocsDemo>

      <DocsDemo id="disabled" title={<>Vô hiệu & chỉ trình bày</>}
        source="src/components/atoms/Button/Button.tsx"
        dataId="button-states"
        code={`<Button disabled dataId="demo-disabled">Hết hàng</Button>
{/* span: chỉ để trình bày (vd "Mua ngay" trên card) — không thành nút thật */}
<Button as="span" dataId="demo-span">Mua ngay</Button>`}
      >
        <Button disabled dataId="button-states-disabled">Hết hàng</Button>
        <Button as="span" dataId="button-states-span">Mua ngay</Button>
      </DocsDemo>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name="Button"
        dataId="button"
        props={[
          { name: 'dataId', type: 'string', description: 'Bắt buộc. Gắn nguyên văn vào data-id.' },
          { name: 'variant', type: "'primary' | 'outline' | 'neutral' | 'text' | 'buy' | 'v2-tab' | 'v2-tab-active'", defaultValue: "'primary'", description: 'Kiểu nút. v2-tab* chỉ cho trang chủ v2.' },
          { name: 'size', type: "'sm' | 'md' | 'lg'", defaultValue: "'md'", description: 'Cao 32 / 40 / 48. Bỏ qua với text và shape="block".' },
          { name: 'shape', type: "'pill' | 'block' | 'rounded' | 'scaled'", defaultValue: "'pill'", description: 'pill = control 1 dòng · block = nhiều dòng bo 8 · rounded = 1 dòng bo 8 · scaled = bo theo cao như Core Flow (32 → 8 · 40 → 10 · 48 → 12, không còn pill — QC 2026-10-19).' },
          { name: 'as', type: "'button' | 'span'", defaultValue: "'button'", description: 'span cho phần tử CHỈ trình bày.' },
          { name: 'className', type: 'string', description: 'Chỉ class bố cục — KHÔNG đè màu / bo / cao.' },
          { name: '...rest', type: 'ButtonHTMLAttributes', description: 'onClick, disabled, type… chuyển xuống <button>.' },
        ]}
      />
    </DocsPage>
  );
}
