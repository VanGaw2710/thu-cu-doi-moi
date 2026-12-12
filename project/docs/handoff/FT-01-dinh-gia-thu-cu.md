---
code: FT-01
name: "Định giá thu cũ lên đời từ PDP"
release: "PRD v0.2 Phase 1B — Beta nội bộ (đợt [CẦN ĐIỀN])"
version: v1.0
status: Nháp
owner: "[CẦN ĐIỀN]"
approver: "[CẦN ĐIỀN]"
platform: "Web mobile (sheet đáy < 1024) · Web desktop (popup ≥ 1024) · TGDĐ"
build: "/design-system/tcdm-handoff/ft-01-dinh-gia-thu-cu?case=F-AC1#muc-2"
ticket: "[CẦN ĐIỀN]"
flow: project/flows/01-pdp-thu-cu/flow.md
running: "Prototype DMXTradeIn + DMXPDP @ 0c8206e + sửa code 2026-12-12 (E1, R3 — chưa commit) — chưa có production"
preview: "/design-system/tcdm-handoff/ft-01-dinh-gia-thu-cu#muc-2"
source: "project/demos/dmx/DMXTradeIn.dc.html (5 bước) · DMXPDP.dc.html:1803, 2060 (điểm vào) · trade-in-data.js (DỰNG)"
updated: 2026-12-12
blockers:
  - "CF1 · Họ tên bắt buộc (prototype) ↔ không bắt buộc (PRD REQ-011) — R7"
  - "CF2 · Chưa có hệ thống nhận yêu cầu thật: thời điểm ghi, chống gửi lặp, lỗi gửi — §6, §7"
  - "CF3 · Giá thu, bậc, trợ giá đều DỰNG — PRD Q1, Q3, Q5 chưa chốt"
---

# FT-01 · Định giá thu cũ lên đời từ PDP · v1.0

> **Câu kiểm tra:** khách đang xem máy mới trên PDP, có máy cũ là điện thoại / máy tính bảng, phải được đưa tới đâu để biết số tiền dự kiến cần trả và gửi được yêu cầu gọi lại — và khi không tìm thấy máy, nhập sai, mất mạng hay đóng giữa chừng thì phục hồi ra sao?
> **Nhãn nội dung:** **Đã chốt** (kèm người chốt) · **Minh hoạ** (khác sản phẩm ở đâu) · **Chờ quyết định** (câu hỏi · ai trả lời · hạn) · **Không áp dụng** (lý do).
> `[CẦN ĐIỀN]` = thiếu thông tin · `[CẦN CHỐT]` = cần owner quyết định.
> Mọi dòng không ghi nhãn khác = **Minh hoạ: suy từ code prototype @ 0c8206e, chờ owner chốt**. Hành vi khối nằm ở trang Snowflake — trang này chỉ giữ phần điều phối.

| Đợt | Bản | Tiến độ | Người duyệt | Owner | Ticket | Bản chạy | Điểm chặn |
|---|---|---|---|---|---|---|---|
| Phase 1B · Beta nội bộ [CẦN ĐIỀN] | v1.0 | Nháp | [CẦN ĐIỀN] | [CẦN ĐIỀN] | [CẦN ĐIỀN] | [Mục 2](#muc-2) | 3 (CF1 · CF2 · CF3) |

<!-- F1 -->
## 1. Mục tiêu, người dùng và phạm vi
**Khách vãng lai** (không cần đăng nhập) đang xem **điện thoại / máy tính bảng mới có chương trình thu cũ** trên PDP, cần **định giá máy cũ của mình** để **biết số tiền dự kiến cần trả khi lên đời và để lại SĐT cho nhân viên gọi hẹn kiểm máy** (PRD REQ-005..008, 011, 012).

- **Bắt đầu từ:** dòng «Thu cũ — Đổi mới» ở khung giá PDP (bấm cả dòng hoặc nút «Định giá»). Chỉ hiện khi máy thuộc ngành nhận thu (điện thoại, máy tính bảng) **và** phiên bản đang chọn có giá bán (`DMXPDP.dc.html:1803`). Popup mở với máy mới chọn sẵn = phiên bản + màu đang chọn ở PDP, trợ giá = mức của dòng KM.
- **Hoàn tất khi:** hệ thống của đội Online **xác nhận đã nhận yêu cầu tư vấn và trả mã yêu cầu**, và popup hiện bước «Xong» với **đúng mã đó** + họ tên + SĐT + tóm tắt máy cũ → máy mới. Bấm nút gửi **chưa** là hoàn tất.
  - **Minh hoạ:** prototype sang «Xong» ngay khi bấm, mã `TC-yymmdd-xxxx` sinh ở trình duyệt, không gửi đi đâu (`DMXTradeIn.dc.html:520`, `trade-in-data.js:109`).
- **Kết quả phụ (không phải hoàn tất):** khách xem được giá thu tối đa và «Dự kiến cần trả» rồi đóng popup — không tạo gì ở hệ thống.
- **Ngoài phạm vi đợt này:** trang thu cũ độc lập (landing), danh sách máy mới trợ giá tốt nhất (REQ-009), luồng chỉ thu cũ (REQ-013, Phase 2), báo siêu thị (REQ-014), CRM / ARB (REQ-015), thu laptop (REQ-016), tạo đơn, thanh toán, giữ hàng, giữ lịch.
- **Chọn siêu thị (REQ-010, MUST):** code còn nhưng **đang ẩn** (`showStores: false`, QC 11/12 đợt 9 #2). **Chờ quyết định:** có đưa vào đợt này không · PO · [CẦN ĐIỀN hạn] · ảnh hưởng: thêm 1 phụ thuộc API tồn kho (Q9).
- **Thay đổi so với bản trước:** bản đầu tiên.

## 2. Bản chạy
Preview bên trên = component thật `DMXTradeIn` trong trang chứa riêng (chế độ **Độc lập**) hoặc PDP iPhone 18 Pro thật (chế độ **Trong trang chứa**). Chọn kịch bản ở **QC state**, link mở thẳng: `?case=F-AC1` (repo dùng `?case=` thay `?scenario=`).

- **Điểm vào thật:** chế độ «Trong trang chứa (PDP)» → bấm dòng «Thu cũ» ở khung giá.
- **Mô phỏng:** toàn bộ giá thu, bậc tình trạng, trợ giá, danh mục máy cũ (`trade-in-data.js`, DỰNG theo bảng FPT 10/12) · mã yêu cầu sinh ở trình duyệt · **không có lời gọi máy chủ nào**.
- **Giả lập có trên bản chạy** (đổi bộ dữ liệu bằng import map, không sửa sản phẩm):
  - Bảng giá chậm / không tải được → F-AC12 (`data=loading`)
  - Bậc tình trạng không có giá → F-AC13 (`data=tiers-empty`)
  - Giá đổi giữa 2 bước (giảm 10% sau 15 giây) → F-AC14 (`data=price-drift`)
- **Chưa giả lập được:** mất mạng lúc gửi · máy chủ đã ghi nhưng mất phản hồi · bấm gửi 2 lần — prototype gửi đồng bộ, không có lời gọi để chặn. Hành vi mong muốn ở §7, ca F-AC15 để Dev / QA tự dựng trên bản tích hợp.
- **Đặt lại:** nút «Đặt lại» trên thanh preview → về F-AC1, khổ 375, chế độ Độc lập. Đổi QC state cũng nạp lại iframe từ đầu (xoá mọi lựa chọn).

| Kịch bản | Link | Mô tả |
|---|---|---|
| F-AC1 | `?case=F-AC1` | Lên đời thành công (đường chính) |
| F-AC6 | `?case=F-AC6` | Không tìm thấy máy → gửi không kèm giá |
| F-AC8 · F-AC9 | `?case=F-AC8` | Quay lại / đổi máy cũ giữa luồng |
| F-AC11 | `?case=F-AC11` | Đóng popup giữa chừng |
| F-AC12 · 13 · 14 | `?case=F-AC12` | Giả lập lỗi dữ liệu |

<!-- F2 -->
## 3. Bản đồ hành trình
Thanh bước hiện 4 chấm: **Máy cũ · Tình trạng · Kết quả · Xong**. Bên trong có 5 bước (bước 4 = form của nhánh không định giá được, hiện ở chấm 3 «Thông tin»).

| Từ | Điều kiện | Tới | Link |
|---|---|---|---|
| PDP | Bấm dòng «Thu cũ» | **B1 Máy cũ** (popup / sheet) | `?case=F-AC1` |
| B1 | Đã chọn model + dung lượng → «Tiếp tục» | **B2 Tình trạng** | `?case=F-AC8` |
| B1 | Tìm không ra model (không phải ngành bị chặn) → «Để lại thông tin» | **B4 Thông tin** (không giá) | `?case=F-AC6` |
| B1 | Từ khoá là laptop / máy tính | Ở lại B1, nút khoá — **không có đường đi tiếp** | `?case=F-AC7` |
| B2 | Đã chọn 1 bậc → «Tiếp tục» | **B3 Kết quả + form** | `?case=F-AC1` |
| B2 | Model + dung lượng chưa có bậc / giá | «Chưa có giá cho máy này» → «Để lại thông tin» → **B4 Thông tin** (không giá); Quay lại từ B4 → B2 | `?case=F-AC13` |
| B3 / B4 | Đủ SĐT hợp lệ + họ tên + đồng ý → «Gửi thông tin» | **B5 Xong** | `?case=F-AC1` |
| B3 / B4 | Thiếu / sai trường | Ở lại, báo lỗi đúng trường | `?case=F-AC2` |
| B5 | «Xong» | Đóng popup, về PDP | `?case=F-AC1` |
| Mọi bước | X / bấm nền / Esc | Đóng popup, **mất hết lựa chọn** | `?case=F-AC11` |

| Bước | Quay lại | Huỷ (X / nền / Esc) | Tải lại trang | Dữ liệu giữ / xoá |
|---|---|---|---|---|
| B1 Máy cũ | Không có nút | Đóng, xoá hết | Popup đóng, xoá hết | Giữ từ khoá + model + dung lượng khi quay về từ B2 |
| B2 Tình trạng | → B1 | Như trên | Như trên | Giữ bậc đã chọn khi quay về từ B3. Nút «Thay đổi máy cũ» → B1, **bậc vẫn giữ** (R9) |
| B3 Kết quả | → B2 | Như trên | Như trên | Giữ họ tên, SĐT, đồng ý khi qua lại B2–B3; đổi phiên bản / màu máy mới **không** đồng bộ về PDP khi đóng |
| B4 Thông tin | → B1 (bỏ qua B2) | Như trên | Như trên | Giữ từ khoá đã gõ (in vào tóm tắt) |
| B5 Xong | Không có | Đóng (yêu cầu đã gửi) | Popup đóng | Không còn gì phải giữ ở trình duyệt |

- **Nút Back của trình duyệt:** popup không ghi lịch sử → Back rời khỏi PDP, mất popup. **Chờ quyết định:** Back có nên đóng popup thay vì rời trang? · PO + Dev · [CẦN ĐIỀN hạn].
- **Đóng giữa chừng:** không hỏi lại. **Chờ quyết định** (R13): giữ lựa chọn trong phiên để mở lại tiếp tục, hay hỏi xác nhận khi đã qua B2? · PO.

<!-- F3 -->
## 4. Chi tiết từng bước
| Bước | Khối · bản | Trang chứa cấp vào | Sự kiện → trang làm tiếp | Quy tắc / lỗi | Đọc / ghi |
|---|---|---|---|---|---|
| B1 Máy cũ | [SF-01 v1.0](SF-01-chon-model-may-cu.md) | Danh mục máy cũ + model phổ biến | Chọn model + dung lượng → mở «Tiếp tục»; không thấy → «Để lại thông tin» → B4 | R1 · R2 · §7 E1 | Đọc danh mục (D1) |
| B2 Tình trạng | [SF-02 v1.0](SF-02-tinh-trang-may.md) | Bậc + giá thu theo model + dung lượng | Chọn bậc → đáy hiện «Giá thu cũ dự kiến»; «Tiếp tục» → B3 | R3 · R4 · R9 | Đọc bậc + giá (D2) |
| B3 Kết quả | [SF-03 v1.2](SF-03-tam-tinh-len-doi.md) + form liên hệ | Máy mới (phiên bản, màu, giá SKU, trợ giá) từ PDP | Đổi phiên bản / màu → tính lại; «Gửi thông tin» → kiểm form → gửi | R5 · R6 · R7 · R8 · R10 | Đọc giá SKU + trợ giá (D3, D4) · Ghi yêu cầu (W1) |
| B4 Thông tin | Form liên hệ (dùng chung B3) + tóm tắt «Chờ định giá» | Từ khoá khách gõ | «Gửi thông tin» → kiểm form → gửi | R2 · R6 · R7 · R8 | Ghi yêu cầu không giá (W1) |
| B5 Xong | EmptyState + tóm tắt yêu cầu (ZEN) | Mã yêu cầu **do máy chủ trả** | «Xong» → đóng popup | R11 | — |

- **Trạng thái do trang (popup) giữ:** bước hiện tại, máy cũ, bậc, máy mới (phiên bản, màu), họ tên, SĐT, đồng ý, cờ «không định giá được», mã yêu cầu.
- **Do khối giữ:** từ khoá tìm (SF-01), cuộn danh sách. Quy tắc riêng của từng khối xem trang Snowflake, không chép vào đây.
- **Form liên hệ** (họ tên · SĐT · đồng ý) chưa có trang Snowflake — đang dùng thẳng Input + Checkbox ZEN. **Chờ quyết định:** có cần SF riêng không · Designer.

<!-- F4 -->
## 5. Quy tắc nghiệp vụ và quyền
| Mã | Điều kiện | Dữ liệu quyết định (nguồn) | Hành động | Bị từ chối thì | Nhãn |
|---|---|---|---|---|---|
| R1 | Chỉ nhận thu điện thoại + máy tính bảng | Ngành của model (Tận Tâm, D1) | Từ khoá laptop / máy tính → báo «Chưa nhận thu laptop / máy tính» | Không có đường gửi yêu cầu | Theo PRD REQ-002 AC3 · chờ PO chốt |
| R2 | Tìm không ra model | Danh mục D1 | Cho tìm lại + «Để lại thông tin» → gửi yêu cầu **không kèm giá** | — | Theo PRD REQ-012 AC1 |
| R3 | Có model nhưng tổ hợp **chưa có bậc / giá** | Giá D2 | Không hiện số, mời «Để lại thông tin» → gửi không kèm giá (như R2) | — | Theo PRD REQ-012 AC2 · dựng 2026-12-12. **[CẦN CHỐT]** bậc có giá 0đ có tính là "không có giá" không (SF-02 S-AC10) |
| R4 | Giá thu = **mức cao nhất** của khoảng giá bậc đã chọn | D2 | Hiện 1 số | — | **Đã chốt** · PO · 2026-12-12 (PRD Q2) |
| R5 | Dự kiến cần trả = giá bán SKU − giá thu tối đa − trợ giá; âm → 0đ | D3 · D2 · D4 | 1 số, đỏ | Phần dư khi âm: **Chờ quyết định** PRD Q6 · Kinh doanh | Công thức **Đã chốt** · PO · 2026-12-12 |
| R6 | SĐT bắt buộc, 10 chữ số, bắt đầu bằng 0 (bỏ dấu cách, dấu chấm) | Khách nhập | Cho gửi | Lỗi dưới ô SĐT, không gửi | Theo PRD REQ-011 AC1–2 |
| R7 | Họ tên | Khách nhập | **[CẦN CHỐT]** prototype: bắt buộc (QC 11/12 đợt 3 #13) · PRD REQ-011: **không** bắt buộc | Prototype: lỗi dưới ô họ tên | **Chờ quyết định** · PO · trước khi giao Dev (CF1) |
| R8 | Phải tick đồng ý liên hệ + chính sách dữ liệu cá nhân | Khách tick | Cho gửi | Lỗi dưới ô đồng ý | Theo PRD REQ-011 AC5, §7 · Legal review [CẦN ĐIỀN] |
| R9 | Đổi bất kỳ lựa chọn → mọi số phía sau tính lại | — | Tính lại ngay | — | Theo PRD REQ-005 AC2. **[CẦN CHỐT]** đổi máy cũ có xoá bậc đã chọn không (prototype giữ) |
| R10 | Máy mới chọn sẵn = phiên bản + màu đang chọn ở PDP; PDP chưa có giá → không mở popup | PDP | — | — | Theo PRD REQ-007 AC2 |
| R11 | Gửi chỉ tạo **yêu cầu tư vấn**: không đơn, không thanh toán, không giữ hàng / lịch, không đăng nhập | — | — | — | Theo PRD REQ-011, §6.1 |
| R12 | Mọi giá là **giá tham khảo, chốt khi kiểm máy tại siêu thị** | — | Hiện câu này | Prototype chỉ còn badge «Giá tham khảo» ở B4 + B5 (B2, B3 đã bỏ theo QC) | **[CẦN CHỐT]** vị trí câu · PO (REQ-005 AC3) |
| R13 | Đóng popup giữa chừng | — | Prototype: xoá hết | — | **Chờ quyết định** · PO |

- **Giá trị biên:** máy rẻ (Galaxy A17 4.990.000đ) + Như mới → cần trả 0đ (xem SF-03 S-AC6) · SĐT `0901 234 567` hợp lệ, `090123` sai · từ khoá rỗng = model phổ biến.
- **Dữ liệu mới thay cũ:** giá đổi giữa 2 bước (F-AC14) — prototype dùng giá mới ở bước sau, **không báo khách**. **Chờ quyết định:** có báo «Giá vừa cập nhật» không · PO + Tận Tâm. Giá in vào yêu cầu = giá lúc bấm gửi (đề xuất).

| Hành động | Ai được làm | Không có quyền thì |
|---|---|---|
| Xem giá, định giá, gửi yêu cầu | Mọi khách, không đăng nhập | Không áp dụng — không có vai trò nào bị chặn |
| Gửi nhiều yêu cầu cùng 1 SĐT | **[CẦN CHỐT]** có giới hạn chống spam không · Đội Online | — |

<!-- F5 -->
## 6. Dữ liệu, tích hợp và tác động
| Mã | Bước | Đọc / ghi | Nguồn · nơi ghi | Hiện trạng | Mock / Thật |
|---|---|---|---|---|---|
| D1 | B1 | Đọc danh mục model + dung lượng | Đội Tận Tâm (PRD §6.3: "Có, app nội bộ") | Đã có nguồn · chưa có API cho web | **Mock** — 16 model DỰNG |
| D2 | B2 | Đọc bậc tình trạng + khoảng giá theo model + dung lượng + bậc | Đội Tận Tâm | **Đang chờ** PRD Q1 (khai 10 mốc), Q3 (số bậc) | **Mock** — giá FPT 10/12 × hệ số DỰNG |
| D3 | B3 | Đọc giá bán SKU (model + dung lượng + màu) | Hệ thống giá web hiện có | Đã có | Prototype lấy từ PDP (DỰNG, 256GB = giá thật TGDĐ 11/12) |
| D4 | PDP · B3 | Đọc trợ giá theo máy mới | Kinh doanh / ngành hàng | **Đang chờ** PRD Q5 | Lấy từ dòng KM PDP |
| W1 | B3 · B4 | **Ghi** yêu cầu tư vấn: máy cũ, dung lượng, bậc, giá thu tối đa, nhu cầu = lên đời, máy mới (SKU, màu), trợ giá, dự kiến cần trả, họ tên, SĐT, đồng ý, thời điểm gửi; nhánh không giá: từ khoá khách gõ | Hệ thống nhận yêu cầu của đội Online (luồng gọi lại hiện tại) | Đã có hệ thống · **chưa xác nhận** nhận đủ trường mới | **Mock** — không ghi, mã sinh ở trình duyệt |

- **Thời điểm ghi:** chỉ 1 lần, khi bấm «Gửi thông tin» và form hợp lệ. Trước đó không ghi gì (không lưu nháp ở máy chủ).
- **Xác nhận bởi:** phản hồi của hệ thống nhận yêu cầu, kèm mã yêu cầu. UI chỉ sang «Xong» sau khi có mã.
- **Nơi bị ảnh hưởng:** danh sách gọi lại của đội Online. Siêu thị: không (REQ-014 để sau).
- **Không được làm:** tạo đơn, trừ / giữ tồn, giữ lịch, cam kết giá, ghi «gọi trong 30 phút» (PRD Q8 chưa chốt).
- **Phản hồi đến muộn / sai thứ tự:** bảng giá về sau khi khách đã đổi model → chỉ áp kết quả của lần tra mới nhất. Mã yêu cầu chỉ có 1 lần gửi nên không có thứ tự sai.
- **Cần Dev xác nhận** (chưa có API — không đặt tên endpoint):
  1. Cách web đọc D1, D2 (nguồn Tận Tâm), độ trễ cập nhật giá (PRD §6.2: nhanh hơn ~6 tiếng).
  2. Hệ thống nhận yêu cầu (W1) có nhận khoá chống gửi lặp không; nếu không, web chống bằng cách nào.
  3. W1 có đọc lại được theo khoá / SĐT để kiểm "đã ghi chưa" khi mất phản hồi không.
  4. Thời gian chờ tối đa trước khi báo lỗi gửi (đề xuất 15 giây) và khi tra giá (đề xuất 10 giây).

<!-- F6 -->
## 7. Ngoại lệ và phục hồi
| Mã | Bước | Lỗi | Người dùng thấy | Làm tiếp | Dữ liệu giữ | Chống lặp | Focus về | Bản chạy |
|---|---|---|---|---|---|---|---|---|
| E1 | Mở popup | Bảng giá / danh mục chậm hoặc không tải được | «Đang tải bảng giá…»; lỗi hoặc quá 10 giây → «Chưa tải được bảng giá · Kiểm tra kết nối mạng rồi thử lại.» + «Thử lại» (dựng 2026-12-12) | Thử lại · đóng popup | Chưa có lựa chọn nào | Bảng về muộn sau khi đã báo lỗi vẫn được nhận | **[CẦN CHỐT]** chưa dời focus vào «Thử lại» | F-AC12 |
| E2 | B2 | Bậc rỗng / tổ hợp không có giá | Theo R3: «Chưa có giá cho máy này» + nút đáy «Để lại thông tin» → B4 (dựng 2026-12-12) | Gửi không giá | Máy cũ đã chọn (in vào tóm tắt B4) | — | **[CẦN CHỐT]** | F-AC13 |
| E3 | B3–B4 | Form thiếu / sai | Lỗi đỏ dưới đúng ô (SĐT, họ tên, đồng ý) | Sửa rồi gửi lại | Mọi giá trị đã nhập | — | **[CẦN CHỐT]** ô lỗi đầu tiên (hiện tại: không dời focus) | F-AC2..5 |
| E4 | B3–B4 | Mất mạng / máy chủ lỗi khi gửi | **Đề xuất:** nút đổi «Đang gửi…» và khoá; lỗi → thông báo đỏ trên nút «Chưa gửi được, kiểm tra mạng rồi thử lại» | «Gửi lại» | Toàn bộ form + lựa chọn | Khoá nút khi đang gửi · dùng 1 khoá chống lặp cho mọi lần gửi lại | Thông báo lỗi (role alert) | **Chưa giả lập được** — F-AC15 |
| E5 | B3–B4 | Máy chủ đã ghi nhưng mất phản hồi | **Đề xuất:** coi như E4; trước khi cho gửi lại, đọc lại bằng khoá chống lặp → đã có thì sang «Xong» với mã cũ | Như E4 | Như E4 | Khoá chống lặp | Như E4 | **Chưa giả lập được** — F-AC15 |
| E6 | B3–B4 | Bấm «Gửi thông tin» 2 lần | **Đề xuất:** lần 2 không tạo yêu cầu thứ 2 | — | — | Khoá nút + khoá chống lặp | — | **Chưa giả lập được** |
| E7 | B2 → B3 | Giá đổi giữa 2 bước | Hiện tại: số mới, không báo. **[CẦN CHỐT]** có báo không | Tiếp tục | — | — | — | F-AC14 |
| E8 | Mọi bước | Đóng giữa chừng | Hiện tại: mất hết (R13) | Mở lại từ đầu | Không | — | Về nút «Định giá» ở PDP **[CẦN CHỐT]** | F-AC11 |
| E9 | B1 | Ảnh model lỗi | Ô icon xám (SF-01 S-AC17) | — | — | — | — | SF-01 |

- **Không có kết quả ≠ lỗi tải:** «Chưa có kết quả cho “…”» (R2) chỉ hiện khi tra **thành công** mà rỗng. Tra lỗi → E1, không được hiện «không tìm thấy».
- **Mất phản hồi sau khi gửi:** đọc lại trước khi cho gửi lại (E5); đọc lại cũng lỗi → giữ nguyên form, báo «Chưa chắc yêu cầu đã gửi. Bạn có thể gửi lại, nhân viên sẽ không gọi trùng» — **[CẦN CHỐT]** câu chữ · Đội Online.

<!-- F7 -->
## 8. Nghiệm thu
Dữ liệu chung: máy mới iPhone 18 Pro 256GB · Đỏ Burgundy · giá 38.990.000đ · trợ giá 2.000.000đ. Máy cũ iPhone 15 128GB (Loại 1 = 8.600.000đ). Mọi giá DỰNG. «Thực tế» = Claude chạy trên bản chạy 2026-12-12 — **chỉ xác nhận prototype làm đúng như mô tả hiện trạng**, chưa phải Dev / QA kiểm độc lập; ca có `[CẦN CHỐT]` vẫn chờ quyết định.

| Mã | Quy tắc | Cho trước | Khi | Phải xảy ra | Không được xảy ra | Thực tế |
|---|---|---|---|---|---|---|
| F-AC1 | R4 · R5 · R6 · R8 · R11 | `?case=F-AC1` | Chọn iPhone 15 128GB → Loại 1 → nhập «Nguyễn Văn A», 0901234567, tick đồng ý → Gửi | Xong: «Yêu cầu của bạn đã được gửi», mã phiếu, họ tên, SĐT «0901 234 567», iPhone 15 128GB · Loại 1 → iPhone 18 Pro 256GB, Dự kiến cần trả 28.390.000đ; đáy chỉ còn «Xong». **Sản phẩm thật:** 1 yêu cầu W1 đủ trường | Sang Xong khi chưa có mã từ máy chủ | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC2 | R6 | `?case=F-AC2` | Bỏ trống SĐT → Gửi | Ở lại B3, lỗi «Nhập số điện thoại để nhân viên gọi lại» dưới ô SĐT | Gửi yêu cầu | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC3 | R6 | `?case=F-AC3` | SĐT «090123» → Gửi | Lỗi «Số điện thoại gồm 10 chữ số, bắt đầu bằng 0» | Gửi yêu cầu | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC4 | R8 | `?case=F-AC4` | Đủ họ tên + SĐT, không tick → Gửi | Lỗi «Bạn cần đồng ý để nhân viên liên hệ.» | Gửi yêu cầu | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC5 | R7 | `?case=F-AC5` | Bỏ trống họ tên → Gửi | **[CẦN CHỐT]** Hiện tại: lỗi «Nhập họ tên…», không gửi. PRD: phải gửi được | — | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC6 | R2 · R11 | `?case=F-AC6` | Gõ «nokia 3310» → «Để lại thông tin» → điền form → Gửi | B4 tóm tắt «nokia 3310 · Chờ định giá», «Chưa có giá cho máy này…»; Xong không có dòng «Dự kiến cần trả». **Sản phẩm thật:** W1 ghi từ khoá, không giá | Hiện giá 0đ | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC7 | R1 | `?case=F-AC7` | Gõ «macbook» | «Chưa nhận thu laptop / máy tính», nút «Tiếp tục» khoá | Có đường gửi yêu cầu | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC8 | R9 | `?case=F-AC8` | Tới B3 → «Quay lại» | B2: Loại 1 vẫn chọn, đáy 8.600.000đ. Quay lại lần nữa → B1: iPhone 15 + 128GB vẫn chọn | Mất lựa chọn | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC9 | R9 | `?case=F-AC9` | Ở B3 bấm «Thay đổi máy cũ» → chọn iPhone 13 128GB → Tiếp tục | B2 giá theo iPhone 13 (Loại 1 = 5.200.000đ). **[CẦN CHỐT]** Hiện tại Loại 1 còn chọn sẵn | Giữ giá của iPhone 15 | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC10 | R5 · R9 | `?case=F-AC10` | Ở B3 chọn «512 GB» → điền form → Gửi | Bảng + đáy: 45.990.000đ, cần trả 35.390.000đ; Xong ghi «iPhone 18 Pro 512GB». **[CẦN CHỐT]** PDP có đổi theo khi đóng không | Gửi giá của 256 GB | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC11 | R13 | `?case=F-AC11` | Ở B3 bấm X | Popup đóng ngay, nhật ký `ti.onClose` ×1; mở lại (chế độ PDP) → B1 trống | — | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC12 | E1 | `?case=F-AC12` | Bảng giá không về · đợi 10 giây · bấm «Thử lại» | «Đang tải…» → «Chưa tải được bảng giá» + «Thử lại» → bấm: nạp lại được, hiện «Model phổ biến» | Hiện «Chưa có kết quả» · treo «Đang tải» mãi | Khớp · sửa code 2026-12-12 · Claude |
| F-AC13 | R3 · E2 | `?case=F-AC13` | Chọn iPhone 15 128GB → Tiếp tục, bậc rỗng → «Để lại thông tin» → Quay lại | B2 «Chưa có giá cho máy này», nút đáy «Để lại thông tin» → B4 tóm tắt «iPhone 15 128GB · Chờ định giá», chấm «Thông tin»; Quay lại → B2 | Khách kẹt · hiện giá 0đ | Khớp · sửa code 2026-12-12 · Claude |
| F-AC14 | E7 | `?case=F-AC14` | Ở B2 chọn Loại 1 (đáy 8.600.000đ), đợi 15 giây → Tiếp tục | B3 giá thu 7.700.000đ, cần trả 29.290.000đ. **[CẦN CHỐT]** có báo khách không | — | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |
| F-AC15 | E4 · E5 · E6 | Bản tích hợp, chặn mạng (DevTools Offline) | Điền đủ → Gửi | Nút «Đang gửi…» khoá; lỗi đỏ + «Gửi lại»; form giữ nguyên; gửi lại sau khi máy chủ đã ghi → không có yêu cầu thứ 2 | 2 yêu cầu cho 1 lần khách gửi · sang Xong khi lỗi | Chưa giả lập được trên prototype |
| F-AC16 | — | `?case=F-AC16` | Như F-AC1 ở khổ 1024 | Popup giữa màn rộng 480, đi hết luồng giống bản sheet | — | Khớp mô tả (hiện trạng) · @0c8206e · 2026-12-12 · Claude |

- **Bàn phím:** Tab qua mọi ô / chip / nút theo thứ tự đọc, Enter / Space chọn (ca riêng từng khối ở SF-01..03), Esc đóng popup.

<!-- F8 -->
## 9. Quyết định và phát hành
| Phần | Giao ngay / Đợi | Đợi ai · hạn | Bản |
|---|---|---|---|
| Khung popup + điều hướng B1–B5 (§3) | Giao để dựng UI | — | v1.0 |
| Khối SF-01 · SF-02 · SF-03 | Giao để dựng UI | Theo trang SF | v1.0 · v1.0 · v1.2 |
| Nguồn D1, D2 (giá thu, bậc) | Đợi | Tận Tâm · PRD Q1, Q3 · [CẦN ĐIỀN] | — |
| Trợ giá D4 | Đợi | Kinh doanh · PRD Q5 · [CẦN ĐIỀN] | — |
| Gửi yêu cầu W1 + §7 E4–E6 | Đợi | Dev + Đội Online · xác nhận §6 «Cần Dev xác nhận» · [CẦN ĐIỀN] | — |
| Họ tên bắt buộc (R7) | Đợi | PO · trước khi giao Dev | — |
| Chọn siêu thị (REQ-010) | Đợi | PO quyết có vào đợt này · Dev PRD Q9 | — |

- **Sửa code prototype 2026-12-12** (sau audit): E1 bảng giá lỗi → «Thử lại» · R3 / E2 tổ hợp không có giá → «Để lại thông tin».
- **Khác biệt bản chạy ↔ sản phẩm:** giá / bậc / trợ giá DỰNG · mã yêu cầu sinh ở trình duyệt · không có trạng thái đang gửi / lỗi gửi · siêu thị ẩn · họ tên bắt buộc (PRD không).
- **Phụ thuộc · phần bị ảnh hưởng:** PDP (dòng Thu cũ, «Lên đời chỉ bù từ X» — X dùng máy cũ tham chiếu PRD Q4 chưa chốt) · hệ thống gọi lại của đội Online. Rollback theo PRD §8.2 (ngưỡng TBD).

| Ngày | Quyết định | Người chốt | Ảnh hưởng |
|---|---|---|---|
| 2026-12-10 | Từ PDP chỉ dựng nhu cầu Lên đời (không có bước Nhu cầu) | PO | Bỏ REQ-013 khỏi đợt này |
| 2026-12-12 | 1 giá thu tối đa + 1 số «Dự kiến cần trả» (PRD Q2) | PO | R4 · R5 |

| Vấn đề chặn | Người xử lý | Hạn |
|---|---|---|
| CF1 · Họ tên bắt buộc hay không (R7) | PO | [CẦN ĐIỀN] |
| CF2 · Hệ thống nhận yêu cầu: trường, chống lặp, đọc lại (§6) | Dev + Đội Online | [CẦN ĐIỀN] |
| CF3 · Nguồn giá thu, bậc, trợ giá thật (Q1, Q3, Q5) | Tận Tâm + Kinh doanh | [CẦN ĐIỀN] |
