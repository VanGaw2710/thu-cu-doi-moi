import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';

const inter = Inter({ subsets: ['latin', 'latin-ext', 'vietnamese'], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = { title: 'Đăng nhập · Thu cũ đổi mới', robots: { index: false, follow: false } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

/**
 * Root layout riêng cho trang mật khẩu chung (2026-12-11) — KHÔNG kéo rail / store của workspace
 * (layout workspace đọc flows + libraries mỗi lần → trang đăng nhập phải nhẹ). Mode token như workspace.
 */
export default function LoginRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable} data-theme="light" data-emphasis="neutral" data-radius="rounded" data-density="compact" data-type="base-14">
      <body>{children}</body>
    </html>
  );
}
