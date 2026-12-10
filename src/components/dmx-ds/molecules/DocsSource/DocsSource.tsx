import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import type { SourceBundle } from '@/data/dmx-ds/docs/source';

interface DocsSourceProps {
  /** Kết quả `sourceBundle()` — file chính + phụ thuộc nội bộ */
  bundle: SourceBundle;
  /** Tiền tố `data-id` — sinh `${dataId}-file-{i}` · `${dataId}-setup` */
  dataId: string;
}

/**
 * Khối "Source" cuối tab Code: nguyên văn file component + mọi file nội bộ nó import, để người / AI chép về là dựng lại được.
 * Nội dung nằm sẵn trong HTML (`<details>` đóng vẫn có trong DOM) — AI đọc trang không cần chạy JS. Bản thô từng file ở `/raw/{path}`.
 */
export function DocsSource({ bundle, dataId }: DocsSourceProps) {
  return (
    <div data-id={dataId} className="border-t border-border-light p-lg">
      <p className="mb-xs text-sm font-semibold text-heading">Source</p>
      <p data-id={`${dataId}-setup`} className="mb-md text-sm text-text-secondary">
        Dựng lại: Next.js 15 + React 19 + Tailwind v4, alias <InlineCode>@/*</InlineCode> → <InlineCode>src/*</InlineCode>. Token ở{' '}
        <a href="/raw/src/app/globals.css" className="text-link hover:underline">src/app/globals.css</a> (chép nguyên — class trong source trỏ tới đó).
        Danh mục toàn bộ file cho AI: <a href="/llms.txt" className="text-link hover:underline">/llms.txt</a>.
      </p>
      <div className="flex flex-col gap-sm">
        {bundle.files.map((f, i) => (
          <details
            key={f.path}
            open={i === 0}
            data-id={`${dataId}-file-${i}`}
            className="overflow-hidden rounded-lg border border-border-light"
          >
            <summary className="flex cursor-pointer flex-wrap items-center gap-sm bg-bg-subtle px-lg py-sm text-sm">
              <span className="min-w-0 font-mono font-semibold break-all">{f.path}</span>
              {i === 0 && <span className="text-xs text-text-secondary">file chính</span>}
              <a href={`/raw/${f.path}`} className="ml-auto text-xs text-link hover:underline">
                Bản thô
              </a>
            </summary>
            {f.note && <p className="px-lg py-sm text-xs text-text-secondary">{f.note}</p>}
            <DocsCode code={f.code} dataId={`${dataId}-file-${i}`} flush />
          </details>
        ))}
      </div>
      {(bundle.linked.length > 0 || bundle.assets.length > 0 || bundle.externals.length > 0) && (
        <dl data-id={`${dataId}-extra`} className="mt-md grid gap-sm text-sm">
          {bundle.linked.length > 0 && (
            <div>
              <dt className="inline font-semibold">Dữ liệu (tải thô): </dt>
              <dd className="inline">
                {bundle.linked.map((p) => (
                  <a key={p} href={`/raw/${p}`} className="mr-md font-mono text-link hover:underline">{p}</a>
                ))}
              </dd>
            </div>
          )}
          {bundle.assets.length > 0 && (
            <div>
              <dt className="inline font-semibold">Asset trong public/: </dt>
              <dd className="inline">
                {bundle.assets.map((p) => (
                  <a key={p} href={p} className="mr-md font-mono text-link hover:underline">{p}</a>
                ))}
              </dd>
            </div>
          )}
          {bundle.externals.length > 0 && (
            <div>
              <dt className="inline font-semibold">Gói npm: </dt>
              <dd className="inline font-mono">{bundle.externals.join(' · ')}</dd>
            </div>
          )}
        </dl>
      )}
    </div>
  );
}
