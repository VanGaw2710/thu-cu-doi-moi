#!/usr/bin/env node
/**
 * sync-zen.mjs — copy 1 chiều từ ~/ZEN-KAIZ-DS sang workspace (PLAN §3, §0.1).
 *
 *   node scripts/sync-zen.mjs [--src <đường dẫn ZEN>]
 *
 * Copy:
 *   src/styles/tokens.css                       → src/styles/tokens.css
 *   src/app/globals.css (đã lọc)                → src/styles/zen-base.css   (reset · focus · scrollbar · utility · keyframes · .zen-prose)
 *   src/components/{atoms,molecules,organisms}  → src/components/zen/…      (trừ component Designathon §0.1, viết lại import)
 *   src/lib/{cn,motion,tones}.ts                → src/components/zen/lib/
 *   public/ui-annotate/                         → public/ui-annotate/        (engine mode Comment — Phase 3)
 * Ghi commit nguồn → src/components/zen/SYNC.md
 * Docs ZEN (Phase 2):
 *   content/{start,foundations,components}/*.md (lọc)           → docs/zen/content/
 *   src/examples/*.tsx (đã lọc, viết lại import)    → src/components/zen/docs/examples/
 *   src/components/docs/{CodeBlock,TokenChip,DocSection,Toc,SettingsPanel} + src/registry/tokens.generated.ts → src/components/zen/docs/
 *   public/zen/ (ảnh demo docs)                    → public/zen/
 *   rồi chạy scripts/gen-docs-registry.mjs → src/components/zen/docs/data/*.generated.ts
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argIdx = process.argv.indexOf('--src');
const SRC = path.resolve(argIdx > -1 ? process.argv[argIdx + 1] : path.join(os.homedir(), 'ZEN-KAIZ-DS'));

/* Loại phần thi Designathon — PLAN §0.1 */
const EXCLUDE = new Set([
  'molecules/Slide',
  'organisms/SlideDeck',
  'organisms/SlideLayouts',
  'organisms/DemoController',
  'organisms/ScannerViewport',
]);
const LIBS = ['cn', 'motion', 'tones'];
const LAYERS = ['atoms', 'molecules', 'organisms'];

/* Khối Designathon trong globals.css — [mở đầu, kết thúc (bao gồm)]. Không thấy marker → dừng, soi lại tay */
const CSS_STRIP = [
  ['/* Safe zone trình chiếu Designathon', '--slide-safe-inset: 30px;\n}\n'],
  ['/* Khung điện thoại Flow Lab', '--demo-phone-h: 844px;\n}\n'],
  ['/* Tia quét của ScannerViewport', 'to { top: 100%; }\n}\n'],
  ['/* ---------------------------------------------------------------\n   Pitch deck', null], // null = tới hết file
];

const die = (msg) => {
  console.error(`sync-zen: ${msg}`);
  process.exit(1);
};
const rel = (p) => path.relative(ROOT, p);

if (!fs.existsSync(path.join(SRC, 'src/styles/tokens.css'))) die(`không thấy ZEN tại ${SRC}`);

/* ---------- 1. tokens.css ---------- */
const stylesDir = path.join(ROOT, 'src/styles');
fs.mkdirSync(stylesDir, { recursive: true });
fs.copyFileSync(path.join(SRC, 'src/styles/tokens.css'), path.join(stylesDir, 'tokens.css'));

/* ---------- 2. zen-base.css (globals ZEN đã lọc) ---------- */
let css = fs.readFileSync(path.join(SRC, 'src/app/globals.css'), 'utf8');
css = css.replace(/^@import .*\n/gm, '').replace(/^@custom-variant .*\n/gm, '');
// Glob kiểu content/**/*.md trong comment CSS chứa "*/" → đóng comment sớm, Tailwind báo "Missing opening"
css = css.replaceAll('/**/', '/** /');
for (const [start, end] of CSS_STRIP) {
  const i = css.indexOf(start);
  if (i < 0) die(`globals.css: không thấy khối "${start.split('\n').pop()}" — ZEN đã đổi, soi lại CSS_STRIP`);
  const j = end === null ? css.length : css.indexOf(end, i);
  if (j < 0) die(`globals.css: không thấy điểm kết thúc của "${start}"`);
  css = css.slice(0, i) + css.slice(end === null ? j : j + end.length);
}
// Lỗi nguồn ZEN: token --color-content-on-dark-overlay (không hậu tố) không tồn tại → chữ code rơi về màu body (đen trên nền đen). Dùng -base
css = css.replaceAll('var(--color-content-on-dark-overlay)', 'var(--color-content-on-dark-overlay-base)');
if (/slide-safe|print-slide|naruto|pitch|designathon|zen-scan|demo-phone/i.test(css)) die('zen-base.css còn dấu vết Designathon — soi lại CSS_STRIP');
const header =
  '/* ====================================================================\n' +
  '   zen-base.css — FILE SINH TỰ ĐỘNG từ ~/ZEN-KAIZ-DS/src/app/globals.css (KHÔNG SỬA TAY)\n' +
  '   Đã lọc @import + khối Designathon. Sinh lại: node scripts/sync-zen.mjs\n' +
  '   ==================================================================== */\n';
fs.writeFileSync(path.join(stylesDir, 'zen-base.css'), header + css.trimStart().replace(/\n{3,}/g, '\n\n'));

/* ---------- 3. components ---------- */
const zenDir = path.join(ROOT, 'src/components/zen');
fs.rmSync(zenDir, { recursive: true, force: true });

const rewrite = (code, file) => {
  const out = code
    .replace(/(['"])@\/components\/(atoms|molecules|organisms)\//g, '$1@/components/zen/$2/')
    .replace(new RegExp(`(['"])@/lib/(${LIBS.join('|')})(['"])`, 'g'), '$1@/components/zen/lib/$2$3')
    .replace(/(['"])@\/components\/docs\/ThemeProvider(['"])/g, '$1@/components/workspace/molecules/DocsTheme/DocsTheme$2')
    .replace(/(['"])@\/components\/docs\//g, '$1@/components/zen/docs/')
    .replace(/(['"])@\/registry\/tokens\.generated(['"])/g, '$1@/components/zen/docs/data/tokens.generated$2');
  const stray = out.match(/['"]@\/(?!components\/(zen|workspace\/molecules\/DocsTheme)\/)[^'"]+['"]/g);
  if (stray) die(`${file}: import ngoài phạm vi sync ${stray.join(', ')}`);
  return out;
};

let count = 0;
for (const layer of LAYERS) {
  for (const name of fs.readdirSync(path.join(SRC, 'src/components', layer)).sort()) {
    if (EXCLUDE.has(`${layer}/${name}`)) continue;
    const from = path.join(SRC, 'src/components', layer, name);
    if (!fs.statSync(from).isDirectory()) continue;
    const to = path.join(zenDir, layer, name);
    fs.mkdirSync(to, { recursive: true });
    for (const f of fs.readdirSync(from)) {
      const code = fs.readFileSync(path.join(from, f), 'utf8');
      fs.writeFileSync(path.join(to, f), /\.tsx?$/.test(f) ? rewrite(code, `${layer}/${name}/${f}`) : code);
    }
    count++;
  }
}
fs.mkdirSync(path.join(zenDir, 'lib'), { recursive: true });
for (const lib of LIBS) {
  fs.copyFileSync(path.join(SRC, 'src/lib', `${lib}.ts`), path.join(zenDir, 'lib', `${lib}.ts`));
}


/* ---------- 3b. docs ZEN (Phase 2) ---------- */
/* Trang docs loại hẳn (slug) — component Designathon §0.1 */
const DOC_EXCLUDE = new Set(['slide', 'slide-deck', 'slide-layouts', 'scanner']);
/* Phần docs doc-level chỉ phục vụ Designathon: [slug, section heading] → cắt section khỏi .md và export khỏi example */
const DROP_SECTIONS = [
  ['color', 'Primary02'],
  ['color', 'ViecNhanh'],
  ['color', 'Domains'],
  ['credits', 'SlideCredit'],
];
/* Cắt trực tiếp trong .md (không phải section @Export): heading → hết tới "## " kế tiếp */
const DROP_MD_HEADINGS = [['credits', 'Naruto presentation concept']];
/* Thay chữ — mỗi cặp BẮT BUỘC khớp (không khớp = ZEN đã đổi, dừng để soi lại) */
const TEXT_FIX = {
  'content/start/credits.md': [
    [' Ghi credit này ở slide cuối khi nộp bài.', ''],
    [' attribution designathon', ' attribution'],
    ['- Khi nộp bài Designathon: chép đoạn ở section **Credit cho slide cuối** vào slide cuối.\n', ''],
  ],
  'content/start/vibecode.md': [
    ['để ngày thi trỏ AI vào repo', 'để trỏ AI vào repo'],
    ['Checklist trước khi nộp', 'Checklist trước khi bàn giao'],
    ['src/app/(screens)/[slug]/page.tsx', 'src/app/[slug]/page.tsx'],
    ['http://localhost:6868', 'http://localhost:4190'],
    [' huong dan thi', ' huong dan'],
  ],
  'content/start/introduction.md': [
    ['Cách dùng khi thi (vibecode)', 'Cách dùng với AI (vibecode)'],
    ['http://localhost:6868', 'http://localhost:4190'],
  ],
  'content/foundations/grid.md': [['Khung mobile cuộc thi:', 'Khung mobile:']],
  'content/foundations/size.md': [['Mobile cuộc thi nên bật', 'Mobile nên bật']],
  'content/components/metric-card.md': [['slide/pitch có số liệu', 'báo cáo có số liệu']],
  'src/examples/credits.tsx': [
    ['Không công bố repo; vẫn ghi credit khi nộp bài.', 'Không công bố repo; vẫn ghi credit khi dùng.'],
    [' Khi nộp bài: khai báo "vibecoded với Claude Code" ở slide phương pháp (thể lệ mục 8).', ''],
  ],
  'src/examples/vibecode.tsx': [
    ['src/app/(screens)/[slug]/page.tsx', 'src/app/[slug]/page.tsx'],
    ['http://localhost:6868', 'http://localhost:4190'],
  ],
  'src/examples/introduction.tsx': [
    ['/docs/button', '/design-system/zen-kaiz/button'],
    ['/docs/color', '/design-system/zen-kaiz/color'],
    [
      `      <Link href="/demo/login">\n        <Button size="lg" level="secondary" trailingIcon={IconArrowRightLine}>Thử luồng đăng nhập</Button>\n      </Link>\n`,
      '',
    ],
  ],
};

function fixText(file, text) {
  for (const [from, to] of TEXT_FIX[file] ?? []) {
    if (!text.includes(from)) die(`${file}: không thấy đoạn cần sửa "${from.slice(0, 50)}" — ZEN đã đổi, soi lại TEXT_FIX`);
    text = text.replaceAll(from, to);
  }
  return text;
}
function dropMdSection(slug, text, heading) {
  const re = new RegExp(`^## (?:@)?${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b[^\\n]*\\n[\\s\\S]*?(?=^## |(?![\\s\\S]))`, 'm');
  if (!re.test(text)) die(`content/${slug}.md: không thấy section "${heading}" để cắt`);
  return text.replace(re, '');
}
function dropExport(file, code, name) {
  const re = new RegExp(`^export function ${name}\\s*\\(`, 'm');
  const m = re.exec(code);
  if (!m) die(`${file}: không thấy export ${name} để cắt`);
  const rest = code.slice(m.index + 1);
  const n = rest.search(/\n(?:export function |\/\*)/);
  return code.slice(0, m.index) + (n < 0 ? '' : rest.slice(n + 1));
}

const docsContentDst = path.join(ROOT, 'docs/zen/content');
fs.rmSync(path.join(ROOT, 'docs/zen'), { recursive: true, force: true });
const exDst = path.join(zenDir, 'docs/examples');
fs.mkdirSync(exDst, { recursive: true });
fs.mkdirSync(path.join(zenDir, 'docs/data'), { recursive: true });

let docCount = 0;
for (const group of ['start', 'foundations', 'components']) {
  const dir = path.join(SRC, 'content', group);
  const out = path.join(docsContentDst, group);
  fs.mkdirSync(out, { recursive: true });
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const slug = f.replace(/\.md$/, '');
    if (DOC_EXCLUDE.has(slug)) continue;
    let md = fs.readFileSync(path.join(dir, f), 'utf8');
    md = fixText(`content/${group}/${f}`, md);
    for (const [s, h] of DROP_SECTIONS) if (s === slug) md = dropMdSection(slug, md, h);
    for (const [s, h] of DROP_MD_HEADINGS) if (s === slug) md = dropMdSection(slug, md, h);
    fs.writeFileSync(path.join(out, f), md);
    const exSrc = path.join(SRC, 'src/examples', `${slug}.tsx`);
    if (fs.existsSync(exSrc)) {
      const file = `src/examples/${slug}.tsx`;
      let code = fixText(file, fs.readFileSync(exSrc, 'utf8'));
      for (const [s, h] of DROP_SECTIONS) if (s === slug) code = dropExport(file, code, h);
      if (slug === 'color') {
        code = code.replace(/^import \{ palette\w+ \} from '@\/registry\/palette-[\w-]+\.generated';\n/gm, '');
        // Phần còn lại sau 3 export template (const mẫu + comment) chỉ phục vụ template → cắt từ comment Primary02 tới hết file
        const cut = code.indexOf('/* Template Primary02');
        if (cut < 0) die(`${file}: không thấy comment "Template Primary02" — soi lại bộ lọc color`);
        code = code.slice(0, cut).trimEnd() + '\n';
      }
      fs.writeFileSync(path.join(exDst, `${slug}.tsx`), rewrite(code, file));
    }
    docCount++;
  }
}
for (const f of ['CodeBlock', 'TokenChip', 'DocSection', 'Toc', 'SettingsPanel']) {
  // ThemeProvider của ZEN tự ghi data-theme + localStorage riêng → thay bằng DocsTheme của workspace (đọc / ghi <html data-*>)
  const code = fs.readFileSync(path.join(SRC, 'src/components/docs', `${f}.tsx`), 'utf8').replace(`from './ThemeProvider'`, `from '@/components/docs/ThemeProvider'`);
  // Cùng lỗi token như zen-base: text-content-on-dark-overlay (không hậu tố) không sinh CSS → -base
  const fixed = f === 'CodeBlock' ? code.replace(/text-content-on-dark-overlay(?=[\s'"])/g, 'text-content-on-dark-overlay-base') : code;
  fs.writeFileSync(path.join(zenDir, 'docs', `${f}.tsx`), rewrite(fixed, `docs/${f}.tsx`));
}
for (const f of ['tokens.generated.ts', 'types.ts']) fs.copyFileSync(path.join(SRC, 'src/registry', f), path.join(zenDir, 'docs/data', f));

/* Lưới an toàn: không còn dấu vết Designathon trong phần docs giữ lại. "ZEN Store" = thương hiệu giả lập của dữ liệu demo ZEN → giữ */
const TRACE = /designathon|pitch|naruto|sharingan|cuộc thi|ngày thi|nộp bài|slide cuối|war.room|\/demo\/|Flow Lab/i;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of [...walk(docsContentDst), ...walk(path.join(zenDir, 'docs'))].filter((x) => !/(tokens|registry|nav|loaders)\.generated\.ts$/.test(x))) {
  const hit = fs.readFileSync(f, 'utf8').match(TRACE);
  if (hit) die(`${rel(f)}: còn dấu vết Designathon ("${hit[0]}") — soi lại bộ lọc docs`);
}
/* Ảnh demo docs (avatar · ảnh minh hoạ · logo) — nằm trong repo (D1), không trỏ ra ngoài */
fs.rmSync(path.join(ROOT, 'public/zen'), { recursive: true, force: true });
fs.cpSync(path.join(SRC, 'public/zen'), path.join(ROOT, 'public/zen'), { recursive: true });
execSync(`node "${path.join(ROOT, 'scripts/gen-docs-registry.mjs')}"`, { stdio: 'inherit' });

/* ---------- 4. engine UI Annotate ---------- */
const uiaDst = path.join(ROOT, 'public/ui-annotate');
fs.rmSync(uiaDst, { recursive: true, force: true });
fs.cpSync(path.join(SRC, 'public/ui-annotate'), uiaDst, { recursive: true });
// Bản nhúng /annotate/ui-annotate.js (/proto/*.html) dựng từ đúng engine + kho vừa chép → mọi trang 1 kho (2026-11-25)
execSync(`node "${path.join(ROOT, 'scripts/build-annotate.mjs')}"`, { stdio: 'inherit' });

/* ---------- 5. SYNC.md ---------- */
const git = (cmd) => {
  try {
    return execSync(`git -C "${SRC}" ${cmd}`, { encoding: 'utf8' }).trim();
  } catch {
    return '';
  }
};
const commit = git('rev-parse HEAD') || 'không rõ';
const date = git('log -1 --format=%cI');
const dirty = git('status --porcelain -- src/styles/tokens.css src/app/globals.css src/components src/lib public/ui-annotate');
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(zenDir, 'SYNC.md'),
  `# ZEN Kaiz — bản sync (KHÔNG SỬA TAY)

Sinh bởi \`node scripts/sync-zen.mjs\` — sửa ở \`~/ZEN-KAIZ-DS\` rồi chạy lại.

| | |
|---|---|
| Ngày sync | ${today} |
| Commit nguồn | \`${commit}\`${date ? ` (${date})` : ''} |
| Thay đổi chưa commit ở nguồn | ${dirty ? 'CÓ — bản sync có thể khác commit trên' : 'không'} |
| Component | ${count} (atoms · molecules · organisms) |
| Docs | ${docCount} trang (docs/zen/content · src/components/zen/docs) |
| Loại (Designathon — PLAN §0.1) | ${[...EXCLUDE].join(' · ')} |
| Kèm | \`lib/{${LIBS.join(',')}}.ts\` · \`src/styles/tokens.css\` · \`src/styles/zen-base.css\` · \`public/ui-annotate/\` |

Import đã viết lại: \`@/components/{atoms,molecules,organisms}/\` → \`@/components/zen/…\` · \`@/lib/{cn,motion,tones}\` → \`@/components/zen/lib/…\`
`,
);

console.log(`sync-zen: ${count} component · ${rel(stylesDir)}/{tokens,zen-base}.css · public/ui-annotate · commit ${commit.slice(0, 8)}${dirty ? ' (nguồn có thay đổi chưa commit)' : ''}`);
