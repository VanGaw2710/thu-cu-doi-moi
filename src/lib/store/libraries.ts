/**
 * Danh sách thư viện cho dropdown tab Design System (D9) — đọc project/libraries.json (PLAN §4).
 * Chỉ thư viện có nội dung mới chọn được, còn lại là placeholder:
 *   - docs ZEN trong repo: zen-kaiz → docs/zen (sync bởi scripts/sync-zen.mjs), dùng route chung /design-system/[lib]/[slug]
 *   - `"route": true` trong libraries.json: thư viện có ROUTE RIÊNG `src/app/(workspace)/design-system/<id>/` (thư mục tĩnh thắng `[lib]`)
 *     — tự dựng panel + nội dung (vd iframe trang docs của DS khác). Mẫu: DMX-AI-UI dmx-global (2026-11-22)
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT } from './root.ts';

export type Library = { id: string; label: string; isDefault: boolean; placeholder: boolean; route: boolean };

/** Thư viện có docs thật trong repo — id → có nội dung */
export const LIBRARIES_WITH_DOCS = new Set(['zen-kaiz']);

const FILE = 'project/libraries.json';

export async function getLibraries(): Promise<Library[]> {
  let raw: unknown;
  try {
    raw = JSON.parse(await readFile(path.join(ROOT, FILE), 'utf8'));
  } catch (e) {
    throw new Error(`${FILE}: không đọc được (${(e as Error).message})`);
  }
  if (!Array.isArray(raw)) throw new Error(`${FILE}: phải là mảng [{ id, label, default?, placeholder?, route? }]`);
  const seen = new Set<string>();
  const libs = raw.map((x, i) => {
    const o = (x ?? {}) as Record<string, unknown>;
    const id = typeof o.id === 'string' ? o.id : '';
    if (!/^[a-z0-9-]+$/.test(id)) throw new Error(`${FILE}: mục ${i + 1} thiếu "id" hoặc id không phải dạng a-z0-9-`);
    if (seen.has(id)) throw new Error(`${FILE}: id "${id}" bị trùng`);
    // Thư mục tĩnh /design-system/asset (chế độ Asset, PLAN §5.11 B) thắng [lib] → thư viện id này không bao giờ mở được
    if (id === 'asset') throw new Error(`${FILE}: id "asset" bị giữ chỗ cho chế độ Asset — đổi id khác`);
    seen.add(id);
    const route = o.route === true;
    return {
      id,
      label: typeof o.label === 'string' && o.label ? o.label : id,
      isDefault: o.default === true,
      // Thư viện chưa có docs trong repo (và không khai route riêng) luôn là placeholder, dù file ghi gì
      placeholder: o.placeholder === true || !(route || LIBRARIES_WITH_DOCS.has(id)),
      route,
    };
  });
  if (!libs.length) throw new Error(`${FILE}: rỗng — cần ít nhất 1 thư viện`);
  return libs;
}

export function defaultLibrary(libs: Library[]) {
  return libs.find((l) => l.isDefault && !l.placeholder) ?? libs.find((l) => !l.placeholder) ?? libs[0];
}
