import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { prefsInitScript } from '@/lib/workspace-prefs';
import { ScrollbarReveal } from '@/components/workspace/atoms/ScrollbarReveal/ScrollbarReveal';
import { UiAnnotate } from '@/components/workspace/atoms/UiAnnotate/UiAnnotate';
import './globals.css';

const inter = Inter({ subsets: ['latin', 'latin-ext', 'vietnamese'], variable: '--font-inter', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin', 'latin-ext', 'vietnamese'], variable: '--font-jetbrains', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Workspace', template: '%s · Workspace' },
  description: 'Workspace dự án — context, timeline, flow prototype, design system, hand-off.',
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

/* 5 mode token ZEN — mặc định workspace: light · neutral · rounded · compact · base-14 (ui.md). Chỉ theme đổi được */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${mono.variable}`}
      data-theme="light"
      data-emphasis="neutral"
      data-radius="rounded"
      data-density="compact"
      data-type="base-14"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsInitScript }} />
      </head>
      <body>
        {children}
        <ScrollbarReveal />
        {/* Ghi chú UI (A + click · Alt+Shift+A danh sách) trên chính trang workspace — mode Comment trong iframe là công cụ riêng */}
        <UiAnnotate />
      </body>
    </html>
  );
}
