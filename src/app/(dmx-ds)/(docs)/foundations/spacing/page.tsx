import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { themeCode, tokensWithPrefix } from '@/data/dmx-ds/docs/tokens';

export const metadata: Metadata = { title: 'Khoảng cách & bo góc' };

export default function Page() {
  const spacing = tokensWithPrefix('spacing-');
  const radius = tokensWithPrefix('radius-');
  const sizes = [...tokensWithPrefix('height-'), ...tokensWithPrefix('container-')];
  return (
    <DocsPage
      href="/foundations/spacing"
      title="Khoảng cách & bo góc"
      lead="5 bước spacing có tên (4 → 24px) dùng cho p-* / m-* / gap-*. Ngoài ra vẫn dùng được thang số Tailwind (p-1 = 4px…)."
    >
      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="spacing" flush>Spacing</DocsHeading>} previewFollowsTheme dataId="spacing" tabs={[{ id: 'preview', content: (
<div data-id="spacing-scale" className="flex flex-col gap-md">
        {spacing.map((t) => {
          const key = t.name.slice('spacing-'.length);
          return (
            <div key={t.name} data-id={`spacing-scale-${key}`} className="flex items-center gap-lg">
              <span className="w-24 shrink-0">
                <InlineCode>{key}</InlineCode>
              </span>
              <span className="w-12 shrink-0 font-mono text-xs text-text-secondary">{t.value}</span>
              {/* Bề ngang thanh = chính token đang minh hoạ */}
              <span className="h-6 rounded-sm bg-action" style={{ width: `var(--${t.name})` }} />
            </div>
          );
        })}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="spacing-values" rows={spacing.map((t) => { const k = t.name.slice(8); return { token: `--${t.name}`, value: t.value, classes: [`p-${k}`, `m-${k}`, `gap-${k}`], note: t.note }; })} />) }, { id: 'code', content: <DocsCode dataId="spacing-code" flush code={themeCode(spacing, `<div className="flex gap-sm p-lg" />  {/* 8px · 16px */}`)} /> }]} />
      </section>
      <p className="mt-lg rounded-md bg-warning-bg px-lg py-md text-sm text-warning-text">
        Spacing có tên đè cả <InlineCode>w-*</InlineCode> / <InlineCode>max-w-*</InlineCode>: <InlineCode>max-w-md</InlineCode> ra 12px chứ không phải
        28rem. Không thêm key spacing có tên mới.
      </p>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="radius" flush>Bo góc</DocsHeading>} previewFollowsTheme dataId="radius" tabs={[{ id: 'preview', content: (
<div data-id="radius-scale" className="grid grid-cols-2 gap-md sm:grid-cols-3 lg:grid-cols-4">
        {[...radius, { name: 'radius-full', value: '9999px', note: 'Pill — control 1 dòng (Button, Chip, ô search)' }].map((t) => {
          const key = t.name.slice('radius-'.length);
          return (
            <div key={t.name} data-id={`radius-scale-${key}`} className="flex flex-col items-center gap-sm rounded-lg border border-border-light p-lg">
              <span className="size-16 border-2 border-action bg-brand-subtle" style={{ borderRadius: `var(--${t.name}, ${t.value})` }} />
              <InlineCode>rounded-{key}</InlineCode>
              <span className="font-mono text-xs text-text-secondary">{t.value}</span>
              {t.note && <span className="line-clamp-2 text-center text-xs text-text-secondary" title={t.note}>{t.note}</span>}
            </div>
          );
        })}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="radius-values" rows={radius.map((t) => ({ token: `--${t.name}`, value: t.value, classes: [`rounded-${t.name.slice(7)}`], note: t.note }))} />) }, { id: 'code', content: <DocsCode dataId="radius-code" flush code={themeCode(radius, `<div className="rounded-lg" />   {/* 12px — card từ md */}\n<button className="rounded-full" />  {/* pill — control 1 dòng */}`)} /> }]} />
      </section>

      <DocsHeading id="kich-thuoc">Kích thước & khung</DocsHeading>
      <div className="overflow-x-auto rounded-lg border border-border-light">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-subtle text-text-secondary">
            <tr>
              <th className="px-lg py-sm font-semibold">Token</th>
              <th className="px-lg py-sm font-semibold">Giá trị</th>
              <th className="px-lg py-sm font-semibold">Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {sizes.map((t) => (
              <tr key={t.name} data-id={`size-token-${t.name}`} className="border-t border-border-light align-top">
                <td className="px-lg py-md font-mono text-xs font-semibold whitespace-nowrap text-docs-nav-active">{t.name}</td>
                <td className="px-lg py-md font-mono text-xs">{t.value}</td>
                <td className="px-lg py-md text-xs text-text-secondary">{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DocsPage>
  );
}
