import type { ReactNode } from 'react';
import { IconAlertCircleSolid, IconArrowRightLine, IconCheckLine, IconLink01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import type { Playbook, PlaybookItem } from '@/data/dmx-ds/docs/playbook';

interface DocsPlaybookProps {
  playbook: Playbook;
  /** Hình Giải phẫu — component thật bọc `DocsAnatomy` */
  anatomy: ReactNode;
  /** Hình minh hoạ Nên / Không nên — key `{practices[].visual}-do` · `-dont` */
  visuals?: Record<string, ReactNode>;
  dataId: string;
}

const SECTIONS = [
  ['nguyen-tac', 'Nguyên tắc'],
  ['giai-phau', 'Giải phẫu'],
  ['noi-dung', 'Nội dung'],
  ['thuoc-tinh', 'Thuộc tính'],
  ['hanh-vi', 'Hành vi'],
  ['man-hinh', 'Màn hình'],
  ['nen-khong-nen', 'Nên / Không nên'],
  ['thong-so', 'Thông số'],
] as const;

/** Tiêu đề mục kiểu eBay Playbook: H2 to + đường kẻ dưới + nút link neo bên phải. `h2[id]` → tự lên cột "Trên trang này" */
function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section data-id={`playbook-section-${id}`} className="mt-16">
      <div className="mb-xl flex items-center justify-between gap-md border-b border-docs-line pb-md">
        <h2 id={id} className="scroll-mt-32 text-2xl font-semibold tracking-tight text-docs-ink">
          {title}
        </h2>
        <a
          href={`#${id}`}
          aria-label={`Link tới mục ${title}`}
          className="flex size-10 flex-none items-center justify-center rounded-full bg-docs-subtle text-docs-ink transition-[background-color,scale] duration-200 ease-zen hover:bg-docs-pale active:scale-95"
        >
          <IconLink01Line className="size-4.5" />
        </a>
      </div>
      {children}
    </section>
  );
}

/** Mục con: H3 + gạch đầu dòng (Thuộc tính, Hành vi, Accessibility). `status` = hiện trạng chưa đạt — Inline Message negative kiểu ZEN Kaiz */
function Items({ items, dataId }: { items: (PlaybookItem & { status?: string })[]; dataId: string }) {
  return (
    <div data-id={dataId} className="flex flex-col gap-xl">
      {items.map((x, i) => (
        <div key={x.title} data-id={`${dataId}-${i}`}>
          <h3 className="text-base font-semibold text-docs-ink">{x.title}</h3>
          <ul className="mt-sm flex list-disc flex-col gap-xs pl-lg text-sm leading-6 text-docs-ink-2 marker:text-docs-ink-3">
            {x.body.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          {x.status && (
            // Inline Message theme negative của ZEN Kaiz (QC 2026-11-03): nền subtle bo 16 · pad 16 · gap 12 · icon tròn đặc · tiêu đề đậm màu lỗi
            <div role="note" data-id={`${dataId}-${i}-status`} className="mt-md flex gap-md rounded-2xl bg-error-bg p-lg">
              <IconAlertCircleSolid className="mt-0.5 size-5 flex-none text-error" />
              <div className="flex min-w-0 flex-col gap-0.5 text-sm leading-6">
                <p className="font-semibold text-error">Chưa đạt</p>
                <p className="text-docs-ink">{x.status.replace(/^CHƯA ĐẠT:\s*/, '')}</p>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

/** 1 cột Nên / Không nên kiểu eBay: hình (component thật) → dải màu + nhãn → lời giải thích */
function Verdict({ ok, text, visual }: { ok: boolean; text: string; visual?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col">
      {visual && (
        <div data-light-scope className="flex min-h-72 items-center justify-center overflow-hidden rounded-2xl bg-bg-page p-lg">
          {visual}
        </div>
      )}
      <div className={`mt-md border-t-4 pt-sm ${ok ? 'border-cf-positive' : 'border-error'}`}>
        <div className="flex items-center gap-xs text-sm font-semibold text-docs-ink">
          {ok ? <IconCheckLine className="size-4 text-cf-positive" /> : <CloseIcon className="size-3.5 text-error" />}
          {ok ? 'Nên' : 'Không nên'}
        </div>
        <p className="mt-xs text-sm leading-6 text-docs-ink-2">{text}</p>
      </div>
    </div>
  );
}

/**
 * Tab "Thiết kế" của trang component theo khung eBay Playbook (playbook.ebay.com › Item tile › Design — user 2026-11-03, CHỈ ProductCard):
 * lưới "Trên trang này" 2 cột → Nguyên tắc · Giải phẫu · Nội dung · Thuộc tính · Hành vi · Màn hình · Nên / Không nên (hình 2 bên) · Thông số.
 * Giao diện ZEN Kaiz (token docs-*). Dữ liệu viết tay ở `src/data/docs/playbook.ts`.
 */
export function DocsPlaybook({ playbook: pb, anatomy, visuals = {}, dataId }: DocsPlaybookProps) {
  return (
    <div data-id={dataId}>
      {/* eBay "On this page": lưới 2 cột, mỗi dòng có mũi tên */}
      <nav data-id={`${dataId}-onpage`} aria-label="Mục trong tab Thiết kế" className="mt-xl grid gap-x-xl sm:grid-cols-2">
        {SECTIONS.map(([id, title]) => (
          <a
            key={id}
            href={`#${id}`}
            className="group/op flex h-11 items-center justify-between border-b border-docs-line text-sm text-docs-ink-2 transition-colors duration-200 ease-zen hover:text-docs-ink"
          >
            {title}
            <IconArrowRightLine className="size-4 transition-transform duration-300 ease-docs-spring group-hover/op:translate-x-1" />
          </a>
        ))}
      </nav>

      <Section id="nguyen-tac" title="Nguyên tắc">
        <div data-id={`${dataId}-principles`} className="flex flex-col gap-xl">
          {pb.principles.map((x) => (
            <div key={x.title}>
              <h3 className="text-base font-semibold text-docs-ink">{x.title}</h3>
              <p className="mt-xs text-sm leading-6 text-docs-ink-2">{x.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="giai-phau" title="Giải phẫu">
        <div data-id={`${dataId}-anatomy`} className="grid items-center gap-xl md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div data-light-scope className="rounded-2xl bg-bg-page py-xl">
            {anatomy}
          </div>
          <ol className="flex flex-col gap-sm">
            {pb.anatomy.map((a) => (
              <li key={a.n} className="flex gap-sm text-sm">
                {/* QC 2026-11-03: số theo sáng / tối docs (bg-heading + chữ trắng ra trắng trên trắng ở giao diện tối) */}
                <span className="flex size-6 flex-none items-center justify-center rounded-full bg-docs-ink text-xs font-semibold text-docs-canvas">{a.n}</span>
                <span className="min-w-0 pt-0.5">
                  <b className="font-semibold text-docs-ink">{a.part}</b>
                  <span className="text-docs-ink-2"> — {a.desc}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="noi-dung" title="Nội dung">
        <ul data-id={`${dataId}-content`} className="flex list-disc flex-col gap-xs pl-lg text-sm leading-6 text-docs-ink-2 marker:text-docs-ink-3">
          {pb.content.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section id="thuoc-tinh" title="Thuộc tính">
        <Items items={pb.properties} dataId={`${dataId}-properties`} />
      </Section>

      <Section id="hanh-vi" title="Hành vi">
        <Items items={pb.behavior} dataId={`${dataId}-behavior`} />
      </Section>

      <Section id="man-hinh" title="Màn hình">
        <div data-id={`${dataId}-screens`} className="overflow-x-auto rounded-2xl border border-docs-line">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-docs-ink-3">
              <tr>
                <th className="px-md py-sm font-medium">Khối</th>
                <th className="px-md py-sm font-medium">Desktop 1440</th>
                <th className="px-md py-sm font-medium">Mobile 375</th>
              </tr>
            </thead>
            <tbody>
              {pb.screens.map((r) => (
                <tr key={r.place} className="border-t border-docs-line">
                  <td className="px-md py-sm font-medium text-docs-ink">{r.place}</td>
                  <td className="px-md py-sm text-docs-ink-2">{r.desktop}</td>
                  <td className="px-md py-sm text-docs-ink-2">{r.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-md flex list-disc flex-col gap-xs pl-lg text-sm leading-6 text-docs-ink-2 marker:text-docs-ink-3">
          {pb.screenNotes.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </Section>

      <Section id="nen-khong-nen" title="Nên / Không nên">
        <div data-id={`${dataId}-practices`} className="flex flex-col gap-16">
          {pb.practices.map((x, i) => (
            <div key={x.topic} data-id={`${dataId}-practice-${i}`}>
              <h3 className="mb-md text-base font-semibold text-docs-ink">{x.topic}</h3>
              <div className="grid gap-xl md:grid-cols-2">
                <Verdict ok text={x.do} visual={visuals[`${x.visual}-do`]} />
                <Verdict ok={false} text={x.dont} visual={visuals[`${x.visual}-dont`]} />
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="thong-so" title="Thông số">
        <dl data-id={`${dataId}-specs`} className="overflow-hidden rounded-2xl border border-docs-line">
          {pb.specs.map((s) => (
            <div key={s.part} className="grid gap-xs border-t border-docs-line px-md py-sm text-sm first:border-t-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
              <dt className="font-medium text-docs-ink">{s.part}</dt>
              <dd className="text-docs-ink-2">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </div>
  );
}

/** Tab "Accessibility" (eBay › Accessibility › Guidelines): cấu trúc tiêu đề · bàn phím · văn bản thay thế … — mục chưa đạt ghi rõ hiện trạng */
export function DocsPlaybookA11y({ playbook: pb, dataId }: { playbook: Playbook; dataId: string }) {
  return (
    <div data-id={dataId}>
      <Section id="huong-dan-a11y" title="Hướng dẫn">
        <Items items={pb.a11y} dataId={`${dataId}-items`} />
      </Section>
    </div>
  );
}
