export interface DocsTokenRow {
  token: string;
  value: string;
  note?: string;
  classes?: string[];
}

interface DocsTokenTableProps {
  dataId: string;
  rows: DocsTokenRow[];
  /** Tiêu đề phụ trên bảng (vd "variant=outline → class") */
  caption?: string;
  /** Chuỗi class gốc của biến thể — hiện trên bảng */
  classText?: string;
}

/** Bảng tab "Giá trị": biến CSS · giá trị literal · class Tailwind dùng nó · ghi chú nguồn. Màu có ô mẫu (vẽ bằng chính giá trị literal) */
export function DocsTokenTable({ dataId, rows, caption, classText }: DocsTokenTableProps) {
  return (
    <div data-id={dataId} className="bg-bg-surface">
      {(caption || classText) && (
        <div className="flex flex-col gap-xs border-b border-border-light px-lg py-md">
          {caption && <span className="text-xs font-semibold text-text-secondary">{caption}</span>}
          {classText && <code className="font-mono text-xs break-all text-text-secondary-strong">{classText}</code>}
        </div>
      )}
      {rows.length ? (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-docs-ink-3">
              <tr>
                <th className="px-lg py-sm font-medium">Token</th>
                <th className="px-lg py-sm font-medium">Giá trị</th>
                {rows.some((r) => r.classes?.length) && <th className="px-lg py-sm font-medium">Class</th>}
                <th className="px-lg py-sm font-medium">Ghi chú</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.token} data-id={`${dataId}-row-${r.token.replace(/^--/, '')}`} className="border-t border-border-light align-top">
                  <td className="px-lg py-sm font-mono text-xs font-semibold whitespace-nowrap text-docs-nav-active">{r.token}</td>
                  <td className="px-lg py-sm font-mono text-xs whitespace-nowrap">
                    <span className="flex items-center gap-sm">
                      {/^#[0-9a-f]{3,8}$/i.test(r.value) && (
                        // Ô mẫu dùng giá trị literal (không qua biến) — giữ đúng màu cả khi docs ở giao diện tối
                        <span aria-hidden className="size-4 flex-none rounded-sm ring-1 ring-border-light" style={{ background: r.value }} />
                      )}
                      {r.value}
                    </span>
                  </td>
                  {rows.some((x) => x.classes?.length) && <td className="px-lg py-sm font-mono text-xs text-text-secondary-strong">{r.classes?.join(' ')}</td>}
                  <td className="px-lg py-sm text-xs text-text-secondary">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-lg py-md text-sm text-text-secondary">Không dùng token riêng — chỉ class mặc định Tailwind.</p>
      )}
    </div>
  );
}
