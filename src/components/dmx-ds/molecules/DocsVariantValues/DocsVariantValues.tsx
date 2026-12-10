import { dsPath } from '@/data/dmx-ds/ds-path';
import { readFileSync } from 'node:fs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { styleMaps, tokensInClasses, tokensUsed } from '@/data/dmx-ds/docs/source';

interface DocsVariantValuesProps {
  /** File component, vd `src/components/atoms/Button/Button.tsx` */
  file: string;
  /** Code mẫu của mục — đọc giá trị prop (`variant="outline"`) để chỉ hiện biến thể đang minh hoạ */
  code: string;
  dataId: string;
}

/**
 * Tab "Giá trị" tự sinh lúc build: prop trong code mẫu → entry trong map class của component (`VARIANT.outline`, `SIZE.lg`…) → token → giá trị literal.
 * Không khớp map nào (component không chia biến thể) → toàn bộ token file dùng. Chỉ gọi từ Server Component (đọc file).
 */
export function DocsVariantValues({ file, code, dataId }: DocsVariantValuesProps) {
  const maps = styleMaps(file);
  // Giá trị prop ghi trong code + giá trị mặc định khai ở chữ ký component (`variant = 'primary'`) — biến thể mặc định cũng được minh hoạ
  const defaults = [...readFileSync(dsPath(file), 'utf8').matchAll(/\b\w+ = '([\w-]+)'/g)].map((m) => m[1]);
  const vals = new Set([...[...code.matchAll(/\w+="([\w-]+)"/g)].map((m) => m[1]), ...defaults]);
  const hits = Object.entries(maps).flatMap(([map, entries]) =>
    Object.entries(entries)
      .filter(([k]) => vals.has(k))
      .map(([k, cls]) => ({ id: `${map}.${k}`, cls })),
  );
  if (!hits.length) return <DocsTokenTable dataId={`${dataId}-values`} rows={tokensUsed(file)} caption={`Token dùng trong ${file.split('/').pop()}`} />;
  return (
    <div className="flex flex-col divide-y divide-border-light">
      {hits.map((h) => (
        <DocsTokenTable key={h.id} dataId={`${dataId}-values-${h.id.replace('.', '-').toLowerCase()}`} caption={h.id} classText={h.cls} rows={tokensInClasses(h.cls)} />
      ))}
    </div>
  );
}
