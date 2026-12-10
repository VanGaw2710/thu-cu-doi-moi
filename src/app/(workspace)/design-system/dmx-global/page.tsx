import { redirect } from 'next/navigation';
import { DOCS_PAGES } from '@/data/dmx-ds/docs/nav';

/** /design-system/dmx-global → trang đầu docs Design System ĐMX (bản sync ~/DMX-DS-new, Phase 4 2026-11-22) */
export default function DmxGlobalPage() {
  redirect(`/design-system/dmx-global${DOCS_PAGES[0].href}`);
}
