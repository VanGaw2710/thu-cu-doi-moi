# TGDĐ catalog — THẬT, crawl www.thegioididong.com 25/11/2026 (giá TP.HCM)

54 ngành · 1.752 ô SP · 1.734 PDP đủ dữ liệu + 18 trang landing đặt trước (chỉ có dữ liệu ô SP).
Tối đa 48 SP/ngành theo thứ tự "Nổi bật"; 29 ngành trên site có dưới 48 SP → lấy hết.

Tạo lại / cập nhật: `python3 scripts/crawl-tgdd.py` (skill `crawl-tgdd`). Đừng sửa tay rồi crawl đè.

| File | Dùng cho |
|---|---|
| `index.json` | Danh sách ngành, số SP, tên file |
| `cards/NN-slug.json` | Ô SP: listing, carousel, trang chủ |
| `detail/NN-slug.json` | PDP — nối với ô SP bằng `code` |
| `payment-offers.json` | Ưu đãi thanh toán theo id (`detail[].payment_offers` = mảng id) |

Quy tắc map:
- `page_type: "landing"` → không có thông số / gallery / KM chi tiết. Ẩn các khối đó, KHÔNG bịa
- `specs` rỗng là bình thường với ốp lưng, miếng dán, túi, phần mềm (site không có bảng thông số) → dùng `attributes` + `highlights`
- `original` null → không gạch giá · `prices[0]` = giá hiển thị mặc định
- Giá là số nguyên VND; hiển thị `2.600.000đ`, không `₫` (chuỗi gốc từ site như nhãn "Quà 90.000₫" cần đổi khi hiển thị)

## Nối vào prototype (2026-11-25)
`python3 scripts/tgdd-to-catalog.py` → `data/tgdd-catalog.json` (52 ngành, ô SP + ~16 khoá thông số/ngành) + `data/tgdd-detail/<slug>.json` (PDP).
Chỉ nạp khi `?brand=tgdd`. Tên ngành = nhãn mega menu TGDĐ; gộp như menu: Sạc và cáp = adapter-sac + cap-dien-thoai · Chuột, bàn phím & lót chuột = chuot-may-tinh + ban-phim.
Slug đổi: dtdd → dien-thoai · camera-giam-sat → camera · may-choi-game-cam-tay-tay-cam-choi-game → tay-cam-choi-game. Crawl lại → chạy lại script.
