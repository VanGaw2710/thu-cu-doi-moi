import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';

export const metadata: Metadata = { title: 'Cách dùng' };

const DONTS = [
  'Hardcode hex / px trong .tsx — dùng class sinh từ token.',
  'Dùng emoji hoặc ký tự Unicode làm icon — dùng component icon DS trong atoms/Icon/icons.',
  'Copy / import code từ _ds/ (.jsx, _ds_bundle.js) — chỉ lấy token + rule + asset.',
  'Truyền class màu / bo / cao vào className của primitive để đè — className chỉ cho bố cục.',
  'Thêm UI library ngoài (MUI, Chakra, Ant Design, Bootstrap…).',
  'Làm mất data-id khi thay markup.',
];

export default function Page() {
  return (
    <DocsPage
      href="/getting-started/usage"
      title="Cách dùng"
      lead="Token sinh class Tailwind, primitive ghép từ class đó. Nắm 4 rule dưới đây là đủ để dùng DS đúng."
    >
      <DocsHeading id="token">Token → class Tailwind</DocsHeading>
      <p>
        Mọi token nằm trong <InlineCode>@theme</InlineCode> của <InlineCode>src/app/globals.css</InlineCode>. Tailwind v4 tự sinh class theo tên:
        token <InlineCode>--color-action</InlineCode> → <InlineCode>bg-action</InlineCode>, <InlineCode>text-action</InlineCode>,{' '}
        <InlineCode>border-action</InlineCode>.
      </p>
      <DocsCode
        dataId="usage-token"
        code={`@theme {
  --color-*: initial;          /* tắt palette mặc định Tailwind */
  --color-action: #2a83e9;     /* live DMX: primary-600 — nền CTA */
  --radius-md: 8px;
  --spacing-lg: 16px;
}

<div className="rounded-md bg-action p-lg text-text-inverse" />`}
      />
      <p className="mt-md">
        <InlineCode>--color-*: initial</InlineCode> đang bật nên <InlineCode>bg-white</InlineCode>, <InlineCode>text-gray-500</InlineCode>,{' '}
        <InlineCode>shadow-sm</InlineCode>… <strong>không tồn tại</strong> — dùng sẽ âm thầm không sinh CSS, build vẫn pass.
      </p>

      <DocsHeading id="component">Dùng primitive</DocsHeading>
      <p>Mỗi primitive là một thư mục trong <InlineCode>src/components/atoms/</InlineCode>. Import theo đường dẫn đầy đủ:</p>
      <DocsCode
        dataId="usage-import"
        code={`import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconShoppingCartLine } from '@/components/dmx-ds/atoms/Icon/icons';

<Button dataId="pdp-buy-btn">
  <IconShoppingCartLine className="size-4" />
  Thêm vào giỏ
</Button>`}
      />

      <DocsHeading id="data-id">Quy ước data-id</DocsHeading>
      <p>
        Mọi phần tử có ý nghĩa mang <InlineCode>data-id</InlineCode> dạng <InlineCode>{'{page|component}-{block}-{element}'}</InlineCode>, chữ thường,
        gạch nối. Component tái dùng nhận prop <InlineCode>dataId</InlineCode> — atom đơn gắn nguyên văn, component nhiều phần dùng làm tiền tố.
      </p>

      <DocsHeading id="khong-duoc">Không được làm</DocsHeading>
      <ul data-id="usage-donts" className="flex flex-col gap-sm">
        {DONTS.map((d) => (
          <li key={d} className="rounded-md border-l-4 border-error bg-error-bg px-lg py-sm text-sm">
            {d}
          </li>
        ))}
      </ul>

      <DocsHeading id="bay-tailwind">Bẫy Tailwind v4</DocsHeading>
      <ul className="flex list-disc flex-col gap-sm pl-xl">
        <li>Class trỏ tới token không tồn tại không báo lỗi — đối chiếu CSS build khi thêm class mới.</li>
        <li>
          Spacing có tên đè cả <InlineCode>max-w-*</InlineCode>: <InlineCode>max-w-md</InlineCode> ra 12px. Không dùng{' '}
          <InlineCode>w- / max-w-{'{xs..xl}'}</InlineCode>.
        </li>
        <li>
          Class ghép động (<InlineCode>{'bg-${tone}'}</InlineCode>) không sinh CSS — dùng map tĩnh chứa nguyên tên class.
        </li>
        <li>
          Utility <InlineCode>display</InlineCode> xếp theo alphabet: <InlineCode>hidden</InlineCode> thua <InlineCode>inline-flex</InlineCode> — muốn ẩn
          Button thì bọc span ngoài.
        </li>
      </ul>
    </DocsPage>
  );
}
