import type { ComponentRule } from '@/data/dmx-ds/docs/rules';

interface DocsRulesProps {
  /** Rule của component — `RULES[name]` trong `src/data/docs/rules.ts`. Bỏ trống = chưa viết */
  rule?: ComponentRule;
  /** Id mục (biến thể) đang xem — rule riêng của biến thể hiện trên cùng */
  sectionId: string;
  /** Tên biến thể — tiêu đề phần rule riêng */
  sectionTitle: string;
  /** Tiền tố `data-id` — sinh `${dataId}-purpose` · `${dataId}-used` · `${dataId}-group-{i}` · `${dataId}-section` */
  dataId: string;
}

/** Nhóm có tiêu đề + danh sách gạch đầu dòng */
function Block({ title, items, dataId }: { title: string; items: string[]; dataId: string }) {
  return (
    <div data-id={dataId}>
      <h4 className="text-sm font-semibold text-heading">{title}</h4>
      <ul className="mt-xs list-disc pl-lg text-sm leading-6 text-text-primary marker:text-text-muted">
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Tab "Rule" (tài liệu) của mỗi mục docs Pattern — user chốt 2026-10-28: nói được component dùng để làm gì, xuất hiện ở đâu, rule hiển thị ra sao.
 * Thứ tự: rule riêng của biến thể đang xem → Mục đích → Xuất hiện ở → các nhóm rule chung. Dữ liệu viết tay ở `src/data/docs/rules.ts`.
 */
export function DocsRules({ rule, sectionId, sectionTitle, dataId }: DocsRulesProps) {
  if (!rule) return <p className="p-lg text-sm text-text-secondary">Chưa viết rule cho component này — thêm vào src/data/docs/rules.ts.</p>;
  const own = rule.sections?.[sectionId];
  return (
    <div data-id={dataId} className="flex flex-col gap-lg p-lg">
      {own && <Block title={`Riêng biến thể "${sectionTitle}"`} items={own} dataId={`${dataId}-section`} />}
      <div data-id={`${dataId}-purpose`}>
        <h4 className="text-sm font-semibold text-heading">Mục đích</h4>
        <p className="mt-xs text-sm leading-6">{rule.purpose}</p>
      </div>
      <Block title="Xuất hiện ở" items={rule.usedOn} dataId={`${dataId}-used`} />
      {rule.groups.map((g, i) => (
        <Block key={g.title} title={g.title} items={g.items} dataId={`${dataId}-group-${i}`} />
      ))}
    </div>
  );
}
