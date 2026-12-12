---
code: SF-01
name: "Chọn model máy cũ"
version: v1.1
running: "Prototype DMXTradeIn @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) — chưa có production"
status: Nháp
scope: Cục bộ
owner: "[CẦN ĐIỀN]"
platform: "Web mobile (sheet đáy < 1024) · Web desktop (popup ≥ 1024)"
preview: "/design-system/tcdm-handoff/sf-01-chon-model-may-cu#muc-2"
source: "project/demos/dmx/DMXTradeIn.dc.html — bước 1 (data-id ti-search · ti-model-list · ti-cap-list · ti-not-found)"
updated: 2026-12-11
blockers: []
---

# SF-01 · Chọn model máy cũ · v1.0

> **Câu kiểm tra:** với từ khoá X (hoặc không có) và thao tác chọn ô model / chip dung lượng Y, khối phải hiển thị danh sách nào, ô nào đang chọn, và có cho đi tiếp không?
> **Nhãn nội dung:** **Đã chốt** (kèm người chốt) · **Minh hoạ** (khác sản phẩm ở đâu) · **Chờ quyết định** (câu hỏi · ai trả lời · hạn) · **Không áp dụng** (lý do).
> `[CẦN ĐIỀN]` = thiếu thông tin · `[CẦN CHỐT]` = cần owner quyết định.
> Mọi dòng không ghi nhãn khác = **Minh hoạ: suy từ code prototype, chờ owner chốt**.

| Tiến độ | Phạm vi | Bản đặc tả | Bản đang chạy | Owner | Điểm chặn |
|---|---|---|---|---|---|
| Nháp | Cục bộ | v1.1 | Prototype @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) | [CẦN ĐIỀN] | 0 (S-AC10 đã sửa code 2026-12-11) |

<!-- S1 -->
## 1. Phạm vi và lý do tồn tại
**Mục đích:** khách muốn đổi máy cũ lấy máy mới cần **xác định đúng model + dung lượng máy cũ** khi mở popup định giá từ PDP, để hệ thống tra được giá thu (PRD REQ-002, REQ-005).

**Đang dùng ở:** Popup «Định giá thu cũ» bước 1 «Chọn máy cũ» · mở từ [PDP iPhone 18 Pro — dòng «Thu cũ» ở khung giá](/proto/dmx/DMX%20Core%20Flow%20v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393) (điện thoại / máy tính bảng).

| Dùng khi | Tránh dùng khi → dùng thay |
|---|---|
| Chọn 1 máy từ danh mục có cấu trúc model → dung lượng, có tìm theo tên | Chọn biến thể máy MỚI (phiên bản / màu) vì giá đi theo SKU bán, không theo danh mục thu → chip phiên bản của SF-03 |
| Danh mục ngắn có «phổ biến» làm mặc định | Chọn sản phẩm từ hàng nghìn SKU có lọc nhiều chiều → ô tìm + listing chuẩn của site |

**Giải pháp có sẵn đã thử**

| Phương án | Đáp ứng được | Còn thiếu | Bằng chứng | Quyết định |
|---|---|---|---|---|
| Dùng nguyên Core | Input (ô tìm), Chip (dung lượng), EmptyState (không thấy) có sẵn ở ZEN | Không có component «danh sách chọn 1 có ảnh + xổ lựa chọn con ngay dưới ô» | QC đợt 2 #7 yêu cầu chip dung lượng trượt xuống ngay dưới ô model đã chọn | Không đủ |
| Cấu hình / ghép Core | Ghép Input + Chip + EmptyState | Ô model (ảnh 40 + tên + mũi tên, role radio + aria-expanded) dựng riêng | Code: `ti-model` là `<button>` tự dựng, không phải comp DS | Đang dùng cho phần Core |
| Mở rộng Core | — | Chưa có nơi dùng thứ 2 | — | Chưa |
| Giữ đặc thù ở sản phẩm | Quy tắc «bấm lại để đóng», «1 dung lượng thì tự chọn», nhận diện ngành không nhận thu | — | — | **Chọn** (Minh hoạ, chờ owner) |

**Xem xét dùng chung khi:** có màn thứ 2 cần chọn model → biến thể có ảnh (vd trang thu cũ độc lập REQ-012, so sánh máy). Khi đó tách «ô chọn có lựa chọn con xổ dưới» thành pattern.

<!-- S2 -->
## 2. Bản xem thử
[Mở preview](/design-system/tcdm-handoff/sf-01-chon-model-may-cu#muc-2) · **Mô phỏng:** danh mục 16 model + giá DỰNG (`trade-in-data.js`), ảnh model THẬT TGDĐ; trạng thái của ca dựng bằng script bấm / gõ trong iframe.

- Chế độ: **trong trang chứa** (PDP thật, tự bấm «Thu cũ») · **độc lập** (`SFTradeInHost.dc.html` chạy component thật DMXTradeIn)
- Bộ dữ liệu: `?case=S-AC1` … `?case=S-AC17` (id = mã ca §8) · nút **Đặt lại**
- Nhật ký sự kiện cạnh preview (tên = data-id, đếm số lần) · khung co giãn 320–1440 + nút 375 / 1023 / 1024 / 1280
- **Đánh số cấu tạo:** nút trên thanh preview — vẽ số + khung nét đứt lên đúng vùng ở §3
- Bộ dữ liệu lỗi (chưa tải, rỗng, ảnh lỗi…) nạp bằng `#data=<bộ>` ở trang chứa riêng → import map thay `trade-in-data.js` bằng `project/demos/handoff/_sf/data/<bộ>.js`, không sửa DMXTradeIn
- **Giữ bản:** preview chạy bản HEAD của `DMXTradeIn.dc.html`; spec v1.1 = `7b9dee5` + sửa code 2026-12-11 (chưa commit). Code đổi sau commit đó → so lại spec trước khi tin preview

## 3. Cấu tạo
Mở preview `?case=S-AC2` (vùng 1–5) hoặc `?case=S-AC7` (vùng 6) → bấm **Đánh số cấu tạo**: số trên hình khớp cột #.

**Kế thừa:**

- **ZEN Kaiz DS**
  - Bản prototype: `project/demos/_ds/zen-kaiz-design-system-fbdf9302…` (namespace `ZENKaizDesignSystem_fbdf93`, nạp ngày 2026-12-10 @ 533e0bf)
  - Tài liệu: [tab Design System](/design-system).

**Ngoại lệ token:** ai duyệt — [CẦN ĐIỀN] (hiện chỉ có ghi chú QC theo đợt trong code, chưa có người duyệt).

| # | Vùng | Cố định / Thay được / Tuỳ chọn | Kế thừa (Core · bản · link) | Token / asset ngoại lệ + lý do | Ẩn thì bố cục |
|---|---|---|---|---|---|
| 1 | Ô tìm `ti-search` + nút xoá × `ti-search-clear` | Cố định; nút × chỉ hiện khi có chữ | ZEN `Input` size small (cao 40) | Nút × trần 20×20 — IconButton DS nhỏ nhất 40×40 tràn ô trailing (QC đợt 2 #6). Vùng bấm nới ra 28×28 bằng `::before` inset −4px (WCAG 2.5.8 ≥ 24×24) (sửa code 2026-12-11). Viền khi không focus `inset 1px --zen-border` | — |
| 2 | Tiêu đề danh sách | Thay được: «Model phổ biến» / «Kết quả cho “q”» | — | 14/20 | Ẩn cùng vùng 3 khi không thấy |
| 3 | Danh sách model `ti-model-list` (tối đa 9 ô) | Thay được theo dữ liệu | Tự dựng (radiogroup) | Ô: nền `--zen-bg-pale`; đang chọn nền `--zen-bg` + viền 1px `--color-border-active-accent-solid` (QC đợt 14 #7, đợt 16 #1) | — |
| 3a | Ảnh model 40×40 `ti-model-img` | Tuỳ chọn | — | Thiếu ảnh → ô icon xám cùng cỡ | Giữ chỗ 40 |
| 3b | Mũi tên | Cố định | — | Xoay 180° khi mở, 200ms | — |
| 4 | Chip dung lượng `ti-cap-list` (xổ ngay dưới ô đang chọn) | Tuỳ chọn — chỉ khi có model chọn | ZEN `Chip` xsmall secondary | Đang chọn nền `--zen-bg-accent-subtle` + viền 0.5px (QC đợt 9 #3) | Ẩn hẳn, ô model co lại |
| 5 | Nút đáy `ti-next` | Cố định (thuộc khung popup) | ZEN `Button` primary medium full ngang | — | — |
| 6 | Không thấy `ti-not-found` + nút «Tìm lại…» `ti-not-found-retry` | Tuỳ chọn | ZEN `EmptyState` small + `Button` flat small | — | Thay chỗ vùng 2–3 |

<!-- S3 -->
## 4. Dữ liệu vào và cấu hình
| Trường | Kiểu | Nguồn trực tiếp | Bắt buộc | Mặc định | Giá trị hợp lệ | Định dạng | Nhãn |
|---|---|---|---|---|---|---|---|
| `MODELS[]` `{id, name, cate, img, caps[]}` | mảng | Danh mục thu — hệ thống nội bộ (REQ-001/002); prototype: `trade-in-data.js` | Có | — | `cate` ∈ `dien-thoai`, `may-tinh-bang` | `name` chuỗi hiển thị nguyên | Minh hoạ (DỰNG) |
| `caps[]` `{cap, base}` | mảng | Như trên | Có, ≥ 1 | — | `cap` dạng `128GB`, `1TB` | nguyên văn | Minh hoạ |
| `POPULAR[]` | mảng tên model | Cấu hình — [CẦN CHỐT] ai cấu hình | Không | 6 model cố định trong prototype | tên có trong `MODELS` (tên lạ bị bỏ qua) | — | Minh hoạ |
| `NOT_ACCEPTED` | biểu thức khớp từ khoá | Cấu hình ngành không nhận | Không | `macbook|laptop|máy tính xách tay|pc|máy tính bàn|imac` | — | không phân biệt hoa thường | Minh hoạ (REQ-002 AC3) |
| `q` từ khoá | chuỗi | Khách gõ | Không | `''` | bất kỳ | so khớp: mọi từ (tách khoảng trắng) đều nằm trong tên, không phân biệt hoa thường; **có phân biệt dấu** | Minh hoạ |

**Khi dữ liệu bất thường**

| Trường | Thiếu | Rỗng | Sai | Chưa tải | Xử lý ở |
|---|---|---|---|---|---|
| `MODELS` | — | Mọi từ khoá → «Chưa có kết quả»; danh sách phổ biến rỗng, vẫn hiện tiêu đề «Model phổ biến», không thông báo (S-AC16) [CẦN CHỐT] | — | Hiện «Đang tải bảng giá…» thay cả bước, nút đáy ẩn (S-AC15). Tải lỗi: chỉ log console, kẹt ở trạng thái này [CẦN CHỐT] | Khối |
| `img` | Ô icon xám 40×40 (S-AC17, iPhone 13) | như thiếu | Ô icon xám 40×40 — `onError` ghi link lỗi rồi đổi sang ô xám (S-AC17, iPhone 15) (sửa code 2026-12-11) | — | Khối |
| `caps` | — | Ô mở nhưng không có chip, không thể đi tiếp — nên loại model ở lớp chuẩn bị dữ liệu | — | — | Lớp chuẩn bị dữ liệu |
| `POPULAR` tên lạ | Bỏ qua tên đó | — | — | — | Khối |

**Cấu hình chồng nhau:** từ khoá vừa «không thấy» vừa khớp `NOT_ACCEPTED` → luôn hiện thông báo ngành không nhận (§6 dòng 2 thắng dòng 3).

<!-- S6 -->
## 5. Bố cục, nội dung và tiếp cận
| Chiều rộng | Bố cục |
|---|---|
| < 1024 | Trong sheet đáy cao 88%, đệm ngang theo sheet; ô model full ngang |
| ≥ 1024 | Trong popup rộng 480, cao tối đa 640; khối giống hệt bản mobile |

| Trường | Giới hạn | Tràn thì | Trống thì |
|---|---|---|---|
| Tên model | Không giới hạn | Xuống dòng trong cột chữ, ảnh + mũi tên giữ cỡ | Không hiển thị ô (dữ liệu sai) |
| Từ khoá trong tiêu đề EmptyState | Không giới hạn | Xuống dòng (S-AC11) | — |
| Số ô | Tối đa 9 (`slice(0, 9)`) | Ô thứ 10 trở đi không hiện, **không có «xem thêm»** [CẦN CHỐT] | — |

| Phần tử | Vai trò | Tên đọc | Phím | Thông báo khi đổi | Tín hiệu ngoài màu |
|---|---|---|---|---|---|
| Ô tìm | textbox | «Tìm tên máy cũ» | gõ | Tiêu đề danh sách («Model phổ biến» / «Kết quả cho …») có `aria-live="polite"` (sửa code 2026-12-11) | — |
| Nút × | button | «Xoá từ khoá» | Enter / Space | — | Icon |
| Danh sách | radiogroup | «Chọn model máy cũ» | Tab qua từng ô (không dùng mũi tên) | — | — |
| Ô model | radio + `aria-expanded` | tên model | Enter / Space chọn / bỏ chọn | `aria-checked`, `aria-expanded` đổi | Viền + mũi tên xoay |
| Chip dung lượng | radio trong radiogroup «Dung lượng máy cũ» | `128GB`… | Enter / Space | `aria-checked` | Nền + viền |

Kế thừa: ZEN Kaiz `Input` · `Chip` · `EmptyState` · `Button` (bản `_ds` trong repo, sync `scripts/sync-zen.mjs`) · Chuẩn áp dụng: WCAG 2.2 AA. Điểm khác Core: ô model tự dựng, radiogroup không hỗ trợ phím mũi tên (khác mẫu ARIA radiogroup) [CẦN CHỐT].

<!-- S4 -->
## 6. Trạng thái và ưu tiên
Nhiều điều kiện cùng đúng → **dòng trên thắng**.

| Ưu tiên | Điều kiện | Hiển thị | Cho thao tác? | Đầu ra khi kích hoạt | Ca |
|---|---|---|---|---|---|
| 1 | Dữ liệu danh mục chưa tải | «Đang tải bảng giá…», ẩn ô tìm + danh sách + nút đáy | Không | — | S-AC15 |
| 2 | Có từ khoá, không khớp model nào, khớp `NOT_ACCEPTED` | EmptyState «Chưa nhận thu laptop / máy tính» + nút «Tìm lại…» | Nút đáy «Tiếp tục» **khoá** — *trừ khi đã chọn model trước đó (lỗi, S-AC10)* | — | S-AC8, S-AC10 |
| 3 | Có từ khoá, không khớp model nào | EmptyState «Chưa có kết quả cho “q”» + nút «Tìm lại…» | Nút đáy đổi thành «Để lại thông tin», **mở** | Sang nhánh để lại thông tin (thuộc Feature) | S-AC7, S-AC11 |
| 4 | Có từ khoá, có kết quả | «Kết quả cho “q”» + tối đa 9 ô | Có | — | S-AC6 |
| 5 | Không từ khoá | «Model phổ biến» 6 ô | Có | — | S-AC1 |
| 5a | (trong 4–5) có model chọn, chưa chọn dung lượng | Ô mở + chip, «Tiếp tục» khoá | Chip | — | S-AC2 |
| 5b | Có model + dung lượng | «Tiếp tục» mở | Có | Sang bước Tình trạng (SF-02) | S-AC3, S-AC4 |
| 5c | Đổi từ khoá khi đã chọn model, model không còn trong danh sách mới | Bỏ chọn model + dung lượng | «Tiếp tục» khoá | — | S-AC10 (sửa code 2026-12-11) |

**Chuyển trạng thái**
- Bấm ô chưa chọn → chọn model đó, bỏ dung lượng cũ; model có **đúng 1 dung lượng** → tự chọn luôn (S-AC4).
- Bấm lại ô đang chọn → bỏ chọn model + dung lượng (S-AC5).
- Đổi từ khoá (gõ hoặc bấm ×) → model đang chọn không còn trong danh sách mới thì bỏ chọn model + dung lượng; còn trong danh sách (vd gõ «iphone 1» khi đang chọn iPhone 15) thì giữ (sửa code 2026-12-11). Minh hoạ: hành vi sau sửa code, chờ owner chốt.
- Bấm «Tìm lại…» hoặc × → xoá từ khoá, về dòng 5.

<!-- S5 -->
## 7. Tương tác và sự kiện
Khối **không phát sự kiện ra ngoài**: mọi thao tác đổi trạng thái nội bộ của popup. Tên dưới đây = `data-id`, dùng cho nhật ký preview và cho Dev đặt tên handler.

| Sự kiện | Element | Kích hoạt | Cho phép khi (§6) | Dữ liệu gửi ra | Số lần | Bỏ qua khi | Trang chứa xử lý |
|---|---|---|---|---|---|---|---|
| `ti-search` | ![ti-search](/assets/06f954a0d3de06cb-704.webp) | gõ vào ô tìm | dòng 2–5 | `{ value }` | Mỗi lần đổi chữ (preview gom 400ms) | — | — |
| `ti-search-clear` | ![ti-search-clear](/assets/5275b643f8c76f30-72.webp) | chuột · chạm · Enter / Space | có chữ | — | 1 / lần bấm | Không có chữ (nút ẩn) | — |
| `ti-model` | ![ti-model](/assets/da898dacd515c127-704.webp) | chuột · chạm · Enter / Space | dòng 4–5 | `{ model, wasOpen }` | 1 / lần bấm | — | — |
| `ti-cap` | ![ti-cap](/assets/faa8e491bbd472ab-150.webp) | chuột · chạm · Enter / Space | dòng 5a–5b | `{ cap }` | 1 / lần bấm | — | — |
| `ti-not-found-retry` | ![ti-not-found-retry](/assets/8e4c7b09699ef6b5-448.webp) | chuột · chạm · Enter / Space | dòng 2–3 | — | 1 | — | — |
| `ti-next` | ![ti-next](/assets/0be93128e8475f5e-704.webp) | chuột · chạm · Enter / Space | 3, 5b | `{ label }` | 1 | Nút khoá → 0 | Popup chuyển bước (Feature) |

- **Phản hồi tại chỗ:** ô chọn đổi nền + viền + xoay mũi tên, chip trượt xuống dưới ô; nút × hiện khi có chữ.
- **Khối KHÔNG làm:** không gọi API tìm kiếm (lọc trên danh mục đã tải), không lưu lựa chọn, không chuyển bước.
- **Trang chứa chịu trách nhiệm:** nạp danh mục, nút đáy + chuyển bước, nhánh «Để lại thông tin» · trang Feature: [FT-01 Định giá thu cũ](FT-01-dinh-gia-thu-cu.md)

<!-- S7 -->
## 8. QC state
| Mã | Quy tắc | Cho trước | Khi thực hiện | Phải xảy ra (UI + sự kiện) | Không được xảy ra | Kết quả thực tế |
|---|---|---|---|---|---|---|
| S-AC1 | §6 dòng 5 | `?case=S-AC1` | Mở | «Model phổ biến», 6 ô, chưa chọn, «Tiếp tục» khoá | Ô nào đó chọn sẵn | Đạt · prototype 7b9dee5 · 2026-12-11 · Claude |
| S-AC2 | 5a | `?case=S-AC2` | Bấm iPhone 15 | Ô mở, 3 chip 128 / 256 / 512, chưa chip nào chọn, «Tiếp tục» khoá; `ti-model ×1` | Chip tự chọn | Đạt · 2026-12-11 · Claude |
| S-AC3 | 5b | `?case=S-AC3` | Bấm chip 128GB | Chip chọn, «Tiếp tục» mở; `ti-cap ×1` | 2 chip cùng chọn | Đạt · 2026-12-11 · Claude |
| S-AC4 | Chuyển: 1 dung lượng | `?case=S-AC4` | Gõ «oppo», bấm OPPO Find X8 | Chip 256GB tự chọn, «Tiếp tục» mở | Phải bấm chip mới đi được | Đạt · 2026-12-11 · Claude |
| S-AC5 | Chuyển: bấm lại để đóng | `?case=S-AC5` | Bấm lại iPhone 15 | Ô đóng, bỏ model + dung lượng, «Tiếp tục» khoá; `ti-model ×1 {wasOpen:true}` | Dung lượng cũ còn giữ | Đạt (Space trên ô đang mở → đóng, `wasOpen:true`) · 2026-12-11 · Claude |
| S-AC6 | 4 | `?case=S-AC6` | Gõ «iphone 16» | «Kết quả cho “iphone 16”», 3 ô, nút × hiện | — | Đạt · 2026-12-11 · Claude |
| S-AC7 | 3 | `?case=S-AC7` | Gõ «nokia 3310» | EmptyState «Chưa có kết quả…» + «Tìm lại…»; nút đáy «Để lại thông tin» mở | Nút đáy khoá | Đạt · 2026-12-11 · Claude |
| S-AC8 | 2 | `?case=S-AC8` | Gõ «macbook air» | EmptyState ngành không nhận, «Tiếp tục» khoá | Nút «Để lại thông tin» | Đạt · 2026-12-11 · Claude |
| S-AC9 | Chuyển: tìm lại | `?case=S-AC9` | Bấm «Tìm lại…» | Xoá từ khoá, về «Model phổ biến»; `ti-not-found-retry ×1` | — | Đạt (ô tìm rỗng, 6 ô, log ×1) · 2026-12-11 · Claude |
| S-AC10 | 5c | `?case=S-AC10` | Đã chọn iPhone 15 128GB rồi gõ «macbook» | EmptyState laptop, bỏ chọn iPhone 15, «Tiếp tục» khoá; gõ «iphone 1» → giữ chọn | Đi tiếp với model đã ẩn | Đạt (sau sửa code) · 2026-12-11 · Claude |
| S-AC11 | Tràn chữ | `?case=S-AC11` | Gõ câu dài | Tiêu đề EmptyState xuống dòng trong khung | Tràn ngang | Đạt · 2026-12-11 · Claude |
| S-AC13 | §5 ngưỡng | `?case=S-AC13` (rộng 1024) | Bấm nút «1023 (sheet)» | 1024: popup rộng 480 · 1023: sheet đáy, iPhone 15 vẫn mở | Mất lựa chọn khi đổi bố cục | Đạt (popup 480 → sheet, 1 ô mở) · 2026-12-11 · Claude |
| S-AC14 | §7 chạm | `?case=S-AC14` trên điện thoại thật | Chạm 1 lần iPhone 15 | `ti-model ×1`, ô mở | ×2 (chạm + click) | Chưa chạy — cần máy thật |
| S-AC15 | §6 dòng 1 | `?case=S-AC15` (`#data=loading`) | Mở | «Đang tải bảng giá…», không ô tìm, không nút đáy | Ô tìm hiện | Đạt · 2026-12-11 · Claude |
| S-AC16 | §4 `MODELS` rỗng | `?case=S-AC16` (`#data=models-empty`) | Mở | [CẦN CHỐT] — hiện tại: «Model phổ biến» + trống, «Tiếp tục» khoá | — | Đúng hành vi hiện tại · 2026-12-11 · Claude |
| S-AC17 | §4 `img` | `?case=S-AC17` (`#data=img-bad`) | Mở | iPhone 13 và iPhone 15 → ô xám 40×40 | Ảnh vỡ | Đạt (sau sửa code) · 2026-12-11 · Claude |
| S-AC12 | A11y phím | `?case=S-AC12` | Tab tới iPhone 15 → Space → Enter | Mỗi lần nhấn `ti-model` +1 (chọn rồi bỏ chọn) | Nhấn 1 lần ghi 2 | Đạt (click 1 · Space 1 · Enter 1 = 3) · 2026-12-11 · Claude |

<!-- S8 -->
## 9. Phiên bản và nơi dùng
| Feature | Bản khối đang dùng | Link (đúng bản) | Khác biệt |
|---|---|---|---|
| [FT-01 Định giá thu cũ từ PDP](FT-01-dinh-gia-thu-cu.md) | v1.0 | `DMXTradeIn.dc.html` @ 7b9dee5 | — |

| Bản | Ngày | Thay đổi | Ai chốt | Feature phải thử lại |
|---|---|---|---|---|
| v1.0 | 2026-12-11 | Tạo trang từ code prototype sau 19 đợt QC ngày 11/12 | [CẦN CHỐT] | — |
| v1.0 (bổ sung) | 2026-12-11 | Sửa theo audit `.handoff-audit/snowflake-SF-01-2026-12-11.md`: link màn thật, bản Core, đánh số cấu tạo, sửa mô tả nút ×, ca S-AC13–17 | [CẦN CHỐT] | — |
| v1.1 | 2026-12-11 | Sửa code `DMXTradeIn.dc.html` theo audit (+ chặn PDP thiếu giá ở `DMXPDP.dc.html`) — chạy lại ca liên quan, cập nhật §3–§10 | [CẦN CHỐT] | — |

- **Nguồn quy tắc:** PRD `project/docs/prd-thu-cu-doi-moi.md` v0.1 (REQ-002, REQ-005) + ghi chú QC trong code (đợt 1–19, 2026-12-11).
- **Khác biệt còn mở:** số ô tối đa 9 không có «xem thêm»; danh mục rỗng / tải lỗi chưa có thông báo. Đã sửa code 2026-12-11: S-AC10, vùng bấm nút ×, ảnh lỗi, `aria-live`.
- **Mã trong code:** comment `Snowflake SF-01` ở đầu khối bước 1 trong `DMXTradeIn.dc.html` (2026-12-11).
- **Xem lại khi:** có API danh mục thật (REQ-001) · chốt PRD Q3 · thêm trang thu cũ độc lập (REQ-012).

## 10. Quyết định và câu hỏi mở
| Câu hỏi | Ảnh hưởng tới triển khai | Ai trả lời | Hạn | Trạng thái |
|---|---|---|---|---|
| Đổi từ khoá có bỏ chọn model đang ẩn không? (S-AC10) | Hiện cho đi tiếp với máy khách không thấy | Owner khối [CẦN ĐIỀN] | Trước Sẵn sàng lập trình | Đã sửa code theo đề xuất (bỏ chọn) — chờ owner xác nhận |
| Tìm có bỏ dấu không? («điện thoại» vs «dien thoai»; siêu thị đã bỏ dấu, model chưa) | Khách gõ không dấu không ra máy có dấu trong tên | PO | [CẦN ĐIỀN] | Chờ quyết định |
| Quá 9 kết quả: thêm «xem thêm» hay gợi ý gõ cụ thể hơn? | Model thứ 10+ không chọn được | PO + Designer | [CẦN ĐIỀN] | Chờ quyết định |
| Danh sách «phổ biến» do ai cấu hình, cập nhật khi nào? | Nguồn dữ liệu | Tận Tâm / Kinh doanh | [CẦN ĐIỀN] | Chờ quyết định |
| Danh mục tải lỗi hiển thị gì? (code chỉ có «Đang tải…», lỗi chỉ log console) | Kẹt ở «Đang tải» | Dev + PO | [CẦN ĐIỀN] | Chờ quyết định |
| Radiogroup có cần phím mũi tên như mẫu ARIA? | A11y | Designer + Dev | [CẦN ĐIỀN] | Chờ quyết định |
| Nút × xoá từ khoá: vùng bấm 28×28 bằng `::before` đã thêm — có cần đổi sang IconButton DS? | WCAG 2.5.8 | Designer | [CẦN ĐIỀN] | Đã sửa code, chờ xác nhận |
| Danh mục rỗng / tải lỗi hiển thị gì? (S-AC15, S-AC16) | Khách kẹt | PO | [CẦN ĐIỀN] | Chờ quyết định |
| Kết quả tìm đổi có thông báo cho trình đọc màn hình (`aria-live`)? | A11y | Dev | [CẦN ĐIỀN] | Đã thêm `aria-live="polite"` ở tiêu đề danh sách — chờ xác nhận |

| Ngày | Quyết định | Người chốt |
|---|---|---|
| 2026-12-11 | Tách popup định giá: khối → Snowflake SF-01..03, luồng → Feature hand-off riêng | User (PO) |
