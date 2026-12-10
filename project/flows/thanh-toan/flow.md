---
# DỰNG (2026-11-21) — 1 flow = 1 thư mục. Thứ tự states = thứ tự hiện ở side panel. Khung đủ field + thân: project/flows/TEMPLATE.md
# source: thư mục prototype trong repo (project/demos/…) hoặc URL ngoài (chỉ xem, không inspect được)
# docs: id tài liệu trong project/library.md → mục "Tài liệu liên quan" của panel "Thông tin luồng" (thân file = 3 mục khung, 2026-11-26)
# states[].path: file trong repo (project/demos/… → phục vụ qua /proto/…, cùng origin) · cho phép ?query #hash · hoặc URL ngoài
# states[].breakpoints: chiều rộng khung thiết bị (px) — số đầu tiên là mặc định
group: Mua hàng
title: Thanh toán
source: project/demos/thanh-toan
docs: [prd, sas, note-thanh-toan]
states:
  - id: chon-phuong-thuc
    title: Chọn phương thức thanh toán
    path: project/demos/thanh-toan/chon-phuong-thuc.html
    breakpoints: [375, 390]
  - id: xac-nhan
    title: Xác nhận đơn hàng
    path: project/demos/thanh-toan/xac-nhan.html
    breakpoints: [375, 390, 1440]
  - id: thanh-cong
    title: Thanh toán thành công
    path: project/demos/thanh-toan/thanh-cong.html
    breakpoints: [375, 390, 1440]
  - id: that-bai
    title: Thanh toán thất bại
    path: project/demos/thanh-toan/that-bai.html
    breakpoints: [375, 390]
---

## Luồng này là gì

DỰNG — 4 màn từ lúc chọn phương thức thanh toán tới kết quả (thành công / thất bại). Người mua đi qua ngay sau khi chốt giỏ hàng.

## Mục tiêu

- Chọn phương thức trong 1 màn, không nhập lại thông tin đã lưu
- Màn kết quả nói rõ bước tiếp theo — thất bại thì có đường thử lại

## Bối cảnh · yêu cầu

DỰNG — làm theo PRD + SAS luồng thanh toán (2026-11-18 / 19). Quyết định thiết kế nằm ở Note — gắn ở `docs`, không chép lại ở đây.
