/**
 * Bộ chạy preview Snowflake trong thư viện TCDM Hand-off (QC 2026-12-12 — user: "button / element / property bên trong dùng DS ZEN Kaiz").
 * Phần điều khiển (chế độ, ca, đặt lại, khung co giãn, nhật ký) dựng bằng component ZEN ở `SfPreview`; file này chỉ lo phần chạm vào iframe:
 * nạp bộ ca của SF (`/proto/handoff/<sf>/cases.js` — cùng file trang preview HTML dùng), dựng ca bằng bước bấm / gõ, nghe thao tác để ghi nhật ký,
 * vẽ số cấu tạo. Logic chép từ `project/demos/handoff/_sf/sf-preview.js` (bản HTML độc lập, vẫn giữ cho nút "Mở preview tab mới") — sửa 1 bên thì soát bên kia.
 * Chạy ở client (iframe cùng origin /proto).
 */

export const SF_HOST = '/proto/dmx/SFTradeInHost.dc.html?brand=tgdd';
export const SF_PDP = '/proto/dmx/DMX%20Core%20Flow%20v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393';
/** Ngưỡng popup (≥ 1024) / sheet đáy (< 1024) = app.isDesktop của DMX Core Flow */
export const SF_BP = 1024;

export type SfStep = { t: 'click' | 'type' | 'wait'; sel: string; text?: string; v?: string };
export type SfCase = { id: string; label: string; p?: string; data?: string; w?: number; ready?: string; readyText?: string; steps?: SfStep[]; expect?: string };
export type SfTrack = { sel: string; name: string; input?: boolean; data?: (el: Element, doc: Document) => Record<string, unknown> };
export type SfDef = { code: string; title: string; spec: string; cases: SfCase[]; track: SfTrack[]; anatomy?: { n: string; sel: string }[] };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Nạp track.js + cases.js của 1 SF. Chạy trong hàm riêng (không gắn <script>) — các file khai `const` ở cấp đầu, nạp 2 SF liên tiếp sẽ trùng tên */
export async function loadSfDef(dir: string): Promise<SfDef> {
  const [track, cases] = await Promise.all([fetch('/proto/handoff/_sf/track.js').then((r) => r.text()), fetch(`${dir}/cases.js`).then((r) => r.text())]);
  const win: { SF?: SfDef; SF_TRACK?: SfTrack[] } = {};
  new Function('window', `${track}\n${cases}`)(win);
  if (!win.SF) throw new Error(`${dir}/cases.js không khai window.SF`);
  return { ...win.SF, track: win.SF.track ?? win.SF_TRACK ?? [] };
}

export function sfFrameSrc(c: SfCase, n: number) {
  return `${SF_HOST}&r=${n}#p=${c.p || 'default'}${c.data ? `&data=${c.data}` : ''}`;
}

/** Chờ / bấm / gõ trong iframe */
export function sfDriver(frame: HTMLIFrameElement) {
  const doc = () => frame.contentDocument;
  const find = (sel: string, text?: string) =>
    [...(doc()?.querySelectorAll<HTMLElement>(sel) ?? [])].find((x) => !text || (x.textContent || (x as HTMLInputElement).value || '').includes(text));
  const waitFor = async (sel: string, text?: string, ms = 6000) => {
    const t0 = Date.now();
    for (;;) {
      const x = doc() && find(sel, text);
      if (x) return x;
      if (Date.now() - t0 > ms) throw new Error(`Không thấy ${sel}${text ? ` «${text}»` : ''}`);
      await sleep(50);
    }
  };
  const step = async (s: SfStep) => {
    if (s.t === 'wait') return void (await waitFor(s.sel, s.text));
    const w = await waitFor(s.sel, s.text);
    if (s.t === 'click') { w.click(); await sleep(120); return; }
    const win = frame.contentWindow as (Window & typeof globalThis) | null;
    const inp = (w.matches('input') ? w : w.querySelector('input')) as HTMLInputElement | null;
    if (!win || !inp) throw new Error(`Không có ô nhập trong ${s.sel}`);
    Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value')!.set!.call(inp, s.v ?? '');
    inp.dispatchEvent(new win.Event('input', { bubbles: true }));
    await sleep(150);
  };
  return { waitFor, step };
}

/** Nghe click / input trong iframe theo danh sách track → log(name, data) */
export function sfAttach(doc: Document, track: SfTrack[], log: (name: string, data: Record<string, unknown>) => void) {
  const d = doc as Document & { __sf?: number };
  if (d.__sf) return;
  d.__sf = 1;
  const match = (t: EventTarget | null): [SfTrack, Element] | null => {
    for (const tr of track) {
      const hit = (t as Element | null)?.closest?.(tr.sel);
      if (hit) return [tr, hit];
    }
    return null;
  };
  doc.addEventListener('click', (e) => { const m = match(e.target); if (m && !m[0].input) log(m[0].name, m[0].data ? m[0].data(m[1], doc) : {}); }, true);
  let tmr: ReturnType<typeof setTimeout>;
  doc.addEventListener('input', (e) => {
    const m = match(e.target);
    if (!m || !m[0].input) return;
    clearTimeout(tmr);
    const v = (e.target as HTMLInputElement).value;
    tmr = setTimeout(() => log(m[0].name, { value: v }), 400);
  });
}

/** Đánh số cấu tạo (§3 spec): số + khung nét đứt lên vùng theo selector, vẽ trong iframe bằng token của prototype. Trả hàm tắt */
export function sfAnatomy(frame: HTMLIFrameElement, anatomy: { n: string; sel: string }[]) {
  let raf = 0;
  const draw = () => {
    const d = frame.contentDocument;
    if (d?.body) {
      let box = d.getElementById('sf-anatomy');
      if (!box) {
        box = d.createElement('div');
        box.id = 'sf-anatomy';
        box.setAttribute('aria-hidden', 'true');
        box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none';
        d.body.appendChild(box);
      }
      box.textContent = '';
      for (const a of anatomy) {
        const t = [...d.querySelectorAll(a.sel)].find((x) => x.getBoundingClientRect().width > 0);
        if (!t) continue;
        const r = t.getBoundingClientRect();
        const o = d.createElement('div');
        o.style.cssText = `position:absolute;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;outline:1px dashed var(--zen-brand);outline-offset:1px;border-radius:4px`;
        const b = d.createElement('span');
        b.textContent = a.n;
        b.style.cssText = 'position:absolute;left:-8px;top:-8px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:1000px;background:var(--zen-brand);color:var(--color-content-on-accent-default);font:600 11px/18px Inter,sans-serif;text-align:center';
        o.appendChild(b);
        box.appendChild(o);
      }
    }
    raf = requestAnimationFrame(draw);
  };
  draw();
  return () => { cancelAnimationFrame(raf); frame.contentDocument?.getElementById('sf-anatomy')?.remove(); };
}
