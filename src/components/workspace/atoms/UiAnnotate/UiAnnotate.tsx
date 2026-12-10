'use client';

/**
 * DỰNG (2026-11-24, back-port từ DMX-AI-UI) — UI Annotate trên chính trang workspace (/overview · /flow · /design-system). Không render gì.
 * Nạp engine ZEN bản sync `public/ui-annotate/` (KHÔNG sửa) vào document trang: nhấn A + click element → ghi chú →
 * Alt+Shift+A mở danh sách → Copy .md. Alt+Shift+H ẩn / hiện overlay. Kho: localStorage `uia::*` (chung với mode Comment).
 * Engine tự theo dõi đổi path khi điều hướng client-side → ghim đúng trang. Nạp 1 lần cho cả root layout.
 * Mode Comment của Flow viewer vẫn bơm engine riêng vào iframe prototype (src/lib/ui-annotate.ts) — 2 bản khác window, không đụng nhau.
 * Cả 3 nơi (trang này · mode Comment · bản nhúng `/annotate/ui-annotate.js` trong `/proto/*.html`) chung 1 kho `uia::` (2026-11-25).
 * Tắt bằng `NEXT_PUBLIC_UI_ANNOTATE=0` (cùng cờ với trang docs DS).
 */
import { useEffect } from 'react';

const SCRIPTS = ['store.js', 'react-probe.js', 'shared.js', 'content.js'].map((name) => `/ui-annotate/${name}`);
// Hộp thư QC (skill /qc, 2026-11-25) — chỉ next dev: đồng bộ ghi chú về /api/qc-inbox (file viết tay, ngoài bản sync ZEN)
if (process.env.NODE_ENV === 'development') SCRIPTS.push('/annotate/qc-inbox.js');
const ENABLED = process.env.NEXT_PUBLIC_UI_ANNOTATE !== '0';

export function UiAnnotate() {
  useEffect(() => {
    // Trang workspace mở trong iframe (preview comp DS `/ds-preview/…`) → đứng ngoài như bản nhúng /annotate/ui-annotate.js — trang cha đã có engine
    if (!ENABLED || window.top !== window) return;
    let cancelled = false;
    (async () => {
      // Tuần tự: content.js cần window.AN (shared.js), shared.js cần window.UIAStore (store.js)
      for (const name of SCRIPTS) {
        if (cancelled || document.querySelector(`script[data-ui-annotate="${name}"]`)) continue;
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement('script');
          s.src = name;
          s.dataset.uiAnnotate = name;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error(`ui-annotate: không tải được ${name}`));
          document.body.appendChild(s);
        });
      }
    })().catch((err) => console.warn(err));
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
