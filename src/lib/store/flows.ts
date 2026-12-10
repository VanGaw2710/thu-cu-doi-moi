/**
 * Đọc project/flows/{flow}/flow.md (PLAN §4). Chỉ gọi từ Server Component / route handler.
 * Prototype trong repo (project/demos/…) → src = /proto/… (cùng origin → Comment / Dev selection chạy được).
 * URL ngoài → chỉ xem (inspectable = false). Đường dẫn trong repo ngoài project/demos/ → không phục vụ được, báo lỗi.
 * Route của chính app (`/`, `/?filter=open` — repo có app riêng ngoài workspace, 2026-11-26 SEO-Filter) → nạp thẳng, cùng origin
 * (inspectable) · `app = true`: không có file trong repo để kiểm / băm → ws_check bỏ qua, ảnh Tổng quan đổi app thì chụp `--force`.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { foldText, isExternal } from '../format.ts';
import { parseFrontmatter, type FieldValue } from './frontmatter.ts';
import { PROJECT_DIR } from './root.ts';

const FLOWS_DIR = path.join(PROJECT_DIR, 'flows');
/** Gốc prototype phục vụ qua /proto/… — đồng bộ với src/app/proto/[...path]/route.ts */
export const DEMOS_PREFIX = 'project/demos/';

/**
 * Thông tin luồng (2026-11-22 user — panel phải "Thông tin luồng" ở Flow viewer, mode Default): THÂN flow.md viết theo khung
 * project/flows/TEMPLATE.md = 3 mục `## …` dưới đây + `docs: [id library.md]` ở frontmatter. Đẩy flow.md đúng khung lên là panel tự hiện.
 * Khớp tiêu đề mục: bỏ dấu + dấu câu, so phần đầu ("## Bối cảnh / yêu cầu" vẫn khớp). Mục ngoài khung vẫn hiện, xếp sau.
 */
export const FLOW_TEMPLATE_FILE = 'project/flows/TEMPLATE.md';
export const FLOW_INFO_SECTIONS = [
  { key: 'about', title: 'Luồng này là gì' },
  { key: 'goals', title: 'Mục tiêu' },
  { key: 'context', title: 'Bối cảnh · yêu cầu' },
] as const;

export type FlowSection = { title: string; markdown: string };
/** Mục theo thứ tự khung (thiếu → markdown rỗng, `key` = mục khung) + mục ngoài khung (`key` rỗng) */
export type FlowInfoSection = FlowSection & { key: string };

const headingKey = (s: string) => foldText(s).replace(/[^a-z0-9]+/g, ' ').trim();

/** Thân flow.md → các mục `## Tiêu đề` (chữ trước mục đầu = mục không tiêu đề). Bỏ chú thích <!-- --> (gợi ý trong khung) */
function parseSections(body: string): FlowSection[] {
  const out: FlowSection[] = [];
  let cur: FlowSection = { title: '', markdown: '' };
  const push = () => {
    const markdown = cur.markdown.replace(/<!--[\s\S]*?-->/g, '').trim();
    if (cur.title || markdown) out.push({ title: cur.title, markdown });
  };
  for (const line of body.split(/\r?\n/)) {
    const h = line.match(/^##\s+(.+?)\s*#*\s*$/);
    if (h) {
      push();
      cur = { title: h[1], markdown: '' };
    } else cur.markdown += `${line}\n`;
  }
  push();
  return out;
}

/** Mục của panel "Thông tin luồng": đủ 3 mục khung theo thứ tự (mục chưa viết = rỗng) rồi tới mục ngoài khung */
export function flowInfoSections(flow: Pick<Flow, 'sections'>): FlowInfoSection[] {
  const used = new Set<FlowSection>();
  const fixed = FLOW_INFO_SECTIONS.map(({ key, title }) => {
    const hit = flow.sections.find((s) => !used.has(s) && headingKey(s.title).startsWith(headingKey(title).split(' ').slice(0, 2).join(' ')));
    if (hit) used.add(hit);
    return { key, title, markdown: hit?.markdown ?? '' };
  });
  return [...fixed, ...flow.sections.filter((s) => !used.has(s)).map((s) => ({ ...s, key: '' }))];
}

export type FlowState = {
  id: string;
  title: string;
  /** Như khai trong flow.md */
  path: string;
  /** Chiều rộng khung thiết bị (px), phần tử đầu = mặc định */
  breakpoints: number[];
  /** URL nạp vào iframe: /proto/… · route app (/…) · URL ngoài */
  src: string;
  /** Path là route của chính app (bắt đầu `/`, không phải `/project/…`) — không có file prototype trong repo */
  app: boolean;
  /** Cùng origin → inject được UI Annotate (Comment) / Dev selection */
  inspectable: boolean;
  /**
   * Vùng chụp ảnh Tổng quan (v2, 2026-11-23): `data-id` trong prototype — `focus` của state, không khai thì theo `focus` của flow.
   * Ảnh = dải đủ bề ngang màn, cao đúng vùng các phần tử này (nhiều id = gộp vùng). Rỗng = cả trang. Xem scripts/flow-shots.ts
   */
  focus: string[];
};

export type Flow = {
  id: string;
  title: string;
  /** Nhóm ở side panel Flow viewer (v3, 2026-11-29 — tầng 1 của cây Nhóm → Flow → Màn). Rỗng = flow nằm thẳng ở tầng 1 */
  group: string;
  source: string;
  states: FlowState[];
  /** Tài liệu liên quan — id trong project/library.md */
  docs: string[];
  /** Thân flow.md tách theo `## …` (xem FLOW_INFO_SECTIONS) */
  sections: FlowSection[];
  /** `hidden: true` — tạm ẩn khỏi side panel Flow viewer (link trực tiếp vẫn mở) — 2026-11-24 user */
  hidden: boolean;
  /** `last: true` — luôn xếp cuối danh sách luồng dù thư mục số nhỏ hơn (2026-11-24 user — vd luồng tài liệu / demo riêng luôn nằm cuối) */
  last: boolean;
};

const str = (v: unknown) => (typeof v === 'string' ? v : '');

/** Route của chính app: `/`, `/?q`, `/trang#h` — KHÔNG phải `/project/…` (file trong repo viết kiểu tuyệt đối) */
export const isAppRoute = (p: string) => p.startsWith('/') && !p.startsWith('//') && !/^\/project(\/|$)/.test(p);

function toSrc(file: string, where: string, p: string): Pick<FlowState, 'src' | 'inspectable' | 'app'> {
  if (isExternal(p)) return { src: p, inspectable: false, app: false };
  if (isAppRoute(p)) return { src: p, inspectable: true, app: true };
  const clean = p.replace(/^\.?\//, '');
  if (!clean.startsWith(DEMOS_PREFIX))
    throw new Error(`${file}: ${where} path "${p}" phải nằm trong ${DEMOS_PREFIX} (hoặc là route app /… · URL https://…)`);
  // file[?query][#hash] — chỉ mã hoá phần file; query (vd ?vlevel=in) + hash giữ nguyên (2026-11-22, back-port từ DMX-AI-UI)
  const [beforeHash, hash = ''] = clean.slice(DEMOS_PREFIX.length).split('#');
  const [rel, query = ''] = beforeHash.split('?');
  const encoded = rel.split('/').map(encodeURIComponent).join('/');
  return { src: `/proto/${encoded}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`, inspectable: true, app: false };
}

/** `focus: checkout-summary` · `focus: [a, b]` · `focus: []` (state muốn cả trang dù flow có focus). Id ghép vào selector `[data-id="…"]` → chỉ nhận chữ, số, - _ */
function toFocus(file: string, where: string, v: unknown): string[] | undefined {
  if (v === undefined) return undefined;
  return (Array.isArray(v) ? v : [v])
    .map((s) => (typeof s === 'string' ? s.trim() : '\0'))
    .filter(Boolean)
    .map((id) => {
      if (!/^[\w-]+$/.test(id)) throw new Error(`${file}: ${where} focus "${id}" — chỉ nhận data-id (chữ, số, - _)`);
      return id;
    });
}

function toBreakpoints(file: string, where: string, v: FieldValue | undefined): number[] {
  const raw = Array.isArray(v) ? v : v ? [v] : ['375'];
  return raw.map((s) => {
    const n = Number(s);
    if (!Number.isInteger(n) || n < 240 || n > 2560) throw new Error(`${file}: ${where} breakpoint "${s}" phải là số nguyên 240–2560`);
    return n;
  });
}

async function readFlow(id: string): Promise<Flow> {
  const file = `project/flows/${id}/flow.md`;
  const { data, body } = parseFrontmatter(await readFile(path.join(FLOWS_DIR, id, 'flow.md'), 'utf8'), file);
  const states = Array.isArray(data.states) ? data.states.filter((x): x is Record<string, FieldValue> => typeof x === 'object') : [];
  if (!states.length) throw new Error(`${file}: thiếu "states"`);
  const seen = new Set<string>();
  const docs = Array.isArray(data.docs) ? data.docs : data.docs ? [data.docs] : [];
  // v2 (2026-11-23 user): bỏ `view: canvas` + state `kind: overview` — Tổng quan = trang ảnh chụp /flow/{flow}
  if (data.view !== undefined) throw new Error(`${file}: "view" đã bỏ (Flow viewer v2) — xoá dòng này`);
  const flowFocus = toFocus(file, 'flow', data.focus) ?? [];
  if (data.group !== undefined && typeof data.group !== 'string') throw new Error(`${file}: "group" phải là 1 chuỗi (tên nhóm)`);
  return {
    id,
    title: str(data.title) || id,
    group: str(data.group).trim(),
    source: str(data.source),
    hidden: data.hidden === 'true',
    last: data.last === 'true',
    docs: docs.filter((d): d is string => typeof d === 'string' && !!d.trim()).map((d) => d.trim()),
    sections: parseSections(body),
    states: states.map((o, i) => {
      const where = `states[${i}]`;
      const sid = str(o.id);
      const p = str(o.path);
      if (o.kind !== undefined) throw new Error(`${file}: ${where} "kind" đã bỏ (Flow viewer v2 — Tổng quan = trang ảnh chụp) — xoá state này`);
      if (!sid || !p) throw new Error(`${file}: ${where} thiếu "${sid ? 'path' : 'id'}"`);
      if (seen.has(sid)) throw new Error(`${file}: ${where} id "${sid}" bị trùng`);
      seen.add(sid);
      return { id: sid, title: str(o.title) || sid, breakpoints: toBreakpoints(file, where, o.breakpoints), focus: toFocus(file, where, o.focus) ?? flowFocus, path: p, ...toSrc(file, where, p) };
    }),
  };
}

/** Mọi flow, sắp theo tên thư mục (flow `last: true` xếp cuối). Thư mục không có flow.md bị bỏ qua */
export async function getFlows(): Promise<Flow[]> {
  let dirs: string[] = [];
  try {
    dirs = (await readdir(FLOWS_DIR, { withFileTypes: true })).filter((d) => d.isDirectory()).map((d) => d.name).sort();
  } catch {
    return [];
  }
  const flows = await Promise.all(dirs.map((d) => readFlow(d).catch((e: NodeJS.ErrnoException) => (e.code === 'ENOENT' ? null : Promise.reject(e)))));
  const list = flows.filter((f): f is Flow => f !== null);
  // `last: true` xuống cuối, giữ thứ tự thư mục trong từng nhóm
  return [...list.filter((f) => !f.last), ...list.filter((f) => f.last)];
}
