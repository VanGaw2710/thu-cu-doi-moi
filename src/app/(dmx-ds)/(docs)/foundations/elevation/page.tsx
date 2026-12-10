import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { readTokens, themeCode, tokensWithPrefix } from '@/data/dmx-ds/docs/tokens';

export const metadata: Metadata = { title: 'Đổ bóng & chuyển động' };

export default function Page() {
  const shadows = tokensWithPrefix('shadow-');
  const ease = readTokens().filter((t) => t.name.startsWith('ease-'));
  const anims = tokensWithPrefix('animate-');
  return (
    <DocsPage
      href="/foundations/elevation"
      title="Đổ bóng & chuyển động"
      lead="Hệ bóng rất tiết chế — tách lớp bằng viền là chính. Chuyển động 140–200ms, không bounce."
    >
      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="shadow" flush>Đổ bóng</DocsHeading>} dataId="shadow" tabs={[{ id: 'preview', content: (
<div data-id="shadow-scale" className="grid gap-lg rounded-lg bg-bg-subtle p-xl sm:grid-cols-2 lg:grid-cols-3">
        {shadows.map((t) => {
          const key = t.name.slice('shadow-'.length);
          return (
            <div key={t.name} data-id={`shadow-scale-${key}`} className="flex flex-col gap-sm rounded-lg bg-bg-surface p-lg" style={{ boxShadow: `var(--${t.name})` }}>
              <InlineCode>shadow-{key}</InlineCode>
              <span className="line-clamp-3 text-xs text-text-secondary" title={t.note}>{t.note || t.value}</span>
            </div>
          );
        })}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="shadow-values" rows={shadows.map((t) => ({ token: `--${t.name}`, value: t.value, classes: [t.name], note: t.note }))} />) }, { id: 'code', content: <DocsCode dataId="shadow-code" flush code={themeCode(shadows, `<div className="shadow-popover" />`)} /> }]} />
      </section>

      <DocsHeading id="easing">Easing</DocsHeading>
      {ease.map((t) => (
        <div key={t.name} data-id={`easing-${t.name}`} className="flex flex-col gap-xs rounded-lg border border-border-light p-lg">
          <InlineCode>{t.name}</InlineCode>
          <span className="font-mono text-xs text-text-secondary">{t.value}</span>
          <span className="text-sm text-text-secondary">{t.note}</span>
        </div>
      ))}
      <p className="mt-md text-sm">
        Dùng kèm <InlineCode>transition-colors duration-150 ease-zen</InlineCode> — đúng như Button, IconButton.
      </p>

      <DocsHeading id="animation">Animation</DocsHeading>
      <div className="overflow-x-auto rounded-lg border border-border-light">
        <table className="w-full text-left text-sm">
          <thead className="bg-bg-subtle text-text-secondary">
            <tr>
              <th className="px-lg py-sm font-semibold">Class</th>
              <th className="px-lg py-sm font-semibold">Giá trị</th>
              <th className="px-lg py-sm font-semibold">Ghi chú</th>
            </tr>
          </thead>
          <tbody>
            {anims.map((t) => (
              <tr key={t.name} data-id={`animation-${t.name}`} className="border-t border-border-light align-top">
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
