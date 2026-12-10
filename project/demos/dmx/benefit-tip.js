/* Tooltip quyền lợi khách hàng (QC 2026-11-03) — hover 1 mục [data-tip] trong dải Quyền lợi trang chủ → hiện mô tả chính sách.
   Lớp phủ gắn vào <body> (position:fixed) vì dải marquee nằm trong khung overflow-x:auto — tooltip đặt bên trong sẽ bị cắt. Màn cảm ứng không có hover → không hiện */
(function () {
  if (window.__dmxBenefitTip) return; window.__dmxBenefitTip = true;
  const tip = document.createElement('div');
  tip.setAttribute('data-id', 'home-benefits-tooltip'); tip.setAttribute('role', 'tooltip');
  tip.style.cssText = 'position:fixed;z-index:9000;display:none;max-width:280px;padding:8px 12px;border-radius:8px;background:#333333;color:#FFFFFF;font:400 12px/16px Inter,sans-serif;white-space:normal;pointer-events:none;box-shadow:0 8px 16px -4px rgba(16,24,40,.2)';
  let cur = null, held = null;
  // QC 2026-11-05 (PDP cam kết "chưa mở lên được"): bấm / chạm 1 mục cũng mở mô tả (màn cảm ứng không có hover) — dải marquee dừng tới khi đóng
  const hold = (li) => { const m = li && li.closest('.dmx-marquee'); if (held && held !== m) held.style.animationPlayState = ''; held = m; if (m) m.style.animationPlayState = 'paused'; };
  const hide = () => { cur = null; tip.style.display = 'none'; if (held) { held.style.animationPlayState = ''; held = null; } };
  const show = (li) => {
    if (!tip.isConnected) document.body.appendChild(tip);
    cur = li; tip.textContent = li.getAttribute('data-tip'); tip.style.display = 'block';
    const r = li.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, vw = window.innerWidth;
    const left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), vw - w - 8);
    const top = r.top - h - 8 >= 8 ? r.top - h - 8 : r.bottom + 8; // ưu tiên phía trên, hết chỗ thì xuống dưới
    tip.style.left = left + 'px'; tip.style.top = top + 'px';
  };
  document.addEventListener('mouseover', (e) => {
    const li = e.target.closest && e.target.closest('[data-tip]');
    if (li && li.getAttribute('data-tip')) { if (li !== cur) show(li); } else if (cur) hide();
  });
  document.addEventListener('click', (e) => {
    const li = e.target.closest && e.target.closest('[data-tip]');
    if (li && e.target.closest('[data-id="pdp-policy-toggle"],[data-id="listing-policy-toggle"],[data-policy-toggle]')) { if (cur) hide(); return; } // PDP: bấm dải cam kết mở popup liệt kê đủ (QC 2026-11-05) — không bật thêm tooltip · QC 2026-11-10: + dải Quyền lợi trang chủ (data-policy-toggle)
    if (li && li.getAttribute('data-tip')) { show(li); hold(li); } else if (cur) hide();
  }, true); // Họp SEO 2026-11-10: capture — sheet bộ lọc mobile chặn nổi bọt (stopPropagation), chạm icon "i" vẫn phải hiện mô tả
  // Họp SEO 2026-11-10: chỉ ẩn khi vùng cuộn CHỨA mục đang hiện mô tả — banner tự trượt (cuộn ngang ở chỗ khác) không được tắt tooltip
  window.addEventListener('scroll', (e) => { if (!cur) return; const t = e.target; if (t === document || t === window || (t && t.contains && t.contains(cur))) hide(); }, { capture: true, passive: true });
})();
