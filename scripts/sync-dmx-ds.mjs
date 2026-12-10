#!/usr/bin/env node
/**
 * sync-dmx-ds.mjs — copy 1 chiều Design System ĐMX từ ~/DMX-DS-new sang workspace (chép từ DMX-AI-UI 2026-12-10; bản gốc Phase 4 2026-11-22).
 * Thư viện "DMX-Global" của tab Design System (project/libraries.json) — giống sync-zen.mjs: sửa ở nguồn rồi chạy lại, KHÔNG sửa bản sync.
 *
 *   node scripts/sync-dmx-ds.mjs [--src <đường dẫn DMX-DS-new>]
 *
 * Copy:
 *   src/components/{atoms,molecules,organisms}  → src/components/dmx-ds/…   (trừ Timeline*)
 *   src/data/{coreflow,docs}                    → src/data/dmx-ds/…
 *   src/app/(docs) · src/app/preview            → src/app/(dmx-ds)/(docs) · preview   (GIỮ NGUYÊN URL: /getting-started/… /foundations/… /components/…
 *                                                 /patterns/… /templates/… /preview/… — static thắng route [cate])
 *   src/app/layout.tsx · globals.css            → src/app/(dmx-ds)/layout.tsx · globals.css  (root layout thứ 3, token ĐMX của DS)
 *   public/coreflow · public/brands/{icons,promo-icons} → public/…   (brands/*.png|svg khác đã có sẵn, trùng nội dung)
 * KHÔNG copy: /raw · /llms.txt (cho AI ngoài đọc — dùng bản live dmx-ds-new.vercel.app) · /timeline · /login · middleware · auth · scripts · _ds
 *
 * Viết lại: import `@/components/{atoms,molecules,organisms}/` → `@/components/dmx-ds/…` · `@/data/{coreflow,docs}` → `@/data/dmx-ds/…`
 *           `join(process.cwd(), X)` → `dsPath(X)` (đọc source / token theo đường dẫn gốc của DS — map sang thư mục sync)
 * Thêm vào layout: chế độ nhúng (iframe trong tab Design System) — ẩn sidebar + header của DocsShell, báo đường dẫn cho khung cha.
 * Ghi commit nguồn → src/components/dmx-ds/SYNC.md
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argIdx = process.argv.indexOf('--src');
const SRC = path.resolve(argIdx > -1 ? process.argv[argIdx + 1] : path.join(os.homedir(), 'DMX-DS-new'));

const die = (msg) => {
  console.error(`sync-dmx-ds: ${msg}`);
  process.exit(1);
};
if (!fs.existsSync(path.join(SRC, 'src/data/docs/nav.ts'))) die(`không thấy DMX-DS-new tại ${SRC}`);

const LAYERS = ['atoms', 'molecules', 'organisms'];
const DATA = ['coreflow', 'docs'];
const EXCLUDE_COMPONENT = /^Timeline/;

const COMP_DST = path.join(ROOT, 'src/components/dmx-ds');
const DATA_DST = path.join(ROOT, 'src/data/dmx-ds');
const APP_DST = path.join(ROOT, 'src/app/(dmx-ds)');

/* ---------- viết lại import + đọc file ---------- */
const DS_PATH_IMPORT = `import { dsPath } from '@/data/dmx-ds/ds-path';\n`;
function rewrite(code, file) {
  let out = code
    .replace(/(['"`])@\/components\/(atoms|molecules|organisms)\//g, '$1@/components/dmx-ds/$2/')
    .replace(/(['"`])@\/data\/(coreflow|docs)(?=[/'"`])/g, '$1@/data/dmx-ds/$2');
  if (out.includes('join(process.cwd(), ')) {
    out = out.replaceAll('join(process.cwd(), ', 'dsPath(');
    // chèn import ở đầu file (sau 'use client' nếu có)
    const directive = out.match(/^(['"])use (client|server)\1;?\n/);
    const at = directive ? directive[0].length : 0;
    out = out.slice(0, at) + DS_PATH_IMPORT + out.slice(at);
    // join còn dùng chỗ khác thì giữ import, không thì bỏ khỏi import node:path
    if (!/\bjoin\(/.test(out.replace(/import[^\n]*\n/g, ''))) {
      out = out.replace(/import \{ join \} from 'node:path';\n/, '').replace(/import \{ dirname, join \} from 'node:path';/, "import { dirname } from 'node:path';");
    }
  }
  // docs/source.ts: import đã viết lại thành @/components/dmx-ds/… → resolveImport phải trả lại đường dẫn GỐC DS (src/components/atoms/…),
  // không thì icons.tsx không khớp hằng ICONS → nhúng nguyên 1,5MB icon vào tab Code mỗi trang docs (trang patterns 24MB, Vercel từ chối > 20MB — 2026-11-24)
  if (file.endsWith('docs/source.ts')) {
    const from = 'const base = spec.startsWith(\'@/\') ? `src/${spec.slice(2)}`';
    if (!out.includes(from)) die(`${file}: không thấy dòng resolveImport để map đường dẫn gốc — soi lại rewrite`);
    out = out.replace(from, () => "const base = spec.startsWith('@/') ? `src/${spec.slice(2).replace(/^(components|data)\\/dmx-ds\\//, '$1/')}`");
  }
  if (/process\.cwd\(\)/.test(out)) die(`${file}: còn process.cwd() chưa map — soi lại rewrite`);
  const stray = out.match(/['"`]@\/(?!components\/dmx-ds\/|data\/dmx-ds\/)[^'"`\s]+['"`]/g)?.filter((s) => !/^.@\/[a-z]['"`]$/.test(s));
  if (stray?.length) die(`${file}: import ngoài phạm vi sync ${stray.join(', ')}`);
  return out;
}

const isCode = (f) => /\.(tsx?|mjs|js)$/.test(f);
function copyTree(from, to, label, skip = () => false) {
  let n = 0;
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    if (skip(e.name)) continue;
    const a = path.join(from, e.name);
    const b = path.join(to, e.name);
    if (e.isDirectory()) {
      n += copyTree(a, b, `${label}/${e.name}`);
      continue;
    }
    fs.mkdirSync(to, { recursive: true });
    if (isCode(e.name)) fs.writeFileSync(b, rewrite(fs.readFileSync(a, 'utf8'), `${label}/${e.name}`));
    else fs.copyFileSync(a, b);
    n++;
  }
  return n;
}

/* ---------- 1. components ---------- */
fs.rmSync(COMP_DST, { recursive: true, force: true });
let comps = 0;
for (const layer of LAYERS) {
  const dir = path.join(SRC, 'src/components', layer);
  for (const name of fs.readdirSync(dir).sort()) {
    if (EXCLUDE_COMPONENT.test(name) || !fs.statSync(path.join(dir, name)).isDirectory()) continue;
    copyTree(path.join(dir, name), path.join(COMP_DST, layer, name), `${layer}/${name}`);
    comps++;
  }
}

/* ---------- 2. data ---------- */
fs.rmSync(DATA_DST, { recursive: true, force: true });
for (const d of DATA) copyTree(path.join(SRC, 'src/data', d), path.join(DATA_DST, d), `data/${d}`);
// Map đường dẫn gốc của DS (src/components/atoms/…, src/data/docs/…, src/app/globals.css) sang bản sync
fs.writeFileSync(
  path.join(DATA_DST, 'ds-path.ts'),
  `// FILE SINH bởi scripts/sync-dmx-ds.mjs — KHÔNG SỬA TAY.
// Code DS đọc file theo đường dẫn gốc của repo DMX-DS-new (source tab, token, icon) → map sang thư mục sync trong repo này.
import { join } from 'node:path';

export function dsPath(p: string) {
  const mapped = p
    .replace(/^src\\/components\\/(atoms|molecules|organisms)(?=\\/|$)/, 'src/components/dmx-ds/$1')
    .replace(/^src\\/data\\/(coreflow|docs)(?=\\/|$)/, 'src/data/dmx-ds/$1')
    .replace(/^src\\/app\\/globals\\.css$/, 'src/app/(dmx-ds)/globals.css');
  return join(process.cwd(), mapped);
}
`,
);

/* ---------- 3. app: (docs) · preview · layout · globals.css ---------- */
fs.rmSync(APP_DST, { recursive: true, force: true });
copyTree(path.join(SRC, 'src/app/(docs)'), path.join(APP_DST, '(docs)'), 'app/(docs)');
copyTree(path.join(SRC, 'src/app/preview'), path.join(APP_DST, 'preview'), 'app/preview');
fs.copyFileSync(path.join(SRC, 'src/app/globals.css'), path.join(APP_DST, 'globals.css'));

let layout = rewrite(fs.readFileSync(path.join(SRC, 'src/app/layout.tsx'), 'utf8'), 'app/layout.tsx');
/* Chế độ nhúng: khung cha (tab Design System của workspace) mở trang trong iframe với ?embed=1.
   Gắn <html data-ds-embed> trước khi vẽ (ẩn sidebar / header DocsShell bằng CSS cuối globals.css), theo theme của khung cha,
   và báo đường dẫn mỗi lần đổi trang để khung cha cập nhật URL + mục lục.
   2026-11-24 (user): trang nhúng KHÔNG chạy UI Annotate riêng — chỉ giữ bản của workspace (atoms/UiAnnotate, có ở mọi tab).
   Cắm cờ `__uiAnnotateLoaded` trước khi molecules/UiAnnotate nạp → content.js của engine tự thoát. */
const EMBED_SCRIPT =
  "try{if(new URLSearchParams(location.search).has('embed')||sessionStorage.getItem('ds-embed')){sessionStorage.setItem('ds-embed','1');var d=document.documentElement;d.dataset.dsEmbed='';window.__uiAnnotateLoaded=true;try{var pt=parent.document.documentElement.dataset.theme;if(pt&&!location.pathname.startsWith('/preview'))d.dataset.theme=pt}catch(e){}var last='';var post=function(){if(location.pathname!==last){last=location.pathname;parent.postMessage({type:'dmx-ds:path',path:location.pathname+location.hash},location.origin)}};setInterval(post,300);addEventListener('hashchange',post)}}catch(e){}";
if (!layout.includes('const THEME_SCRIPT')) die('layout.tsx: không thấy THEME_SCRIPT — soi lại chỗ chèn EMBED_SCRIPT');
layout = layout
  .replace(/(const THEME_SCRIPT = `[^`]*`;)/, `$1\n\n// Thêm bởi sync-dmx-ds.mjs — chế độ nhúng trong tab Design System (workspace)\nconst EMBED_SCRIPT = ${JSON.stringify(EMBED_SCRIPT)};`)
  .replace('<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />', '<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + EMBED_SCRIPT }} />');
if (!layout.includes('THEME_SCRIPT + EMBED_SCRIPT')) die('layout.tsx: không chèn được EMBED_SCRIPT');
fs.writeFileSync(
  path.join(APP_DST, 'layout.tsx'),
  `// FILE SINH bởi scripts/sync-dmx-ds.mjs từ ~/DMX-DS-new/src/app/layout.tsx — KHÔNG SỬA TAY (root layout thứ 3: docs Design System ĐMX)\n${layout}`,
);
fs.appendFileSync(
  path.join(APP_DST, 'globals.css'),
  `
/* ---- Thêm bởi scripts/sync-dmx-ds.mjs: chế độ nhúng trong tab Design System của workspace (?embed=1) ----
   Khung cha đã có mục lục → ẩn sidebar nổi + header (ô tìm, đổi theme) của DocsShell, bỏ lề trái chừa cho sidebar */
html[data-ds-embed] [data-id='docs-sidebar-desktop'],
html[data-ds-embed] [data-id='docs-header'],
html[data-ds-embed] [data-id='docs-drawer'] {
  display: none;
}
html[data-ds-embed] [data-id='docs'] > div {
  padding-left: 0;
}
/* 2026-11-24 (user — "Product card lỗi sticky bar"): header DocsShell (cao 64px) đã ẩn → thanh tên + tab Thiết kế/Phát triển của trang pattern
   và cột "Trong trang này" vẫn chừa top 64 / 80px → hở 1 dải nội dung chạy phía trên thanh. Nhúng: dính sát mép trên */
html[data-ds-embed] [data-id='pattern-page-bar'] {
  top: 0;
}
html[data-ds-embed] [data-id='docs-toc-col'] {
  top: 16px;
}
/* Khung ZEN (2026-11-22): iframe trong workspace hẹp (~850–1000px) → cột "Trong trang này" hiện từ 860px thay vì xl như trang docs ngoài
   — khớp ZEN trong workspace (hiện khi cửa sổ ≥ 1280, vùng nội dung ~870px) */
@media (min-width: 860px) {
  html[data-ds-embed] [data-id='docs-toc-col'] {
    display: block;
  }
}
`,
);

/* ---------- 4. public ---------- */
const pubCopy = (rel) => {
  const a = path.join(SRC, 'public', rel);
  const b = path.join(ROOT, 'public', rel);
  fs.rmSync(b, { recursive: true, force: true });
  fs.cpSync(a, b, { recursive: true });
};
for (const rel of ['coreflow', 'brands/icons', 'brands/promo-icons']) pubCopy(rel);
// File brands / video gốc phải trùng nội dung bản DMX-AI-UI đang có (DS dẫn cùng đường dẫn)
for (const rel of [...fs.readdirSync(path.join(SRC, 'public/brands')).filter((f) => /\.(png|svg)$/.test(f)).map((f) => `brands/${f}`), 'videos/tivi-samsung.mp4']) {
  const a = path.join(SRC, 'public', rel);
  const b = path.join(ROOT, 'public', rel);
  if (!fs.existsSync(b)) (fs.mkdirSync(path.dirname(b), { recursive: true }), fs.copyFileSync(a, b));
  else if (!fs.readFileSync(a).equals(fs.readFileSync(b))) console.warn(`! public/${rel}: DS khác bản DMX-AI-UI — giữ bản DMX-AI-UI, soi lại tay`);
}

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
const dirty = git('status --porcelain -- src public');
fs.writeFileSync(
  path.join(COMP_DST, 'SYNC.md'),
  `# Design System ĐMX (DMX-DS-new) — bản sync (KHÔNG SỬA TAY)

Sinh bởi \`node scripts/sync-dmx-ds.mjs\` — sửa ở \`~/DMX-DS-new\` rồi chạy lại. Tab Design System › **DMX-Global**.

| | |
|---|---|
| Ngày sync | ${new Date().toISOString().slice(0, 10)} |
| Commit nguồn | \`${commit}\`${date ? ` (${date})` : ''} |
| Thay đổi chưa commit ở nguồn | ${dirty ? 'CÓ — bản sync có thể khác commit trên' : 'không'} |
| Component | ${comps} (atoms · molecules · organisms, trừ Timeline*) |
| Kèm | \`src/data/dmx-ds/{coreflow,docs}\` · \`src/app/(dmx-ds)/\` (layout · globals.css · (docs) · preview) · \`public/coreflow\` · \`public/brands/{icons,promo-icons}\` |
| Không chép | /raw · /llms.txt · /timeline · /login · middleware · auth |

Import đã viết lại: \`@/components/{atoms,molecules,organisms}/\` → \`@/components/dmx-ds/…\` · \`@/data/{coreflow,docs}\` → \`@/data/dmx-ds/…\` · \`join(process.cwd(), …)\` → \`dsPath(…)\`
`,
);

console.log(`sync-dmx-ds: ${comps} component · data/{coreflow,docs} · app/(dmx-ds) · public/coreflow · commit ${commit.slice(0, 8)}${dirty ? ' (nguồn có thay đổi chưa commit)' : ''}`);
