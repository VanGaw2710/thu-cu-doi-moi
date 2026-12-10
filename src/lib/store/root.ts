/**
 * Gốc repo mà store đọc / ghi. Next (dev / build) chạy ở gốc repo → `process.cwd()`.
 * MCP server + CLI (`scripts/ws-*.ts`) đặt `WORKSPACE_ROOT` theo vị trí file script → chạy từ thư mục nào cũng đúng repo.
 *
 * File trong src/lib/store/ import nhau bằng đường dẫn tương đối CÓ đuôi `.ts` và KHÔNG dùng alias `@/`:
 * Node (≥ 22.18, tự bỏ type) chạy thẳng được — MCP / CLI dùng chung đúng 1 lớp store với UI.
 */
import path from 'node:path';

export const ROOT = process.env.WORKSPACE_ROOT || process.cwd();
export const PROJECT_DIR = path.join(ROOT, 'project');
