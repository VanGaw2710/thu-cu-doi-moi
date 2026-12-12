/**
 * Trang đích thật khi mở 1 thư viện Design System — rail trỏ thẳng tới đây (2026-11-24, user báo tab Design System lag 3,6s).
 * Bỏ bước redirect của trang gốc thư viện: mỗi redirect = thêm 1 lượt hỏi server, và ở dev Next đi tiếp bằng router.replace trong
 * effect → StrictMode chạy 2 lần → trang đích bị gọi 2 lần chồng nhau (đo: redirect 0,3s rồi trang đích 1,7s + 2,1s).
 * Trang gốc /design-system/{lib} vẫn redirect như cũ cho link gõ tay — đổi trang đầu ở 1 bên thì đổi cả bên kia (`[lib]/page.tsx`).
 * Repo dự án có thư viện route riêng (`"route": true`) muốn rail đi thẳng trang đầu của nó → thêm case theo `lib.id` ở đầu hàm.
 */
import { nav } from '@/components/zen/docs/data/nav.generated';
import { DOCS_PAGES } from '@/data/dmx-ds/docs/nav';
import { IOS_ENTRIES, IOS_LIB } from '@/lib/ios-ds';
import { HANDOFF_LIB, STRUCTURE_SLUG } from '@/lib/store/handoff';
import type { Library } from '@/lib/store/libraries';

export async function libraryEntryHref(lib: Library): Promise<string> {
  if (lib.id === 'dmx-global') return `/design-system/dmx-global${DOCS_PAGES[0].href}`; // dmx-global/page.tsx
  if (lib.id === IOS_LIB) return `/design-system/${IOS_LIB}/${IOS_ENTRIES[0].slug}`; // ios/page.tsx — QC 2026-11-29: đổi thư viện không qua redirect
  if (lib.id === HANDOFF_LIB) return `/design-system/${HANDOFF_LIB}/${STRUCTURE_SLUG}`; // tcdm-handoff/page.tsx — 2026-12-12
  if (lib.route) return `/design-system/${lib.id}`; // thư viện có route riêng → trang gốc của nó tự redirect
  if (!lib.placeholder && nav[0]) return `/design-system/${lib.id}/${nav[0].slug}`; // [lib]/page.tsx
  return `/design-system/${lib.id}`;
}

/** Trang đích của mọi thư viện — dropdown LibrarySwitch đi thẳng tới đây (QC 2026-11-29: đổi thư viện bị giật — trước qua redirect trang gốc) */
export async function libraryEntryHrefs(libs: Library[]): Promise<Record<string, string>> {
  return Object.fromEntries(await Promise.all(libs.map(async (l) => [l.id, await libraryEntryHref(l)] as const)));
}
