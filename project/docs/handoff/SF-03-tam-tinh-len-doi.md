---
code: SF-03
name: "Khối tạm tính lên đời"
version: v1.2
running: "Prototype DMXTradeIn @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) — chưa có production"
status: Nháp
scope: Cục bộ
owner: "[CẦN ĐIỀN]"
platform: "Web mobile (sheet đáy < 1024) · Web desktop (popup ≥ 1024)"
preview: "/design-system/tcdm-handoff/sf-03-tam-tinh-len-doi#muc-2"
source: "project/demos/dmx/DMXTradeIn.dc.html — bước 3 (data-id ti-new-card · ti-new-variants · ti-new-colors · ti-calc · ti-foot-topup)"
updated: 2026-12-12
blockers: []
---

# SF-03 · Khối tạm tính lên đời · v1.0

> **Câu kiểm tra:** với máy mới X (phiên bản, màu, trợ giá) và giá thu máy cũ Y, khối phải hiện 4 dòng tạm tính nào, số «Dự kiến cần trả» bao nhiêu, và đổi phiên bản / màu thì số nào đổi?
> **Nhãn nội dung:** **Đã chốt** · **Minh hoạ** · **Chờ quyết định** · **Không áp dụng**.
> `[CẦN ĐIỀN]` = thiếu thông tin · `[CẦN CHỐT]` = cần owner quyết định.
> Mọi dòng không ghi nhãn khác = **Minh hoạ: suy từ code prototype, chờ owner chốt**.

| Tiến độ | Phạm vi | Bản đặc tả | Bản đang chạy | Owner | Điểm chặn |
|---|---|---|---|---|---|
| Nháp | Cục bộ | v1.2 | Prototype @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) | [CẦN ĐIỀN] | 0 (PRD Q2 đã chốt 2026-12-12) |

<!-- S1 -->
## 1. Phạm vi và lý do tồn tại
**Mục đích:** khách đã định giá máy cũ cần **thấy rõ số tiền phải trả thêm khi lên đời máy đang xem**, và đổi phiên bản / màu máy mới ngay tại chỗ để so, trước khi để lại thông tin (PRD REQ-006, REQ-007, REQ-008).

**Đang dùng ở:** Popup «Định giá thu cũ» bước 3 «Kết quả định giá» (sau SF-02, trên form liên hệ) · mở từ [PDP iPhone 18 Pro — dòng «Thu cũ» ở khung giá](/proto/dmx/DMX%20Core%20Flow%20v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393).

| Dùng khi | Tránh dùng khi → dùng thay |
|---|---|
| Có đủ máy mới (giá SKU + trợ giá) và giá thu máy cũ | Luồng **chỉ thu cũ**, không lên đời (REQ-004 AC3: không cộng trợ giá) → khối kết quả thu cũ riêng (chưa có) |
| Cần đổi biến thể máy mới mà không rời popup | Chọn máy mới khác model (REQ-008 đầy đủ) → danh sách máy mới (chưa dựng) |
| — | Tóm tắt đơn hàng ở giỏ / thanh toán (có phí, KM, PMH) → bảng tạm tính của giỏ hàng |

**Giải pháp có sẵn đã thử**

| Phương án | Đáp ứng được | Còn thiếu | Bằng chứng | Quyết định |
|---|---|---|---|---|
| Dùng nguyên Core | `Badge`, `Chip` ZEN | Không có «bảng tạm tính» trong ZEN | — | Không đủ |
| Cấu hình / ghép Core | Badge + Chip + dòng chữ tự dựng | Thẻ máy mới, bảng 4 dòng tự dựng | Code `ti-new-card`, `ti-calc` | Đang dùng |
| Mở rộng Core | Có thể dùng chung với bảng tạm tính giỏ hàng | Khác nghiệp vụ (giỏ có phí, KM) | — | Chưa |
| Giữ đặc thù ở sản phẩm | Công thức bù, dấu «−», màu xanh / đỏ | — | — | **Chọn** (Minh hoạ) |

**Xem xét dùng chung khi:** trang thu cũ độc lập (REQ-012) + danh sách máy mới trợ giá tốt (REQ-009) cùng cần bảng 4 dòng.

<!-- S2 -->
## 2. Bản xem thử
[Mở preview](/design-system/tcdm-handoff/sf-03-tam-tinh-len-doi#muc-2) · **Mô phỏng:** máy mới iPhone 18 Pro (giá 256GB THẬT TGDĐ 11/12, giá 512GB / 1TB, màu, trợ giá DỰNG) + 5 bộ máy mới DỰNG khác (`#p=` trong `SFTradeInHost.dc.html`); giá thu DỰNG.

- Chế độ: trong trang chứa (PDP) · độc lập
- Bộ dữ liệu: `?case=S-AC1` … `?case=S-AC12` · nút Đặt lại
- Nhật ký sự kiện · khung co giãn 320–1440
- **Đánh số cấu tạo:** nút trên thanh preview — vẽ số + khung nét đứt lên đúng vùng ở §3
- Bộ dữ liệu lỗi (chưa tải, rỗng, ảnh lỗi…) nạp bằng `#data=<bộ>` ở trang chứa riêng → import map thay `trade-in-data.js` bằng `project/demos/handoff/_sf/data/<bộ>.js`, không sửa DMXTradeIn
- **Giữ bản:** preview chạy bản HEAD của `DMXTradeIn.dc.html`; spec v1.1 = `7b9dee5` + sửa code 2026-12-11 (chưa commit). Code đổi sau commit đó → so lại spec trước khi tin preview

## 3. Cấu tạo
Mở preview `?case=S-AC1` → bấm **Đánh số cấu tạo**: số trên hình khớp cột #.

**Kế thừa:**

- **ZEN Kaiz DS**
  - Bản prototype: `project/demos/_ds/zen-kaiz-design-system-fbdf9302…` (namespace `ZENKaizDesignSystem_fbdf93`, nạp ngày 2026-12-10 @ 533e0bf)
  - Tài liệu: [tab Design System](/design-system).

**Ngoại lệ token:** ai duyệt — [CẦN ĐIỀN].

| # | Vùng | Cố định / Thay được / Tuỳ chọn | Kế thừa | Token / asset ngoại lệ + lý do | Ẩn thì bố cục |
|---|---|---|---|---|---|
| 1 | Thẻ máy mới `ti-new-card` (viền 1px `--zen-border-pale`, bo lg) | Cố định | Tự dựng | — | — |
| 1a | Badge «Sản phẩm muốn đổi» `ti-new-badge` đè lên viền trên | Cố định | ZEN `Badge` brand solid xsmall | Tâm badge = viền trên (top −11) (QC đợt 6 #7, đợt 19 #1) | — |
| 1b | Ảnh 48×48 `ti-new-img` | Thay được | — | — | Thiếu / lỗi → ô icon xám 48×48 (sửa code 2026-12-11) |
| 1c | Tên rút gọn + phiên bản («iPhone 18 Pro 256GB») | Thay được | — | 14/20 đậm, căn lề trên ảnh | — |
| 1d | «Màu: …» `ti-new-color-line` | Tuỳ chọn | — | 12/16 `--zen-fg-light`, sát lề dưới ảnh | Ẩn dòng |
| 1e | Nhóm «Phiên bản» `ti-new-variants` | Cố định (rỗng → nhãn còn, không chip; xem S-AC7) | ZEN `Chip` xsmall secondary | Chọn nền `--zen-bg-accent-subtle` | — |
| 1f | Nhóm «Màu sắc» `ti-new-colors`, chip có chấm màu 16 | Tuỳ chọn — chỉ khi > 1 màu | ZEN `Chip` + leading icon | Chip pill, đệm 0 12 0 8; chấm màu = hex dữ liệu (ngoại lệ token: màu thật của SP) | Ẩn nhóm |
| 2 | Bảng tạm tính `ti-calc` nền `--zen-bg-pale` | Cố định | Tự dựng | — | — |
| 2a | Giá máy mới `ti-calc-new` | Cố định | — | đậm `--zen-fg` | — |
| 2b | Giá máy thu cũ dự kiến `ti-calc-old` «−X» | Cố định | — | `--zen-positive` (QC đợt 14 #13) | — |
| 2c | Trợ giá lên đời `ti-calc-subsidy` «−X» | Cố định (kể cả 0đ) | — | `--zen-positive` | — |
| 2d | Dự kiến cần trả `ti-calc-topup` | Cố định | — | 18/26 đậm `--color-content-negative-base` | — |
| 3 | Đáy «Dự kiến cần trả» `ti-foot-topup` trên hàng nút | Cố định ở bước 3 khi có giá | Khung nút BottomSheet | 16/24 đậm đỏ — lặp số 2d | — |

<!-- S3 -->
## 4. Dữ liệu vào và cấu hình
| Trường | Kiểu | Nguồn trực tiếp | Bắt buộc | Mặc định | Giá trị hợp lệ | Định dạng | Nhãn |
|---|---|---|---|---|---|---|---|
| `ti.name` | chuỗi | PDP — tên SP | Có | — | — | Bỏ đuôi « 256GB…» rồi ghép nhãn phiên bản bỏ khoảng trắng | Minh hoạ |
| `ti.image` | URL | PDP | Không | — | — | 48×48 contain | Minh hoạ |
| `ti.variants[]` `{label, price}` | mảng | PDP — giá bán hiện hành từng phiên bản (REQ-006 AC4) | Có, ≥ 1 | — | `price` > 0 | `38.990.000đ` | Minh hoạ |
| `ti.vi` | số | PDP — phiên bản đang chọn (REQ-007 AC2) | Không | 0 | chỉ số trong `variants` | — | Minh hoạ |
| `ti.colors[]` `{name, hex}` | mảng | PDP | Không | `[]` | ≤ 1 màu → ẩn nhóm màu | — | Minh hoạ |
| `ti.ci` | số | PDP — màu đang chọn | Không | 0 | — | — | Minh hoạ |
| `ti.subsidy` | số | Trợ giá theo máy mới (REQ-004) — PDP truyền mệnh giá chương trình | Không | 0 | ≥ 0 | `−2.000.000đ` | Minh hoạ (Q5: theo màu?) |
| Giá thu máy cũ | số | SF-02: giá **cao nhất** của bậc đã chọn | Có | — | ≥ 0 | `−8.600.000đ` | **Đã chốt** (PO, Q2, 2026-12-12) |
| **Dự kiến cần trả** | số tính | `max(0, giá mới − giá thu cao nhất − trợ giá)` | — | — | ≥ 0 | đỏ | **Đã chốt** (PO, Q2, 2026-12-12) — PRD v0.2 REQ-006: 1 số |

**Khi dữ liệu bất thường**

| Trường | Thiếu | Rỗng | Sai | Chưa tải | Xử lý ở |
|---|---|---|---|---|---|
| `variants` | — | Không có bảng tạm tính: hiện thông báo «Chưa có giá bán máy mới. Nhân viên sẽ báo số tiền cần trả khi gọi lại.», đáy không hiện «Dự kiến cần trả» (S-AC7) (sửa code 2026-12-11). PDP không mở popup khi phiên bản đang xem chưa có giá | `price` 0 → như rỗng | — | Khối + Lớp chuẩn bị dữ liệu (PDP `DMXPDP.dc.html`) |
| `vi` ngoài khoảng | Về phiên bản đầu: chip đầu chọn, tên kèm dung lượng, giá đúng (S-AC12) (sửa code 2026-12-11) | — | — | — | Khối |
| Bảng giá chưa tải | **Không áp dụng** — popup dừng ở «Đang tải bảng giá…» từ bước 1 nên khối không bao giờ hiện khi chưa tải (xem SF-01 S-AC15) | | | | |
| `colors` | Ẩn nhóm + dòng màu (S-AC4) | như thiếu | `hex` sai → chấm trong suốt | — | Khối |
| `image` | Ô icon xám 48×48 (S-AC6) (sửa code 2026-12-11) | như thiếu | Ô icon xám 48×48 | — | Khối |
| `subsidy` | Dòng «Trợ giá lên đời −0đ» vẫn hiện (S-AC5) — khớp REQ-004 AC2 «trợ giá = 0đ», dấu «−0đ» [CẦN CHỐT] | — | âm → cộng thêm vào cần trả (chưa chặn) | — | Lớp chuẩn bị dữ liệu |

**Cấu hình chồng nhau:** giá thu + trợ giá ≥ giá mới → «Dự kiến cần trả 0đ», phần dư không hiện (S-AC6, PRD Q6).

<!-- S6 -->
## 5. Bố cục, nội dung và tiếp cận
| Chiều rộng | Bố cục |
|---|---|
| < 1024 | Sheet đáy 88%; chip phiên bản / màu xuống hàng khi hết chỗ |
| ≥ 1024 | Popup 480 × tối đa 640; như mobile |

| Trường | Giới hạn | Tràn thì | Trống thì |
|---|---|---|---|
| Tên máy mới | Không giới hạn | Xuống dòng, ảnh giữ 48 (S-AC8) | — |
| Tên màu trên chip | Không giới hạn | Chip dài ra, xuống hàng (S-AC8) | — |
| Số tiền | ≤ 11 ký tự | Dòng 2d `flex-wrap`: số xuống dưới nhãn | — |

| Phần tử | Vai trò | Tên đọc | Phím | Thông báo khi đổi | Tín hiệu ngoài màu |
|---|---|---|---|---|---|
| Nhóm phiên bản | radiogroup «Phiên bản máy mới» | nhãn chip | Tab · Enter / Space | `aria-checked` | Nền + viền |
| Nhóm màu | radiogroup «Màu máy mới» | tên màu (chấm màu `aria-hidden`) | Tab · Enter / Space | `aria-checked`; dòng «Màu: …» đổi | Tên màu bằng chữ |
| Bảng tạm tính | chữ thường | đọc theo dòng | — | Dòng «Dự kiến cần trả» (bảng + đáy) `aria-live="polite"` (sửa code 2026-12-11) | Dấu «−» ở 2 dòng trừ |
| Ảnh máy mới | trang trí | `alt=""` | — | — | — |

Kế thừa: ZEN `Badge`, `Chip` · WCAG 2.2 AA. Khác Core: màu xanh / đỏ mang nghĩa trừ / phải trả — đã có dấu «−» và nhãn chữ nên không phụ thuộc màu.

<!-- S4 -->
## 6. Trạng thái và ưu tiên
| Ưu tiên | Điều kiện | Hiển thị | Cho thao tác? | Đầu ra khi kích hoạt | Ca |
|---|---|---|---|---|---|
| 1 | Nhánh không tìm thấy máy (unpriced) | Khối **không hiện** — popup sang màn form | — | — | Thuộc Feature |
| 2 | `variants` rỗng / giá 0 | Thông báo thay bảng tạm tính, «Gửi thông tin» vẫn gửi (nhân viên báo giá khi gọi lại) — PDP thật không mở popup (sửa code 2026-12-11) [CẦN CHỐT: có cho gửi không] | — | — | S-AC7 |
| 3 | Giá thu + trợ giá ≥ giá mới | «Dự kiến cần trả 0đ», phần dư không hiện | Có | — | S-AC6 |
| 4 | `subsidy` = 0 | Dòng trợ giá «−0đ» | Có | — | S-AC5 |
| 5 | Máy mới ≤ 1 màu | Ẩn nhóm màu + dòng «Màu:» | Phiên bản | — | S-AC4 |
| 6 | Bình thường | Đủ thẻ + bảng 4 dòng + đáy | Đổi phiên bản, màu | Số tính lại tức thì | S-AC1, S-AC9 |

**Chuyển trạng thái**
- Bấm chip phiên bản → tên, Giá máy mới, Dự kiến cần trả (bảng + đáy) đổi; trợ giá **không đổi** (1 mức theo máy, REQ-004) (S-AC2).
- Bấm chip màu → dòng «Màu: …» đổi, giá không đổi (S-AC3).
- Đổi phiên bản / màu → **xoá siêu thị đã chọn** của popup (side effect thuộc Feature, ghi để Dev biết).

<!-- S5 -->
## 7. Tương tác và sự kiện
Khối không phát sự kiện ra ngoài; tên = `data-id`.

| Sự kiện | Element | Kích hoạt | Cho phép khi (§6) | Dữ liệu gửi ra | Số lần | Bỏ qua khi | Trang chứa xử lý |
|---|---|---|---|---|---|---|---|
| `ti-new-variant` | ![ti-new-variant](/assets/618cdd28624cfd49-160.webp) | chuột · chạm · Enter / Space | 3–6 | `{ variant }` | 1 / lần bấm | — | Xoá siêu thị đã chọn |
| `ti-new-color` | ![ti-new-color](/assets/b84386d21bb4d675-258.webp) | chuột · chạm · Enter / Space | 3, 4, 6 | `{ color }` | 1 / lần bấm | Nhóm ẩn | Xoá siêu thị đã chọn |
| `ti-old-change` | ![ti-old-change](/assets/4b2e8cd672bb6050-112.webp) | (thẻ máy cũ phía trên — xem SF-02) | — | — | — | — | Về bước 1 |

- **Phản hồi tại chỗ:** chip chọn đổi nền; số trong bảng + đáy đổi ngay, không hiệu ứng.
- **Khối KHÔNG làm:** không đổi phiên bản / màu ở PDP phía sau (lựa chọn chỉ sống trong popup) [CẦN CHỐT], không giữ giá, không áp KM / PMH khác. Việc **xoá siêu thị đã chọn** khi đổi phiên bản / màu hiện nằm trong handler của khối (`DMXTradeIn.dc.html:475-476`) — là logic của popup, Dev tách ra lớp Feature.
- **Trang chứa chịu trách nhiệm:** truyền giá SKU + trợ giá đúng, gửi phiếu kèm phiên bản / màu đã chọn · trang Feature: [FT-01](FT-01-dinh-gia-thu-cu.md)

<!-- S7 -->
## 8. QC state
Máy cũ chung: iPhone 15 128GB · Loại 1 → giá thu cao nhất 8.600.000đ (DỰNG).

| Mã | Quy tắc | Cho trước | Khi thực hiện | Phải xảy ra | Không được xảy ra | Kết quả thực tế |
|---|---|---|---|---|---|---|
| S-AC1 | §6 dòng 6 | `?case=S-AC1` | Vào bước 3 | 38.990.000đ · −8.600.000đ · −2.000.000đ · cần trả 28.390.000đ ở bảng + đáy; chip 256 GB chọn; «Màu: Đỏ Burgundy» | Số bảng ≠ số đáy | Đạt · prototype 7b9dee5 · 2026-12-11 · Claude |
| S-AC2 | Chuyển: phiên bản | `?case=S-AC2` | Bấm «512 GB» | Tên «iPhone 18 Pro 512GB», 45.990.000đ, cần trả 35.390.000đ; `ti-new-variant ×1` | Trợ giá đổi | Đạt · 2026-12-11 · Claude |
| S-AC3 | Chuyển: màu | `?case=S-AC3` | Bấm «Bạc» | «Màu: Bạc», giá giữ nguyên; `ti-new-color ×1` | Giá đổi | Đạt (cần trả 28.390.000đ giữ nguyên) · 2026-12-11 · Claude |
| S-AC4 | 5 | `?case=S-AC4` | Vào bước | Không nhóm Màu sắc, không dòng Màu | — | Đạt · 2026-12-11 · Claude |
| S-AC5 | 4 | `?case=S-AC5` | Vào bước | Trợ giá «−0đ» [CẦN CHỐT dạng hiển thị], cần trả 30.390.000đ | — | Đạt (đúng hành vi hiện tại) · 2026-12-11 · Claude |
| S-AC6 | 3 | `?case=S-AC6` | Như mới (9.100.000đ) + máy mới 4.990.000đ, trợ giá 500.000đ | Cần trả 0đ | Số âm | Đạt (0đ, ảnh thiếu → ô xám) · 2026-12-11 · Claude |
| S-AC7 | 2 | `?case=S-AC7` | Vào bước | Thông báo «Chưa có giá bán máy mới…», không bảng, đáy không có số | Giá máy mới 0đ | Đạt (sau sửa code) · 2026-12-11 · Claude |
| S-AC8 | Tràn chữ | `?case=S-AC8` | Khung 320 | Tên + chip màu xuống dòng, không tràn ngang | Tràn ngang | Đạt (cần trả 40.390.000đ) · 2026-12-11 · Claude |
| S-AC10 | §7 phím | `?case=S-AC10` | Bấm 256 GB → Tab → Enter (512 GB) → Tab×3 → Space (Bạc) | `ti-new-variant ×2`, `ti-new-color ×1`, cần trả 35.390.000đ, «Màu: Bạc» | Nhấn 1 ghi 2 | Đạt · 2026-12-11 · Claude |
| S-AC11 | §5 ngưỡng | `?case=S-AC11` (rộng 1024) | Bấm «1023 (sheet)» | Popup → sheet, số giữ 28.390.000đ | Số đổi | Đạt · 2026-12-11 · Claude |
| S-AC12 | §4 `vi` ngoài khoảng | `?case=S-AC12` (`#p=badvi`) | Vào bước | Chip 256 GB chọn, «iPhone 18 Pro 256GB», cần trả 28.390.000đ | Giá máy mới 0đ | Đạt (sau sửa code) · 2026-12-11 · Claude |
| S-AC9 | 6 biên | `?case=S-AC9` | iPhone 17 Pro Max 1TB Như mới | −28.200.000đ, cần trả 8.790.000đ | — | Đạt · 2026-12-11 · Claude |

<!-- S8 -->
## 9. Phiên bản và nơi dùng
| Feature | Bản khối đang dùng | Link (đúng bản) | Khác biệt |
|---|---|---|---|
| [FT-01 Định giá thu cũ từ PDP](FT-01-dinh-gia-thu-cu.md) | v1.0 | `DMXTradeIn.dc.html` @ 7b9dee5 | — |

| Bản | Ngày | Thay đổi | Ai chốt | Feature phải thử lại |
|---|---|---|---|---|
| v1.0 | 2026-12-11 | Tạo trang từ code prototype | [CẦN CHỐT] | — |
| v1.0 (bổ sung) | 2026-12-11 | Sửa theo audit `.handoff-audit/snowflake-SF-03-2026-12-11.md`: link màn thật, bản Core, đánh số, `vi` ngoài khoảng, side effect xoá siêu thị, ca S-AC10–12 | [CẦN CHỐT] | — |
| v1.1 | 2026-12-11 | Sửa code `DMXTradeIn.dc.html` theo audit (+ chặn PDP thiếu giá ở `DMXPDP.dc.html`) — chạy lại ca liên quan, cập nhật §3–§10 | [CẦN CHỐT] | — |
| v1.2 | 2026-12-12 | PO chốt PRD Q2: 1 số «Dự kiến cần trả» (khớp UI hiện tại) — gỡ điểm chặn, PRD lên v0.2 | PO (QC 2026-12-12) | — |

- **Nguồn quy tắc:** PRD v0.2 REQ-004, REQ-006, REQ-007, REQ-008 + QC đợt 2–19 (2026-12-11).
- **Khác biệt còn mở:** nhãn «Dự kiến cần trả» thay «Khách bù dự kiến» (QC đợt 14). 1 số thay khoảng bù đã chốt (PRD v0.2 Q2). Đã sửa code 2026-12-11: thiếu giá / `vi` sai, ảnh thiếu, `aria-live`.
- **Mã trong code:** comment `Snowflake SF-03` ở đầu khối bước 3 trong `DMXTradeIn.dc.html` (2026-12-11).
- **Xem lại khi:** chốt PRD Q5, Q6; có API trợ giá thật.

## 10. Quyết định và câu hỏi mở
| Câu hỏi | Ảnh hưởng tới triển khai | Ai trả lời | Hạn | Trạng thái |
|---|---|---|---|---|
| REQ-006 yêu cầu khoảng bù (thấp – cao), UI hiện 1 số thấp nhất — giữ bên nào? (gắn Q2) | Công thức + nội dung 2 chỗ (bảng, đáy) | PO | 2026-12-12 | **Đã chốt** (PO, QC 2026-12-12): 1 số «Dự kiến cần trả» — PRD v0.2 REQ-006 đã sửa theo |
| Giá thu + trợ giá > giá mới: phần dư xử lý sao? (Q6) | Dòng thêm «Bạn được hoàn …»? | Kinh doanh | [CẦN ĐIỀN] | Chờ quyết định |
| Máy mới thiếu giá: đã chặn ở PDP + thông báo trong khối — có cho «Gửi thông tin» không? (S-AC7) | Khách gửi phiếu không có số | Dev + PO | [CẦN ĐIỀN] | Đã sửa code, chờ chốt |
| Trợ giá 0đ: hiện «−0đ», «0đ» hay ẩn dòng? | Nội dung | PO + Designer | [CẦN ĐIỀN] | Chờ quyết định |
| Ảnh máy mới thiếu: ô xám như SF-01 | — | Designer | [CẦN ĐIỀN] | Đã sửa code, chờ xác nhận |
| Đổi phiên bản / màu trong popup có đồng bộ ngược về PDP? | Khách đóng popup thấy PDP khác lựa chọn | PO | [CẦN ĐIỀN] | Chờ quyết định |
| Dòng đáy lặp lại số «Dự kiến cần trả» của bảng — giữ cả 2? | Trùng thông tin | Designer | [CẦN ĐIỀN] | Chờ quyết định |

| Ngày | Quyết định | Người chốt |
|---|---|---|
| 2026-12-11 | 1 giá «Dự kiến cần trả» = giá mới − giá thu cao nhất − trợ giá, màu đỏ (QC đợt 9 #6 #7) | Người QC prototype [CẦN ĐIỀN tên] |
| 2026-12-11 | Đổi nhãn «Khách bù dự kiến» → «Dự kiến cần trả» (QC đợt 14 #9 #10) | Người QC prototype [CẦN ĐIỀN tên] |
