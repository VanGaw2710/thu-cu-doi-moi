export interface ColorStripItem {
  /** Tên token không tiền tố `color-`, vd `action` */
  name: string;
  value: string;
  /** Tỉ lệ tương phản trên nền trắng (null = không tính được) — chỉ để xếp thứ tự, số hiện ở tab Giá trị */
  contrast: number | null;
}

/**
 * Bảng màu của 1 nhóm token theo mẫu Figma "Personal Project › Colors" (QC 2026-10-29): nền xám nhạt, mỗi màu 1 ô vuông bo góc,
 * tên token + mã hex nằm DƯỚI ô, hết chỗ xuống dòng. Ô tô bằng giá trị literal (không qua biến) để thấy đúng màu thật.
 * Luôn sáng kể cả khi docs ở giao diện tối (data-light-scope).
 * Xếp nhạt → đậm theo tương phản trên trắng (QC 2026-10-29); giá trị không phải hex đặc (alpha, gradient) xuống cuối, giữ thứ tự gốc.
 */
export function ColorStrip({ dataId, items }: { dataId: string; items: ColorStripItem[] }) {
  const sorted = [...items].sort((a, b) => (a.contrast ?? Infinity) - (b.contrast ?? Infinity));
  return (
    <div data-id={dataId} data-light-scope className="flex flex-wrap gap-x-sm gap-y-lg bg-bg-subtle p-lg">
      {sorted.map((c) => (
        <div key={c.name} data-id={`${dataId}-${c.name}`} title={`--color-${c.name}: ${c.value}`} className="flex w-20 flex-col gap-sm">
          <span className="aspect-square w-full rounded-lg border border-border-light" style={{ background: c.value }} />
          <span className="flex flex-col">
            <span className="text-xs font-semibold break-words text-text-primary">{c.name}</span>
            <span className="text-xs text-text-secondary">{c.value.toUpperCase()}</span>
          </span>
        </div>
      ))}
    </div>
  );
}
