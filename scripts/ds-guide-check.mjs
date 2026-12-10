#!/usr/bin/env node
/**
 * Soát hướng dẫn AID của Design System — `docs/ds-guide/<lib>/<slug>.json` (PLAN §5.11 E, Gói 3).
 *
 *   node scripts/ds-guide-check.mjs [<thư mục guide>]     mặc định docs/ds-guide — mỗi thư mục con = 1 thư viện DS
 *
 * In lỗi theo file, exit 1 khi có lỗi (cảnh báo không làm fail).
 * Slug "có thật" của thư viện `zen-kaiz` = docs/zen/content/components/*.md (tên comp = `name` trong frontmatter) — thiếu file guide cũng là lỗi.
 * Thư viện khác chưa có nguồn riêng → slug có thật = các file guide cùng thư mục, không kiểm tên comp.
 *
 * Rule tự kiểm (mã theo skill aid:ds-audit-description):
 *   DE3  đủ field bắt buộc: slug · type · summary · usage · useWhen · dont · keywords
 *   DE4  dont[].use là slug comp có thật, khác chính comp đó
 *   DE7  chỉ kiểm dạng "<Tên>: …" (summary nói nó là gì + để làm gì → soát tay)
 *   DE8  keywords có chữ có dấu tiếng Việt + có từ tiếng Anh (không dấu)
 * Ngoài ra: schema cố định (không field lạ) · usage 1–3 câu · useWhen 2–4 ý · chuỗi plain text
 * (không backtick / ** / emoji / ₫; dont.text không có mũi tên — giao diện tự vẽ mũi tên trước comp thay).
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GUIDE_ROOT = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'docs/ds-guide');
const ZEN_DIR = path.join(ROOT, 'docs/zen/content/components');

const KEYS = ['slug', 'type', 'summary', 'usage', 'useWhen', 'dont', 'keywords', 'notProps', 'anatomy'];
const REQUIRED = KEYS.slice(0, 7); // notProps · anatomy là tuỳ chọn
const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
const EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/u;
const isStr = (v) => typeof v === 'string' && v.trim() !== '';
const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
const sentenceCount = (s) => s.split(/[.!?…]+(?:\s+|$)/).filter((x) => x.trim()).length;
/** [đường dẫn, chuỗi] của mọi chuỗi trong data — để soát plain text */
const strings = (v, p = '') =>
  Array.isArray(v) ? v.flatMap((x, i) => strings(x, `${p}[${i}]`))
    : isObj(v) ? Object.entries(v).flatMap(([k, x]) => strings(x, p ? `${p}.${k}` : k))
      : typeof v === 'string' ? [[p, v]] : [];

/** slug → tên comp (md ZEN) */
function zenComponents() {
  const out = new Map();
  if (!existsSync(ZEN_DIR)) return out;
  for (const f of readdirSync(ZEN_DIR).filter((x) => x.endsWith('.md'))) {
    const fm = readFileSync(path.join(ZEN_DIR, f), 'utf8').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
    out.set(f.slice(0, -3), fm.match(/^name:\s*(.+)$/m)?.[1].trim() ?? f.slice(0, -3));
  }
  return out;
}

/** Soát 1 file guide. err / warn là hàm ghi theo file. */
function check(d, file, slugs, names, err, warn) {
  if (!isObj(d)) return err('gốc file phải là object JSON');
  for (const k of Object.keys(d)) if (!KEYS.includes(k)) err(`field lạ "${k}" — schema cố định (PLAN §5.11 E)`);
  for (const k of REQUIRED) if (!(k in d)) err(`DE3: thiếu field "${k}"`);
  const self = path.basename(file, '.json');

  if ('slug' in d && d.slug !== self) err(`slug "${d.slug}" khác tên file "${self}"`);
  if (!slugs.has(self)) err(`"${self}" không phải comp có thật trong thư viện`);
  if ('type' in d && d.type !== 'main' && d.type !== 'element') err(`type "${d.type}" phải là "main" hoặc "element"`);

  if ('summary' in d) {
    if (!isStr(d.summary)) err('summary phải là chuỗi không rỗng');
    else {
      const name = names?.get(self);
      const prefix = name ? `${name}: ` : null;
      if (prefix && !d.summary.startsWith(prefix)) err(`DE7: summary phải mở đầu "${prefix}" (tên comp + dấu hai chấm)`);
      else if (!prefix && !/^[^:]{1,60}: \S/.test(d.summary)) err('DE7: summary phải có dạng "<Tên>: …"');
    }
  }

  if ('usage' in d) {
    if (!isStr(d.usage)) err('usage phải là chuỗi không rỗng');
    else if (sentenceCount(d.usage) > 3) err(`usage dài ${sentenceCount(d.usage)} câu — tối đa 3`);
  }

  if ('useWhen' in d) {
    if (!Array.isArray(d.useWhen) || !d.useWhen.every(isStr)) err('useWhen phải là mảng chuỗi không rỗng');
    else if (d.useWhen.length < 2 || d.useWhen.length > 4) err(`useWhen có ${d.useWhen.length} ý — cần 2–4`);
  }

  if ('dont' in d) {
    if (!Array.isArray(d.dont)) err('dont phải là mảng');
    else {
      if (d.dont.length === 0) warn('dont rỗng — chưa có tình huống "không dùng khi"');
      const seen = new Set();
      d.dont.forEach((x, i) => {
        if (!isObj(x) || !isStr(x.text) || !isStr(x.use)) return err(`dont[${i}] phải là { text, use } đều là chuỗi không rỗng`);
        for (const k of Object.keys(x)) if (k !== 'text' && k !== 'use') err(`dont[${i}]: field lạ "${k}"`);
        if (x.text.includes('→')) err(`dont[${i}].text có mũi tên — giao diện tự vẽ, bỏ đi`);
        if (!slugs.has(x.use)) err(`DE4: dont[${i}].use "${x.use}" không phải slug comp có thật`);
        else if (x.use === self) err(`DE4: dont[${i}].use trỏ về chính comp này`);
        if (seen.has(x.use)) warn(`dont[${i}].use "${x.use}" lặp lại — gộp 2 dòng`);
        seen.add(x.use);
      });
    }
  }

  if ('keywords' in d) {
    if (!Array.isArray(d.keywords) || !d.keywords.every(isStr)) err('keywords phải là mảng chuỗi không rỗng');
    else {
      const ks = d.keywords;
      if (ks.length < 4) err(`keywords có ${ks.length} mục — cần ≥ 4`);
      if (!ks.some((k) => VI.test(k.normalize('NFC')))) err('DE8: keywords chưa có chữ có dấu tiếng Việt');
      if (!ks.some((k) => /^[\x20-\x7E]+$/.test(k))) err('DE8: keywords chưa có từ tiếng Anh (không dấu)');
      const dup = ks.filter((k, i) => ks.findIndex((y) => y.toLowerCase() === k.toLowerCase()) !== i);
      if (dup.length) warn(`keywords trùng: ${dup.join(', ')}`);
    }
  }

  if ('notProps' in d && (!Array.isArray(d.notProps) || d.notProps.length === 0 || !d.notProps.every(isStr))) {
    err('notProps (tuỳ chọn) phải là mảng chuỗi không rỗng — không có thì bỏ hẳn field');
  }
  if ('anatomy' in d) {
    if (!Array.isArray(d.anatomy) || d.anatomy.length === 0) err('anatomy (tuỳ chọn) phải là mảng không rỗng — không có thì bỏ hẳn field');
    else {
      d.anatomy.forEach((x, i) => {
        if (!isObj(x) || !isStr(x.part) || !isStr(x.desc)) return err(`anatomy[${i}] phải là { part, desc } đều là chuỗi không rỗng`);
        for (const k of Object.keys(x)) if (k !== 'part' && k !== 'desc') err(`anatomy[${i}]: field lạ "${k}"`);
      });
    }
  }

  for (const [p, s] of strings(d)) {
    if (/`|\*\*/.test(s)) err(`${p}: chuỗi phải là plain text — bỏ backtick / ** (markdown)`);
    if (EMOJI.test(s)) err(`${p}: có emoji / ký tự biểu tượng`);
    if (s.includes('₫')) err(`${p}: có ký tự ₫ — viết "2.600.000đ"`);
    if (s !== s.trim()) err(`${p}: thừa khoảng trắng đầu / cuối`);
  }
}

/* ---------- chạy ---------- */
if (!existsSync(GUIDE_ROOT) || !statSync(GUIDE_ROOT).isDirectory()) {
  console.error(`Không thấy thư mục guide: ${GUIDE_ROOT}`);
  process.exit(1);
}
const report = []; // { file, errors, warns }
const libs = readdirSync(GUIDE_ROOT).filter((d) => statSync(path.join(GUIDE_ROOT, d)).isDirectory()).sort();
let fileCount = 0;
for (const lib of libs) {
  const dir = path.join(GUIDE_ROOT, lib);
  const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();
  const names = lib === 'zen-kaiz' ? zenComponents() : null;
  const slugs = new Set(names ? names.keys() : files.map((f) => f.slice(0, -5)));
  for (const f of files) {
    fileCount++;
    const entry = { file: `${lib}/${f}`, errors: [], warns: [] };
    report.push(entry);
    let data;
    try {
      data = JSON.parse(readFileSync(path.join(dir, f), 'utf8'));
    } catch (e) {
      entry.errors.push(`JSON hỏng: ${e.message}`);
      continue;
    }
    check(data, f, slugs, names, (m) => entry.errors.push(m), (m) => entry.warns.push(m));
  }
  if (names) {
    const missing = [...names.keys()].filter((s) => !files.includes(`${s}.json`));
    if (missing.length) report.push({ file: `${lib}/`, errors: [`thiếu ${missing.length} file guide (có md trong docs/zen): ${missing.join(', ')}`], warns: [] });
  }
}

let nErr = 0;
let nWarn = 0;
for (const { file, errors, warns } of report) {
  if (!errors.length && !warns.length) continue;
  console.log(file);
  for (const m of errors) console.log(`  [lỗi] ${m}`);
  for (const m of warns) console.log(`  [cảnh báo] ${m}`);
  nErr += errors.length;
  nWarn += warns.length;
}
console.log(`${nErr ? 'CÓ LỖI' : 'OK'}: ${fileCount} file · ${libs.length} thư viện · ${nErr} lỗi · ${nWarn} cảnh báo`);
process.exit(nErr ? 1 : 0);
