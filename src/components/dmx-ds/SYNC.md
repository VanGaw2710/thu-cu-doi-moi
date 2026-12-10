# Design System ĐMX (DMX-DS-new) — bản sync (KHÔNG SỬA TAY)

Sinh bởi `node scripts/sync-dmx-ds.mjs` — sửa ở `~/DMX-DS-new` rồi chạy lại. Tab Design System › **DMX-Global**.

| | |
|---|---|
| Ngày sync | 2026-12-10 |
| Commit nguồn | `f56c11f2265d234b45bb8ec1434014d9c39afa97` (2026-12-01T19:02:14+07:00) |
| Thay đổi chưa commit ở nguồn | không |
| Component | 177 (atoms · molecules · organisms, trừ Timeline*) |
| Kèm | `src/data/dmx-ds/{coreflow,docs}` · `src/app/(dmx-ds)/` (layout · globals.css · (docs) · preview) · `public/coreflow` · `public/brands/{icons,promo-icons}` |
| Không chép | /raw · /llms.txt · /timeline · /login · middleware · auth |

Import đã viết lại: `@/components/{atoms,molecules,organisms}/` → `@/components/dmx-ds/…` · `@/data/{coreflow,docs}` → `@/data/dmx-ds/…` · `join(process.cwd(), …)` → `dsPath(…)`
