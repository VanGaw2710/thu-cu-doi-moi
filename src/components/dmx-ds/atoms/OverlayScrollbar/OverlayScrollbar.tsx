'use client';

import { useEffect } from 'react';

type Axis = 'x' | 'y';

/** Thumb ẩn sau khi ngừng cuộn bấy nhiêu ms (không tính lúc đang trỏ / kéo). */
const HIDE_MS = 800;
/** Chiều dài tối thiểu của thumb (px) — khối rất dài vẫn có chỗ để kéo. */
const MIN_LEN = 24;
/** Thumb cách mép khối (px) — khớp cỡ thumb 6px + lề 2px. */
const EDGE = 8;

const THUMB =
  'fixed z-50 rounded-full bg-(--scrollbar-thumb) opacity-0 transition-opacity duration-200 ease-zen touch-none cursor-default';
const SIZE: Record<Axis, string> = { x: 'h-1.5', y: 'w-1.5' };

/**
 * Scrollbar overlay cho MỌI khối cuộn trong trang (QC 2026-10-12): scrollbar gốc ẩn ở `globals.css` (không chiếm chỗ),
 * atom này vẽ 1 thumb nổi / trục, chỉ hiện khi khối đang cuộn, ẩn sau `HIDE_MS`. Trỏ vào thumb thì giữ, kéo thumb để cuộn.
 * Thanh cuộn của trang (`<html>`) KHÔNG đi qua đây — giữ thumb mảnh gốc. Khối cuộn trong popup `<dialog>` → thumb gắn vào dialog
 * để nằm trên top layer. Không render gì; mount 1 lần ở `layout.tsx`.
 */
export function OverlayScrollbar() {
  useEffect(() => {
    const last = new WeakMap<Element, { l: number; t: number }>();
    const make = (axis: Axis) => {
      const el = document.createElement('div');
      el.className = `${THUMB} ${SIZE[axis]}`;
      el.dataset.id = `overlay-scrollbar-${axis}`;
      el.setAttribute('aria-hidden', 'true');
      return { axis, el, target: null as Element | null, timer: 0, hover: false, drag: null as null | { p: number; s: number } };
    };
    const thumbs = { x: make('x'), y: make('y') };
    type Thumb = (typeof thumbs)[Axis];

    const metrics = (th: Thumb) => {
      const t = th.target!;
      const x = th.axis === 'x';
      const view = x ? t.clientWidth : t.clientHeight;
      const full = x ? t.scrollWidth : t.scrollHeight;
      const len = Math.max(MIN_LEN, (view * view) / full);
      return { x, view, range: full - view, len, track: view - len };
    };

    const place = (th: Thumb) => {
      const t = th.target!;
      const { x, range, len, track } = metrics(th);
      const r = t.getBoundingClientRect();
      // Khối nằm trong cha có `transform: scale` (khung Xem thử docs) → client* / scroll* là số CHƯA thu, rect là số ĐÃ thu: quy đổi theo tỉ lệ
      // để thumb nằm đúng mép khối (QC UI 2026-11-17 #11 — trước: thumb bay ra ngoài popup demo)
      const he = t as HTMLElement;
      const sx = he.offsetWidth ? r.width / he.offsetWidth : 1;
      const sy = he.offsetHeight ? r.height / he.offsetHeight : 1;
      const pos = range > 0 ? ((x ? t.scrollLeft : t.scrollTop) / range) * track : 0;
      const s = th.el.style;
      if (x) {
        s.left = `${r.left + (t.clientLeft + pos) * sx}px`;
        s.top = `${r.top + (t.clientTop + t.clientHeight) * sy - EDGE}px`;
        s.width = `${len * sx}px`;
      } else {
        s.left = `${r.left + (t.clientLeft + t.clientWidth) * sx - EDGE}px`;
        s.top = `${r.top + (t.clientTop + pos) * sy}px`;
        s.height = `${len * sy}px`;
      }
    };

    const hide = (th: Thumb, now = false) => {
      clearTimeout(th.timer);
      if (th.hover || th.drag) return;
      if (now) th.el.style.opacity = '0';
      else th.timer = window.setTimeout(() => (th.el.style.opacity = '0'), HIDE_MS);
    };

    const show = (th: Thumb, t: Element) => {
      th.target = t;
      // Popup `<dialog>` nằm trên top layer → thumb phải là con của dialog mới không bị che
      const host = t.closest('dialog[open]') ?? document.body;
      if (th.el.parentElement !== host) host.appendChild(th.el);
      place(th);
      th.el.style.opacity = '1';
      hide(th);
    };

    const onScroll = (e: Event) => {
      const t = e.target;
      // Trang cuộn → thumb fixed lệch khỏi khối của nó → ẩn ngay
      if (!(t instanceof Element) || t === document.documentElement) {
        hide(thumbs.x, true);
        hide(thumbs.y, true);
        return;
      }
      // `no-scrollbar` = cố ý ẩn hẳn (hàng tab, dải chip…) → không vẽ thumb
      if (t.classList.contains('no-scrollbar')) return;
      const prev = last.get(t) ?? { l: 0, t: 0 };
      last.set(t, { l: t.scrollLeft, t: t.scrollTop });
      if (t.scrollLeft !== prev.l) show(thumbs.x, t);
      if (t.scrollTop !== prev.t) show(thumbs.y, t);
    };
    const onResize = () => (hide(thumbs.x, true), hide(thumbs.y, true));

    const bind = (th: Thumb) => {
      const el = th.el;
      el.addEventListener('pointerenter', () => ((th.hover = true), clearTimeout(th.timer)));
      el.addEventListener('pointerleave', () => ((th.hover = false), hide(th)));
      el.addEventListener('pointerdown', (e) => {
        if (!th.target) return;
        e.preventDefault();
        el.setPointerCapture(e.pointerId);
        th.drag = { p: th.axis === 'x' ? e.clientX : e.clientY, s: th.axis === 'x' ? th.target.scrollLeft : th.target.scrollTop };
      });
      el.addEventListener('pointermove', (e) => {
        if (!th.drag || !th.target) return;
        const { x, range, track } = metrics(th);
        const next = th.drag.s + ((x ? e.clientX : e.clientY) - th.drag.p) * (track > 0 ? range / track : 0);
        if (x) th.target.scrollLeft = next;
        else th.target.scrollTop = next;
      });
      const end = () => ((th.drag = null), hide(th));
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);
    };
    bind(thumbs.x);
    bind(thumbs.y);

    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('scroll', onScroll, { capture: true });
      window.removeEventListener('resize', onResize);
      for (const th of [thumbs.x, thumbs.y]) {
        clearTimeout(th.timer);
        th.el.remove();
      }
    };
  }, []);

  return null;
}
