---
paths:
  - "project/**"
  - "src/lib/store/**"
  - "src/app/**"
  - "scripts/**"
template: workspace@0.7
---

# Luật nội dung & prototype — nạp khi Claude đọc / sửa file khớp `paths`

> Tách từ `CLAUDE.md` 2026-11-21. Phần CHUNG của template: `workspace-setup` chép nguyên file này sang repo dự án —
> sửa ở repo dự án thì back-port về `~/Workspace setup`. Port, lệnh, luật cứng: `CLAUDE.md` của repo.

## Data rule — BẮT BUỘC (file-based)
- Nội dung dự án nằm ở `project/` (1 dự án) — **file là nguồn sự thật**, UI chỉ đọc/ghi qua `src/lib/store/` (KHÔNG `fs` rải rác trong component)
- Đọc file ở **Server Component / route handler**. Client component KHÔNG import `fs`, KHÔNG import thẳng `*.json` / `*.md`
- Schema frontmatter mỗi loại file mô tả trong `knowledge/PLAN-workspace.md` §4 — đổi schema phải cập nhật tài liệu đó cùng lúc
- Ghi file từ UI (thêm ghi chú, đổi trạng thái timeline) **chỉ ở `next dev`** — production (nếu deploy) là read-only
- Mọi đường ghi (UI `/api/*` · MCP · CLI) đi qua `src/lib/store/mutations.ts` → `write.ts` (ghi → đọc lại kiểm → lỗi trả file cũ). Thêm thao tác mới = thêm hàm ở đó + tool ở `scripts/ws-tools.ts`
- File trong `src/lib/store/` import nhau bằng đường dẫn tương đối **có đuôi `.ts`**, KHÔNG alias `@/` — Node chạy thẳng cho MCP / CLI
- Data mẫu ghi rõ **DỰNG** (mock) hay **THẬT** + ngày

## Prototype rule
- Prototype của dự án nằm **trong source của chính repo dự án** — `flows/{flow}/flow.md` khai **đường dẫn trong repo**.
  KHÔNG trỏ sang thư mục repo khác trên máy (lên live sẽ trống). Repo template này chỉ chứa prototype mẫu **DỰNG**
- Phục vụ qua route `/proto/…` của chính app (mẫu: `DMX-AI-UI/src/app/proto/[...path]/route.ts` — đọc file trong repo, lên Vercel nhờ
  `outputFileTracingIncludes`) → **cùng origin ở cả local lẫn live** → Comment / Dev selection chạy được cả 2 nơi
- URL ngoài (site khác) chỉ xem được, KHÔNG inspect được — UI phải báo rõ
- Iframe prototype **chỉ nạp khi đang mở** (lazy) — 1 iframe / trang màn. Tổng quan cả luồng = **ảnh chụp** (`scripts/flow-shots.ts`), KHÔNG iframe
  (Flow viewer v2, 2026-11-23 — đã bỏ canvas nhiều iframe `view: canvas` / `kind: overview`)
- Ảnh Tổng quan commit vào git (`project/flows/{flow}/shots/`). Sửa prototype của 1 màn trong flow → chạy lại script (chỉ chụp cặp có file nguồn đổi);
  chưa chạy thì Tổng quan gắn nhãn "Ảnh cũ" + `ws_check` cảnh báo. Data nạp lúc chạy (fetch json) không nằm trong băm → đổi data thì `--force`
- `path` trong `flow.md` cho phép `?query` + `#hash` (`demo.html?mode=a#/pdp/1`) — chỉ phần file được mã hoá / kiểm tồn tại
- **Comp DS (`data-ds`, Flow viewer v3 2026-11-29):** phần tử là component của design system gắn `data-ds="<Tên component DS>"` (vd `Button`, `Card`, `TopAppBar` —
  đúng tên component trong tab Design System). Phần tử có ý nghĩa gắn `data-id` như luật UI. Inspect đếm: **comp DS** = có `data-ds` · **ngoài DS** = có `data-id`,
  không `data-ds` và không nằm trong 1 comp DS (phần dựng riêng / hardcode cần soát). Prototype mẫu: 6 màn trong `project/demos/` (DỰNG)
- Repo có app riêng ngoài workspace (vd SEO-Filter, 2026-11-26): `path` = **route của chính app** (`/`, `/?filter=open`) → nạp thẳng, cùng origin (Comment chạy được).
  Không có file để kiểm / băm → `ws_check` bỏ qua, ảnh Tổng quan không tự biết app đổi → chụp lại `--force`. Lớp nổi `position: fixed` (sheet, popover) phải khai `focus` kẻo bị ẩn khi chụp

## Asset rule (kho ảnh — PROPOSAL §4.3)
- Ảnh của prototype / demo nằm trong **`project/assets/files/`** — `<hash>-<cỡ>.webp` (480 / 960 / 1440 + 1 bản đúng cỡ gốc, tối đa 2880, KHÔNG phóng to) · SVG giữ vector `<hash>.svg`
- Thêm ảnh: `node scripts/assets-add.mjs <file|thư mục> [--base <thư mục>]` → in link → dán thẳng vào code. KHÔNG chép ảnh vào `public/` hay thư mục demo.
  `--base` ghi đường dẫn cũ vào `from` của `manifest.json` → link cũ `/assets/<from>` 308 sang link kho
- Phục vụ qua route `/assets/[...path]` (đọc qua `src/lib/store/assets.ts`, chỉ đọc) — cache 1 năm `immutable` vì tên = hash. Link trong repo KHÔNG ghi domain
- Repo có cổng mật khẩu → mở `/assets` khỏi cổng (ảnh nhúng ở Figma / tài liệu). Lên live nhờ `outputFileTracingIncludes` (`next.config.ts`)
- `sharp` (đổi WebP) đi kèm `next` — script chỉ chạy ở máy, không chạy trên server
