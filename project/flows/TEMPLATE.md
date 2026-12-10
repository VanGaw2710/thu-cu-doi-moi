---
# KHUNG THÔNG TIN LUỒNG (2026-11-22) — panel phải "Thông tin luồng" ở Flow viewer (mode Default) đọc thẳng flow.md theo khung này.
# Luồng mới: chép file này thành project/flows/{NN-ten-luong}/flow.md rồi điền (ws_flow_state_add tạo flow mới cũng tự chép phần thân).
# File này nằm ngoài thư mục luồng nên KHÔNG hiện trên Flow viewer. Kiểm sau khi điền: node scripts/ws.ts ws_check
#   title   tên luồng (side panel trái + breadcrumb trên canvas)
#   group   (tuỳ chọn, v3 2026-11-29) tên nhóm — side panel xếp cây Nhóm → Flow → Màn; flow cùng `group` gom 1 nhóm, không khai = nằm thẳng tầng 1
#   source  thư mục prototype trong repo (project/demos/…) hoặc URL ngoài (chỉ xem)
#   docs    id tài liệu trong project/library.md → mục "Tài liệu liên quan", bấm mở drawer xem ngay tại màn
#   focus   (tuỳ chọn, 2026-11-23) data-id vùng chụp ảnh Tổng quan (`focus: a` / `[a, b]` = gộp vùng); state ghi đè được, `focus: []` = cả trang.
#           Không khai = cả trang. Chụp: node scripts/flow-shots.ts <flow> — ảnh Tổng quan bỏ breakpoint 390 (gần y 375, user 2026-11-23; trang màn vẫn đủ)
#   states  màn của luồng: id · title · path (project/demos/…, cho phép ?query #hash) · breakpoints (số đầu = mặc định).
#           Số màn tự sinh, đánh lại từ 1 trong từng flow. Tiêu đề "Nhóm · màn" → side panel gom màn theo nhóm con.
# Flow viewer v2 (2026-11-23): /flow/{flow} = Tổng quan bằng ảnh chụp (sau khi chụp) · /flow/{flow}/{state} = 1 khung prototype tương tác.
#   ĐÃ BỎ `view: canvas` + state `kind: overview` — khai là ws_check báo lỗi.
title: Tên luồng
group: Tên nhóm
source: project/demos/thu-muc
docs: [id-tai-lieu]
states:
  - id: man-dau
    title: "Màn đầu"
    path: "project/demos/thu-muc/man-dau.html"
    breakpoints: [375, 390]
---

## Luồng này là gì

<!-- 1–3 câu: luồng gồm những màn nào, ai đi qua và đi để làm gì. Dòng chú thích như dòng này là gợi ý — panel không hiện -->

## Mục tiêu

<!-- Gạch đầu dòng: luồng phải đạt được gì — chốt rule nào, chứng minh điều gì với ai -->

## Bối cảnh · yêu cầu

<!-- Vì sao có luồng: yêu cầu của ai, ngày nào, QC / BRD nào. Chi tiết nằm trong tài liệu thì gắn id ở `docs`, đừng chép lại -->
