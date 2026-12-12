/**
 * Ảnh từng UI element cho cột "Element" ở bảng §7 Tương tác và sự kiện của spec Snowflake (QC 2026-12-12 #5 —
 * user: "thêm 1 cột element được dựng riêng 1 UI element đó để hình dung").
 *   node scripts/sf-element-shots.ts [sf-01-chon-model-may-cu …]
 * Mỗi SF: đọc tên sự kiện (= data-id) ở bảng §7 → duyệt các ca trong cases.js (cùng bước dựng ca của preview) tới khi element hiện →
 * chụp riêng element (chừa 8px, khung 375, dpr 2) → kho ảnh (scripts/assets-add.mjs) → ghi cột "Element" vào bảng §7.
 * Cần: dev đang chạy port 4400 · Google Chrome (playwright-core, channel chrome). Chạy lại khi khối đổi giao diện.
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium, type Page } from 'playwright-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BASE = 'http://localhost:4400';
const DOCS = path.join(ROOT, 'project/docs/handoff');
const OUT = path.join(ROOT, '.handoff-audit/element-shots');

type Step = { t: 'click' | 'type' | 'wait'; sel: string; text?: string; v?: string };
type Case = { id: string; p?: string; data?: string; ready?: string; readyText?: string; steps?: Step[] };

function loadCases(slug: string): Case[] {
  const src = readFileSync(path.join(ROOT, 'project/demos/handoff/_sf/track.js'), 'utf8') + '\n' + readFileSync(path.join(ROOT, 'project/demos/handoff', slug, 'cases.js'), 'utf8');
  const win: { SF?: { cases: Case[] } } = {};
  new Function('window', src)(win);
  return win.SF?.cases ?? [];
}

const find = (page: Page, sel: string, text?: string) =>
  page.waitForFunction(({ sel, text }) => [...document.querySelectorAll<HTMLElement>(sel)].find((x) => !text || (x.textContent || (x as HTMLInputElement).value || '').includes(text)) ?? null, { sel, text }, { timeout: 6000 });

async function runCase(page: Page, c: Case) {
  await page.goto(`${BASE}/proto/dmx/SFTradeInHost.dc.html?brand=tgdd&r=${Date.now()}#p=${c.p || 'default'}${c.data ? `&data=${c.data}` : ''}`);
  await find(page, c.ready || '[data-id="ti-model"],[data-id="ti-not-found"]', c.readyText);
  for (const s of c.steps || []) {
    const h = await find(page, s.sel, s.text);
    const el = h.asElement()!;
    if (s.t === 'click') { await el.click(); await page.waitForTimeout(150); }
    if (s.t === 'type') { const inp = (await el.$('input')) ?? el; await inp.fill(s.v ?? ''); await page.waitForTimeout(200); }
  }
  await page.waitForTimeout(300);
}

/** Tên sự kiện ở cột đầu bảng §7 */
function eventNames(md: string) {
  const sec = md.split(/^## /m).find((p) => /^7\./.test(p)) ?? '';
  return [...sec.matchAll(/^\| `([\w-]+)` \|/gm)].map((m) => m[1]);
}

const want = process.argv.slice(2);
const files = readdirSync(DOCS).filter((f) => /^SF-\d+.*\.md$/.test(f) && (!want.length || want.includes(f.replace(/\.md$/, '').toLowerCase())));
mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });

for (const f of files) {
  const slug = f.replace(/\.md$/, '').toLowerCase();
  const mdPath = path.join(DOCS, f);
  let md = readFileSync(mdPath, 'utf8');
  const names = eventNames(md);
  const cases = loadCases(slug);
  const shots: Record<string, string> = {};
  for (const c of cases) {
    const left = names.filter((n) => !shots[n]);
    if (!left.length) break;
    try { await runCase(page, c); } catch { continue; }
    for (const n of left) {
      const box = await page.evaluate((n) => {
        const el = [...document.querySelectorAll(`[data-id="${n}"]`)].find((x) => x.getBoundingClientRect().width > 0);
        if (!el) return null;
        const r = el.getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
      }, n);
      if (!box) continue;
      const pad = 8;
      const file = path.join(OUT, `${slug}--${n}.png`);
      await page.screenshot({ path: file, clip: { x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad), width: Math.min(375, box.w + pad * 2), height: box.h + pad * 2 } });
      shots[n] = file;
    }
  }
  // Kho ảnh → link
  const links: Record<string, string> = {};
  for (const [n, file] of Object.entries(shots)) {
    const out = execFileSync('node', ['scripts/assets-add.mjs', file], { cwd: ROOT, encoding: 'utf8' });
    const m = out.match(/\/assets\/[\w-]+\.(?:webp|svg)/g);
    if (m) links[n] = m[m.length - 1];
  }
  // Ghi cột "Element" (thứ 2) vào bảng §7 — chạy lại thì thay cột cũ
  md = md.replace(/(^## 7\.[\s\S]*?)(^\| Sự kiện \|[\s\S]*?)(\n(?!\|))/m, (_, head: string, table: string, tail: string) => {
    const lines = table.split('\n');
    const hasCol = lines[0].split('|')[2]?.trim() === 'Element'; // chạy lại → bỏ cột cũ ở mọi dòng rồi ghi lại
    const rows = lines.map((row, i) => {
      const cells = row.split('|').slice(1, -1);
      if (hasCol) cells.splice(1, 1);
      if (i === 0) cells.splice(1, 0, ' Element ');
      else if (i === 1) cells.splice(1, 0, '---');
      else {
        const n = cells[0].match(/`([\w-]+)`/)?.[1] ?? '';
        cells.splice(1, 0, links[n] ? ` ![${n}](${links[n]}) ` : ' — ');
      }
      return `|${cells.join('|')}|`;
    });
    return head + rows.join('\n') + tail;
  });
  writeFileSync(mdPath, md);
  console.log(`${slug}: ${Object.keys(links).length}/${names.length} element — ${names.filter((n) => !links[n]).join(', ') || 'đủ'}`);
}
await browser.close();
