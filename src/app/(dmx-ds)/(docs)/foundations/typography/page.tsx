import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { themeCode, tokensWithPrefix } from '@/data/dmx-ds/docs/tokens';

export const metadata: Metadata = { title: 'Chữ' };

const SAMPLE = 'Ổn áp Lioa — Đổi trả 30 ngày, giao lắp tận nơi';

// Thang chữ Tailwind mặc định đang dùng trong repo (line-height giữ mặc định — KHÔNG ép 14/16 của DS vì Inter cắt dấu)
const RAMP = [
  { cls: 'text-3xl font-bold tracking-tight', name: 'text-3xl', spec: '30 / 36 · bold · tracking-tight', use: 'Tiêu đề trang' },
  { cls: 'text-2xl font-bold tracking-tight', name: 'text-2xl', spec: '24 / 32 · bold', use: 'Tiêu đề khối lớn' },
  { cls: 'text-xl font-bold', name: 'text-xl', spec: '20 / 28 · bold', use: 'Tiêu đề khối' },
  { cls: 'text-base font-semibold', name: 'text-base', spec: '16 / 24 · semibold', use: 'Tiêu đề nhỏ, giá' },
  { cls: 'text-sm', name: 'text-sm', spec: '14 / 20 · regular', use: 'Chữ thân mặc định (body 14 / 1.5)' },
  { cls: 'text-xs', name: 'text-xs', spec: '12 / 16 · regular', use: 'Nhãn, chú thích — sàn chữ có dấu' },
];

const WEIGHTS = [
  { cls: 'font-normal', name: 'font-normal', w: '400' },
  { cls: 'font-medium', name: 'font-medium', w: '500' },
  { cls: 'font-semibold', name: 'font-semibold', w: '600' },
  { cls: 'font-bold', name: 'font-bold', w: '700' },
];

export default function Page() {
  const custom = tokensWithPrefix('text-');
  return (
    <DocsPage
      href="/foundations/typography"
      title="Chữ"
      lead="Inter qua next/font, preload 3 subset latin · latin-ext · vietnamese — Đ / ơ / ư nằm trong latin-ext, thiếu là nháy font fallback."
    >
      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="thang-chu" flush>Thang chữ</DocsHeading>} previewFollowsTheme dataId="type-ramp" tabs={[{ id: 'preview', content: (
<div data-id="type-ramp" className="overflow-hidden rounded-lg border border-border-light">
        {RAMP.map((r, i) => (
          <div
            key={r.name}
            data-id={`type-ramp-${r.name}`}
            className={`flex flex-col gap-sm p-lg md:flex-row md:items-baseline md:gap-xl ${i ? 'border-t border-border-light' : ''}`}
          >
            <div className="flex shrink-0 flex-col items-start gap-0.5 md:w-48">
              <InlineCode>{r.name}</InlineCode>
              <span className="text-xs text-text-secondary">{r.spec}</span>
              <span className="text-xs text-text-secondary">{r.use}</span>
            </div>
            <p className={`min-w-0 text-heading ${r.cls}`}>{SAMPLE}</p>
          </div>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="type-ramp-values" caption="Thang mặc định Tailwind v4 (cỡ / line-height) + độ đậm dùng trong repo" rows={RAMP.map((r) => ({ token: r.name, value: r.spec, classes: r.cls.split(' '), note: r.use }))} />) }, { id: 'code', content: <DocsCode dataId="type-ramp-code" flush code={`<h1 className="text-3xl font-bold tracking-tight text-heading">Tiêu đề trang</h1>\n<h2 className="text-xl font-bold text-heading">Tiêu đề khối</h2>\n<p className="text-sm text-text-primary">Chữ thân</p>\n<span className="text-xs text-text-secondary">Chú thích — sàn chữ có dấu 12px</span>`} /> }]} />
      </section>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="do-dam" flush>Độ đậm</DocsHeading>} previewFollowsTheme dataId="type-weights" tabs={[{ id: 'preview', content: (
<div data-id="type-weights" className="grid grid-cols-2 gap-md sm:grid-cols-4">
        {WEIGHTS.map((w) => (
          <div key={w.name} data-id={`type-weights-${w.w}`} className="rounded-lg border border-border-light p-lg">
            <p className={`text-2xl text-heading ${w.cls}`}>Đơn Ấy</p>
            <p className="mt-sm text-xs text-text-secondary">
              {w.name} · {w.w}
            </p>
          </div>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="type-weights-values" rows={WEIGHTS.map((w) => ({ token: w.name, value: w.w, classes: [w.cls] }))} />) }, { id: 'code', content: <DocsCode dataId="type-weights-code" flush code={`<span className="font-semibold">…</span>  {/* 600 — nhãn, tên SP */}\n<span className="font-bold">…</span>      {/* 700 — h1/h2, giá */}`} /> }]} />
      </section>
      <p className="mt-md text-sm text-text-secondary">
        Tiêu đề h1 / h2 và giá dùng bold. KHÔNG áp rule &quot;tối đa 600&quot; của DS gốc — PO chưa chốt.
      </p>

      <DocsHeading id="token-rieng">Token chữ riêng</DocsHeading>
      <p className="mb-lg text-sm text-text-secondary">Ngoại lệ có phạm vi — đọc ghi chú trước khi dùng.</p>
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
            {custom.map((t) => (
              <tr key={t.name} data-id={`type-token-${t.name}`} className="border-t border-border-light align-top">
                <td className="px-lg py-md font-mono text-xs font-semibold whitespace-nowrap text-docs-nav-active">{t.name}</td>
                <td className="px-lg py-md font-mono text-xs whitespace-nowrap">{t.value}</td>
                <td className="px-lg py-md text-xs text-text-secondary">{t.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DocsHeading id="tieng-viet">Tiếng Việt + Inter</DocsHeading>
      <ul className="flex list-disc flex-col gap-sm pl-xl">
        <li>Sàn chữ có dấu <strong>12px</strong> cho chữ mới.</li>
        <li>Tracking 0 cho chữ ≤ 16px; tracking âm chỉ từ 24px trở lên.</li>
        <li>
          Giữ line-height mặc định. KHÔNG ghép <InlineCode>leading-tight</InlineCode> / <InlineCode>leading-none</InlineCode> với{' '}
          <InlineCode>line-clamp-*</InlineCode> — Inter vượt line box, cắt dấu (&quot;Ổn áp&quot; → &quot;Ôn áp&quot;).
        </li>
        <li>Chữ 12px trong khung cắt (truncate / line-clamp) phải soi dấu chồng Ổ Ẫ Ệ.</li>
      </ul>
    </DocsPage>
  );
}
