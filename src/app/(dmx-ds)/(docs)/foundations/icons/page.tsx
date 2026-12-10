import { dsPath } from '@/data/dmx-ds/ds-path';
import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { PromoKindIcon, type PromoKind } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';
import * as GLYPHS from '@/components/dmx-ds/atoms/Icon/icons';
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

export const metadata: Metadata = { title: 'Icon' };

const PROMO_KINDS: { kind: PromoKind; file: string; use: string }[] = [
  { kind: 'voucher', file: 'IconVoucher.svg', use: 'Phiếu mua hàng' },
  { kind: 'promotion', file: 'IconPromotion.svg', use: 'Khuyến mãi (theo giá trị giỏ / giảm tiền)' },
  { kind: 'bundle', file: 'IconBundleDeals.svg', use: 'Áp đồng thời khuyến mãi và phiếu' },
];

export default function Page() {
  const glyphs = Object.entries(GLYPHS);
  // Icon nhiều màu (fill cứng) — gen-icons.mjs xuất ra public/brands/icons/, dùng bằng <img>
  const multi = readdirSync(dsPath('public/brands/icons')).filter((f) => f.endsWith('.svg')).sort();
  return (
    <DocsPage
      href="/foundations/icons"
      title="Icon"
      lead={`Bộ icon ZEN Kaiz (QC 2026-11-03): ${glyphs.length} icon đơn sắc — glyph ZEN Kaiz, tên ZEN không có giữ glyph DS — mỗi icon 1 component TSX (tree-shake được, render server, sai tên báo lỗi compile) + ${multi.length} icon nhiều màu dạng file SVG.`}
    >
      <DocsHeading id="cach-dung">Cách dùng</DocsHeading>
      <DocsCode
        dataId="icons-usage"
        code={`import { IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';

<IconChevronDownLine className="size-4 text-text-secondary" />  {/* mặc định size-4 */}

// Nhận icon qua prop / map — kiểu chung IconComponent
import type { IconComponent } from '@/components/dmx-ds/atoms/Icon/Icon';
const MENU: Record<string, IconComponent> = { home: IconHome02Line };`}
      />
      <p className="mt-md">
        Màu theo <InlineCode>currentColor</InlineCode>, cỡ qua <InlineCode>size-*</InlineCode>. Icon chỉ để trang trí (<InlineCode>aria-hidden</InlineCode>) —
        nghĩa phải nằm ở chữ hoặc <InlineCode>label</InlineCode> của IconButton cha.
      </p>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="bo-icon" flush>Bộ icon</DocsHeading>} previewFollowsTheme dataId="icons" tabs={[{ id: 'preview', content: (
<div data-id="icons-grid" className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {glyphs.map(([name, Glyph]) => (
          <div
            key={name}
            data-id={`icons-grid-${name}`}
            className="flex flex-col items-center gap-sm rounded-lg border border-border-light p-lg text-center"
          >
            <Glyph className="size-6 text-text-primary" />
            <span className="font-mono text-xs break-all text-text-secondary">{name.replace(/^Icon/, '')}</span>
          </div>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="icons-values" caption="Icon — component trong src/components/atoms/Icon/icons.tsx (sinh tự động)" rows={glyphs.map(([name]) => ({ token: `<${name} />`, value: 'viewBox 0 0 20 20', note: 'fill currentColor · aria-hidden · mặc định size-4' }))} />) }, { id: 'code', content: <DocsCode dataId="icons-code" flush code={`import { ${glyphs.slice(0, 3).map(([n]) => n).join(', ')} } from '@/components/dmx-ds/atoms/Icon/icons';\n\n<${glyphs[0][0]} className="size-5 text-text-secondary" />`} /> }]} />
      </section>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="nhieu-mau" flush>Icon nhiều màu</DocsHeading>} note={<>Định dạng file và logo mạng xã hội có màu cứng → không vào <InlineCode>icons.tsx</InlineCode>. File SVG ở{' '}
        <InlineCode>public/brands/icons/</InlineCode>, dùng bằng <InlineCode>{'<img>'}</InlineCode>.</>}
        dataId="icons-multi"
        tabs={[
          {
            id: 'preview',
            content: (
              <div data-id="icons-multi-grid" className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {multi.map((f) => (
                  <div key={f} data-id={`icons-multi-${f.replace(/\.svg$/, '')}`} className="flex flex-col items-center gap-sm rounded-lg border border-border-light p-lg text-center">
                    <img src={`/brands/icons/${f}`} alt="" className="size-8" />
                    <span className="font-mono text-xs break-all text-text-secondary">{f.replace(/^Icon|\.svg$/g, '')}</span>
                  </div>
                ))}
              </div>
            ),
          },
          {
            id: 'code',
            content: <DocsCode dataId="icons-multi-code" flush code={`<img src="/brands/icons/${multi[0]}" alt="" className="size-6" />\n\n${multi.map((f) => `/brands/icons/${f}`).join('\n')}`} />,
          },
        ]}
      />
      </section>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="uu-dai" flush>Icon loại ưu đãi</DocsHeading>} note={<>3 icon gradient xanh ĐMX (QC 2026-11-05, file Figma PO gửi) cho dòng &quot;Đã áp dụng …&quot; dưới giá buybox và nhãn ưu đãi ô SP — dùng đồng bộ 2 nơi qua atom{' '}
        <InlineCode>PromoKindIcon</InlineCode>. File ở <InlineCode>public/brands/promo-icons/</InlineCode> (KHÔNG để trong{' '}
        <InlineCode>public/brands/icons/</InlineCode> — thư mục đó bị <InlineCode>gen-icons.mjs</InlineCode> xoá + sinh lại).</>}
        dataId="icons-promo"
        tabs={[
          {
            id: 'preview',
            content: (
              <div data-id="icons-promo-grid" className="grid grid-cols-1 gap-sm sm:grid-cols-3">
                {PROMO_KINDS.map((k) => (
                  <div key={k.kind} data-id={`icons-promo-${k.kind}`} className="flex flex-col items-center gap-sm rounded-lg border border-border-light p-lg text-center">
                    <PromoKindIcon kind={k.kind} className="size-8" />
                    <span className="font-mono text-xs text-text-secondary">{k.file}</span>
                    <span className="text-xs text-text-primary">{k.use}</span>
                  </div>
                ))}
              </div>
            ),
          },
          {
            id: 'code',
            content: (
              <DocsCode
                dataId="icons-promo-code"
                flush
                code={`import { PromoKindIcon } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';

<PromoKindIcon kind="voucher" />    {/* phiếu mua hàng */}
<PromoKindIcon kind="promotion" />  {/* khuyến mãi */}
<PromoKindIcon kind="bundle" />     {/* áp đồng thời cả 2 */}`}
              />
            ),
          },
        ]}
      />
      </section>

      <DocsHeading id="them-icon">Cập nhật icon</DocsHeading>
      <p>
        <InlineCode>icons.tsx</InlineCode> và <InlineCode>public/brands/icons/</InlineCode> sinh tự động từ bundle DS trong repo — không sửa tay. DS có icon mới thì
        chạy lại:
      </p>
      <DocsCode dataId="icons-gen" code={`node scripts/gen-icons.mjs _ds/zen-kaiz-design-system-fbdf9302-bcc0-4b38-8695-82f8e02ddef9/_ds_bundle.js`} />

      <DocsHeading id="quy-tac">Quy tắc</DocsHeading>
      <ul className="flex list-disc flex-col gap-sm pl-xl">
        <li>Không dùng emoji / ký tự Unicode (★ ✓ ›) làm icon.</li>
        <li>
          Icon AI / Trợ lý ĐMX = avatar mascot <InlineCode>AiAvatar</InlineCode>, không dùng glyph sao <InlineCode>Stars01Line</InlineCode>.
        </li>
        <li>Icon social nhiều màu → file SVG trong public/brands + img, không đưa màu cứng vào src.</li>
      </ul>
    </DocsPage>
  );
}
