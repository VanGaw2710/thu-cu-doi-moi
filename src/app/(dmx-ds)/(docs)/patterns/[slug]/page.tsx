import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsStructure } from '@/components/dmx-ds/molecules/DocsStructure/DocsStructure';
import { DocsPreviewFrame } from '@/components/dmx-ds/molecules/DocsPreviewFrame/DocsPreviewFrame';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsSource } from '@/components/dmx-ds/molecules/DocsSource/DocsSource';
import { DocsRules } from '@/components/dmx-ds/molecules/DocsRules/DocsRules';
import { PATTERN_DEMOS } from '@/components/dmx-ds/organisms/DocsPatternDemos/DocsPatternDemos';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { PAGE_TAG_LABEL, PATTERNS, docHref, findPattern, patternPath, patternPlaces, patternSlug } from '@/data/dmx-ds/docs/patterns';
import { STRUCTURE } from '@/data/dmx-ds/docs/structure';
import { readComponentSource, sourceBundle, tokensUsed } from '@/data/dmx-ds/docs/source';
import { RULES } from '@/data/dmx-ds/docs/rules';
import { PLAYBOOK } from '@/data/dmx-ds/docs/playbook';
import { DocsPlaybook, DocsPlaybookA11y } from '@/components/dmx-ds/molecules/DocsPlaybook/DocsPlaybook';
import { DocsPageTabs } from '@/components/dmx-ds/molecules/DocsPageTabs/DocsPageTabs';
import { DocsProductCardAnatomy, DocsProductCardHero, DocsProductCardPractice } from '@/components/dmx-ds/molecules/DocsCoreDemos/DocsCoreDemos';

export const generateStaticParams = () => PATTERNS.map((p) => ({ slug: patternSlug(p.name) }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = findPattern((await params).slug);
  return { title: p?.name ?? 'Không tìm thấy' };
}

const LEVEL_LABEL = { molecules: 'Molecule', organisms: 'Organism' };
// Chip ZEN Kaiz (trang docs ZEN: rounded-full bg-neutral-subtle / viền neutral-subtle)
const CHIP_SOLID = 'rounded-full bg-docs-subtle px-2.5 py-0.5 font-medium text-docs-ink';
const CHIP_LINE = 'rounded-full border border-border-light px-2.5 py-0.5 text-docs-ink-2';

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = findPattern(slug);
  if (!p) notFound();
  const src = readComponentSource(patternPath(p), p.name);
  const importLine = `import { ${p.name} } from '${patternPath(p)
    .replace(/^src\//, '@/')
    .replace(/\.tsx$/, '')}';`;
  const tokens = tokensUsed(src.path);
  const bundle = sourceBundle(src.path);
  // Mục "Xem tương tác" — demo bấm được; khung đủ cho mọi trạng thái của các biến thể (cao nhất · đủ thiết bị · màn hình thật nếu có popup)
  const anyViewport = p.sections.some((x) => x.viewport);
  // Biến thể khoá theo thiết bị (vd cột lọc desktop · bottom sheet mobile) → "Xem tương tác" đổi demo theo nút Desktop / Mobile
  const desktopOnly = p.sections.find((x) => x.devices?.length === 1 && x.devices[0] === 'desktop');
  const mobileOnly = p.sections.find((x) => x.devices?.length === 1 && x.devices[0] === 'mobile');
  const mobileDemo = desktopOnly && mobileOnly ? PATTERN_DEMOS[p.name]?.[mobileOnly.id] : undefined;
  const interactiveBlock = {
    ...p.sections[0],
    id: 'xem-tuong-tac',
    title: 'Xem tương tác',
    heading: 'Xem tương tác',
    note: p.liveSections
      ? 'Demo bấm được như trên trang thật. Các biến thể bên dưới cũng bấm được — mỗi mục là 1 trạng thái để đọc rule và chép code.'
      : 'Demo bấm được như trên trang thật. Các biến thể bên dưới là bản TĨNH — để đọc rule và chép code từng trạng thái.',
    minHeight: (p.interactive?.minHeight ?? Math.max(...p.sections.map((x) => x.minHeight ?? 0))) || undefined,
    devices: p.sections.every((x) => x.devices?.length === 1 && x.devices[0] === p.sections[0].devices?.[0]) ? p.sections[0].devices : undefined,
    viewport: anyViewport && !p.interactive?.flow,
    canvas: p.interactive?.canvas ?? (anyViewport ? Math.max(...p.sections.map((x) => x.canvas ?? p.canvas ?? 1440)) : p.sections[0].canvas),
    live: true,
    ruleId: '',
  };
  const develop = (
    <>
      {/* Cấu trúc trang (QC 2026-10-28): "Xem tương tác" (demo bấm được) → mỗi biến thể / trạng thái 1 mục TĨNH (inert) để đọc rule + chép code.
          Mỗi mục: Xem thử · Rule · Giá trị · Code (Source cuối tab Code) */}
      {[interactiveBlock, ...p.sections.map((s, i) => ({ ...s, heading: `Biến thể ${i + 1} · ${s.title}`, live: false, unlocked: !!p.liveSections, ruleId: s.id }))].map((s) => {
        const demo = s.live ? (PATTERN_DEMOS[p.name]?.interactive ?? PATTERN_DEMOS[p.name]?.[p.sections[0].id]) : PATTERN_DEMOS[p.name]?.[s.id];
        const canvas = s.canvas ?? p.canvas;
        return (
          <section key={s.id} data-id={`pattern-section-${s.id}`} className="mt-12">
            <DocsTabs
              title={
                <DocsHeading id={s.id} flush>
                  {s.heading}
                </DocsHeading>
              }
              note={s.note}
              dataId={`pattern-${s.id}`}
              previewFlush
              previewFollowsTheme
              tabs={[
                {
                  id: 'preview',
                  content: (
                    <DocsPreviewFrame
                      src={`/preview/${slug}?s=${s.live ? p.sections[0].id : s.id}`}
                      title={`Xem trước ${p.name} — ${s.heading}`}
                      dataId={`pattern-${s.id}-preview`}
                      minHeight={s.minHeight}
                      desktopWidth={canvas}
                      devices={s.devices}
                      viewport={s.viewport}
                      interactive={s.live || ('unlocked' in s && s.unlocked)}
                      mobileChildren={s.live && mobileDemo ? mobileDemo() : undefined}
                      flush
                    >
                      {/* Render thẳng trong trang, không iframe. Khối có bề ngang thật (canvas) lấp đầy khung, không thêm lề.
                          Khung 1 màn hình mà khối hẹp hơn trang (popup của khối trong cột PDP…) → đặt khối đúng bề ngang trong khung trang 1280, lớp phủ neo theo màn hình */}
                      {demo &&
                        (s.viewport && p.canvas && p.canvas < 1440 ? (
                          <div className="mx-auto max-w-320 px-md pt-md lg:px-lg lg:pt-lg">
                            {/* Bề ngang thật của khối — giá trị động theo từng pattern */}
                            <div style={{ width: p.canvas, maxWidth: '100%' }}>{demo()}</div>
                          </div>
                        ) : s.padded && !canvas ? (
                          <div className="flex min-h-40 items-center justify-center p-lg md:p-xl">{demo()}</div>
                        ) : (
                          demo()
                        ))}
                    </DocsPreviewFrame>
                  ),
                },
                {
                  id: 'rules',
                  content: <DocsRules rule={RULES[p.name]} sectionId={s.ruleId} sectionTitle={s.title} dataId={`pattern-${s.id}-rules`} />,
                },
                {
                  id: 'values',
                  content: <DocsTokenTable dataId={`pattern-${s.id}-values`} rows={tokens} caption={`Token thiết kế dùng trong ${p.name}.tsx — biến CSS · giá trị · class`} />,
                },
                {
                  id: 'code',
                  content: (
                    <>
                      <DocsCode dataId={`pattern-${s.id}-usage`} code={`${importLine}\n\n${s.usage}`} flush />
                      {/* Source đủ chỉ ở mục "Xem tương tác" — lặp ở mọi biến thể làm trang phình (pdp-scenario 30 biến thể → 21MB, Vercel chặn > 20MB — 2026-11-24) */}
                      {s.live ? (
                        <DocsSource dataId={`pattern-${s.id}-source`} bundle={bundle} />
                      ) : (
                        <p data-id={`pattern-${s.id}-source`} className="border-t border-border-light p-lg text-sm text-text-secondary">
                          Source đầy đủ ({bundle.files.length} file): tab Code của mục{' '}
                          <a href="#xem-tuong-tac" className="text-link hover:underline">Xem tương tác</a>.
                        </p>
                      )}
                    </>
                  ),
                },
              ]}
            />
          </section>
        );
      })}

      <DocsStructure id="cau-truc" title="Cấu trúc"
        name={p.name}
        dataId="pattern"
        props={src.props.map((x) => ({
          name: x.optional ? `${x.name}?` : x.name,
          type: x.type,
          defaultValue: x.defaultValue,
          description: x.description || '—',
        }))}
      />

      <DocsHeading id="phu-thuoc">Phụ thuộc</DocsHeading>
      <dl data-id="pattern-deps" className="grid gap-md sm:grid-cols-2">
        <div className="rounded-lg border border-border-light p-lg">
          <dt className="mb-sm text-xs font-semibold text-text-secondary">Component</dt>
          <dd className="flex flex-wrap gap-sm">
            {src.components.length ? (
              src.components.map((c) => {
                const href = docHref(c);
                return href ? (
                  <Link key={c} href={href} data-id={`pattern-deps-${c}`} className="font-mono text-sm text-link hover:underline">
                    {c}
                  </Link>
                ) : (
                  <span key={c} data-id={`pattern-deps-${c}`} className="font-mono text-sm">
                    {c}
                  </span>
                );
              })
            ) : (
              <span className="text-sm text-text-secondary">—</span>
            )}
          </dd>
        </div>
        <div className="rounded-lg border border-border-light p-lg">
          <dt className="mb-sm text-xs font-semibold text-text-secondary">Dữ liệu (@/data/coreflow)</dt>
          <dd className="flex flex-wrap gap-sm">
            {src.data.length ? src.data.map((d) => <InlineCode key={d}>{d}</InlineCode>) : <span className="text-sm text-text-secondary">—</span>}
          </dd>
        </div>
      </dl>
    </>
  );
  const pb = PLAYBOOK[p.name];
  return (
    <DocsPage href={`/patterns/${slug}`} title={p.name} lead={STRUCTURE[p.name]?.intro ?? (src.description || 'Chưa có mô tả JSDoc trong source.')}>
      {/* Chip meta kiểu ZEN Kaiz (2026-11-03): chip đặc = cấp · chip viền = vị trí, runtime */}
      <div data-id="pattern-meta" className="mt-lg flex flex-wrap items-center gap-sm text-xs">
        <span data-id="pattern-meta-level" className={CHIP_SOLID}>
          {LEVEL_LABEL[p.level]}
        </span>
        {patternPlaces(p).map((t) => (
          <span key={t} data-id={`pattern-meta-place-${t}`} className={CHIP_LINE}>
            {PAGE_TAG_LABEL[t]}
          </span>
        ))}
        <span data-id="pattern-meta-runtime" className={CHIP_LINE}>
          {src.client ? "Client · 'use client'" : 'Server component'}
        </span>
      </div>
      <div className="mt-sm flex flex-wrap items-center gap-x-md gap-y-xs text-xs text-docs-ink-3">
        <span className="min-w-0 break-all">
          <InlineCode>{src.path}</InlineCode>
        </span>
        <span data-id="pattern-meta-source" className="min-w-0 break-all">
          Viết lại từ prototype <InlineCode>dmx/{p.source}</InlineCode>
        </span>
      </div>

      {pb ? (
        <>
          {/* Trang theo cấu trúc eBay Playbook (user 2026-11-03, CHỈ ProductCard): hero component thật → tab Thiết kế · Phát triển · Accessibility */}
          <div data-id="pattern-hero" data-light-scope className="mt-xl flex items-center justify-center overflow-hidden rounded-docs-panel bg-brand-subtle px-md py-xl sm:px-lg sm:py-12">
            <DocsProductCardHero />
          </div>
          <DocsPageTabs
            title={p.name}
            version="v0.1"
            dataId="pattern-page"
            tabs={[
              {
                id: 'design',
                label: 'Thiết kế',
                content: (
                  <DocsPlaybook
                    playbook={pb}
                    dataId="playbook"
                    anatomy={<DocsProductCardAnatomy />}
                    visuals={Object.fromEntries(pb.practices.flatMap((x) => ['do', 'dont'].map((k) => [`${x.visual}-${k}`, <DocsProductCardPractice key={k} id={`${x.visual}-${k}`} />])))}
                  />
                ),
              },
              { id: 'develop', label: 'Phát triển', content: develop },
              { id: 'a11y', label: 'Accessibility', content: <DocsPlaybookA11y playbook={pb} dataId="playbook-a11y" /> },
            ]}
          />
        </>
      ) : (
        develop
      )}
    </DocsPage>
  );
}
