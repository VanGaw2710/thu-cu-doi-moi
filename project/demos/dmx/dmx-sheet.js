/* BottomSheet dùng chung ĐMX (QC 2026-11-03) — thay BottomSheet của DS ZEN Kaiz lúc chạy (ghi đè window.ZENKaizDesignSystem_fbdf93.BottomSheet,
   KHÔNG sửa _ds_bundle.js). Mọi <x-import component-from-global-scope="ZENKaizDesignSystem_fbdf93.BottomSheet"> (Giỏ hàng, Thanh toán, Hub phụ kiện) tự nhận.
   Cấu trúc:
     ── Header dính (không cuộn) ──  thanh nắm · Tiêu đề ··· [X] · Mô tả (tuỳ chọn)
     ── Body cuộn ──                 children (Card 01, Card 02 …)
     ── Footer cố định ──            actions — nhiều nút xếp 1 hàng chia đều (Button | Button), 1 nút thì full ngang
   Animation (theo rule sheet Khuyến mãi PDP, QC 2026-10-21 đợt 6): mở = trượt lên 200ms · đóng (X / bấm nền / Esc) = trượt xuống 220ms rồi mới gọi onClose ·
   kéo header xuống > 80px hoặc vuốt nhanh thì đóng, chưa đủ thì bật về. Dạng popup giữa màn hình (Giỏ hàng desktop) thì đóng = mờ dần.
   QC 2026-11-05 (#6, PO chọn cách a): footer "sticky" khi kéo / đóng — header + body trượt xuống, footer ĐỨNG YÊN ở đáy màn hình;
   header chạm tới footer thì footer mới bị đẩy xuống theo (footer dịch ngược −min(dy, cao body), đè lên body).
   Props giữ như DS: title, description, actions, onClose, open, handle, scrim, style · thêm sheetId (tiền tố data-id, mặc định "bottom-sheet") */
(function install(tries) {
  const NS = window.ZENKaizDesignSystem_fbdf93;
  // 2026-11-05: trang bọc (DMX Mobile 375 → dc-import Core Flow) chạy file này TRƯỚC khi React / bundle DS sẵn sàng → thử lại tới ~5s thay vì bỏ hẳn
  if (!NS || !window.React) { if ((tries || 0) < 100) setTimeout(() => install((tries || 0) + 1), 50); return; }
  if (NS.__dmxSheet) return;
  NS.__dmxSheet = true;
  const h = React.createElement;
  const css = document.createElement('style');
  css.textContent = '@keyframes dmx-bs-up{from{transform:translateY(100%)}to{transform:none}}@keyframes dmx-bs-in{from{opacity:0}to{opacity:1}}' +
    '.dmx-bs-foot>*{flex:1 1 0;min-width:0}' +
    '@media (prefers-reduced-motion:reduce){.dmx-bs-dlg,.dmx-bs-scrim{animation:none!important}}';
  document.head.appendChild(css);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  function BottomSheet({ children, title, description, actions, onClose, open = true, handle = true, scrim = true, style, sheetId = 'bottom-sheet', ...rest }) {
    const dlgRef = React.useRef(null), scrimRef = React.useRef(null), headRef = React.useRef(null), footRef = React.useRef(null),
      closing = React.useRef(false), dragEnd = React.useRef(0), drag = React.useRef(0); // drag = độ kéo hiện tại (px) — đóng tiếp từ vị trí đang kéo
    // Khoảng footer được đứng yên = cao phần giữa header và footer (body). Đo lúc chưa dịch (offsetTop không tính transform)
    const footGap = () => { const hd = headRef.current, ft = footRef.current; return hd && ft ? Math.max(0, ft.offsetTop - (hd.offsetTop + hd.offsetHeight)) : 0; };
    const footAt = (dy, gap) => 'translateY(' + -Math.min(dy, gap) + 'px)';
    // Trượt sheet từ `from` → `to` (px), footer dịch ngược theo từng đoạn: giữ đáy màn hình tới khi header chạm (cùng easing nên khớp từng khung hình)
    const slide = (from, to, ms, easing) => {
      const el = dlgRef.current, ft = footRef.current, gap = footGap();
      el.style.animation = 'none'; el.style.transition = 'none';
      const a = el.animate([{ transform: 'translateY(' + from + 'px)' }, { transform: 'translateY(' + to + 'px)' }], { duration: ms, easing, fill: 'forwards' });
      if (ft) {
        const k = [{ transform: footAt(from, gap), offset: 0 }];
        if ((gap - from) * (gap - to) < 0) k.push({ transform: 'translateY(' + -gap + 'px)', offset: (gap - from) / (to - from) });
        k.push({ transform: footAt(to, gap), offset: 1 });
        ft.style.transform = ''; ft.animate(k, { duration: ms, easing, fill: 'forwards' });
      }
      el.style.transform = '';
      return a.finished;
    };
    // QC 2026-11-09: sheet đáy hay popup giữa = so đáy dialog với đáy LỚP PHỦ của chính nó (trước: so với window → trong khung Mobile 375
    // đáy khung < đáy cửa sổ nên mọi sheet bị coi là popup: đóng thành mờ dần, kéo thanh nắm không chạy)
    const isPopup = () => { const el = dlgRef.current, sc = scrimRef.current; if (!el) return false;
      const floor = sc ? sc.getBoundingClientRect().bottom : window.innerHeight; return el.getBoundingClientRect().bottom < floor - 4; };
    const close = React.useCallback(() => {
      const el = dlgRef.current, sc = scrimRef.current;
      if (!onClose || closing.current || Date.now() - dragEnd.current < 80) return;
      if (!el || reduce()) return onClose();
      closing.current = true;
      const popup = isPopup(); // Giỏ hàng desktop: popup giữa màn hình
      if (sc) sc.setAttribute('data-dmx-out', '1'); // đã tự chạy hiệu ứng đóng → lớp "đóng ngược" dùng chung bỏ qua
      if (sc) { sc.style.transition = 'opacity 220ms ease'; sc.style.background = 'transparent'; }
      if (popup) { el.style.animation = 'none'; el.style.transition = 'opacity 220ms ease'; el.style.opacity = '0'; }
      else slide(drag.current, el.offsetHeight, 220, 'cubic-bezier(.4,0,1,1)');
      setTimeout(() => { closing.current = false; drag.current = 0; onClose(); }, 220);
    }, [onClose]);
    React.useEffect(() => {
      if (!open) return undefined;
      const key = (e) => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', key);
      return () => document.removeEventListener('keydown', key);
    }, [open, close]);
    const dragStart = (e) => {
      const el = dlgRef.current;
      if (!el || e.button > 0 || e.target.closest('button, a, input, textarea, select')) return;
      if (isPopup()) return; // popup không kéo
      const y0 = e.clientY, t0 = Date.now(), ft = footRef.current, gap = footGap(); let dy = 0;
      el.style.transition = 'none'; el.style.animation = 'none';
      el.getAnimations().concat(ft ? ft.getAnimations() : []).forEach((a) => a.cancel());
      const move = (ev) => { dy = drag.current = Math.max(0, ev.clientY - y0); el.style.transform = 'translateY(' + dy + 'px)'; if (ft) ft.style.transform = footAt(dy, gap); };
      const up = () => {
        window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
        if (dy > 80 || (dy > 24 && dy / Math.max(1, Date.now() - t0) > 0.5)) return close();
        dragEnd.current = Date.now(); drag.current = 0;
        // Bật về: sheet + footer cùng trượt về 0 rồi gỡ animation (không để transform thừa)
        slide(dy, 0, 200, 'cubic-bezier(.2,.8,.2,1)').then(() => el.getAnimations().concat(ft ? ft.getAnimations() : []).forEach((a) => a.cancel()), () => {});
      };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    };
    if (!open) return null;
    const acts = actions == null || actions === false || actions === '' ? null : actions;
    return h('div', { ref: scrimRef, className: 'dmx-bs-scrim', 'data-id': sheetId + '-scrim', 'data-dmx-sheet': '', onClick: close,
      style: { position: 'absolute', inset: 0, zIndex: 60, display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        background: scrim ? 'var(--color-background-overlay, rgba(0,0,0,.45))' : 'transparent', animation: 'dmx-bs-in 160ms ease' } },
      h('div', { ...rest, ref: dlgRef, role: 'dialog', 'aria-modal': 'true', 'aria-label': typeof title === 'string' ? title : undefined, className: 'dmx-bs-dlg',
        'data-id': sheetId + '-dialog', onClick: (e) => e.stopPropagation(),
        style: { width: '100%', maxHeight: '88%', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxSizing: 'border-box',
          borderTopLeftRadius: 'var(--zen-radius-3xl)', borderTopRightRadius: 'var(--zen-radius-3xl)', background: 'var(--color-background-surface-default, #fff)',
          boxShadow: 'var(--zen-shadow-tertiary)', animation: 'dmx-bs-up 200ms cubic-bezier(.2,.8,.2,1)', ...style } },
        // ── Header dính
        h('div', { ref: headRef, 'data-id': sheetId + '-header', onPointerDown: dragStart, style: { flex: 'none', padding: '8px 20px 12px', touchAction: 'none', cursor: handle ? 'grab' : 'auto' } },
          handle ? h('span', { 'aria-hidden': 'true', 'data-id': sheetId + '-handle', style: { display: 'block', width: 40, height: 4, margin: '0 auto 12px', borderRadius: 1000, background: 'var(--color-border-neutral-subtle-default, #D0D5DD)' } }) : null,
          h('div', { style: { display: 'flex', alignItems: 'flex-start', gap: 12 } },
            h('h2', { 'data-id': sheetId + '-title', style: { flex: 1, minWidth: 0, margin: 0, fontFamily: 'var(--zen-font-heading)', fontWeight: 600, fontSize: 18, lineHeight: '26px', letterSpacing: 0, color: 'var(--color-content-neutral-strongest, #333333)' } }, title || null),
            onClose ? h('button', { type: 'button', 'data-id': sheetId + '-close', 'aria-label': 'Đóng', onClick: close,
              style: { flex: 'none', width: 32, height: 32, margin: '-3px -6px 0 0', padding: 0, border: 0, borderRadius: 1000, background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--zen-fg, #333333)' } },
              h('svg', { viewBox: '0 0 20 20', width: 20, height: 20, 'aria-hidden': 'true' }, h('path', { d: 'M5 5l10 10M15 5L5 15', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', fill: 'none' }))) : null),
          description ? h('p', { 'data-id': sheetId + '-desc', style: { margin: '4px 0 0', fontFamily: 'var(--zen-font-sans)', fontSize: 14, lineHeight: '20px', letterSpacing: 0, color: 'var(--color-content-neutral-light, #667085)' } }, description) : null),
        // ── Body cuộn
        children ? h('div', { 'data-id': sheetId + '-body', 'data-sheet-scroll': '', style: { flex: '1 1 auto', minHeight: 0, overflowY: 'auto', overscrollBehavior: 'contain', padding: '4px 20px ' + (acts ? '12px' : '20px') } }, children) : null,
        // ── Footer cố định
        acts ? h('div', { ref: footRef, 'data-id': sheetId + '-footer', className: 'dmx-bs-foot', style: { position: 'relative', zIndex: 1, flex: 'none', display: 'flex', gap: 8, padding: '12px 20px calc(20px + env(safe-area-inset-bottom, 0px))', boxShadow: '0 -1px 0 var(--color-border-neutral-subtle-default, #EAECF0)', background: 'inherit' } }, acts) : null));
  }
  // Component con (DMXCheckout, DMXCart…) nạp lại _ds_bundle.js trong helmet riêng → bundle gán lại BottomSheet. Khoá thuộc tính: luôn trả bản ĐMX, bỏ qua lệnh gán của DS
  Object.defineProperty(NS, 'BottomSheet', { configurable: true, enumerable: true, get: () => BottomSheet, set: () => {} });
})(0);

/* QC 2026-11-05: mở popup (bất kỳ [aria-modal="true"] đang hiện) → khoá cuộn trang nền, chỉ cuộn được bên trong popup.
   Theo dõi DOM (gom theo khung hình) thay vì sửa từng popup — áp cho mọi popup / sheet của prototype. */
(function () {
  if (window.__dmxScrollLock) return;
  window.__dmxScrollLock = true;
  const css = document.createElement('style');
  // QC 2026-11-09 (#21): CHỈ khoá <html>. Khoá cả body (html/body cao 100%) → body thành khung cắt cao 1 màn hình, trang nhảy về đầu khi mở popup
  // QC 2026-12-11: máy có thanh cuộn cố định (chuột ngoài / "luôn hiện thanh cuộn") — overflow:hidden làm mất thanh cuộn → trang nền nới rộng ~15px,
  // cả trang dịch ngang mỗi lần mở / đóng popup (giật). scrollbar-gutter:stable giữ chỗ thanh cuộn khi khoá → bề rộng trang không đổi
  css.textContent = 'html.dmx-scroll-lock{overflow:hidden!important;scrollbar-gutter:stable}' +
    '[aria-modal="true"]{overscroll-behavior:contain}'; // CHỈ trên popup — gắn cho cả phần tử con thì con overflow:hidden chặn chuỗi cuộn (lăn chuột trên thẻ KM không cuộn popup)
  document.head.appendChild(css);
  let queued = false;
  const check = () => {
    queued = false;
    const open = [...document.querySelectorAll('[aria-modal="true"]')].some((el) => el.getClientRects().length > 0);
    document.documentElement.classList.toggle('dmx-scroll-lock', open);
  };
  const start = () => new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(check); } })
    .observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-modal', 'style', 'hidden', 'open'] });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();


/* QC 2026-11-09 — ĐÓNG NGƯỢC dùng chung cho MỌI bottom sheet (rule DS: mở = trượt từ đáy lên · đóng = đảo ngược, trượt xuống khỏi đáy + nền mờ dần).
   Sheet dựng tay đóng bằng cách gỡ khỏi DOM (setState) → không có hiệu ứng. Thay vì sửa từng nút X / bấm nền / kéo / Esc ở mỗi file:
   gắn `data-dmx-sheet` lên LỚP PHỦ của sheet (hoặc `data-dmx-sheet="scrim"` / `="panel"` khi nền và tấm sheet là 2 phần tử anh em).
   Khi phần tử đó bị gỡ, chèn lại 1 bản sao tĩnh đúng chỗ cũ rồi chạy hiệu ứng đóng 220ms và xoá bản sao.
   Bỏ qua khi sheet đã tự chạy hiệu ứng đóng (data-dmx-out, hoặc tấm sheet đã ở translateY(100%) / opacity 0). Popup giữa màn hình → mờ dần. */
(function () {
  if (window.__dmxSheetOut) return;
  window.__dmxSheetOut = true;
  const MS = 220, EASE = 'cubic-bezier(.4,0,1,1)';
  const scrollMem = new WeakMap(); // vị trí cuộn bên trong sheet (phần tử đã gỡ đọc scrollTop = 0) → ghi lại khi cuộn
  document.addEventListener('scroll', (e) => { const t = e.target; if (t && t.nodeType === 1 && t.closest && t.closest('[data-dmx-sheet]')) scrollMem.set(t, t.scrollTop); }, true);
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const panelOf = (el) => (el.getAttribute('data-dmx-sheet') === 'panel' ? el : el.querySelector('[role="dialog"], [data-dmx-sheet-panel]'));
  const done = (el) => { if (el.getAttribute('data-dmx-out')) return true; const p = panelOf(el) || el;
    return /100%/.test(p.style.transform || '') || p.style.opacity === '0' || el.style.opacity === '0'; };
  const copyScroll = (src, dst) => { const a = [src, ...src.querySelectorAll('*')], b = [dst, ...dst.querySelectorAll('*')];
    a.forEach((n, i) => { const y = scrollMem.get(n); if (y && b[i]) b[i].scrollTop = y; }); };
  const ghost = (el, parent, before) => {
    // QC 2026-11-18: template thô (<x-dc> / còn `{{ … }}`) bị runtime gỡ lúc khởi động KHÔNG phải sheet đóng → không dựng bản sao (trước đây nháy sheet `{{ sheetTitle }}` lúc load)
    if (el.closest('x-dc') || /\{\{/.test(el.getAttribute('onclick') || '')) return;
    if (done(el) || reduce() || !parent || !parent.isConnected) return;
    const g = el.cloneNode(true), kind = el.getAttribute('data-dmx-sheet');
    g.removeAttribute('data-id'); g.querySelectorAll('[data-id]').forEach((n) => n.removeAttribute('data-id')); // bản sao không trùng data-id
    g.querySelectorAll('[aria-modal]').forEach((n) => n.removeAttribute('aria-modal')); g.removeAttribute('aria-modal'); // không giữ khoá cuộn trang
    g.setAttribute('aria-hidden', 'true'); g.setAttribute('data-dmx-ghost', ''); g.style.pointerEvents = 'none'; g.style.animation = 'none';
    try { parent.insertBefore(g, before && before.parentNode === parent ? before : null); } catch (e) { return; }
    copyScroll(el, g);
    const end = () => g.remove();
    if (kind === 'scrim') { g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MS, easing: 'ease', fill: 'forwards' }).finished.then(end, end); return; }
    const p = panelOf(g) || g; p.style.animation = 'none';
    const from = p.style.transform && p.style.transform !== 'none' ? p.style.transform : 'translateY(0)';
    const box = kind === 'panel' ? null : g, pr = p.getBoundingClientRect();
    // tấm sheet đứng riêng (panel): là sheet đáy khi bám bottom:0 — không so với cửa sổ (khung Mobile 375 thấp hơn cửa sổ)
    const floor = box ? box.getBoundingClientRect().bottom : (getComputedStyle(p).bottom === '0px' ? pr.bottom : pr.bottom + 8);
    const bx = (box || g).getBoundingClientRect(), popup = pr.bottom < floor - 4;
    // Drawer bám mép phải, cao hết lớp phủ (popup bài viết / thông số PDP desktop) → đóng = trượt ngang ra phải
    const drawer = !popup && pr.top <= bx.top + 4 && pr.right >= bx.right - 4 && pr.left > bx.left + 4;
    if (box) box.animate([{ backgroundColor: getComputedStyle(box).backgroundColor }, { backgroundColor: 'rgba(0,0,0,0)' }], { duration: MS, easing: 'ease', fill: 'forwards' });
    const a = popup ? p.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MS, easing: 'ease', fill: 'forwards' })
      : drawer ? p.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + Math.ceil(pr.width + (bx.right - pr.right)) + 'px)' }], { duration: MS, easing: EASE, fill: 'forwards' })
      : p.animate([{ transform: from }, { transform: 'translateY(' + Math.ceil(pr.height + (floor - pr.bottom)) + 'px)' }], { duration: MS, easing: EASE, fill: 'forwards' });
    a.finished.then(end, end);
  };
  const start = () => new MutationObserver((recs) => {
    recs.forEach((r) => r.removedNodes.forEach((n) => {
      if (n.nodeType !== 1 || n.hasAttribute('data-dmx-ghost')) return;
      const list = n.hasAttribute('data-dmx-sheet') ? [n] : [...n.querySelectorAll('[data-dmx-sheet]')];
      list.forEach((el) => ghost(el, r.target, r.nextSibling));
    }));
  }).observe(document.body, { childList: true, subtree: true });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

/* QC 2026-11-10 — THANH NẮM KÉO ĐƯỢC cho mọi bottom sheet dựng tay (rule DS: thanh nắm 40×4 luôn kéo được).
   Gắn `data-dmx-grab` lên vùng chứa thanh nắm (cao ≥ 24px). Kéo xuống: tấm sheet ([role="dialog"] gần nhất) đi theo tay;
   thả > 80px hoặc vuốt nhanh → trượt hẳn xuống rồi bấm LỚP PHỦ ([data-dmx-sheet], onClick của lớp phủ đóng sheet) hoặc nút [data-dmx-close];
   chưa đủ → bật về. BottomSheet dùng chung (ở trên) và sheet Khuyến mãi PDP có cơ chế riêng, không gắn thuộc tính này. */
(function () {
  if (window.__dmxGrab) return; window.__dmxGrab = true;
  const css = document.createElement('style');
  css.textContent = '[data-dmx-grab]{cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}[data-dmx-grab]:active{cursor:grabbing}';
  (document.head || document.documentElement).appendChild(css);
  document.addEventListener('pointerdown', (e) => {
    const h = e.target.closest && e.target.closest('[data-dmx-grab]'); if (!h || e.button > 0) return;
    const panel = h.closest('[role="dialog"]'); if (!panel) return;
    e.preventDefault();
    const y0 = e.clientY, t0 = Date.now(); let dy = 0;
    panel.style.transition = 'none'; panel.style.animation = 'none';
    const move = (ev) => { dy = Math.max(0, ev.clientY - y0); panel.style.transform = 'translateY(' + dy + 'px)'; };
    const up = () => {
      window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up);
      if (dy > 80 || (dy > 24 && dy / Math.max(1, Date.now() - t0) > 0.5)) {
        panel.style.transition = 'transform 200ms cubic-bezier(.4,0,1,1)'; panel.style.transform = 'translateY(100%)';
        const ov = panel.closest('[data-dmx-sheet]');
        setTimeout(() => { const btn = panel.querySelector('[data-dmx-close]'); if (ov) ov.click(); else if (btn) btn.click(); }, 200);
        return;
      }
      panel.style.transition = 'transform 200ms cubic-bezier(.2,.8,.2,1)'; panel.style.transform = 'translateY(0)';
    };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  }, true);
})();
