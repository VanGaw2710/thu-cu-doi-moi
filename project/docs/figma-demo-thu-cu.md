---
title: Figma Demo — các màn thu cũ đổi mới đã vẽ
status: THẬT
source: Figma "Thu cũ đổi mới | Thái | 250324" — trang Demo (node 1:2413)
source_url: https://www.figma.com/design/NeTJhdqM6DxPLAuF9DDX4D/?node-id=1-2413
pulled: 2026-12-10
---

# Figma Demo — các màn thu cũ đổi mới đã vẽ

Kéo từ trang **Demo** của file Figma (cấu trúc qua Figma Desktop MCP, ảnh chụp ngày 2026-12-10). Mọi giá, siêu thị và tồn kho trong ảnh đều là **dữ liệu minh hoạ**, chính Figma có ghi chú như vậy.
So sánh với yêu cầu ở [tóm tắt họp 14/10](hop-2026-10-14-tom-tat.md) và [research đối thủ](research-doi-thu-thu-cu.md).

Trang Demo có 45 frame lớn, chia làm 4 đợt vẽ. Tên đợt là do tao suy từ tên lớp và vị trí: bộ `NEW_` là mới nhất.

| Đợt | Là gì | Số frame | Ảnh |
|---|---|---|---|
| **v4 — bộ `NEW_`** (mới nhất) | Trang thu cũ dạng 1 trang dài: desktop 1440 + mobile 375 | 9 | có đủ |
| **v3 — popup 6 bước** | Hộp thoại định giá 920px, 12 trạng thái (2 nhánh + lỗi) | 12 | có đủ |
| v2 — App/Web theo ngành | Thu cũ iPhone (app, web), máy tính, điện thoại, tìm kiếm | 5 | 3/5 |
| v1 — Web/App đợt đầu | Trang, chỉ thu cũ, lên đời, PDP drawer, các bước app | 9 | chưa |
| v0 — cũ | Online/Offline, các trạng thái ô, giỏ hàng có thu cũ, trang Z Flip 8 | 10+ | chưa |

> **Chưa chụp được 16 frame (v1, v0, 2 frame v2).** Figma Desktop báo "Rate limit exceeded, please try again tomorrow" giữa chừng. Ngày mai chạy lại script là xong; link node nằm ở cuối file.

---

## v4 — Bộ `NEW_` (1 trang, không popup)

Ý tưởng: khách xem giá ngay trên trang sau **2 lần chọn** (máy + tình trạng), rồi chọn "Chỉ thu cũ" hoặc "Thu cũ lên đời". Màn kết quả cho để lại tên + SĐT để **nhân viên Online gọi lại**. Không cần đăng nhập, không tạo đơn hàng.

### Desktop 1440

| Màn | Node | Ảnh |
|---|---|---|
| Trang chủ thu cũ | `2133:42477` | ![](/assets/9b939354e35d02b2-1024.webp) |
| Kết quả — Chỉ thu cũ (nhận tiền) | `2133:42482` | ![](/assets/e5553aab4d8e53fa-1024.webp) |
| Kết quả — Thu cũ lên đời | `2133:42487` | ![](/assets/8053836e563802a5-1024.webp) |
| PDP iPhone 17 Pro Max + khối thu cũ | `2133:42492` | ![](/assets/c492610d49dd1e3c-1024.webp) |
| Hộp thoại thu cũ (760) | `2141:18323` | ![](/assets/56d9932776f39f7e-760.webp) |

### Mobile 375

| Màn | Node | Ảnh |
|---|---|---|
| Trang thu cũ đổi mới | `2133:40408` | ![](/assets/47243d4a67af9ea1-375.webp) |
| Kết quả — Chỉ thu cũ | `2133:41465` | ![](/assets/df3314c7f523ea4d-375.webp) |
| Kết quả — Thu cũ lên đời | `2133:41819` | ![](/assets/79df91a43fdac5d1-375.webp) |
| PDP + bottom sheet thu cũ | `2133:42472` | ![](/assets/e14d4e86be0251ba-375.webp) |

### Nội dung chính (đọc từ ảnh)

**Trang chủ thu cũ:**
- Hero: "Thu cũ đổi mới — Biết giá máy cũ, rõ khoản bù. Không cần đăng nhập · không tạo đơn hàng".
- Khối "Xem giá sau 2 lần chọn":
  1. ô tìm máy + dung lượng;
  2. dropdown tình trạng ("Hoạt động tốt, màn hình nguyên vẹn");
  3. 2 thẻ chọn **Chỉ thu cũ / Thu cũ lên đời**;
  4. hiện luôn "Chỉ thu cũ · nhận tiền dự kiến **18.000.000đ – 20.000.000đ**" và "**Bù chỉ từ 16.690.000đ**" (khoảng bù 16.690.000đ – 18.690.000đ, trợ giá 2.000.000đ khi lên iPhone 17 Pro Max);
  5. dải vàng "Giá tham khảo, chốt khi kiểm máy tại siêu thị".
- Phía dưới:
  - "Điện thoại và máy tính bảng gợi ý": 4 máy (iPhone 17 Pro Max, 17 Pro, iPad Air 11, Galaxy Tab S10 FE), mỗi máy kèm "Trợ giá minh hoạ";
  - 3 bước (Xem giá → Nhân viên gọi lại → Kiểm máy tại siêu thị);
  - Điều kiện cần lưu ý, FAQ, banner "Bạn chưa chắc về tình trạng máy? → Đăng ký tư vấn".

**Kết quả — Chỉ thu cũ:**
- Thẻ máy cũ, nút "Sửa máy / tình trạng".
- "Khoản tiền nhận dự kiến 18.000.000đ – 20.000.000đ".
- "Nhận tiền, không cần mua máy mới".
- Form gọi lại: họ tên, SĐT bắt buộc, tỉnh, quận. Dòng "Chỉ đăng ký tư vấn, không tạo đơn hàng hoặc thanh toán trên web".

**Kết quả — Lên đời:**
- Thêm khối "Máy mới bạn muốn lên đời": chọn dung lượng, màu, nút "Đổi máy mới / xem máy tính bảng".
- "Bù chỉ từ 16.690.000đ".
- Bảng **Cách tính khoản bù**: giá máy mới − giá thu − trợ giá = khoản bù dự kiến.
- **Chọn siêu thị muốn đến kiểm máy**:
  - lọc theo tỉnh và quận;
  - danh sách có nhãn "Chuyển hàng" và địa chỉ cũ / mới sau sáp nhập phường.
- Form gọi lại.

**PDP:**
- Bottom sheet (mobile) hoặc khối (desktop) "Thu cũ đổi mới", máy mới đã **chọn sẵn** là máy đang xem.
- Có máy cũ, 2 thẻ nhu cầu, khoản bù, cách tính, chọn siêu thị và form gọi lại, tất cả trong 1 sheet.

## v3 — Popup định giá 6 bước

Hộp thoại "Định giá thu cũ" với thanh bước: **Máy cũ → Tình trạng → Nhu cầu → Kết quả → Thông tin → Hoàn tất**. Kịch bản mẫu: iPhone 13 128GB Loại 1 → iPhone 16 Pro Max 256GB.

| # | Trạng thái | Node | Ảnh |
|---|---|---|---|
| 01 | Máy cũ — chọn model | `2131:12035` | ![](/assets/461c478c8a65ce85-920.webp) |
| 02 | Tình trạng — Loại 1 | `2131:12132` | ![](/assets/619a08cf80d1a22c-920.webp) |
| 03 | Nhu cầu — Thu cũ lên đời | `2131:12231` | ![](/assets/d91f70eabed13a65-920.webp) |
| 04 | Kết quả — Lên đời | `2131:12348` | ![](/assets/18c09224d625ea66-920.webp) |
| 05 | Thông tin — hợp lệ | `2131:12463` | ![](/assets/75f18be9d4252bea-920.webp) |
| 06 | Hoàn tất — đã gửi yêu cầu | `2131:12554` | ![](/assets/47d2169694b1a8d0-920.webp) |
| 07 | Máy cũ — không tìm thấy | `2131:12636` | ![](/assets/5b412dce7c3628f0-920.webp) |
| 08 | Nhu cầu — Chỉ thu cũ | `2131:12705` | ![](/assets/a7d047af5f0a3e2a-920.webp) |
| 09 | Kết quả — Chỉ thu cũ | `2131:12796` | ![](/assets/f2c3fc7ccd86ef6f-920.webp) |
| 10 | Thông tin — thiếu SĐT | `2131:12899` | ![](/assets/efe0d4f1f58eeadc-920.webp) |
| 11 | Thông tin — sai định dạng | `2131:12988` | ![](/assets/5aebbdfdbdbe109a-920.webp) |
| 12 | Kết quả — mở từ PDP | `2131:13077` | ![](/assets/179e95eac3165696-920.webp) |

Điểm đáng chú ý:
- **Bước Tình trạng hiện giá theo từng loại**, mỗi loại một khoảng giá:
  - Như mới: 5,8 – 6,2 triệu;
  - Loại 1: 4,9 – 5,5 triệu;
  - Loại 2: 4,5 – 4,9 triệu;
  - Loại 3: 3,8 – 4,4 triệu;
  - Loại 4: 1,5 – 2,0 triệu.
  Đây đúng là điều buổi họp chốt (5 loại, khoảng giá) và là điểm CellphoneS làm tốt.
- **Kết quả lên đời:**
  - bảng giá máy mới / giá thu / trợ giá → "Khách bù dự kiến 31.190.000 – 31.790.000đ";
  - "Siêu thị còn hàng gần bạn" có khoảng cách tính bằng km;
  - CTA "Đặt lịch thu cũ tại siêu thị".
- **Hoàn tất:** "Nhân viên sẽ gọi bạn trong 30 phút", mã yêu cầu, tóm tắt, checklist trước khi mang máy đến (mang phụ kiện, đăng xuất iCloud), nút "Xem đường đi".
- Có đủ trạng thái lỗi: không tìm thấy máy, thiếu SĐT, SĐT sai định dạng.

## v2 — Theo ngành (ảnh có 3/5)

| Màn | Node | Ảnh |
|---|---|---|
| Web • Thu cũ iPhone | `2129:8468` | ![](/assets/e3cb594fd32d278c-1024.webp) |
| App • Thu cũ iPhone | `2129:8928` | ![](/assets/9c3d86a33dd3446a-402.webp) |
| Thu cũ máy tính | `2128:7748` | ![](/assets/f9cf4ddd37c712f5-1024.webp) |
| Thu cũ điện thoại | `2128:8081` | chưa chụp |
| Tìm kiếm — đang gõ | `2128:8395` | chưa chụp |

---

## So với yêu cầu buổi họp 14/10

| Yêu cầu họp | v4 (`NEW_`) | v3 (popup) | Ghi chú |
|---|---|---|---|
| 2 nhu cầu: chỉ bán / lên đời | Có (2 thẻ) | Có (bước 3) | Đều đạt |
| Khoảng giá theo 5 loại tình trạng | **Không**: dropdown, chỉ thấy giá của loại đang chọn | **Có**: thấy cả 5 loại cùng lúc | v4 lùi so với v3 và CellphoneS |
| Công thức bù = giá mới − giá thu − trợ giá | Có bảng "Cách tính khoản bù" | Có | Đều đạt |
| "Bù chỉ từ" dùng giá thu cao nhất | Đúng (16.690.000đ = 38.690.000đ − 20tr − 2tr) | — | Đạt |
| Landing: hero → Top 10 trợ giá → định giá + tìm kiếm | Định giá nằm trên, gợi ý **4 máy** nằm dưới | — | Thứ tự khác họp; Top 10 mới có 4 |
| PDP: máy mới chọn sẵn | Có | Có (frame 12) | Đạt |
| Tồn kho theo siêu thị, không giữ hàng | Có nhãn "Chuyển hàng" | Có "còn hàng" + km | v3 ghi "Đặt lịch", nghe như hứa giữ chỗ; cần chốt câu chữ |
| Không có đơn online, nhân viên gọi lại | Có ("không tạo đơn hàng") | Có (gọi trong 30 phút) | "30 phút" là cam kết SLA, cần đội Tận Tâm xác nhận |
| Không thu laptop | Không có | — | v2 có frame "Thu cũ máy tính", **trái** với họp nếu là laptop |
| Mô tả tình trạng do Tận Tâm cấu hình | Câu chữ cứng | Câu chữ cứng | Cần làm thành nội dung cấu hình được |

### Chỗ lệch / cần hỏi
1. **v4 hay v3 là hướng chốt?** Hai bộ khác hẳn nhau (1 trang dài vs popup 6 bước). Tao đoán v4 mới hơn vì có tiền tố `NEW_`, nhưng chưa có ai xác nhận.
2. **Giá máy mới trùng nhau.** v3 ghi iPhone 16 Pro Max 256GB = 38.690.000đ, đúng bằng giá iPhone 17 Pro Max ở v4. Data minh hoạ chép lại, cần sửa trước khi demo.
3. **Nút chưa đặt chữ.** Màn mobile v4 còn nút "Button CTA", trong khi desktop đã có chữ ("Xem giá ngay", "Chọn máy này", "Đăng ký tư vấn").
4. **SĐT bắt buộc ở bước cuối** (v4, v3). Khớp với họp vì không có đơn online, nhưng TGDĐ hiện đang bị chê ép nhập sớm. Cả 2 bộ đều để form ở cuối, là đúng hướng.

---

## Frame chưa chụp (Figma giới hạn lượt, chạy lại sau)

`2128:8081` Thu cũ điện thoại · `2128:8395` Tìm kiếm đang gõ · `2112:17832` Web • Thu cũ đổi mới · `2112:18288` Web • Chỉ thu cũ · `2112:18453` Web • Lên đời · `2112:18649` Web • PDP drawer · `2112:18882` App • Thu cũ đổi mới · `2112:19318` App • Chọn máy + tình trạng · `2112:19450` App • Chỉ thu cũ đăng ký · `2112:19615` App • Lên đời chọn siêu thị · `2112:19818` App • PDP bottom sheet · `124:3129` Thu cũ online · `244:19434` Offline · `10:8936` Các trạng thái ô · `2101:1518` Mua Z Flip 8 có thu cũ · `2102:2302` Giỏ hàng thu cũ bước 3
