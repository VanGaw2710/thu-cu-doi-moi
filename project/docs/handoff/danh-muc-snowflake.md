# Danh mục bàn giao — Snowflake · Thu cũ đổi mới

> Tạo 2026-12-11. Mỗi khối 1 mã ổn định `SF-nn` (không đổi, không dùng lại). Preview chạy ngay trong trang spec (mục 2) ở tab Design System › TCDM Hand-off.
> Snowflake = khối UI đặc thù của sản phẩm. Phần luồng (chuyển bước, gửi phiếu, siêu thị) thuộc trang Feature hand-off — chưa dựng.

## Theo khối

| Mã và tên | Màn hình đang dùng | Phạm vi | Tiến độ | Owner | Xem lại khi | Link |
|---|---|---|---|---|---|---|
| SF-01 · Chọn model máy cũ | PDP › popup Định giá thu cũ › bước 1 | Cục bộ | Nháp | [CẦN ĐIỀN] | Có API danh mục thật · trang thu cũ độc lập (REQ-012) | [Spec](SF-01-chon-model-may-cu.md) · [Preview](/design-system/tcdm-handoff/sf-01-chon-model-may-cu#muc-2) |
| SF-02 · Chọn tình trạng máy kèm giá thu | PDP › popup Định giá thu cũ › bước 2 | Cục bộ | Nháp | [CẦN ĐIỀN] | Chốt PRD Q2 · Q3 | [Spec](SF-02-tinh-trang-may.md) · [Preview](/design-system/tcdm-handoff/sf-02-tinh-trang-may#muc-2) |
| SF-03 · Khối tạm tính lên đời | PDP › popup Định giá thu cũ › bước 3 | Cục bộ | Nháp | [CẦN ĐIỀN] | Chốt PRD Q2 · Q5 · Q6 | [Spec](SF-03-tam-tinh-len-doi.md) · [Preview](/design-system/tcdm-handoff/sf-03-tam-tinh-len-doi#muc-2) |

## Theo tính năng

| Tính năng | Khối dùng (bản) | Trang Feature | Ghi chú |
|---|---|---|---|
| Định giá thu cũ lên đời từ PDP | SF-01 v1.0 · SF-02 v1.0 · SF-03 v1.0 | [CẦN ĐIỀN — FT-01, chạy `setup-handoff`] | Prototype `project/demos/dmx/DMXTradeIn.dc.html` @ 7b9dee5 |
