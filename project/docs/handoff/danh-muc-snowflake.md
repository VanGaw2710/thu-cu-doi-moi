# Danh mục bàn giao — Snowflake · Thu cũ đổi mới

> Tạo 2026-12-11. Mỗi khối 1 mã ổn định `SF-nn` (không đổi, không dùng lại). Preview chạy ngay trong trang spec (mục 2) ở tab Design System › TCDM Hand-off.
> Đọc trước: [Cấu trúc bàn giao](cau-truc.md) — mỗi tầng Token → DS → Snowflake → Template → Screen → Flow chứa gì, lấy instance từ đâu.
> Snowflake = khối UI đặc thù của sản phẩm. Phần luồng (chuyển bước, gửi phiếu, siêu thị) thuộc trang Feature hand-off — FT-01 dựng 2026-12-12.

## Theo khối

| Mã và tên | Màn hình đang dùng | Phạm vi | Tiến độ | Owner | Xem lại khi | Link |
|---|---|---|---|---|---|---|
| SF-01 · Chọn model máy cũ | PDP › popup Định giá thu cũ › bước 1 | Cục bộ | Nháp | Phúc PO | Có API danh mục thật · trang thu cũ độc lập (REQ-012) | [Spec](SF-01-chon-model-may-cu.md) · [Preview](/design-system/tcdm-handoff/sf-01-chon-model-may-cu#muc-2) |
| SF-02 · Chọn tình trạng máy kèm giá thu | PDP › popup Định giá thu cũ › bước 2 | Cục bộ | Nháp | Phúc PO | Chốt PRD Q3 | [Spec](SF-02-tinh-trang-may.md) · [Preview](/design-system/tcdm-handoff/sf-02-tinh-trang-may#muc-2) |
| SF-03 · Khối tạm tính lên đời | PDP › popup Định giá thu cũ › bước 3 | Cục bộ | Nháp | Phúc PO | Chốt PRD Q5 · Q6 | [Spec](SF-03-tam-tinh-len-doi.md) · [Preview](/design-system/tcdm-handoff/sf-03-tam-tinh-len-doi#muc-2) |

## Theo tính năng

| Tính năng | Khối dùng (bản) | Trang Feature | Ghi chú |
|---|---|---|---|
| FT-01 · Định giá thu cũ lên đời từ PDP · Phase 1B đợt 1 · v1.0 · Nháp · Owner Phúc PO | SF-01 v1.0 · SF-02 v1.0 · SF-03 v1.2 | [Spec](FT-01-dinh-gia-thu-cu.md) · [Bản chạy](/design-system/tcdm-handoff/ft-01-dinh-gia-thu-cu?case=F-AC1#muc-2) | Prototype `DMXTradeIn.dc.html` @ 0c8206e · 0 điểm chặn |
