# Design System ĐMX (DMX-DS-new) — bản sync (KHÔNG SỬA TAY)

Sinh bởi `node scripts/sync-dmx-ds.mjs` — sửa ở `~/DMX-DS-new` rồi chạy lại. Tab Design System › **DMX-Global**.

| | |
|---|---|
| Ngày sync | 2026-12-11 |
| Commit nguồn | `c7c40fd3c85b2276779c8d1d3ad16d609057bec2` (2026-12-11T09:05:23+07:00) |
| Thay đổi chưa commit ở nguồn | không |
| Component | 177 (atoms · molecules · organisms, trừ Timeline*) |
| Kèm | `src/data/dmx-ds/{coreflow,docs}` · `src/app/(dmx-ds)/` (layout · globals.css · (docs) · preview) · `public/coreflow` · `public/brands/{icons,promo-icons}` |
| Không chép | /raw · /llms.txt · /timeline · /login · middleware · auth |

Import đã viết lại: `@/components/{atoms,molecules,organisms}/` → `@/components/dmx-ds/…` · `@/data/{coreflow,docs}` → `@/data/dmx-ds/…` · `join(process.cwd(), …)` → `dsPath(…)`
