import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsRules } from '@/components/dmx-ds/molecules/DocsRules/DocsRules';
import { DocsSource } from '@/components/dmx-ds/molecules/DocsSource/DocsSource';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { DocsTemplateDemo } from '@/components/dmx-ds/molecules/DocsTemplateDemo/DocsTemplateDemo';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { Badge } from '@/components/dmx-ds/atoms/Badge/Badge';
import { TEMPLATES, findTemplate, templatePath, templateUsage } from '@/data/dmx-ds/docs/templates';
import { docHref } from '@/data/dmx-ds/docs/patterns';
import { readComponentSource, sourceBundle } from '@/data/dmx-ds/docs/source';
import { STRUCTURE } from '@/data/dmx-ds/docs/structure';
import { RULES } from '@/data/dmx-ds/docs/rules';

export const generateStaticParams = () => TEMPLATES.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: findTemplate((await params).slug)?.title ?? 'Không tìm thấy' };
}

const TH = 'px-lg py-sm font-semibold';

/** Trang docs 1 trang mẫu (QC 2026-10-29): Xem tương tác (bật / tắt vùng) · Vùng (giá trị prop `active`) · Cấu trúc · Phụ thuộc qua Source cuối tab Code */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const t = findTemplate((await params).slug);
  if (!t) notFound();
  const path = templatePath(t);
  const src = readComponentSource(path, t.name);
  // Props chung (TemplateProps) khai ở TemplateZone + props riêng của trang
  const shared = readComponentSource('src/components/molecules/TemplateZone/TemplateZone.tsx', 'Template').props;
  const props = [...shared, ...src.props.filter((x) => !shared.some((s) => s.name === x.name))];

  return (
    <DocsPage href={`/templates/${t.slug}`} title={t.title} lead={STRUCTURE[t.name]?.intro ?? src.description}>
      <div data-id="template-meta" className="mt-lg flex flex-wrap items-center gap-sm">
        <Badge tone="neutral-strong" dataId="template-meta-level">
          Trang mẫu
        </Badge>
        <Badge dataId="template-meta-runtime">Client · &apos;use client&apos;</Badge>
        <span className="min-w-0 break-all">
          <InlineCode>{path}</InlineCode>
        </span>
        <span data-id="template-meta-source" className="min-w-0 text-xs break-all text-text-secondary">
          Ghép theo prototype <InlineCode>DMX Core Flow v-pre-AI.dc.html {t.route}</InlineCode>
        </span>
      </div>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="xem-tuong-tac" flush>Xem tương tác</DocsHeading>} note={<>Bật / tắt vùng ở hàng chip — vùng tắt vẫn hiển thị và chạy chuyển động nhưng không bấm được. Đang mở sẵn ví dụ luồng &quot;{t.flow}&quot;.</>}
        dataId={`template-${t.slug}`}
        previewFlush
        previewFollowsTheme
        tabs={[
          { id: 'preview', content: <DocsTemplateDemo slug={t.slug} dataId={`template-${t.slug}-demo`} /> },
          { id: 'rules', content: <DocsRules rule={RULES[t.name]} sectionId="" sectionTitle="" dataId={`template-${t.slug}-rules`} /> },
          {
            id: 'code',
            content: (
              <>
                <DocsCode dataId={`template-${t.slug}-usage`} code={templateUsage(t)} flush />
                <DocsSource dataId={`template-${t.slug}-source`} bundle={sourceBundle(path)} />
              </>
            ),
          },
        ]}
      />
      </section>

      <DocsHeading id="vung">Vùng (prop active)</DocsHeading>
      <p className="mb-md text-sm text-text-secondary">
        Truyền id vào <InlineCode>active</InlineCode> để mở vùng đó. Bỏ trống = cả trang đóng băng · <InlineCode>&apos;all&apos;</InlineCode> = mở hết. Mỗi vùng bọc{' '}
        <InlineCode>data-id=&quot;template-zone-&#123;id&#125;&quot;</InlineCode>.
      </p>
      <div data-id={`template-${t.slug}-zones`} className="my-lg overflow-x-auto rounded-lg border border-border-light bg-bg-surface">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-bg-subtle text-text-secondary">
            <tr>
              <th className={TH}>id</th>
              <th className={TH}>Vùng</th>
              <th className={TH}>Component</th>
              <th className={TH}>Mở thì tương tác được</th>
            </tr>
          </thead>
          <tbody>
            {t.zones.map((z) => {
              const href = z.component && docHref(z.component);
              return (
                <tr key={z.id} data-id={`template-${t.slug}-zones-row-${z.id}`} className="border-t border-border-light align-top">
                  <td className="px-lg py-md font-mono text-xs font-semibold whitespace-nowrap text-docs-nav-active">{z.id}</td>
                  <td className="px-lg py-md whitespace-nowrap">{z.label}</td>
                  <td className="px-lg py-md font-mono text-xs">
                    {href ? (
                      <Link href={href} className="text-link hover:underline">
                        {z.component}
                      </Link>
                    ) : (
                      z.component || '—'
                    )}
                  </td>
                  <td className="px-lg py-md text-text-primary">{z.desc}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name={t.name}
        dataId={`template-${t.slug}`}
        props={props.map((x) => ({ name: x.optional ? `${x.name}?` : x.name, type: x.type, defaultValue: x.defaultValue, description: x.description || '—' }))}
      />
    </DocsPage>
  );
}
