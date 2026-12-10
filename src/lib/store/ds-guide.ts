/**
 * Hướng dẫn AID cho trang component Design System (PLAN §5.11 E — D14, 2026-11-29): `docs/ds-guide/<lib>/<slug>.json`,
 * mẫu skill AID `ds-audit-description` (câu mở đầu · USE WHEN · DON'T → comp thay · KEYWORDS · NOT PROPS). ZEN chưa có phần này.
 * Đọc LÚC REQUEST (không sinh sẵn) → sửa file, reload thấy ngay (nguyên tắc 2). Thiếu file → null, trang lấy description / keywords của ZEN.
 * File sai schema KHÔNG làm sập trang: bỏ field sai, trả kèm `issues` để trang báo. Không nằm trong `docs/zen/` (sync-zen xoá sạch thư mục đó).
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import type { DsGuide } from '../ds-doc.ts';
import { ROOT } from './root.ts';

export const DS_GUIDE_DIR = 'docs/ds-guide';

export type DsGuideResult = { guide: DsGuide | null; file: string; issues: string[] };

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');
const strList = (v: unknown) => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);

export async function getDsGuide(lib: string, slug: string): Promise<DsGuideResult> {
  const file = `${DS_GUIDE_DIR}/${lib}/${slug}.json`;
  if (!/^[a-z0-9-]+$/.test(lib) || !/^[a-z0-9-]+$/.test(slug)) return { guide: null, file, issues: [] };
  let raw: unknown;
  try {
    raw = JSON.parse(await readFile(path.join(ROOT, file), 'utf8'));
  } catch (e) {
    const err = e as NodeJS.ErrnoException;
    return { guide: null, file, issues: err.code === 'ENOENT' ? [] : [`không đọc được: ${err.message}`] };
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return { guide: null, file, issues: ['phải là 1 object JSON'] };
  const o = raw as Record<string, unknown>;
  const issues: string[] = [];
  if (o.slug !== undefined && o.slug !== slug) issues.push(`"slug" là "${String(o.slug)}", tên file là "${slug}"`);
  const type = o.type === 'element' ? 'element' : 'main';
  if (o.type !== undefined && o.type !== 'main' && o.type !== 'element') issues.push('"type" phải là "main" hoặc "element"');
  for (const k of ['summary', 'usage'] as const) if (!str(o[k])) issues.push(`thiếu "${k}"`);
  for (const k of ['useWhen', 'keywords'] as const) if (!Array.isArray(o[k])) issues.push(`"${k}" phải là mảng chữ`);
  const dont = Array.isArray(o.dont)
    ? o.dont.flatMap((d, i) => {
        const x = (d ?? {}) as Record<string, unknown>;
        if (!str(x.text)) {
          issues.push(`dont[${i}] thiếu "text"`);
          return [];
        }
        return [{ text: str(x.text), use: str(x.use) }];
      })
    : (issues.push('"dont" phải là mảng { text, use }'), []);
  const anatomy = Array.isArray(o.anatomy)
    ? o.anatomy.flatMap((a) => {
        const x = (a ?? {}) as Record<string, unknown>;
        return str(x.part) ? [{ part: str(x.part), desc: str(x.desc) }] : [];
      })
    : undefined;
  return {
    file,
    issues,
    guide: {
      slug,
      type,
      summary: str(o.summary),
      usage: str(o.usage),
      useWhen: strList(o.useWhen),
      dont,
      keywords: strList(o.keywords),
      notProps: Array.isArray(o.notProps) ? strList(o.notProps) : undefined,
      anatomy: anatomy?.length ? anatomy : undefined,
    },
  };
}
