'use client';

import { useEffect } from 'react';

/**
 * UI Annotate v2.7 — công cụ ghi chú UI cho PM, nhúng sẵn trong source (chép từ ZEN-KAIZ-DS `src/components/docs/UiAnnotate.tsx`, 2026-11-01).
 * Nhấn A (hoặc giữ Alt) + click element → lái ↑↓←→ → ghi chú → panel Alt+Shift+A → Copy .md cho Claude Code sửa.
 *
 * Engine giữ nguyên bản vanilla JS trong `public/ui-annotate/` (Shadow DOM riêng, CSS docs không đụng được — cùng source với Chrome extension v2.7):
 * store.js (localStorage `uia::*` thay chrome.storage) → react-probe.js (tên React component) → shared.js (kho + Markdown) → content.js (overlay).
 *
 * Bật cả dev lẫn production (user 2026-11-01: công cụ cho team PM ghi chú trên dmx-ds-new.vercel.app, không phải chỉ QC — khác ZEN-KAIZ-DS chỉ bật ở dev).
 * Tắt bằng biến môi trường `NEXT_PUBLIC_UI_ANNOTATE=0`. Ghi chú lưu localStorage của từng trình duyệt — mỗi người tự Copy .md của mình.
 */
const SCRIPTS = ['store.js', 'react-probe.js', 'shared.js', 'content.js'];

const flag = process.env.NEXT_PUBLIC_UI_ANNOTATE;
const ENABLED = flag !== '0';

export function UiAnnotate() {
  useEffect(() => {
    if (!ENABLED) return;
    let cancelled = false;
    (async () => {
      // Nạp tuần tự: content.js cần window.AN (shared.js), shared.js cần window.UIAStore (store.js)
      for (const name of SCRIPTS) {
        if (cancelled || document.querySelector(`script[data-ui-annotate="${name}"]`)) continue;
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement('script');
          s.src = `/ui-annotate/${name}`;
          s.dataset.uiAnnotate = name;
          s.onload = () => resolve();
          s.onerror = () => reject(new Error(`ui-annotate: không tải được ${name}`));
          document.body.appendChild(s);
        });
      }
    })().catch((e) => console.warn(e));
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
