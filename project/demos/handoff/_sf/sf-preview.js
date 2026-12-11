/* Bộ chạy preview Snowflake (2026-12-11) — dùng chung cho SF-01 · SF-02 · SF-03 (khối trong popup định giá thu cũ).
 * Trang index.html khai window.SF = { code, title, spec, cases:[{ id, label, p, steps, expect }], track:[{ sel, name, data }] } rồi nạp file này.
 * - Độc lập: iframe trang chứa riêng /proto/dmx/SFTradeInHost.dc.html chạy component THẬT DMXTradeIn; mỗi ca nạp lại iframe rồi
 *   thao tác DOM tới đúng trạng thái (steps). Cùng origin /proto nên đọc / bấm được trong iframe.
 * - Trong trang chứa: iframe PDP thật (DMX Core Flow, iPhone 18 Pro) — người xem tự bấm dòng Thu cũ ở khung giá.
 * - Nhật ký: nghe click / input trong iframe theo danh sách track (khối không phát sự kiện ra ngoài — chỉ đổi trạng thái nội bộ),
 *   + postMessage ti.onClose từ trang chứa riêng. Click lên nút đang khoá (disabled) trình duyệt không phát → đếm 0.
 */
(function () {
  const SF = window.SF;
  const HOST = '/proto/dmx/SFTradeInHost.dc.html?brand=tgdd';
  const PDP = '/proto/dmx/DMX%20Core%20Flow%20v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393';
  const BP = 1024; // ngưỡng popup (≥ 1024) / sheet đáy (< 1024) = app.isDesktop của DMX Core Flow
  const qs = new URLSearchParams(location.search);
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, attrs, kids) => { const e = document.createElement(tag); Object.entries(attrs || {}).forEach(([k, v]) => (k === 'text' ? (e.textContent = v) : e.setAttribute(k, v))); (kids || []).forEach((k) => e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k)); return e; };
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  let mode = qs.get('mode') === 'container' ? 'container' : 'standalone';
  let caseId = SF.cases.some((c) => c.id === qs.get('case')) ? qs.get('case') : SF.cases[0].id;
  let width = Number(qs.get('w')) || 375, n = 0, runId = 0, setup = false, counts = {}, total = 0;

  // ---------- Khung trang ----------
  document.title = SF.code + ' · ' + SF.title + ' — preview';
  const root = $('#sf-root');
  const modeSel = el('select', { 'data-id': 'sf-mode', 'aria-label': 'Chế độ xem' }, [el('option', { value: 'standalone', text: 'Độc lập' }), el('option', { value: 'container', text: 'Trong trang chứa (PDP)' })]);
  const caseSel = el('select', { 'data-id': 'sf-case', 'aria-label': 'Bộ dữ liệu / ca kiểm' }, SF.cases.map((c) => el('option', { value: c.id, text: c.id + ' · ' + c.label })));
  const resetBtn = el('button', { type: 'button', 'data-id': 'sf-reset', class: 'sf-btn' }, ['Đặt lại']);
  const wInput = el('input', { type: 'range', min: '320', max: '1440', step: '1', 'data-id': 'sf-width', 'aria-label': 'Chiều rộng khung' });
  const wOut = el('output', { 'data-id': 'sf-width-out' });
  const wBtns = [375, BP - 1, BP, 1280].map((w) => el('button', { type: 'button', class: 'sf-chip', 'data-id': 'sf-w-' + w, 'data-w': String(w) }, [w === BP - 1 ? (BP - 1) + ' (sheet)' : w === BP ? BP + ' (popup)' : String(w)]));
  const expect = el('div', { class: 'sf-expect', 'data-id': 'sf-expect', 'aria-live': 'polite' });
  const status = el('span', { class: 'sf-status', 'data-id': 'sf-status', role: 'status' });
  const frame = el('iframe', { 'data-id': 'sf-frame', title: 'Preview ' + SF.code });
  const frameBox = el('div', { class: 'sf-frame-box', 'data-id': 'sf-frame-box' }, [frame]);
  const logList = el('ol', { class: 'sf-log-list', 'data-id': 'sf-log-list' });
  const logCount = el('div', { class: 'sf-log-count', 'data-id': 'sf-log-count' });
  const clearBtn = el('button', { type: 'button', class: 'sf-btn sf-btn-flat', 'data-id': 'sf-log-clear' }, ['Xoá nhật ký']);
  const numBtn = el('button', { type: 'button', class: 'sf-btn', 'data-id': 'sf-anatomy', 'aria-pressed': 'false' }, ['Đánh số cấu tạo']);

  root.append(
    el('header', { class: 'sf-head' }, [
      el('div', { class: 'sf-title' }, [el('strong', { text: SF.code + ' · ' + SF.title }), el('span', { class: 'sf-badge', text: 'Mô phỏng' })]),
      el('p', { class: 'sf-note', text: 'Chạy component thật DMXTradeIn. Giả lập: bảng giá thu, bậc tình trạng, trợ giá, máy mới (trade-in-data.js + SFTradeInHost — DỰNG); thao tác tới trạng thái của ca = script bấm / gõ trong iframe.' }),
      el('span', { class: 'sf-note', text: 'Spec: ' + SF.spec + ' · Preview chạy bản HEAD của DMXTradeIn (spec v1.1 = 7b9dee5 + sửa code 2026-12-11) — code đổi sau ngày đó thì so lại spec.' }),
    ]),
    el('div', { class: 'sf-bar' }, [
      el('label', {}, ['Chế độ ', modeSel]), el('label', {}, ['Ca ', caseSel]), resetBtn, ...(SF.anatomy ? [numBtn] : []), status,
    ]),
    el('div', { class: 'sf-bar' }, [el('label', {}, ['Rộng ', wInput, ' ', wOut]), ...wBtns]),
    expect,
    el('div', { class: 'sf-main' }, [
      frameBox,
      el('aside', { class: 'sf-log', 'data-id': 'sf-log', 'aria-label': 'Nhật ký sự kiện' }, [
        el('div', { class: 'sf-log-head' }, [el('strong', { text: 'Nhật ký sự kiện' }), clearBtn]), logCount, logList,
        el('p', { class: 'sf-note', text: 'Khối không phát sự kiện ra trang chứa — nhật ký ghi thao tác nội bộ (tên = data-id) để đếm số lần. Thao tác lúc dựng ca không ghi.' }),
      ]),
    ]),
  );

  // ---------- Nhật ký ----------
  const drawCount = () => { logCount.textContent = total + ' sự kiện' + (total ? ' · ' + Object.entries(counts).map(([k, v]) => k + ' ×' + v).join(' · ') : ''); };
  const log = (name, data) => {
    if (setup) return;
    counts[name] = (counts[name] || 0) + 1; total++;
    const li = el('li', { 'data-id': 'sf-log-item' }, [el('code', { text: name }), ' ', el('span', { text: JSON.stringify(data || {}) }), el('em', { text: ' #' + counts[name] })]);
    logList.prepend(li); drawCount();
  };
  const clearLog = () => { counts = {}; total = 0; logList.textContent = ''; drawCount(); };
  clearBtn.onclick = clearLog;
  window.addEventListener('message', (e) => { if (e.origin === location.origin && e.data && e.data.sf === 'event') log(e.data.name, e.data.data); });

  const attach = (doc) => {
    if (doc.__sf) return; doc.__sf = 1;
    const match = (t) => { for (const tr of SF.track) { const hit = t.closest && t.closest(tr.sel); if (hit) return [tr, hit]; } return null; };
    doc.addEventListener('click', (e) => { const m = match(e.target); if (m && !m[0].input) log(m[0].name, m[0].data ? m[0].data(m[1], doc) : {}); }, true); /* capture: React đổi DOM trước khi sự kiện nổi tới document */
    let tmr; doc.addEventListener('input', (e) => { const m = match(e.target); if (!m || !m[0].input) return; if (setup) return; clearTimeout(tmr); const v = e.target.value; tmr = setTimeout(() => log(m[0].name, { value: v }), 400); });
  };

  // ---------- Đánh số cấu tạo (§3 của spec) — vẽ số + khung nét đứt lên vùng theo data-id, trong iframe ----------
  let numOn = false, raf = 0;
  const drawNums = () => {
    const d = frame.contentDocument; if (!d || !d.body) return;
    let box = d.getElementById('sf-anatomy'); if (!numOn) { if (box) box.remove(); return; }
    if (!box) { box = d.createElement('div'); box.id = 'sf-anatomy'; box.setAttribute('aria-hidden', 'true'); box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;pointer-events:none'; d.body.appendChild(box); }
    box.textContent = '';
    for (const a of SF.anatomy) { const t = [...d.querySelectorAll(a.sel)].find((x) => x.getBoundingClientRect().width > 0); if (!t) continue; const r = t.getBoundingClientRect();
      const o = d.createElement('div'); o.style.cssText = 'position:absolute;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px;outline:1px dashed var(--zen-brand);outline-offset:1px;border-radius:4px';
      const b = d.createElement('span'); b.textContent = a.n; b.style.cssText = 'position:absolute;left:-8px;top:-8px;min-width:18px;height:18px;padding:0 4px;box-sizing:border-box;border-radius:1000px;background:var(--zen-brand);color:var(--color-content-on-accent-default);font:600 11px/18px Inter,sans-serif;text-align:center';
      o.appendChild(b); box.appendChild(o); }
    raf = requestAnimationFrame(drawNums);
  };
  numBtn.onclick = () => { numOn = !numOn; numBtn.setAttribute('aria-pressed', String(numOn)); cancelAnimationFrame(raf); drawNums(); };

  // ---------- Điều khiển trong iframe ----------
  const doc = () => frame.contentDocument;
  const find = (sel, text) => [...doc().querySelectorAll(sel)].find((x) => !text || (x.textContent || x.value || '').includes(text));
  const waitFor = async (sel, text, ms = 6000) => { const t0 = Date.now(); for (;;) { const x = doc() && find(sel, text); if (x) return x; if (Date.now() - t0 > ms) throw new Error('Không thấy ' + sel + (text ? ' «' + text + '»' : '')); await sleep(50); } };
  const STEP = {
    click: async (s) => { (await waitFor(s.sel, s.text)).click(); await sleep(120); },
    type: async (s) => { const w = await waitFor(s.sel), inp = w.matches('input') ? w : w.querySelector('input');
      const set = Object.getOwnPropertyDescriptor(frame.contentWindow.HTMLInputElement.prototype, 'value').set; set.call(inp, s.v); inp.dispatchEvent(new frame.contentWindow.Event('input', { bubbles: true })); await sleep(150); },
    wait: (s) => waitFor(s.sel, s.text),
  };

  const loadFrame = (src) => new Promise((res) => { frame.onload = () => res(); frame.src = src; });

  async function run() {
    const c = SF.cases.find((x) => x.id === caseId);
    const u = new URL(location.href); u.searchParams.set('case', caseId); u.searchParams.set('mode', mode); u.searchParams.set('w', String(width)); history.replaceState(null, '', u);
    caseSel.value = caseId; modeSel.value = mode; caseSel.disabled = mode === 'container';
    expect.textContent = '';
    if (mode === 'container') { ++runId; setup = false;
      expect.append(el('strong', { text: 'Trong trang chứa: ' }), 'PDP iPhone 18 Pro — bấm dòng «Thu cũ» ở khung giá để mở popup. Bộ dữ liệu ca không áp ở chế độ này.');
      status.textContent = 'Đang nạp PDP…'; clearLog(); await loadFrame(PDP); await waitFor('body *').catch(() => {}); setTimeout(() => attach(doc()), 1500); status.textContent = 'Sẵn sàng'; return;
    }
    expect.append(el('strong', { text: c.id + ' — phải xảy ra: ' }), c.expect || '');
    const my = ++runId; // đổi ca giữa chừng → lượt cũ dừng, không tắt cờ setup của lượt mới
    status.textContent = 'Đang dựng ca…'; clearLog(); setup = true;
    if (c.w) setW(c.w);
    await loadFrame(HOST + '&r=' + (++n) + '#p=' + (c.p || 'default') + (c.data ? '&data=' + c.data : ''));
    try { await waitFor(c.ready || '[data-id="ti-model"],[data-id="ti-not-found"]', c.readyText); attach(doc()); /* gắn sau khi component hiện — support.js viết lại document lúc nạp */ for (const s of c.steps || []) { if (my !== runId) return; await STEP[s.t](s); } if (my !== runId) return; status.textContent = 'Sẵn sàng · ' + c.id; }
    catch (err) { if (my !== runId) return; status.textContent = 'Lỗi dựng ca: ' + err.message; console.error(err); }
    setup = false; if (numOn) { cancelAnimationFrame(raf); drawNums(); }
  }

  // ---------- Khung co giãn ----------
  const setW = (w) => { width = Math.max(320, Math.min(1440, w)); frame.style.width = width + 'px'; wInput.value = String(width); wOut.textContent = width + 'px · ' + (width >= BP ? 'popup' : 'sheet đáy');
    const u = new URL(location.href); u.searchParams.set('w', String(width)); history.replaceState(null, '', u); };
  wInput.oninput = () => setW(Number(wInput.value));
  wBtns.forEach((b) => (b.onclick = () => setW(Number(b.dataset.w))));
  caseSel.onchange = () => { caseId = caseSel.value; run(); };
  modeSel.onchange = () => { mode = modeSel.value; run(); };
  resetBtn.onclick = () => { caseId = SF.cases[0].id; mode = 'standalone'; setW(375); run(); };
  setW(width); drawCount(); run();
})();
