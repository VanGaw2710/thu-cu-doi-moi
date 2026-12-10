// FILE SINH bởi scripts/sync-dmx-ds.mjs — KHÔNG SỬA TAY.
// Code DS đọc file theo đường dẫn gốc của repo DMX-DS-new (source tab, token, icon) → map sang thư mục sync trong repo này.
import { join } from 'node:path';

export function dsPath(p: string) {
  const mapped = p
    .replace(/^src\/components\/(atoms|molecules|organisms)(?=\/|$)/, 'src/components/dmx-ds/$1')
    .replace(/^src\/data\/(coreflow|docs)(?=\/|$)/, 'src/data/dmx-ds/$1')
    .replace(/^src\/app\/globals\.css$/, 'src/app/(dmx-ds)/globals.css');
  return join(process.cwd(), mapped);
}
