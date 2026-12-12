---
code: SF-02
name: "Chọn tình trạng máy kèm giá thu"
version: v1.2
running: "Prototype DMXTradeIn @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) — chưa có production"
status: Nháp
scope: Cục bộ
owner: "[CẦN ĐIỀN]"
platform: "Web mobile (sheet đáy < 1024) · Web desktop (popup ≥ 1024)"
preview: "/design-system/tcdm-handoff/sf-02-tinh-trang-may#muc-2"
source: "project/demos/dmx/DMXTradeIn.dc.html — bước 2 (data-id ti-old-card · ti-tier-list · ti-foot-old)"
updated: 2026-12-12
blockers: []
---

# SF-02 · Chọn tình trạng máy kèm giá thu · v1.0

> **Câu kiểm tra:** với máy cũ X (model + dung lượng) và bậc tình trạng Y khách bấm, khối phải hiện giá nào ở từng thẻ, thẻ nào chọn, giá dự kiến nào ở đáy, và có cho đi tiếp không?
> **Nhãn nội dung:** **Đã chốt** (kèm người chốt) · **Minh hoạ** · **Chờ quyết định** · **Không áp dụng**.
> `[CẦN ĐIỀN]` = thiếu thông tin · `[CẦN CHỐT]` = cần owner quyết định.
> Mọi dòng không ghi nhãn khác = **Minh hoạ: suy từ code prototype, chờ owner chốt**.

| Tiến độ | Phạm vi | Bản đặc tả | Bản đang chạy | Owner | Điểm chặn |
|---|---|---|---|---|---|
| Nháp | Cục bộ | v1.2 | Prototype @ 7b9dee5 + sửa code 2026-12-11 (chưa commit) | [CẦN ĐIỀN] | 0 (PRD Q2 đã chốt 2026-12-12) |

<!-- S1 -->
## 1. Phạm vi và lý do tồn tại
**Mục đích:** khách đã chọn máy cũ cần **tự đánh giá tình trạng máy và thấy ngay giá thu tương ứng từng bậc**, để chọn bậc sát thực tế và biết trước số tiền được trừ (PRD REQ-003, REQ-005).

**Đang dùng ở:** Popup «Định giá thu cũ» bước 2 «Chọn tình trạng máy» (sau SF-01) · mở từ [PDP iPhone 18 Pro — dòng «Thu cũ» ở khung giá](/proto/dmx/DMX%20Core%20Flow%20v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393).

| Dùng khi | Tránh dùng khi → dùng thay |
|---|---|
| Chọn 1 trong vài bậc (≤ 6), mỗi bậc có tên + mô tả + giá riêng | Chọn nhiều tiêu chí độc lập (màn, pin, vỏ) vì giá cộng dồn → bộ câu hỏi từng bước (chưa có) |
| Giá phụ thuộc máy đã chọn ở bước trước | Bậc không có giá (chỉ phân loại) → danh sách radio Core |

**Giải pháp có sẵn đã thử**

| Phương án | Đáp ứng được | Còn thiếu | Bằng chứng | Quyết định |
|---|---|---|---|---|
| Dùng nguyên Core | Radio list ZEN | Không có cột giá bên phải, thẻ chọn có nền | QC đợt 7 #5 #6: giá tách cột phải | Không đủ |
| Cấu hình / ghép Core | `SheetRadioList` (DS ĐMX) cho kiểu thẻ + chấm radio | Bản DS trong prototype chưa có comp này → dựng lại đúng thông số (bo 12, cao ≥ 52, chấm 16) | Comment code dòng 72–74 | Đang dùng (dựng lại) |
| Mở rộng Core | Thêm slot «giá / phụ chú phải» cho SheetRadioList | Cần owner DS ĐMX đồng ý | — | [CẦN CHỐT] |
| Giữ đặc thù ở sản phẩm | Quy tắc giá theo bậc, giá đáy chỉ hiện khi đã chọn | — | — | **Chọn** (Minh hoạ) |

**Xem xét dùng chung khi:** trang thu cũ độc lập (REQ-012) cần cùng danh sách bậc → đề xuất SheetRadioList có slot giá vào DS ĐMX.

<!-- S2 -->
## 2. Bản xem thử
[Mở preview](/design-system/tcdm-handoff/sf-02-tinh-trang-may#muc-2) · **Mô phỏng:** bậc tình trạng + hệ số giá DỰNG (`trade-in-data.js`, suy từ bảng FPT / CellphoneS); tới bước 2 bằng script chọn model + dung lượng.

- Chế độ: trong trang chứa (PDP) · độc lập (`SFTradeInHost.dc.html`)
- Bộ dữ liệu: `?case=S-AC1` … `?case=S-AC12` · nút Đặt lại
- Nhật ký sự kiện · khung co giãn 320–1440
- **Đánh số cấu tạo:** nút trên thanh preview — vẽ số + khung nét đứt lên đúng vùng ở §3
- Bộ dữ liệu lỗi (chưa tải, rỗng, ảnh lỗi…) nạp bằng `#data=<bộ>` ở trang chứa riêng → import map thay `trade-in-data.js` bằng `project/demos/handoff/_sf/data/<bộ>.js`, không sửa DMXTradeIn
- **Giữ bản:** preview chạy bản HEAD của `DMXTradeIn.dc.html`; spec v1.1 = `7b9dee5` + sửa code 2026-12-11 (chưa commit). Code đổi sau commit đó → so lại spec trước khi tin preview

## 3. Cấu tạo
Mở preview `?case=S-AC2` → bấm **Đánh số cấu tạo**: số trên hình khớp cột #.

**Kế thừa:**

- **ZEN Kaiz DS**
  - Bản prototype: `project/demos/_ds/zen-kaiz-design-system-fbdf9302…` (namespace `ZENKaizDesignSystem_fbdf93`, nạp ngày 2026-12-10 @ 533e0bf)
  - Tài liệu: [tab Design System](/design-system)
- **DS ĐMX `SheetRadioList`**
  - Code: `src/components/dmx-ds/molecules/SheetRadioList/SheetRadioList.tsx` @ feae9dd (2026-12-11)
  - Tài liệu: [Design System › DMX-Global](/design-system/dmx-global)
  - Bản DS trong prototype chưa có comp này → dựng lại theo thông số

**Ngoại lệ token:** ai duyệt — [CẦN ĐIỀN].

| # | Vùng | Cố định / Thay được / Tuỳ chọn | Kế thừa | Token / asset ngoại lệ + lý do | Ẩn thì bố cục |
|---|---|---|---|---|---|
| 1 | Thẻ máy cũ `ti-old-card`: ảnh 40 + «Máy cũ của bạn» + tên + dung lượng | Thay được theo SF-01 | Tự dựng | Nền `--zen-bg-accent-subtle` (QC đợt 14 #2) | — |
| 1a | Nút «Thay đổi máy cũ» `ti-old-change` | Cố định | ZEN `IconButton` flat small, icon `IconRefreshCw01Line` màu `--zen-fg-link` | — | — |
| 2 | Danh sách bậc `ti-tier-list` | Thay được (số bậc theo cấu hình) | Thông số `SheetRadioList` DS ĐMX | Chưa chọn: không nền + viền 1px `--zen-border-pale`; chọn: nền `--zen-bg-accent-subtle` + viền 0.5px `--color-border-active-accent-solid` (QC đợt 7, đợt 9 #3) | — |
| 2a | Chấm radio 16 | Cố định | SheetRadioList | Chọn viền 5px `--zen-brand`; chưa viền 2px `--zen-light-gray-8` (QC đợt 2 #10) | — |
| 2b | Tên bậc 14/20 đậm + mô tả 12/16 | Thay được | — | — | Mô tả trống → chỉ tên |
| 2c | Giá cao nhất của bậc, cột phải | Thay được | — | 14/20 đậm `--zen-positive` ở **mọi** bậc (QC đợt 13 #2), `nowrap` | — |
| 3 | Đáy «Giá thu cũ dự kiến» `ti-foot-old` trên hàng nút | Tuỳ chọn — chỉ khi đã chọn bậc | Khung nút BottomSheet dùng chung | 16/24 đậm `--zen-positive` | Không có dòng, hàng nút sát mép |

Ghi chú «Áp dụng pin từ 90%…» (`BATTERY_NOTE`) **đã bỏ khỏi UI** (QC đợt 6 #5 #10) — xem §10 vì PRD REQ-005 yêu cầu.

<!-- S3 -->
## 4. Dữ liệu vào và cấu hình
| Trường | Kiểu | Nguồn trực tiếp | Bắt buộc | Mặc định | Giá trị hợp lệ | Định dạng | Nhãn |
|---|---|---|---|---|---|---|---|
| Máy cũ `{model, cap.base}` | từ SF-01 | Lựa chọn của khách + danh mục | Có | — | `base` > 0 | — | Minh hoạ |
| `TIERS[]` `{id, name, desc, k}` | mảng | Cấu hình Tận Tâm (REQ-003); prototype 5 bậc «Như mới + Loại 1–4» | Có, ≥ 1 | — | `k` > 0; thứ tự = thứ tự hiển thị | — | Minh hoạ (PRD Q3 chưa chốt số bậc / tên bậc) |
| Giá bậc | số | Prototype: `range(base, tier)` = [cao × 0,92, cao], `cao = làm tròn 100.000 (base × k)`; thật: hệ thống nội bộ (REQ-001) | — | — | ≥ 0 | `9.100.000đ` (`toLocaleString('vi-VN') + 'đ'`) | Minh hoạ — công thức chỉ để demo, không triển khai |
| `tier` đang chọn | id | Khách bấm | Không | **null** — không chọn sẵn (QC đợt 10 #4) | id trong `TIERS` | — | Minh hoạ |

**Khi dữ liệu bất thường**

| Trường | Thiếu | Rỗng | Sai | Chưa tải | Xử lý ở |
|---|---|---|---|---|---|
| `TIERS` | — | Trang chứa thay danh sách bằng «Chưa có giá cho máy này» + nút «Để lại thông tin» (S-AC8, FT-01 R3 — sửa 2026-12-12) | `k` âm → giá âm hiển thị (chưa chặn) | Cả popup «Đang tải bảng giá…» từ bước 1, khối không hiện (S-AC12) | Lớp chuẩn bị dữ liệu |
| `desc` | Chỉ hiện tên (S-AC9) | như thiếu | — | — | Khối |
| Ảnh máy cũ | Ô icon xám 40×40 | như thiếu | Ô icon xám 40×40 (sửa code 2026-12-11) | — | Khối |
| Giá bậc = 0 | — | — | Hiện «0đ» xanh lá, vẫn cho chọn, đáy «0đ» (S-AC10) [CẦN CHỐT] | — | Lớp chuẩn bị dữ liệu |

**Cấu hình chồng nhau:** không có.

<!-- S6 -->
## 5. Bố cục, nội dung và tiếp cận
| Chiều rộng | Bố cục |
|---|---|
| < 1024 | Sheet đáy 88%; thẻ bậc full ngang, giá cột phải |
| ≥ 1024 | Popup 480 × tối đa 640; như mobile |

| Trường | Giới hạn | Tràn thì | Trống thì |
|---|---|---|---|
| Mô tả bậc | Không giới hạn | Xuống dòng; thẻ cao thêm | Ẩn dòng |
| Giá | 11 ký tự (`28.200.000đ`) | Không xuống dòng (`nowrap`), cột chữ bên trái co lại (S-AC6 ở 320px) | — |
| Tên máy cũ | Không giới hạn | Xuống dòng | — |

| Phần tử | Vai trò | Tên đọc | Phím | Thông báo khi đổi | Tín hiệu ngoài màu |
|---|---|---|---|---|---|
| Danh sách bậc | radiogroup | «Tình trạng máy» | Tab qua từng thẻ | — | — |
| Thẻ bậc | radio | tên + mô tả + giá (đọc theo thứ tự chữ) | Enter / Space | `aria-checked` | Chấm radio đặc + nền |
| Thay đổi máy cũ | button | «Thay đổi máy cũ» (aria-label + title) | Enter / Space | — | Icon |
| Giá đáy | chữ thường | «Giá thu cũ dự kiến …» | — | `aria-live="polite"` — đổi bậc thì đọc giá mới (sửa code 2026-12-11) | — |

Kế thừa: ZEN `IconButton`, thông số `SheetRadioList` DS ĐMX (tab Design System › DMX-Global) · WCAG 2.2 AA. Khác Core: radiogroup không hỗ trợ phím mũi tên.

<!-- S4 -->
## 6. Trạng thái và ưu tiên
| Ưu tiên | Điều kiện | Hiển thị | Cho thao tác? | Đầu ra khi kích hoạt | Ca |
|---|---|---|---|---|---|
| 1 | Chưa đủ model + dung lượng | Khối không hiện (popup ở bước 1) | — | — | — |
| 1a | Đủ máy cũ, `TIERS` rỗng | Thẻ máy cũ + «Chưa có giá cho máy này» (do trang chứa, [FT-01 R3](FT-01-dinh-gia-thu-cu.md)) | Nút đáy «Để lại thông tin» → form không giá | — | S-AC8 |
| 2 | Đủ máy cũ, chưa chọn bậc | 5 thẻ, giá cao nhất mỗi bậc, không giá đáy, «Tiếp tục» khoá | Chọn bậc · Thay đổi máy cũ · Quay lại | — | S-AC1, S-AC5, S-AC6 |
| 3 | Đã chọn 1 bậc | Thẻ đó nền xanh + chấm đặc; đáy «Giá thu cũ dự kiến = giá cao nhất của bậc» | Có, «Tiếp tục» mở | Sang bước Kết quả (SF-03) | S-AC2, S-AC3 |

**Chuyển trạng thái**
- Bấm thẻ khác → chỉ thẻ mới chọn, giá đáy đổi theo (S-AC3). Bấm lại thẻ đang chọn → **giữ chọn** (không bỏ chọn được, khác ô model SF-01).
- «Thay đổi máy cũ» → về bước 1, **giữ** model + dung lượng + bậc (S-AC4). Đổi máy khác rồi quay lại → bậc cũ vẫn chọn, giá tính theo máy mới [CẦN CHỐT: có nên xoá bậc?].

<!-- S5 -->
## 7. Tương tác và sự kiện
Khối không phát sự kiện ra ngoài; tên = `data-id`.

| Sự kiện | Element | Kích hoạt | Cho phép khi (§6) | Dữ liệu gửi ra | Số lần | Bỏ qua khi | Trang chứa xử lý |
|---|---|---|---|---|---|---|---|
| `ti-tier` | ![ti-tier](/assets/05b54b418bbecfbb-704.webp) | chuột · chạm · Enter / Space | 2, 3 | `{ tier, price }` | 1 / lần bấm (kể cả bấm lại thẻ đang chọn) | — | — |
| `ti-old-change` | ![ti-old-change](/assets/be3c20a131aaf7e4-112.webp) | chuột · chạm · Enter / Space | 2, 3 | — | 1 | — | Popup về bước 1 (Feature) |
| `ti-next` | ![ti-next](/assets/5186f1d8204fa2f6-360.webp) | chuột · chạm · Enter / Space | 3 | `{ label: "Tiếp tục" }` | 1 | Khoá → 0 | Popup sang bước 3 |

- **Phản hồi tại chỗ:** nền + viền + chấm radio đổi ngay; giá đáy hiện / đổi.
- **Khối KHÔNG làm:** không tự tính lại giá từ server, không lưu bậc, không chốt giá (giá chỉ tham khảo, chốt khi kiểm máy).
- **Trang chứa chịu trách nhiệm:** lấy giá bậc đúng REQ-001, chuyển bước · trang Feature: [FT-01](FT-01-dinh-gia-thu-cu.md)

<!-- S7 -->
## 8. QC state
Máy cũ chung: iPhone 15 128GB (base DỰNG 8.570.000đ).

| Mã | Quy tắc | Cho trước | Khi thực hiện | Phải xảy ra | Không được xảy ra | Kết quả thực tế |
|---|---|---|---|---|---|---|
| S-AC1 | §6 dòng 2 | `?case=S-AC1` | Vào bước | 5 thẻ: 9.100.000đ · 8.600.000đ · 7.500.000đ · 6.300.000đ · 2.600.000đ; không chọn sẵn; không giá đáy; «Tiếp tục» khoá | Bậc chọn sẵn | Đạt · prototype 7b9dee5 · 2026-12-11 · Claude |
| S-AC2 | 3 | `?case=S-AC2` | Bấm Loại 2 | Đáy «Giá thu cũ dự kiến 7.500.000đ», «Tiếp tục» mở; `ti-tier ×1` | 2 thẻ cùng chọn | Đạt · 2026-12-11 · Claude |
| S-AC3 | Chuyển: đổi bậc | `?case=S-AC3` | Bấm Như mới | Chỉ Như mới chọn, đáy 9.100.000đ | Giá đáy giữ số cũ | Đạt (log `ti-tier ×1`) · 2026-12-11 · Claude |
| S-AC4 | Chuyển: thay đổi máy | `?case=S-AC4` | Bấm «Thay đổi máy cũ» | Về bước 1, iPhone 15 + 128GB còn chọn; quay lại Loại 1 còn chọn | Mất lựa chọn | Đạt (log `ti-old-change ×1`) · 2026-12-11 · Claude |
| S-AC5 | Giá biên thấp | `?case=S-AC5` | Vào bước với iPhone 13 128GB | 5.500.000đ · 5.200.000đ · 4.600.000đ · 3.800.000đ · 1.600.000đ | — | Đạt · 2026-12-11 · Claude |
| S-AC6 | Tràn số | `?case=S-AC6` | iPhone 17 Pro Max 1TB, khung 320 | 28.200.000đ · 26.700.000đ · 23.500.000đ · 19.700.000đ · 8.000.000đ; giá 1 dòng | Giá xuống dòng / tràn | Đạt (giá) · 2026-12-11 · Claude |
| S-AC7 | A11y phím | `?case=S-AC7` | Bấm Loại 1 → Tab → Enter → Tab → Space | Mỗi lần nhấn `ti-tier` +1; focus thấy được | Nhấn 1 ghi 2 | Đạt (3 lần → ×3, Loại 3 chọn, viền focus mặc định 1px) · 2026-12-11 · Claude |
| S-AC8 | §6 dòng 1a | `?case=S-AC8` (`#data=tiers-empty`) | Vào bước | «Chưa có giá cho máy này» + nút «Để lại thông tin» | Màn trống không lý do | Khớp · sửa code 2026-12-12 · Claude |
| S-AC9 | §4 thiếu mô tả | `?case=S-AC9` (`#data=tiers-nodesc`) | Vào bước | Thẻ chỉ tên + giá | Dòng trống chiếm chỗ | Đạt · 2026-12-11 · Claude |
| S-AC10 | §4 giá 0đ | `?case=S-AC10` (`#data=tiers-zero`) | Chọn Loại 4 | [CẦN CHỐT] | — | Hiện tại: «0đ», chọn được, đáy 0đ, «Tiếp tục» mở · 2026-12-11 · Claude |
| S-AC11 | §5 ngưỡng | `?case=S-AC11` (rộng 1024, Loại 2) | Bấm «1023 (sheet)» | Popup → sheet, Loại 2 còn chọn, đáy 7.500.000đ | Mất lựa chọn | Đạt · 2026-12-11 · Claude |
| S-AC12 | §4 chưa tải | `?case=S-AC12` (`#data=loading`) | Mở | Dừng ở «Đang tải bảng giá…» bước 1 | — | Đạt · 2026-12-11 · Claude |

<!-- S8 -->
## 9. Phiên bản và nơi dùng
| Feature | Bản khối đang dùng | Link (đúng bản) | Khác biệt |
|---|---|---|---|
| [FT-01 Định giá thu cũ từ PDP](FT-01-dinh-gia-thu-cu.md) | v1.0 | `DMXTradeIn.dc.html` @ 7b9dee5 | — |

| Bản | Ngày | Thay đổi | Ai chốt | Feature phải thử lại |
|---|---|---|---|---|
| v1.0 | 2026-12-11 | Tạo trang từ code prototype | [CẦN CHỐT] | — |
| v1.0 (bổ sung) | 2026-12-11 | Sửa theo audit `.handoff-audit/snowflake-SF-02-2026-12-11.md`: link màn thật, bản Core / DS ĐMX, đánh số, bộ dữ liệu lỗi S-AC8–12, chạy S-AC3/4/7 | [CẦN CHỐT] | — |
| v1.1 | 2026-12-11 | Sửa code `DMXTradeIn.dc.html` theo audit (+ chặn PDP thiếu giá ở `DMXPDP.dc.html`) — chạy lại ca liên quan, cập nhật §3–§10 | [CẦN CHỐT] | — |
| v1.2 | 2026-12-12 | PO chốt PRD Q2: hiện 1 giá thu tối đa (khớp UI hiện tại) — gỡ điểm chặn, PRD lên v0.2 | PO (QC 2026-12-12) | — |

- **Nguồn quy tắc:** PRD v0.2 REQ-003, REQ-005 + QC đợt 2–17 (2026-12-11).
- **Khác biệt còn mở:** bỏ câu «giá tham khảo». Bậc rỗng → «Để lại thông tin» (sửa 2026-12-12, FT-01 R3). Đã sửa code 2026-12-11: `aria-live` giá đáy, ảnh máy cũ lỗi → ô xám.
- **Mã trong code:** comment `Snowflake SF-02` ở đầu khối bước 2 trong `DMXTradeIn.dc.html` (2026-12-11).
- **Xem lại khi:** chốt PRD Q1 (nguồn khoảng giá), Q3 (số bậc).

## 10. Quyết định và câu hỏi mở
| Câu hỏi | Ảnh hưởng tới triển khai | Ai trả lời | Hạn | Trạng thái |
|---|---|---|---|---|
| Hiện khoảng giá (REQ-005) hay 1 giá cao nhất (QC đợt 7 #5)? = PRD Q2 | Cột giá, giá đáy, cách tính SF-03 | PO | 2026-12-12 | **Đã chốt** (PO, QC 2026-12-12): 1 giá tối đa — PRD v0.2 REQ-005 đã sửa theo |
| Câu «giá tham khảo, chốt khi kiểm máy tại siêu thị» (REQ-005 AC3) đã bỏ khỏi bước này — đặt lại ở đâu? | Thiếu cảnh báo pháp lý / kỳ vọng giá | PO | [CẦN ĐIỀN] | Chờ quyết định |
| Đổi máy cũ có xoá bậc đã chọn? | Khách quên chọn lại bậc cho máy mới | PO | [CẦN ĐIỀN] | Chờ quyết định |
| Bậc có giá 0đ (máy quá cũ) có cho chọn? | Luồng thu 0đ | Tận Tâm | [CẦN ĐIỀN] | Chờ quyết định |
| Số bậc + tên bậc (Q3) | Số thẻ, nội dung | Tận Tâm | [CẦN ĐIỀN] | Chờ quyết định |

| Ngày | Quyết định | Người chốt |
|---|---|---|
| 2026-12-11 | Không chọn sẵn bậc tình trạng (QC đợt 10 #4) | Người QC prototype [CẦN ĐIỀN tên] |
| 2026-12-11 | Giá mọi bậc màu xanh lá (QC đợt 13 #2) | Người QC prototype [CẦN ĐIỀN tên] |
