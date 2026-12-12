import { redirect } from 'next/navigation';
import { HANDOFF_LIB, STRUCTURE_SLUG } from '@/lib/store/handoff';

/** /design-system/tcdm-handoff → trang Danh mục (thư viện TCDM Hand-off, 2026-12-12 — xem src/lib/store/handoff.ts) */
export default function HandoffLibraryPage() {
  redirect(`/design-system/${HANDOFF_LIB}/${STRUCTURE_SLUG}`);
}
