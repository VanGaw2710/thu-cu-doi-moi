import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsDemo } from '@/components/dmx-ds/molecules/DocsDemo/DocsDemo';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { Logo } from '@/components/dmx-ds/atoms/Logo/Logo';

export const metadata: Metadata = { title: 'Logo & thương hiệu' };

const MARKS = [
  { file: 'logo-dmx-lockup.svg', name: 'Lockup', note: 'Dấu + chữ — header nền xanh', dark: true },
  { file: 'logo-dmx-icon.svg', name: 'Icon', note: 'Biểu tượng vuông', dark: false },
  { file: 'avt-mascot.svg', name: 'Mascot', note: 'Avatar Trợ lý ĐMX (AiAvatar)', dark: false },
];

const GROUP = [
  { file: 'tgdd.png', name: 'Thế Giới Di Động' },
  { file: 'topzone.png', name: 'TopZone' },
  { file: 'bhx.png', name: 'Bách hoá XANH' },
  { file: 'an-khang.png', name: 'An Khang' },
  { file: 'ava-kids.png', name: 'AVAKids' },
  { file: 'erablue.png', name: 'Erablue' },
  { file: 'tho-dien-may-xanh.png', name: 'Thợ Điện máy XANH' },
  { file: 'viec-lam.png', name: 'Việc làm' },
];

export default function Page() {
  return (
    <DocsPage
      href="/foundations/brand"
      title="Logo & thương hiệu"
      lead="Logo ĐMX và thương hiệu cùng tập đoàn trong public/brands — lấy từ DS, đã bỏ metadata C2PA."
    >
      <DocsDemo id="logo" title="Logo component" source="src/components/atoms/Logo/Logo.tsx" dataId="brand-logo" surface="subtle" followTheme code={`import { Logo } from '@/components/dmx-ds/atoms/Logo/Logo';\n\n<Logo className="h-10" />`}>
        <span className="rounded-md bg-header p-lg">
          <Logo className="h-10" />
        </span>
        <span className="rounded-md bg-header p-md">
          <Logo className="h-6" />
        </span>
      </DocsDemo>
      <p>
        Chỉ truyền chiều cao (<InlineCode>h-*</InlineCode>) — chiều rộng tự theo tỉ lệ 532 : 92. Lockup dùng trên nền <InlineCode>bg-header</InlineCode>.
      </p>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="file-logo" flush>File logo ĐMX</DocsHeading>} dataId="brand-marks" previewFollowsTheme tabs={[{ id: 'preview', content: (
<div data-id="brand-marks" className="grid gap-md sm:grid-cols-3">
        {MARKS.map((m) => (
          <figure key={m.file} data-id={`brand-marks-${m.name.toLowerCase()}`} className="overflow-hidden rounded-lg border border-border-light">
            <div className={`flex h-32 items-center justify-center p-lg ${m.dark ? 'bg-header' : 'bg-bg-subtle'}`}>
              <img src={`/brands/${m.file}`} alt={m.name} className="max-h-full w-auto" />
            </div>
            <figcaption className="flex flex-col gap-0.5 p-md">
              <span className="font-semibold text-heading">{m.name}</span>
              <span className="font-mono text-xs text-text-secondary">{m.file}</span>
              <span className="text-xs text-text-secondary">{m.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="brand-marks-values" rows={MARKS.map((m) => ({ token: m.name, value: `/brands/${m.file}`, note: m.note }))} />) }, { id: 'code', content: <DocsCode dataId="brand-marks-code" flush code={`<img src="/brands/logo-dmx-lockup.svg" alt="Điện máy XANH" className="h-10 w-auto" />  {/* trên nền bg-header */}`} /> }]} />
      </section>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="tap-doan" flush>Thương hiệu tập đoàn MWG</DocsHeading>} dataId="brand-group" previewFollowsTheme tabs={[{ id: 'preview', content: (
<div data-id="brand-group" className="grid grid-cols-2 gap-md sm:grid-cols-4">
        {GROUP.map((g) => (
          <figure key={g.file} data-id={`brand-group-${g.file.replace('.png', '')}`} className="flex flex-col items-center gap-sm rounded-lg border border-border-light p-lg">
            <img src={`/brands/${g.file}`} alt={g.name} className="h-10 w-auto" />
            <figcaption className="text-center text-xs text-text-secondary">{g.name}</figcaption>
          </figure>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="brand-group-values" rows={GROUP.map((g) => ({ token: g.name, value: `/brands/${g.file}` }))} />) }, { id: 'code', content: <DocsCode dataId="brand-group-code" flush code={`<img src="/brands/tgdd.png" alt="Thế Giới Di Động" className="h-10 w-auto" />`} /> }]} />
      </section>

      <DocsHeading id="asset-thieu">Asset chưa có</DocsHeading>
      <p>
        Banner, logo hãng, ảnh bài viết chưa có thật → dùng <InlineCode>WireBox</InlineCode> (khung xám 2 đường chéo). Không bịa asset.
      </p>
    </DocsPage>
  );
}
