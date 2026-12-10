import { dsPath } from '@/data/dmx-ds/ds-path';
// Chỉ gọi từ Server Component — đọc source component lúc build để trang docs tự có mô tả, props, phụ thuộc (không chép tay)
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { readTokens } from './tokens';

export interface SourceProp {
  name: string;
  type: string;
  optional: boolean;
  defaultValue?: string;
  description: string;
}

export interface ComponentSource {
  path: string;
  client: boolean;
  description: string;
  props: SourceProp[];
  components: string[];
  data: string[];
}

const cleanDoc = (doc: string) =>
  doc
    .split('\n')
    .map((l) => l.replace(/^\s*\*\s?/, '').trim())
    .filter(Boolean)
    .join(' ');

/** Khối giữa 2 ngoặc khớp nhau, bắt đầu tại `open` (vị trí của ký tự mở) */
function balanced(src: string, open: number, o = '{', c = '}') {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    if (src[i] === o) depth++;
    else if (src[i] === c && --depth === 0) return src.slice(open + 1, i);
  }
  return '';
}

/** Tách thành viên kiểu `{ a?: T; /** doc *\/ b: U }` — tách ở `;` / xuống dòng cấp 0, comment JSDoc gắn vào thành viên ngay sau */
function parseMembers(body: string): SourceProp[] {
  const docs: string[] = [];
  const text = body
    .replace(/\/\*\*([\s\S]*?)\*\//g, (_, d: string) => `@@${docs.push(cleanDoc(d)) - 1}@@`)
    .replace(/\/\/.*$/gm, '');
  const parts: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of text) {
    if ('{(<['.includes(ch)) depth++;
    // `>` của mũi tên `=>` không phải ngoặc đóng
    if ('})]'.includes(ch) || (ch === '>' && !cur.endsWith('='))) depth--;
    if (depth === 0 && (ch === ';' || ch === '\n') && !/[|&:=]\s*$/.test(cur)) {
      parts.push(cur);
      cur = '';
    } else cur += ch;
  }
  parts.push(cur);

  const out: SourceProp[] = [];
  let pending = '';
  for (const raw of parts) {
    let s = raw.trim();
    s = s.replace(/@@(\d+)@@/g, (_, i: string) => {
      pending = docs[Number(i)];
      return '';
    }).trim();
    const m = s.match(/^(\w+)(\?)?:\s*([\s\S]+)$/);
    if (!m) continue;
    out.push({ name: m[1], optional: !!m[2], type: m[3].replace(/\s+/g, ' ').trim(), description: pending });
    pending = '';
  }
  return out;
}

export function readComponentSource(relPath: string, name: string): ComponentSource {
  const src = readFileSync(dsPath(relPath), 'utf8');
  const fn = src.search(new RegExp(`export (async )?function ${name}\\b`));

  // JSDoc ngay trước `export function` (chỉ cách khoảng trắng)
  let description = '';
  const before = src.slice(0, fn);
  const start = before.lastIndexOf('/**');
  const end = before.lastIndexOf('*/');
  // JSDoc cách vài dòng hằng số phụ (vd HomeV2Page) vẫn tính, miễn giữa đó không có component export khác
  if (start >= 0 && end > start && !/export (async )?function/.test(before.slice(end))) description = cleanDoc(before.slice(start + 3, end));

  // Props: interface `${name}Props` → nếu không có thì kiểu khai thẳng trong chữ ký `({ … }: { … })`
  let props: SourceProp[] = [];
  const iface = src.search(new RegExp(`interface ${name}Props\\b[^{]*\\{`));
  const sigOpen = src.indexOf('(', fn);
  const sig = fn >= 0 ? balanced(src, sigOpen, '(', ')') : '';
  if (iface >= 0) props = parseMembers(balanced(src, src.indexOf('{', iface)));
  else {
    const typeAt = sig.indexOf('}: {');
    if (typeAt >= 0) props = parseMembers(balanced(sig, typeAt + 3));
  }

  // Giá trị mặc định từ destructuring `{ a = 'x', b = false }`
  const destructure = sig.trim().startsWith('{') ? balanced(sig, sig.indexOf('{')) : '';
  for (const m of destructure.matchAll(/(\w+)(?:\s*:\s*\w+)?\s*=\s*('[^']*'|"[^"]*"|[\w.-]+)/g)) {
    const p = props.find((x) => x.name === m[1]);
    if (p) p.defaultValue = m[2];
  }

  const components = [...src.matchAll(/import \{([^}]+)\} from '@\/components\/[^']+'/g)].flatMap((m) =>
    m[1].split(',').map((s) => s.trim()).filter((s) => s && !s.startsWith('type ') && /^[A-Z]/.test(s) && !s.startsWith('Icon')),
  );
  const data = [...src.matchAll(/import (?:type )?\{([^}]+)\} from '@\/data\/coreflow'/g)].flatMap((m) =>
    m[1].split(',').map((s) => s.trim().replace(/^type /, '').split(' as ')[0]).filter(Boolean),
  );

  return { path: relPath, client: /^'use client'/.test(src.trimStart()), description, props, components: [...new Set(components)], data: [...new Set(data)] };
}

// ── Tab "Giá trị": token thiết kế mà component dùng — để người / AI đọc DS rồi code lại đúng giá trị

export interface UsedToken {
  /** Tên biến CSS, vd `--color-action` */
  token: string;
  value: string;
  note: string;
  /** Class Tailwind trong source dùng token này, vd `bg-action`, `ring-action/65` */
  classes: string[];
}

// Tiền tố class → nhóm token (Tailwind v4)
const UTIL: [RegExp, string][] = [
  [/^(?:bg|text|border(?:-[trblxy])?|ring|ring-offset|outline|fill|stroke|from|via|to|accent|caret|decoration|divide|placeholder|shadow|inset-shadow|drop-shadow)-(.+)$/, 'color'],
  [/^rounded(?:-[trbl]{1,2})?-(.+)$/, 'radius'],
  [/^(?:shadow)-(.+)$/, 'shadow'],
  [/^(?:inset-shadow)-(.+)$/, 'inset-shadow'],
  [/^(?:-?(?:p|m)[trblxyse]?|gap(?:-[xy])?|space-[xy]|inset(?:-[xy])?|top|right|bottom|left)-(.+)$/, 'spacing'],
  [/^text-(.+)$/, 'text'],
  [/^ease-(.+)$/, 'ease'],
  [/^animate-(.+)$/, 'animate'],
  [/^(?:max-w|w|min-w)-(.+)$/, 'container'],
  [/^(?:h|min-h|max-h)-(.+)$/, 'height'],
];

/** Token dùng trong 1 file (mặc định) hoặc trong 1 chuỗi class bất kỳ */
export function tokensInClasses(classText: string): UsedToken[] {
  const all = new Map(readTokens().map((t) => [t.name, t]));
  const found = new Map<string, UsedToken>();
  const classes = classText.match(/[!a-z0-9:@[\]/._-]+/gi) ?? [];
  for (const raw of classes) {
    const cls = raw.split(':').pop()!.replace(/^!/, '');
    for (const [re, group] of UTIL) {
      const m = cls.match(re);
      if (!m) continue;
      const key = m[1].replace(/\/\d+$/, '');
      const t = all.get(`${group}-${key}`);
      if (!t) continue;
      const u = found.get(t.name) ?? { token: `--${t.name}`, value: t.value, note: t.note, classes: [] };
      if (!u.classes.includes(cls)) u.classes.push(cls);
      found.set(t.name, u);
    }
  }
  return [...found.values()].sort((a, b) => a.token.localeCompare(b.token));
}

export function tokensUsed(relPath: string): UsedToken[] {
  const src = readFileSync(dsPath(relPath), 'utf8');
  // Chỉ lấy chuỗi trong className / map class — bỏ comment
  const text = src.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  const strings = [...text.matchAll(/(['"`])((?:(?!\1)[^\\]|\\.)*)\1/g)].map((m) => m[2]).join(' ');
  return tokensInClasses(strings);
}

/** Map class theo biến thể khai trong source: `const VARIANT: Record<…> = { primary: '…', … }` → { VARIANT: { primary: '…' } } */
export function styleMaps(relPath: string): Record<string, Record<string, string>> {
  const src = readFileSync(dsPath(relPath), 'utf8');
  const out: Record<string, Record<string, string>> = {};
  for (const m of src.matchAll(/const ([A-Z][A-Z_]*)(?::[^=]+)?=\s*\{/g)) {
    const body = balanced(src, src.indexOf('{', m.index! + m[0].length - 1));
    const entries = [...body.matchAll(/^\s*'?([\w-]+)'?:\s*'([^']*)'/gm)];
    if (entries.length) out[m[1]] = Object.fromEntries(entries.map((e) => [e[1], e[2]]));
  }
  return out;
}

// ── Mục "Source" + /raw/* + /llms.txt: nguyên văn source để AI khác chép lại dựng component

export interface SourceFile {
  /** Đường dẫn trong repo, vd `src/components/atoms/Button/Button.tsx` — cũng là `/raw/{path}` */
  path: string;
  code: string;
  /** Ghi chú khi file bị rút gọn (icons.tsx chỉ giữ icon dùng tới) */
  note?: string;
}

export interface SourceBundle {
  /** File chính trước, sau đó phụ thuộc theo thứ tự gặp */
  files: SourceFile[];
  /** File không chép vào trang (JSON dữ liệu) — chỉ link `/raw/{path}` */
  linked: string[];
  /** Gói npm ngoài repo (`react`, `next/image`…) */
  externals: string[];
  /** Asset tĩnh trong `public/` mà source nhắc tới (`/coreflow/…`, `/brands/…`) */
  assets: string[];
}

const ICONS = 'src/components/atoms/Icon/icons.tsx';
const read = (p: string) => readFileSync(dsPath(p), 'utf8');
const exists = (p: string) => existsSync(dsPath(p));

/** `@/x` · `./x` → đường dẫn file thật trong repo (thử .tsx / .ts / index.ts) */
function resolveImport(spec: string, from: string): string | null {
  const base = spec.startsWith('@/') ? `src/${spec.slice(2).replace(/^(components|data)\/dmx-ds\//, '$1/')}` : spec.startsWith('.') ? join(dirname(from), spec) : null;
  if (!base) return null;
  for (const p of [base, `${base}.tsx`, `${base}.ts`, `${base}/index.ts`]) if (exists(p) && statSync(dsPath(p)).isFile()) return p;
  return null;
}

/** Gom file chính + mọi file nội bộ nó import (đệ quy). icons.tsx rút còn icon thực sự dùng — bản đủ ở /raw */
export function sourceBundle(entry: string): SourceBundle {
  const files: SourceFile[] = [];
  const linked = new Set<string>();
  const externals = new Set<string>();
  const assets = new Set<string>();
  const glyphs = new Set<string>();
  const seen = new Set<string>();
  const queue = [entry];

  while (queue.length) {
    const path = queue.shift()!;
    if (seen.has(path)) continue;
    seen.add(path);
    if (path === ICONS) continue; // dựng riêng ở cuối
    if (path.endsWith('.json')) {
      linked.add(path);
      continue;
    }
    const code = read(path);
    files.push({ path, code });
    for (const m of code.matchAll(/(?:from|import)\s+'([^']+)'/g)) {
      const target = resolveImport(m[1], path);
      if (target) queue.push(target);
      else if (!m[1].startsWith('.') && !m[1].startsWith('@/')) externals.add(m[1]);
      if (target === ICONS) {
        const names = code.match(new RegExp(`import \\{([^}]+)\\} from '${m[1].replace(/[/.]/g, '\\$&')}'`))?.[1] ?? '';
        names.split(',').map((s) => s.trim()).filter(Boolean).forEach((n) => glyphs.add(n));
      }
    }
    for (const m of code.matchAll(/['"`](\/(?:coreflow|brands)\/[^'"`$]+)['"`]/g)) assets.add(m[1]);
  }

  if (seen.has(ICONS)) {
    const all = read(ICONS).split('\n');
    const head = all.filter((l) => !l.startsWith('export function'));
    const keep = all.filter((l) => [...glyphs].some((g) => l.startsWith(`export function ${g}(`)));
    const total = all.filter((l) => l.startsWith('export function')).length;
    files.push({
      path: ICONS,
      code: [...head.filter(Boolean), ...keep].join('\n') + '\n',
      note: `Rút gọn: ${keep.length}/${total} icon dùng ở đây. Bản đủ: /raw/${ICONS}`,
    });
  }

  return { files, linked: [...linked], externals: [...externals].sort(), assets: [...assets].sort() };
}

/** File được phục vụ thô qua `/raw/{path}` — component DS, dữ liệu Core Flow, token + cấu hình dựng dự án */
export const RAW_ROOTS = ['src/components', 'src/data/coreflow'];
export const RAW_EXTRA = ['src/app/globals.css', 'src/app/layout.tsx', 'package.json', 'tsconfig.json', 'postcss.config.mjs', 'next.config.ts'];

export function listRawFiles(): string[] {
  const walk = (dir: string): string[] =>
    readdirSync(dsPath(dir), { withFileTypes: true }).flatMap((d) =>
      d.isDirectory() ? walk(`${dir}/${d.name}`) : /\.(tsx?|json)$/.test(d.name) ? [`${dir}/${d.name}`] : [],
    );
  return [...RAW_EXTRA.filter(exists), ...RAW_ROOTS.flatMap(walk)];
}

export const readRaw = read;
