/**
 * Thư viện "TCDM Hand-off" ở tab Design System (2026-12-12, user: "chuyển các trang hand-off vào DS TCDM Hand-off, dựng theo layout ZEN").
 * Nguồn = file spec Snowflake `project/docs/handoff/SF-nn-<slug>.md` · Feature `FT-nn-<slug>.md` (2026-12-12, setup-handoff FT-01) (+ `danh-muc-snowflake.md`) — chỉ đọc, không ghi.
 * Mỗi file → 1 trang: frontmatter (mã, bản, tiến độ, owner, preview…) · đoạn mở đầu (blockquote) · các mục `## …` → section.
 * Link nội bộ giữa các spec (`SF-01-….md`, `FT-01-….md`) đổi sang route DS; link `/proto/…` giữ nguyên (cùng origin).
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { marked } from 'marked';
import { parseFrontmatter, type FrontmatterValue } from './frontmatter.ts';
import { PROJECT_DIR } from './root.ts';

export const HANDOFF_LIB = 'tcdm-handoff';
const DIR = path.join(PROJECT_DIR, 'docs', 'handoff');
const CATALOG_FILE = 'danh-muc-snowflake.md';
export const CATALOG_SLUG = 'danh-muc';
/** Trang Cấu trúc (2026-12-12, BTVN DoD): 6 tầng Token → DS → Snowflake → Template → Screen → Flow — trang đầu của thư viện */
const STRUCTURE_FILE = 'cau-truc.md';
export const STRUCTURE_SLUG = 'cau-truc';

export type HandoffSection = { id: string; title: string; html: string; preview: boolean };
export type HandoffDoc = {
  slug: string;
  kind: 'structure' | 'catalog' | 'snowflake' | 'feature';
  code: string;
  name: string;
  /** Câu kiểm tra / mô tả 1 dòng dưới tiêu đề */
  description: string;
  /** Phần còn lại của khối mở đầu (nhãn nội dung, bảng tiến độ) */
  introHtml: string;
  meta: { version: string; status: string; scope: string; owner: string; platform: string; running: string; updated: string; blockers: string[]; source: string; release: string; approver: string };
  preview: string;
  sections: HandoffSection[];
};

const str = (v: FrontmatterValue | undefined) => (typeof v === 'string' ? v : '');
const list = (v: FrontmatterValue | undefined) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : v ? [String(v)] : []);
const slugOf = (file: string) => (file === CATALOG_FILE ? CATALOG_SLUG : file === STRUCTURE_FILE ? STRUCTURE_SLUG : file.replace(/\.md$/, '').toLowerCase());

/** `SF-01-….md` (link tương đối giữa các spec) → route DS */
function rewriteLinks(md: string) {
  return md.replace(/\]\(((?:SF|FT)-\d+[\w-]*\.md|danh-muc-snowflake\.md|cau-truc\.md)(#[\w-]+)?\)/g, (_, f: string, hash = '') => `](/design-system/${HANDOFF_LIB}/${slugOf(f)}${hash})`);
}

/** QC 2026-12-12: bảng không bó trong khung chữ — mỗi bảng nằm trong vùng cuộn ngang tràn sát mép thẻ, cột tối thiểu 14rem
 *  (class đặt ở đây để Tailwind quét được; trang đặt `[&_table]` còn lại) */
const TABLE_WRAP = '<div class="handoff-table -mx-6 overflow-x-auto px-6 sm:-mx-8 sm:px-8">';
const render = (md: string) =>
  (marked.parse(rewriteLinks(md), { async: false }) as string).replace(/<table>/g, `${TABLE_WRAP}<table>`).replace(/<\/table>/g, '</table></div>');

function sectionId(title: string, i: number) {
  const n = title.match(/^(\d+)\./)?.[1];
  if (n) return `muc-${n}`;
  const s = title.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return s || `muc-${i + 1}`;
}

async function readDoc(file: string): Promise<HandoffDoc> {
  const rel = `project/docs/handoff/${file}`;
  const { data, body } = parseFrontmatter(await readFile(path.join(DIR, file), 'utf8'), rel);
  const parts = body.replace(/<!--[\s\S]*?-->/g, '').split(/^## +/m);
  const head = parts.shift() ?? '';
  const h1 = head.match(/^# +(.+)$/m)?.[1]?.trim() ?? file;
  let intro = head.replace(/^# +.+$/m, '').trim();

  // Câu kiểm tra (dòng blockquote đầu) → mô tả dưới tiêu đề; phần còn lại của khối mở đầu giữ làm ghi chú
  let description = '';
  const q = intro.match(/^> \*\*Câu kiểm tra:\*\* (.+)$/m);
  if (q) {
    description = q[1].trim();
    intro = intro.replace(q[0] + '\n', '').replace(q[0], '');
  }

  const sections = parts.map((p, i) => {
    const nl = p.indexOf('\n');
    const title = (nl < 0 ? p : p.slice(0, nl)).trim();
    return { id: sectionId(title, i), title, html: render(nl < 0 ? '' : p.slice(nl + 1)), preview: /^2\.\s*Bản (xem thử|chạy)/i.test(title) };
  });

  const isCatalog = file === CATALOG_FILE;
  const isStructure = file === STRUCTURE_FILE;
  const code = str(data.code);
  const name = str(data.name) || h1.replace(/^(?:SF|FT)-\d+\s*·\s*/, '').replace(/\s*·\s*v[\d.]+$/, '');
  return {
    slug: slugOf(file),
    kind: isStructure ? 'structure' : isCatalog ? 'catalog' : file.startsWith('FT-') ? 'feature' : 'snowflake',
    code,
    name: isCatalog ? 'Danh mục bàn giao' : isStructure ? 'Cấu trúc bàn giao' : name,
    description: description || (isCatalog ? 'Mỗi khối 1 mã SF-nn, mỗi tính năng 1 mã FT-nn. Tra theo khối hoặc theo tính năng — bấm tên để mở spec + preview.' : ''),
    introHtml: intro ? render(intro) : '',
    meta: {
      version: str(data.version),
      status: str(data.status),
      scope: str(data.scope),
      owner: str(data.owner),
      platform: str(data.platform),
      running: str(data.running),
      updated: str(data.updated),
      blockers: list(data.blockers),
      source: str(data.source),
      release: str(data.release),
      approver: str(data.approver),
    },
    preview: str(data.preview),
    sections,
  };
}

/** Cấu trúc trước, Danh mục, rồi FT-01…, SF-01… theo tên file */
export async function getHandoffDocs(): Promise<HandoffDoc[]> {
  const files = (await readdir(DIR)).filter((f) => /^(?:FT|SF)-\d+.*\.md$/.test(f)).sort();
  const all = [STRUCTURE_FILE, CATALOG_FILE, ...files];
  return Promise.all(all.map(readDoc));
}
