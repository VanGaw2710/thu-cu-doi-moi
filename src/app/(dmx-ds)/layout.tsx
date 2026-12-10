// FILE SINH bởi scripts/sync-dmx-ds.mjs từ ~/DMX-DS-new/src/app/layout.tsx — KHÔNG SỬA TAY (root layout thứ 3: docs Design System ĐMX)
import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { OverlayScrollbar } from '@/components/dmx-ds/atoms/OverlayScrollbar/OverlayScrollbar';
import { UiAnnotate } from '@/components/dmx-ds/molecules/UiAnnotate/UiAnnotate';
import './globals.css';

export const metadata: Metadata = {
  title: 'Design System ĐMX',
  description: 'Tài liệu Design System Điện máy XANH — token, nền tảng, component',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

// Font Design System ĐMX (PO chốt 2026-10-07) — giống DMX-AI-UI: latin-ext BẮT BUỘC cho Đ/ơ/ư, class gắn ở <html>
const inter = Inter({ subsets: ['latin', 'latin-ext', 'vietnamese'], variable: '--font-inter', display: 'swap' });

const THEME_SCRIPT = `try{if(!location.pathname.startsWith('/preview')){var t=localStorage.getItem('ds-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.dataset.theme=t}}catch(e){}`;

// Thêm bởi sync-dmx-ds.mjs — chế độ nhúng trong tab Design System (workspace)
const EMBED_SCRIPT = "try{if(new URLSearchParams(location.search).has('embed')||sessionStorage.getItem('ds-embed')){sessionStorage.setItem('ds-embed','1');var d=document.documentElement;d.dataset.dsEmbed='';window.__uiAnnotateLoaded=true;try{var pt=parent.document.documentElement.dataset.theme;if(pt&&!location.pathname.startsWith('/preview'))d.dataset.theme=pt}catch(e){}var last='';var post=function(){if(location.pathname!==last){last=location.pathname;parent.postMessage({type:'dmx-ds:path',path:location.pathname+location.hash},location.origin)}};setInterval(post,300);addEventListener('hashchange',post)}}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: script dưới gắn data-theme lên <html> trước khi hydrate (giao diện tối của docs)
    <html lang="vi" className={inter.variable} suppressHydrationWarning>
      <head>
        {/* Giao diện tối docs: chọn trước khi vẽ để không nháy. /preview (iframe) luôn sáng — DS chỉ có light */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT + EMBED_SCRIPT }} />
      </head>
      <body>
        {children}
        <OverlayScrollbar />
        {/* Công cụ ghi chú UI cho PM (A + click → Copy .md) — chạy cả production, xem molecules/UiAnnotate */}
        <UiAnnotate />
      </body>
    </html>
  );
}
