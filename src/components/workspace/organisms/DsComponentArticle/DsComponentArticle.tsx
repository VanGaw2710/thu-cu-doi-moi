/**
 * DỰNG — trang 1 component trong tab Design System, bố cục theo mẫu DS của thầy (D14 phương án A, 2026-11-29 — PLAN §5.11 C).
 * Server component: đọc hướng dẫn AID lúc request (`getDsGuide` — thiếu file → description / keywords của ZEN), dựng sẵn HTML 2 tab rồi giao cho
 * client `DsComponentShell` (tab · khung preview iframe · cột Inspect).
 *   Đầu: breadcrumb `Thư viện › Components › Cấp` · tiêu đề + badge cấp (+ DỰNG · Element) · nút mode token (SettingsPanel) · dòng import + nút chép
 *   Tổng quan: preview (export Demo, 1 iframe) → Usage → Description (câu mở đầu · Dùng khi · Không dùng khi → link comp thay · Từ khoá) →
 *              Anatomy → Best practices (Do / Don't của ZEN) → Biến thể (section còn lại của ZEN, giữ DocSection Hiển thị · Rule · Code)
 *   Properties: bảng prop sinh từ TypeScript · Không phải prop (NOT PROPS) · Token naming · mục overview còn lại (Kích thước · Animation · A11y…)
 * Không còn cột "Trong trang này" (cột phải = Inspect). Trang Bắt đầu / Foundation vẫn là trang ZEN (DocsArticle).
 */
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconArrowRightLine, IconChevronLeftLineSmall, IconChevronRightLineSmall } from '@/components/zen/atoms/Icon/icons';
import { Tag } from '@/components/zen/atoms/Tag/Tag';
import { InlineMessage } from '@/components/zen/molecules/InlineMessage/InlineMessage';
import { componentDocs } from '@/components/zen/docs/data/component-docs.generated';
import { registry } from '@/components/zen/docs/data/registry.generated';
import type { DocEntry } from '@/components/zen/docs/data/types';
import { DocSection } from '@/components/zen/docs/DocSection';
import { SettingsPanel } from '@/components/zen/docs/SettingsPanel';
import { DocExample } from '@/components/workspace/atoms/DocExample/DocExample';
import { DsComponentShell } from '@/components/workspace/organisms/DsComponentShell/DsComponentShell';
import type { DocPropsTable } from '@/lib/ds-doc';
import { previewHref } from '@/lib/ds-preview';
import { getDsGuide } from '@/lib/store/ds-guide';

export type DsComponentArticleProps = {
  lib: string;
  libLabel: string;
  entry: DocEntry;
  prev?: Pick<DocEntry, 'slug' | 'name'>;
  next?: Pick<DocEntry, 'slug' | 'name'>;
  dataId?: string;
};

const h2 = 'text-heading-4 font-semibold text-content-neutral-strongest';
const label = 'text-body-small font-medium uppercase tracking-wide text-content-neutral-light';
const cell = 'border-t border-border-neutral-pale px-3 py-2 align-top';
const head = 'bg-bg-neutral-pale px-3 py-2 text-left font-semibold text-content-neutral-strongest';

function Block({ id, title, children, dataId }: { id: string; title: string; children: ReactNode; dataId: string }) {
  return (
    <section id={id} data-id={`${dataId}-${id}`} className="flex scroll-mt-6 flex-col gap-3">
      <h2 data-id={`${dataId}-${id}-title`} className={h2}>
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Bảng thường (ZEN FREE không có Table) — khung bo + kẻ theo token */
function Table({ cols, rows, dataId }: { cols: ReactNode[]; rows: ReactNode[][]; dataId: string }) {
  return (
    <div data-id={dataId} className="overflow-x-auto rounded-lg border border-border-neutral-pale">
      <table className="w-full border-collapse text-body-small text-content-neutral-base">
        <thead>
          <tr>
            {cols.map((c, i) => (
              <th key={i} className={head}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} data-id={`${dataId}-row`}>
              {r.map((c, j) => (
                <td key={j} className={cell}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function PropsTable({ t, dataId }: { t: DocPropsTable; dataId: string }) {
  return (
    <section data-id={dataId} className="flex flex-col gap-2">
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <h3 className="text-subheading font-semibold text-content-neutral-strongest">{t.component}</h3>
        <code className="font-mono text-body-small text-content-neutral-light">{t.from}</code>
      </div>
      {t.extends.length > 0 && (
        <p data-id={`${dataId}-extends`} className="text-body-small text-content-neutral-base">
          Nhận thêm mọi thuộc tính của <code className="font-mono text-content-neutral-strongest">{t.extends.join(' & ')}</code>
        </p>
      )}
      {t.props.length ? (
        <Table
          dataId={`${dataId}-table`}
          cols={['Tên', 'Kiểu', 'Mặc định', 'Mô tả']}
          rows={t.props.map((p) => [
            <span key="n" className="inline-flex flex-wrap items-center gap-1.5">
              <code className="font-mono font-medium text-content-neutral-strongest">{p.name}</code>
              {p.required && (
                <Badge size="xs" tone="red" dataId={`${dataId}-required`}>
                  bắt buộc
                </Badge>
              )}
            </span>,
            <span key="t" className="flex flex-col gap-0.5 font-mono">
              <code className="break-words text-content-support-violet-strongest">{p.type}</code>
              {p.expanded && <code className="break-words text-content-neutral-light">{p.expanded}</code>}
            </span>,
            p.default ? (
              <code key="d" className="font-mono text-content-neutral-strongest">
                {p.default}
              </code>
            ) : (
              <span key="d" className="text-content-neutral-light">
                —
              </span>
            ),
            p.description ?? (
              <span key="m" className="text-content-neutral-light">
                —
              </span>
            ),
          ])}
        />
      ) : (
        <p className="text-body-small text-content-neutral-light">Không có prop.</p>
      )}
    </section>
  );
}

/** Đầu trang: breadcrumb · tiêu đề + badge · mode token. Component riêng (không phải biến JSX) — node truyền qua prop của client component
 *  dựng từ JSX nhiều con có lúc bị RSC dev báo thiếu "key" (đo 2026-11-29) */
function Header({ libLabel, e, isElement, dataId }: { libLabel: string; e: DocEntry; isElement: boolean; dataId: string }) {
  return (
    <div data-id={`${dataId}-head`}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <nav aria-label="Breadcrumb" data-id={`${dataId}-breadcrumb`} className="flex items-center gap-1 text-body-small text-content-neutral-light">
          <span>{libLabel}</span>
          <Icon glyph={IconChevronRightLineSmall} size={16} />
          <span>Components</span>
          {e.level && (
            <>
              <Icon glyph={IconChevronRightLineSmall} size={16} />
              <span className="text-content-neutral-strongest">{e.level}</span>
            </>
          )}
        </nav>
        <div data-id={`${dataId}-settings`}>
          <SettingsPanel />
        </div>
      </div>
      <header data-id={`${dataId}-header`} className="mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 data-id={`${dataId}-title`} className="text-heading-1 font-semibold text-content-neutral-strongest">
            {e.name}
          </h2>
          <span data-id={`${dataId}-meta`} className="flex flex-wrap items-center gap-1.5">
            {e.level && (
              <Badge size="sm" tone="accent" dataId={`${dataId}-level`}>
                {e.level}
              </Badge>
            )}
            {/^DỰNG/i.test(e.status) && (
              <Badge size="sm" tone="golden" dataId={`${dataId}-status`}>
                DỰNG
              </Badge>
            )}
            {isElement && (
              <Badge size="sm" tone="violet" dataId={`${dataId}-type`}>
                Element
              </Badge>
            )}
          </span>
        </div>
        {e.figma && <p className="mt-1 text-body-small text-content-neutral-light">Figma: {e.figma}</p>}
      </header>
    </div>
  );
}

export async function DsComponentArticle({ lib, libLabel, entry: e, prev, next, dataId = 'design-system-doc' }: DsComponentArticleProps) {
  const doc = componentDocs[e.slug];
  const { guide, file, issues } = await getDsGuide(lib, e.slug);
  const [demo, ...variants] = e.sections[0]?.id === 'Demo' ? e.sections : [undefined, ...e.sections];
  const keywords = [...new Set(guide?.keywords.length ? guide.keywords : e.keywords.split(/\s+/).filter(Boolean))]; // keywords ZEN có từ lặp
  const nameOf = (slug: string) => registry.find((x) => x.slug === slug && x.kind === 'component')?.name;

  const overview = (
    <div className="flex flex-col gap-10">
      <Block id="usage" title="Usage" dataId={dataId}>
        <p className="text-body-base text-content-neutral-base">{guide?.usage || e.description}</p>
      </Block>

      <Block id="description" title="Description" dataId={dataId}>
        {issues.length > 0 && (
          <InlineMessage theme="warning" title={`${file} chưa đúng schema`} dataId={`${dataId}-guide-issues`}>
            {issues.join(' · ')}
          </InlineMessage>
        )}
        {guide?.summary && <p className="text-body-base font-medium text-content-neutral-strongest">{guide.summary}</p>}
        {guide && guide.useWhen.length > 0 && (
          <div data-id={`${dataId}-use-when`} className="flex flex-col gap-1.5">
            <h3 className={label}>Dùng khi</h3>
            <ul className="list-disc pl-5 text-body-base text-content-neutral-base">
              {guide.useWhen.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}
        {guide && guide.dont.length > 0 && (
          <div data-id={`${dataId}-dont`} className="flex flex-col gap-1.5">
            <h3 className={label}>Không dùng khi</h3>
            <ul className="list-disc pl-5 text-body-base text-content-neutral-base">
              {guide.dont.map((d, i) => {
                const name = d.use && nameOf(d.use);
                return (
                  <li key={i}>
                    {d.text}
                    {d.use && (
                      <span className="inline-flex items-center gap-1 pl-1 align-middle">
                        <Icon glyph={IconArrowRightLine} size={16} className="text-content-neutral-light" />
                        {name ? (
                          <Link data-id={`${dataId}-dont-link`} href={`/design-system/${lib}/${d.use}`} className="font-medium text-content-accent-base hover:underline">
                            {name}
                          </Link>
                        ) : (
                          <span className="text-content-warning-base" title="Slug không có trong thư viện (rule DE4)">
                            {d.use}
                          </span>
                        )}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        )}
        {keywords.length > 0 && (
          <div data-id={`${dataId}-keywords`} className="flex flex-col gap-1.5">
            <h3 className={label}>Từ khoá</h3>
            <div className="flex flex-wrap gap-1.5">
              {keywords.map((k) => (
                <Tag key={k} size="sm" dataId={`${dataId}-keyword`}>
                  {k}
                </Tag>
              ))}
            </div>
          </div>
        )}
        {!guide && !issues.length && (
          <p data-id={`${dataId}-guide-missing`} className="text-body-small text-content-neutral-light">
            Chưa có hướng dẫn AID (Dùng khi · Không dùng khi) — thêm <code className="font-mono">{file}</code>. Đang hiện mô tả + từ khoá của {libLabel}.
          </p>
        )}
      </Block>

      {(guide?.anatomy || doc?.anatomyHtml) && (
        <Block id="anatomy" title="Anatomy" dataId={dataId}>
          {guide?.anatomy ? (
            <Table dataId={`${dataId}-anatomy-table`} cols={['Thành phần', 'Mô tả']} rows={guide.anatomy.map((a) => [<span key="p" className="font-medium text-content-neutral-strongest">{a.part}</span>, a.desc])} />
          ) : (
            <div className="zen-prose max-w-none" dangerouslySetInnerHTML={{ __html: doc!.anatomyHtml }} />
          )}
        </Block>
      )}

      {doc && doc.practices.length > 0 && (
        <Block id="best-practices" title="Best practices" dataId={dataId}>
          <Table
            dataId={`${dataId}-practices`}
            cols={['Guidance', 'Practice']}
            rows={doc.practices.map((p) => [
              p.kind === 'note' ? (
                <span key="k" className="text-content-neutral-light">
                  Ghi chú
                </span>
              ) : (
                <Badge key="k" size="sm" tone={p.kind === 'do' ? 'green' : 'red'} dataId={`${dataId}-practice-kind`}>
                  {p.kind === 'do' ? 'Do' : "Don't"}
                </Badge>
              ),
              <span key="h" className="zen-prose" dangerouslySetInnerHTML={{ __html: p.html }} />,
            ])}
          />
        </Block>
      )}

      {variants.length > 0 && (
        <Block id="variants" title="Biến thể" dataId={dataId}>
          <div className="flex flex-col gap-12">
            {variants.map((s, idx) =>
              s ? (
                <DocSection key={s.id} id={s.id} index={idx} title={s.title.replace(/^Biến thể\s*·\s*/, '')} ruleHtml={s.ruleHtml} code={s.code}>
                  <DocExample slug={e.slug} id={s.id} />
                </DocSection>
              ) : null,
            )}
          </div>
        </Block>
      )}
    </div>
  );

  const properties = (
    <div className="flex flex-col gap-10">
      <Block id="props" title="Props" dataId={dataId}>
        <p className="text-body-small text-content-neutral-light">Sinh từ TypeScript của component (kiểu · mặc định ở destructuring · JSDoc) — đổi code ZEN rồi sync là bảng tự đổi.</p>
        {doc?.props.length ? doc.props.map((t) => <PropsTable key={t.component} t={t} dataId={`${dataId}-props-${t.component.toLowerCase()}`} />) : <p className="text-body-small text-content-neutral-light">Chưa đọc được props.</p>}
        {guide?.notProps?.length ? (
          <div data-id={`${dataId}-not-props`} className="flex flex-col gap-1.5">
            <h3 className={label}>Không phải prop (chỉ để xem)</h3>
            <div className="flex flex-wrap gap-1.5">
              {guide.notProps.map((k) => (
                <Tag key={k} size="sm" dataId={`${dataId}-not-prop`}>
                  {k}
                </Tag>
              ))}
            </div>
          </div>
        ) : null}
      </Block>
      {doc?.tokenNamingHtml && (
        <Block id="token-naming" title="Token naming" dataId={dataId}>
          <div className="zen-prose max-w-none" dangerouslySetInnerHTML={{ __html: doc.tokenNamingHtml }} />
        </Block>
      )}
      {doc?.rest.map((r, i) => (
        <Block key={i} id={`more-${i}`} title={r.title || 'Ghi chú'} dataId={dataId}>
          <div className="zen-prose max-w-none" dangerouslySetInnerHTML={{ __html: r.html }} />
        </Block>
      ))}
    </div>
  );

  const pager = (
    <div data-id={`${dataId}-pager`} className="mt-16 flex items-center justify-between gap-4 border-t border-border-neutral-pale pt-6">
      {prev ? (
        <Link data-id={`${dataId}-prev`} href={`/design-system/${lib}/${prev.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
          <Icon glyph={IconChevronLeftLineSmall} />
          <span>
            <span className="block text-body-small text-content-neutral-light">Trước</span>
            <span className="font-medium">{prev.name}</span>
          </span>
        </Link>
      ) : (
        <span />
      )}
      {next && (
        <Link data-id={`${dataId}-next`} href={`/design-system/${lib}/${next.slug}`} className="flex items-center gap-2 rounded-2xl px-3 py-2 text-right transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale">
          <span>
            <span className="block text-body-small text-content-neutral-light">Tiếp</span>
            <span className="font-medium">{next.name}</span>
          </span>
          <Icon glyph={IconChevronRightLineSmall} />
        </Link>
      )}
    </div>
  );

  return (
    <DsComponentShell
      dataId={dataId}
      lib={lib}
      libLabel={libLabel}
      slug={e.slug}
      name={e.name}
      importCode={doc?.importCode ?? ''}
      importNoteHtml={doc?.importNoteHtml ?? ''}
      preview={e.hasExamples && demo ? { src: previewHref(lib, e.slug), title: demo.title, ruleHtml: demo.ruleHtml, code: demo.code } : null}
      header={<Header libLabel={libLabel} e={e} isElement={guide?.type === 'element'} dataId={dataId} />}
      overview={overview}
      properties={properties}
      pager={pager}
    />
  );
}
