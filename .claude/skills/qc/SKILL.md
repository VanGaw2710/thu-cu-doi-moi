---
name: qc
description: Xử lý 1 lô ghi chú QC từ UI Annotate + đề xuất sửa tài liệu từ drawer tài liệu — đọc hộp thư (node scripts/qc.ts), mục chưa làm thì sửa / áp (qc.ts apply + ghi changelog), mục làm rồi thì xoá khỏi danh sách, verify đúng khổ ghi chú bằng scripts/qc-verify.ts, commit "QC yyyy-mm-dd (đợt n)". Dùng khi user gõ /qc, nói "qc", "làm QC", "xử lý ghi chú", hoặc dán bảng "# QC UI —".
---

# /qc — 1 lô ghi chú QC (2026-11-25, back-port từ DMX-AI-UI)

> **Lô = mọi ghi chú đang có trong danh sách Annotate lúc gõ /qc**. Chưa làm → làm · làm rồi → xoá khỏi danh sách.
> Chạy trong phiên chính (không subagent). Commit sau mỗi lô, KHÔNG push — push là việc của `/ship-main`.
> Hộp thư: trình duyệt (UI Annotate, chỉ `next dev`) gửi kho `uia::notes::*` qua `public/annotate/qc-inbox.js` → `/api/qc-inbox` →
> `<checkout main>/.qc/inbox.json` (gitignore, dùng chung mọi worktree) — logic `src/lib/qc-inbox.ts`.

## 1. Lấy lô
- `node scripts/qc.ts` → bảng y hệt nút "Copy .md" + dòng `id theo mục: 1=… · 2=…` · có đề xuất sửa tài liệu thì in thêm `# Đề xuất sửa tài liệu`
  (mỗi mục `T<n>` kèm diff + `id theo mục: T1=…`) — đề xuất cũng là mục của lô, xử lý theo §6
- User dán bảng `# QC UI —` (bản deploy, extension Chrome — không qua hộp thư) → dùng bảng đó; không có id → cuối lô nhắc user tự xoá trong panel (Alt+Shift+A)
- Hộp thư trống mà user nói đã ghi chú → lệnh in lần đồng bộ cuối: dev (port trong `CLAUDE.md`) phải chạy bản có `/api/qc-inbox`, trang ghi chú mở ở localhost

## 2. Lọc từng mục — đọc hết lô trước khi sửa
- **Làm rồi** — code hiện tại đã đúng như ghi chú (lô trước đã sửa, user chưa xoá) → không sửa, đưa vào danh sách xoá
- **Chưa làm** → sửa
- **Cần user quyết** — ≥ 2 cách hiểu, trái comment `QC yyyy-mm-dd` / quyết định đã khoá, cần asset thật chưa có → KHÔNG sửa, KHÔNG xoá, hỏi đúng điểm đó cuối lô
- `render` trong bảng là giá trị ĐANG SAI, không phải giá trị cần đạt · `box` ghi khổ màn lúc ghi chú → sửa đúng breakpoint đó

## 3. Sửa
- Theo `CLAUDE.md` + `.claude/rules/` (`ui.md` · `content.md`): comment `QC yyyy-mm-dd` tại chỗ sửa · giữ 100% `data-id` (grep trước / sau) ·
  tiền `2.600.000đ` · icon SVG · KHÔNG regress comment QC cũ
- Gom theo file — mỗi file đọc 1 lần cho cả lô

## 4. Verify — 1 lệnh / trang
- `node scripts/qc-verify.ts "<url trong bảng>" --id <data-id> … [--sel <css>] [--click <css mở popup>] [--bp <khổ cột box>]`
  → in khổ thật, hộp + style chính, lỗi console, đường dẫn ảnh → mở ảnh bằng Read, đối chiếu số đo với ghi chú (cao 80px, icon 16px…).
  Khổ chuẩn: trang workspace 1440 + 1280 (`.claude/rules/ui.md`) · prototype theo `breakpoints` của flow
- Browser pane (preview `dev`, `resize_window` đúng khổ) là phương án 2 — khi cần thao tác dài (kéo sheet, cuộn nhiều bước) hoặc soi mobile thật
- Dev phải chạy chính checkout đang sửa (`lsof -iTCP:<port> -sTCP:LISTEN` → cwd). Không phải → báo user, KHÔNG đổi port

## 5. Chốt lô
1. Commit `<Vùng> QC yyyy-mm-dd (đợt n): <điểm chính · …>` — n = số commit "QC <hôm nay>" đã có + 1
2. `node scripts/qc.ts done <id mục đã sửa + mục làm rồi>` → trình duyệt tự xoá khi user quay lại tab
3. Báo ngắn: đã sửa N · có sẵn M (đã xoá) · K mục cần quyết + câu hỏi. Đã sửa màn có trong flow → hỏi có chụp lại ảnh Tổng quan
   (`node scripts/flow-shots.ts <flow>`) không. Push thì user gõ `/ship-main`

## 6. Đề xuất sửa tài liệu (QC 2026-12-03)
> Drawer tài liệu (Tổng quan · Flow, chỉ `next dev`) có nút `</>` → chế độ Markdown. **"Lưu đề xuất" KHÔNG ghi file**: mỗi lần lưu là 1 đề xuất
> (localStorage `uia-doc::proposals` → cùng hộp thư, `src/lib/doc-proposals.ts`). "Lưu thẳng vào file" = user tự sửa vặt, không qua đây, không changelog.
- **Áp**: `node scripts/qc.ts apply <id>` — trộn 3 bản (file hiện tại · bản gốc lúc user mở · bản user lưu) bằng `git merge-file`, giữ nguyên frontmatter.
  Từng id, theo thứ tự in. Xung đột (exit 2) → file có dấu `<<<<<<<`: gỡ nếu rõ, không rõ thì hỏi — KHÔNG commit khi còn dấu
- Áp **đúng chữ user gõ**. Chỗ khác bị ảnh hưởng (mã yêu cầu, tham chiếu §, số liệu lặp ở mục khác / tài liệu khác) → liệt kê rồi hỏi, không tự sửa lan
- Dòng `<!-- AI: yêu cầu -->` = user nhờ viết → viết nội dung ngay chỗ đó rồi xoá dòng chú thích. Chỉ dùng nội dung có nguồn
  (quy tắc nội dung của dự án trong `CLAUDE.md` — vd không bịa số liệu) — thiếu nguồn thì để nguyên dòng, đưa vào "Cần user quyết"
- **Changelog** — mỗi đề xuất đã áp:
  - Luôn thêm 1 dòng vào bảng `## Lịch sử thay đổi` ở **cuối** tài liệu (chưa có thì tạo) — `| Ngày | Thay đổi | Lý do | Đề xuất |`:
    lý do lấy từ ô lý do của user (trống thì tự tóm từ diff), cột Đề xuất ghi id
  - Đổi **lớn / đụng logic** (yêu cầu, luồng, quy tắc nghiệp vụ, nguồn dữ liệu, tiêu chí nghiệm thu — không phải câu chữ / định dạng) → thêm cả mục
    `changelog:` ở frontmatter + nâng phiên bản ở dòng Trạng thái (nếu tài liệu có). Không chắc lớn hay nhỏ → hỏi. Dạng (mỗi giá trị 1 dòng, các `-` thẳng cột):
    ```yaml
    changelog:
      - version: v0.2
        date: 2026-12-05
        summary: Thêm tiêu chí nghiệm thu cho D-04 (đề xuất 1796…)
    ```
  - Sửa frontmatter xong → mở lại drawer hoặc `curl -s localhost:<port>/api/doc?id=<id>`: sai cú pháp thì parser báo đúng dòng
- Verify đề xuất = mở drawer xem tài liệu render đúng (thay cho qc-verify) · commit chung lô (§5) · `qc.ts done` cả id đề xuất → drawer tự bỏ đề xuất
  và nạp lại tài liệu
