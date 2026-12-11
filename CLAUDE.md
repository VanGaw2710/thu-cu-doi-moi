# Thu cũ đổi mới — workspace dự án (Next.js · UI ZEN Kaiz)

> Dựng từ template `workspace@0.7` (`~/Workspace setup`, skill `workspace-setup`) ngày 2026-12-10.
> Luật làm việc chung → `~/.claude/CLAUDE.md` · luật UI → `.claude/rules/ui.md` · luật nội dung + prototype → `.claude/rules/content.md`.
> **Khung** (src/, scripts/, config, `public/annotate`, `.claude/rules`, `.claude/skills/{workspace,qc,ship-main,image-gen,flow-shots}` + 5 skill research + `_shared`) là phần CHUNG của template —
> sửa ở đây thì back-port về `~/Workspace setup` (skill `workspace-backport`; template cũng kéo định kỳ bằng `workspace-sync`).
> **Nội dung** dự án nằm ở `project/` — template không đụng.

## Mục tiêu
Gom mọi thứ của dự án vào 1 chỗ: context, tài liệu, timeline, prototype, ghi chú quyết định, hand-off code + token.
Rail trái 4 tab: Tổng quan dự án · Flow viewer · Design System · Research (mục `project/research/<slug>.json`, skill component-research · flow-research · flow-review · mwg-baseline · ux-eval). Nguồn sự thật = file trong `project/` (Git là lịch sử) — không database.

- `project/` lúc mới dựng là mẫu **DỰNG** — thay dần bằng nội dung **THẬT** (ghi ngày)
- Prototype nằm trong `project/demos/` của repo này, phục vụ qua `/proto/…` — KHÔNG trỏ thư mục repo khác. Dùng chéo = nhúng link live

## 1. Port — BẮT BUỘC
- Dev server **CHỈ chạy port `4400`** (`npm run dev`). KHÔNG auto port. Port bận → `lsof -i :4400`, dừng tiến trình của dự án này; của dự án khác → hỏi user
- `.claude/launch.json` chỉ 1 config `dev` (4400). Port đã dùng ở repo khác — KHÔNG đụng: `4175` (DMX-AI-UI) · `6868` (ZEN-KAIZ-DS) · `4190` (template)

## 2. Lệnh
- `npm run dev` (Turbopack) · `npx tsc --noEmit` · `npx next build` (dừng dev trước — dùng chung `.next/`)
- `node scripts/ws.ts` — thao tác `project/` (timeline, library, flow, soát token, kiểm lỗi) · MCP `workspace` qua `.mcp.json` — cùng bộ tool. Skill: `.claude/skills/workspace`
- `node scripts/sync-zen.mjs` — kéo token + component + docs ZEN từ `~/ZEN-KAIZ-DS` (1 chiều) · `node scripts/build-annotate.mjs --check` — bản nhúng Annotate khớp engine
- `node scripts/sync-dmx-ds.mjs` — kéo DS ĐMX từ `~/DMX-DS-new` (1 chiều) → tab Design System › DMX-Global. Docs DS chạy ở root layout riêng `src/app/(dmx-ds)` (token ĐMX trùng tên ZEN) — KHÔNG gộp lại 1 root layout (2026-12-10)
- `node scripts/flow-shots.ts [flow]` — chụp ảnh Tổng quan Flow viewer (cần dev + Chrome; chỉ chụp cặp đổi, data đổi thì `--force`) — ảnh commit vào git
- `/qc` (skill `qc`): hộp thư `node scripts/qc.ts` · verify `node scripts/qc-verify.ts <url> --id …` · `/ship-main` = `bash scripts/ship-main.sh` (lên main + push)
- Ảnh AI cho prototype: skill `image-gen` (Codex → `node scripts/assets-add.mjs` → link kho `/assets/…`)
- Ảnh Tổng quan cũ / chưa chụp (`ws_check` warn): skill `flow-shots` → `node scripts/flow-shots.ts <flow>`

## 3. Không được làm
- KHÔNG emoji / ký tự Unicode làm icon · KHÔNG hardcode hex / px trong `.tsx` — dùng token ZEN
- KHÔNG sửa `src/components/zen/` hay `src/styles/tokens.css` bằng tay
- KHÔNG thêm UI library ngoài, database, auth, realtime (1 người dùng) — trừ lớp mật khẩu chung `src/middleware.ts` (2026-12-11, user cho phép): chỉ bật khi có env `SITE_PASSWORD` (đặt trên Vercel), local không hỏi
- KHÔNG ghi `project/` bằng `fs` rải rác — đi qua `src/lib/store/` (UI · MCP · CLI dùng chung)
- KHÔNG làm mất `data-id` khi thay markup · KHÔNG dùng ký tự `₫` — viết `2.600.000đ`
- UI Annotate = 1 kho `uia::` — chỗ nạp mới dùng 1 trong 2 bộ nạp (engine `public/ui-annotate/` · bundle `public/annotate/ui-annotate.js`), KHÔNG tự khai store / prefix
- Ảnh = kho `project/assets/` (`node scripts/assets-add.mjs`) — KHÔNG chép ảnh vào `project/demos/` hay `public/`

## 4. Bẫy đã gặp
- KHÔNG chạy `next build` khi dev đang chạy — build ghi đè `.next/`, dev trả 500
- Iframe khác origin không đọc được DOM → Comment / Dev selection chỉ chạy với prototype qua `/proto/…`
- Khung preview bị ẩn thì trình duyệt dừng animation — verify bằng `getAnimations()`
- Repo trong worktree: Turbopack cần `turbopack.root` (đã có ở `next.config.ts`) · preview `dev` chạy ở checkout chính → verify worktree thì `npm run dev` trong worktree
- Route handler (`/proto` · `/assets` · `/shots`) dưới Turbopack ~330ms / lần — chấp nhận · Chrome headless `--window-size=375` dựng ~500px → soi mobile bằng Browser pane
- Port dev nằm trong "bad port" của chuẩn Fetch (vd 4190 của template) → `fetch` của Node chặn — script gọi dev bằng `node:http`

## 5. Đọc gì khi nào
| Khi | File |
|---|---|
| Đụng `src/components/{workspace,zen}/**` · `src/app/(workspace)/**` · `src/app/layout.tsx` · CSS khung | `.claude/rules/ui.md` (tự nạp) |
| Đụng `project/**` · `src/lib/store/**` · `scripts/**` | `.claude/rules/content.md` (tự nạp) |
| Thêm màn, cập nhật timeline, soát hardcode | skill `workspace` |
| Schema file `project/` | `~/Workspace setup/knowledge/PLAN-workspace.md` §4 |
