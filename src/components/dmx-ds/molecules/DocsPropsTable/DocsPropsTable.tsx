export interface DocsProp {
  name: string;
  type: string;
  defaultValue?: string;
  description: string;
}

interface DocsPropsTableProps {
  dataId: string;
  rows: DocsProp[];
  /** Nằm trong khung tab (DocsStructure) — bỏ viền + lề riêng */
  flush?: boolean;
}

/** Bảng API props của component. */
export function DocsPropsTable({ dataId, rows, flush = false }: DocsPropsTableProps) {
  return (
    <div data-id={dataId} className={`overflow-x-auto bg-bg-surface ${flush ? '' : 'my-lg rounded-2xl border border-docs-line'}`}>
      <table className="w-full border-collapse text-left text-sm">
        <thead className="text-xs text-docs-ink-3">
          <tr>
            <th className="px-lg py-sm font-medium">Prop</th>
            <th className="px-lg py-sm font-medium">Kiểu</th>
            <th className="px-lg py-sm font-medium">Mặc định</th>
            <th className="px-lg py-sm font-medium">Mô tả</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name} data-id={`${dataId}-row-${r.name}`} className="border-t border-border-light align-top">
              <td className="px-lg py-md font-mono text-xs font-semibold whitespace-nowrap text-docs-nav-active">{r.name}</td>
              <td className="px-lg py-md font-mono text-xs text-text-secondary-strong">{r.type}</td>
              <td className="px-lg py-md font-mono text-xs whitespace-nowrap text-text-secondary">{r.defaultValue ?? '—'}</td>
              <td className="px-lg py-md text-text-primary">{r.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
