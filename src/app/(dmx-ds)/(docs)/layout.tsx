import type { Metadata } from 'next';
import { DocsShell } from '@/components/dmx-ds/organisms/DocsShell/DocsShell';

// Template tiêu đề chỉ cho trang docs — /v2, /v4, /preview giữ tiêu đề riêng
export const metadata: Metadata = { title: { default: 'Design System ĐMX', template: '%s · Design System ĐMX' } };

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
