// Sinh registry docs workspace từ docs/zen/content/**/*.md + src/components/zen/docs/examples/*.tsx (sync-zen.mjs gọi script này).
// Chép từ ~/ZEN-KAIZ-DS/scripts/gen-registry.mjs — bỏ phần bản gộp cho AI; link /docs/* → /design-system/zen-kaiz/*.
// - src/components/zen/docs/data/registry.generated.ts  : metadata + rule HTML + code từng section
// - src/components/zen/docs/data/loaders.generated.ts   : dynamic import example theo slug (code-split từng trang)
// Quy ước section: trong .md dùng "## @ExportName Tiêu đề" ↔ "export function ExportName()" trong example.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import ts from 'typescript';

import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

function parseFrontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  const meta = {};
  if (!m) return { meta, body: src };
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return { meta, body: src.slice(m[0].length) };
}

function parseSections(body) {
  const parts = body.split(/^## @/m);
  const overview = parts.shift().trim();
  const sections = parts.map((p) => {
    const nl = p.indexOf('\n');
    const head = (nl < 0 ? p : p.slice(0, nl)).trim();
    const sp = head.indexOf(' ');
    return { id: sp < 0 ? head : head.slice(0, sp), title: sp < 0 ? head : head.slice(sp + 1).trim(), rule: (nl < 0 ? '' : p.slice(nl + 1)).trim() };
  });
  return { overview, sections };
}

/* Mục "## Do / Don't" của overview → field doDont (types.ts sync từ ZEN bắt buộc, cùng quy ước gen-registry của ZEN:
   bullet mở đầu **Don't:** = Don't, còn lại = Do). Giữ nguyên overview: trang foundation vẫn hiện mục này trong phần chữ. */
function extractDoDont(overview) {
  const m = overview.match(/^## Do \/ Don't[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) return [];
  return m[1].split('\n').filter((l) => /^\s*[-*]\s+/.test(l)).map((l) => {
    const t = l.replace(/^\s*[-*]\s+/, '').trim();
    return { do: !/^\*\*Don'?t:?\*\*/i.test(t), html: marked.parseInline(t.replace(/^\*\*(Do|Don'?t):?\*\*:?\s*/i, '')) };
  });
}

function extractExports(src) {
  const imports = [...src.matchAll(/^import[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm)].map((m) => m[0]);
  const re = /^export function (\w+)\s*\(/gm;
  const hits = [...src.matchAll(re)];
  const out = {};
  hits.forEach((h, i) => {
    const start = h.index;
    const end = i + 1 < hits.length ? hits[i + 1].index : src.length;
    let code = src.slice(start, end).trimEnd();
    // cắt comment block đứng trước export kế tiếp (thuộc về hàm sau)
    code = code.replace(/\n\/\*\*[\s\S]*?\*\/\s*$/, '').replace(/\n(\/\/[^\n]*\n?)+$/, '').trimEnd();
    const used = imports.filter((imp) => {
      const names = (imp.match(/\{([^}]*)\}/)?.[1] || imp.match(/import\s+(\w+)/)?.[1] || '').split(',').map((s) => s.trim().split(/\s+as\s+/).pop()).filter(Boolean);
      return names.some((n) => new RegExp(`\\b${n}\\b`).test(code));
    });
    // giữ hàm phụ trợ không export (vd const DATA) nếu được dùng
    out[h[1]] = (used.length ? used.join('\n') + '\n\n' : '') + code;
  });
  const helpers = src.replace(/^['"]use client['"];?\s*/m, '').split(/^export function /m)[0]
    .replace(/^import[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '').trim();
  return { out, helpers };
}

const groups = [
  ['start', 'docs/zen/content/start'],
  ['foundation', 'docs/zen/content/foundations'],
  ['component', 'docs/zen/content/components'],
];
/* Rule "không emoji / ký tự biểu tượng làm icon": tên trang Figma có emoji (📐 Corner Radius, ❖ Button…) —
   tự bỏ ở trường figma, và cảnh báo nếu nội dung .md (ngoài code) còn emoji để sửa tận gốc. */
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]\u{FE0F}?\s*/gu;
const stripEmoji = (s) => String(s || '').replace(EMOJI, '').trim();
const emojiInProse = (md) => md.replace(/```[\s\S]*?```/g, '').replace(/`[^`]*`/g, '').match(EMOJI);

const entries = [];
for (const [kind, dir] of groups) {
  const abs = path.join(root, dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).filter((x) => x.endsWith('.md'))) {
    const slug = f.replace(/\.md$/, '');
    const { meta, body } = parseFrontmatter(read(`${dir}/${f}`));
    const emo = emojiInProse(read(`${dir}/${f}`));
    if (emo) console.warn(`! ${slug}: còn emoji trong nội dung (${[...new Set(emo.map((x) => x.trim()))].join(' ')}) — rule cấm emoji làm icon`);
    const { overview, sections } = parseSections(body);
    const exFile = `src/components/zen/docs/examples/${slug}.tsx`;
    const ex = fs.existsSync(path.join(root, exFile)) ? extractExports(read(exFile)) : { out: {}, helpers: '' };
    const missing = sections.filter((s) => !ex.out[s.id]).map((s) => s.id);
    if (missing.length && fs.existsSync(path.join(root, exFile))) console.warn(`! ${slug}: thiếu export ${missing.join(', ')}`);
    entries.push({
      kind,
      slug,
      name: meta.name || slug,
      group: meta.group || (kind === 'component' ? 'Components' : kind === 'foundation' ? 'Foundation' : 'Bắt đầu'),
      level: meta.level || '',
      order: Number(meta.order || 100),
      figma: stripEmoji(meta.figma),
      status: meta.status || '',
      description: meta.description || '',
      keywords: meta.keywords || '',
      notice: meta.notice ? { title: meta.noticeTitle || meta.name || slug, badge: meta.noticeBadge || '', text: meta.notice, href: meta.noticeHref || '', label: meta.noticeLabel || 'Mở trang' } : null,
      hasExamples: fs.existsSync(path.join(root, exFile)),
      overviewMd: overview,
      overviewHtml: overview ? marked.parse(overview) : '',
      doDont: extractDoDont(overview),
      helpers: ex.helpers,
      sections: sections.map((s) => ({ id: s.id, title: s.title, ruleMd: s.rule, ruleHtml: marked.parse(s.rule || ''), code: ex.out[s.id] || '' })),
    });
  }
}
const kindOrder = { start: 0, foundation: 1, component: 2 };
entries.sort((a, b) => kindOrder[a.kind] - kindOrder[b.kind] || a.order - b.order || a.name.localeCompare(b.name));

const fixLinks = (h) => h.replaceAll('href="/docs/', 'href="/design-system/zen-kaiz/');
for (const e of entries) {
  e.overviewHtml = fixLinks(e.overviewHtml);
  for (const d of e.doDont) d.html = fixLinks(d.html);
  for (const s of e.sections) s.ruleHtml = fixLinks(s.ruleHtml);
}
const reg = entries.map(({ overviewMd, ...e }) => ({ ...e, sections: e.sections.map(({ ruleMd, ...s }) => s) }));
fs.mkdirSync(path.join(root, 'src/components/zen/docs/data'), { recursive: true });
fs.writeFileSync(
  path.join(root, 'src/components/zen/docs/data/registry.generated.ts'),
  `// FILE SINH TỰ ĐỘNG bởi scripts/gen-registry.mjs — KHÔNG SỬA TAY\n/* eslint-disable */\nimport type { DocEntry } from './types';\nexport const registry: DocEntry[] = ${JSON.stringify(reg)};\n`,
);
const nav = entries.map((e) => ({ slug: e.slug, name: e.name, kind: e.kind, group: e.group, level: e.level, status: e.status, description: e.description, keywords: e.keywords, sections: e.sections.map((s) => ({ id: s.id, title: s.title })) }));
fs.writeFileSync(
  path.join(root, 'src/components/zen/docs/data/nav.generated.ts'),
  `// FILE SINH TỰ ĐỘNG bởi scripts/gen-registry.mjs — KHÔNG SỬA TAY\n/* eslint-disable */\nimport type { NavEntry } from './types';\nexport const nav: NavEntry[] = ${JSON.stringify(nav)};\n`,
);
const loaders = entries.filter((e) => e.hasExamples).map((e) => `  '${e.slug}': () => import('@/components/zen/docs/examples/${e.slug}'),`);
fs.writeFileSync(
  path.join(root, 'src/components/zen/docs/data/loaders.generated.ts'),
  `// FILE SINH TỰ ĐỘNG bởi scripts/gen-registry.mjs — KHÔNG SỬA TAY\n/* eslint-disable */\nexport const loaders: Record<string, () => Promise<Record<string, unknown>>> = {\n${loaders.join('\n')}\n};\n`,
);

console.log(`docs registry: ${entries.length} trang · ${entries.reduce((n, e) => n + e.sections.length, 0)} section`);

/* ---------- Trang component v2 (PLAN §5.11 E — D14, 2026-11-29) → component-docs.generated.ts ----------
 * Tách overview md ZEN thành field riêng: ## Import (code) · ## Anatomy · ## Do / Don't · ## Token naming · mục còn lại (tab Properties).
 * Props sinh bằng TypeScript compiler API từ src/components/zen/** (kiểu props · mặc định ở destructuring · JSDoc).
 * Type: src/lib/ds-doc.ts (types.ts của ZEN là bản sync, không sửa tay). */
const ZEN_DIR = path.join(root, 'src/components/zen') + path.sep;
/** Đường dẫn trong md ZEN → chỗ ZEN nằm trong workspace (như sync-zen viết lại import của component) */
const toWorkspacePath = (s) => s.replace(/@\/components\/(atoms|molecules|organisms)\//g, '@/components/zen/$1/').replace(/@\/lib\/(cn|motion|tones)\b/g, '@/components/zen/lib/$1');

function splitH2(md) {
  const [pre, ...parts] = md.split(/^## /m); // phần trước ## đầu tiên = đoạn mở đầu (title rỗng)
  const out = pre.trim() ? [{ title: '', body: pre.trim() }] : [];
  for (const part of parts) {
    const nl = part.indexOf('\n');
    out.push({ title: (nl < 0 ? part : part.slice(0, nl)).trim(), body: (nl < 0 ? '' : part.slice(nl + 1)).trim() });
  }
  return out;
}

function parsePractices(md) {
  const items = [];
  for (const line of md.split('\n')) {
    if (/^\s*[-*]\s+/.test(line)) items.push(line.replace(/^\s*[-*]\s+/, ''));
    else if (line.trim() && items.length) items[items.length - 1] += ' ' + line.trim();
  }
  return items.map((t) => {
    const m = t.match(/^\*\*\s*(Do|Don['’]t)\s*:?\s*\*\*\s*:?\s*/i);
    const kind = !m ? 'note' : /^do$/i.test(m[1]) ? 'do' : 'dont';
    return { kind, html: fixLinks(marked.parseInline(m ? t.slice(m[0].length) : t)) };
  });
}

/* TypeScript program trên mọi file component ZEN (alias @/ theo tsconfig) */
const tsconfig = ts.parseJsonConfigFileContent(ts.readConfigFile(path.join(root, 'tsconfig.json'), ts.sys.readFile).config, ts.sys, root);
const moduleFile = (spec) => {
  const m = spec.match(/^@\/components\/zen\/(atoms|molecules|organisms)\/(\w+)\/(\w+)$/);
  const f = m && path.join(ZEN_DIR, m[1], m[2], `${m[3]}.tsx`);
  return f && fs.existsSync(f) ? f : null;
};
const parseImports = (code) =>
  [...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g)].map((m) => ({
    names: m[1].split(',').map((s) => s.trim()).filter((s) => s && !s.startsWith('type ')).map((s) => s.split(/\s+as\s+/)[0]),
    from: m[2],
  }));

const compEntries = entries.filter((e) => e.kind === 'component');
const docParts = new Map(
  compEntries.map((e) => {
    const parts = splitH2(e.overviewMd);
    const imp = parts.find((p) => /^import$/i.test(p.title))?.body ?? '';
    const importCode = toWorkspacePath([...imp.matchAll(/```\w*\n([\s\S]*?)```/g)].map((m) => m[1].trim()).join('\n'));
    return [e.slug, { parts, importCode, importNote: imp.replace(/```[\s\S]*?```/g, '').trim() }];
  }),
);
/** Module chính (import đầu) của từng trang — module là trang chính của comp khác thì không lặp bảng props ở trang này */
const mainModule = new Map([...docParts].map(([slug, d]) => [slug, parseImports(d.importCode)[0]?.from]));
const program = ts.createProgram(
  [...new Set([...docParts.values()].flatMap((d) => parseImports(d.importCode).map((i) => moduleFile(i.from)).filter(Boolean)))],
  { ...tsconfig.options, noEmit: true },
);
const checker = program.getTypeChecker();
const inZen = (node) => path.resolve(node.getSourceFile().fileName).startsWith(ZEN_DIR);
const oneLine = (s) => s.replace(/\s+/g, ' ').replace(/;\s*}/g, ' }').trim();
const literalText = (t) => checker.typeToString(t).replace(/^"(.*)"$/, "'$1'");

function componentParam(sf, name) {
  for (const st of sf.statements) {
    if (!(ts.getCombinedModifierFlags(st) & ts.ModifierFlags.Export)) continue;
    if (ts.isFunctionDeclaration(st) && st.name?.text === name) return { param: st.parameters[0] ?? null };
    if (ts.isVariableStatement(st))
      for (const d of st.declarationList.declarations) {
        if (d.name.getText() !== name || !d.initializer) continue;
        let fn = d.initializer;
        while (ts.isCallExpression(fn) && fn.arguments[0]) fn = fn.arguments[0]; // forwardRef(…) · memo(…)
        if (ts.isArrowFunction(fn) || ts.isFunctionExpression(fn)) return { param: fn.parameters[0] ?? null };
      }
  }
  return null;
}

function propsTable(file, name, from) {
  const sf = program.getSourceFile(file);
  const found = sf && /^[A-Z]/.test(name) ? componentParam(sf, name) : null;
  if (!found) return null; // không phải component (hàm thường, hằng, hook)
  const { param } = found;
  if (!param?.type) return { component: name, from, extends: [], props: [] };
  const defaults = new Map();
  if (ts.isObjectBindingPattern(param.name))
    for (const el of param.name.elements) if (el.initializer) defaults.set((el.propertyName ?? el.name).getText(), oneLine(el.initializer.getText()));
  // Kiểu props là alias trong file (ButtonProps = ButtonHTMLAttributes<…> & {…}) → xét các phần trong định nghĩa alias
  let node = param.type;
  if (ts.isTypeReferenceNode(node)) {
    const decl = checker.getSymbolAtLocation(node.typeName)?.declarations?.[0];
    if (decl && ts.isTypeAliasDeclaration(decl) && inZen(decl)) node = decl.type;
  }
  const ext = (ts.isIntersectionTypeNode(node) ? node.types : [node])
    .filter((p) => !ts.isTypeLiteralNode(p))
    .filter((p) => checker.getPropertiesOfType(checker.getTypeFromTypeNode(p)).some((s) => s.declarations?.some((d) => !inZen(d))))
    .map((p) => oneLine(p.getText()));
  const type = checker.getTypeAtLocation(param);
  const props = checker
    .getPropertiesOfType(type)
    .filter((s) => s.declarations?.some(inZen))
    .map((s) => {
      const decl = s.declarations.find(inZen);
      const node = decl.type;
      const p = {
        name: s.getName(),
        type: node ? oneLine(node.getText()) : checker.typeToString(checker.getTypeOfSymbolAtLocation(s, param)),
        required: !(s.flags & ts.SymbolFlags.Optional),
      };
      if (node && ts.isTypeReferenceNode(node) && !node.typeArguments) {
        const t = checker.getTypeFromTypeNode(node);
        const alias = checker.getSymbolAtLocation(node.typeName)?.declarations?.[0];
        const src = alias && ts.isTypeAliasDeclaration(alias) ? alias.type : null;
        // Giữ thứ tự trong source nếu alias toàn literal; alias lồng alias (Tone = Hue | 'accent'…) → checker mở ra
        if (src && ts.isUnionTypeNode(src) && src.types.every(ts.isLiteralTypeNode)) p.expanded = oneLine(src.getText());
        else if (t.isUnion() && t.types.length <= 30 && t.types.every((x) => x.isLiteral() || x.flags & ts.TypeFlags.BooleanLiteral)) p.expanded = t.types.map(literalText).join(' | ');
      }
      if (defaults.has(p.name)) p.default = defaults.get(p.name);
      const doc = ts.displayPartsToString(s.getDocumentationComment(checker)).trim();
      if (doc) p.description = doc;
      return p;
    });
  return { component: name, from, extends: ext, props };
}

const SPLIT = new Set(['import', 'anatomy', "do / don't", 'token naming']);
const componentDocs = {};
for (const e of compEntries) {
  const { parts, importCode, importNote } = docParts.get(e.slug);
  const body = (t) => parts.find((p) => p.title.toLowerCase() === t)?.body ?? '';
  const html = (md) => (md ? fixLinks(marked.parse(md)) : '');
  const words = e.name.split(/[^A-Za-z]+/).filter((w) => w.length > 2);
  const otherMains = new Set([...mainModule].filter(([s]) => s !== e.slug).map(([, m]) => m));
  const tables = [];
  parseImports(importCode).forEach((imp, i) => {
    const file = moduleFile(imp.from);
    if (!file || (i > 0 && otherMains.has(imp.from))) return;
    for (const n of imp.names) {
      // Module phụ (không phải import đầu): chỉ lấy comp cùng họ tên trang (Button → IconButton · "Stepper & Slider" → RangeSlider), bỏ comp mượn làm ví dụ
      if (i > 0 && imp.from !== mainModule.get(e.slug) && !words.some((w) => n.includes(w))) continue;
      const t = propsTable(file, n, imp.from);
      if (t) tables.push(t);
    }
  });
  componentDocs[e.slug] = {
    slug: e.slug,
    importCode,
    importNoteHtml: html(importNote),
    anatomyHtml: html(body('anatomy')),
    practices: parsePractices(body("do / don't")),
    tokenNamingHtml: html(body('token naming')),
    rest: parts.filter((p) => !SPLIT.has(p.title.toLowerCase())).map((p) => ({ title: p.title, html: html(p.body) })),
    props: tables,
  };
}
fs.writeFileSync(
  path.join(root, 'src/components/zen/docs/data/component-docs.generated.ts'),
  `// FILE SINH TỰ ĐỘNG bởi scripts/gen-docs-registry.mjs — KHÔNG SỬA TAY (trang component v2, PLAN §5.11 E)\n/* eslint-disable */\nimport type { ComponentDoc } from '@/lib/ds-doc';\nexport const componentDocs: Record<string, ComponentDoc> = ${JSON.stringify(componentDocs)};\n`,
);
console.log(`component docs: ${compEntries.length} trang · ${Object.values(componentDocs).reduce((n, d) => n + d.props.length, 0)} bảng props · ${Object.values(componentDocs).reduce((n, d) => n + d.props.reduce((k, t) => k + t.props.length, 0), 0)} prop`);
