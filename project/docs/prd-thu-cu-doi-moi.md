---
title: PRD — Thu cũ đổi mới trên web (định giá máy cũ, lên đời, chỉ thu cũ)
status: THẬT
type: PRD
version: "0.3"
date: 2026-12-10
changelog:
  - version: v0.3
    date: 2026-12-12
    summary: Họ tên bắt buộc khi gửi yêu cầu tư vấn (REQ-011)
  - version: v0.2
    date: 2026-12-12
    summary: Chốt Q2 — giá thu hiện 1 giá tối đa, tiền bù hiện 1 số Dự kiến cần trả (REQ-005, REQ-006, REQ-011, REQ-013)
sources:
  - project/docs/hop-2026-10-14-tom-tat.md
  - project/docs/hop-2026-10-14-transcript.md
  - project/docs/figma-demo-thu-cu.md
  - project/docs/research-doi-thu-thu-cu.md
---

# PRD — Thu cũ đổi mới trên web

> **THẬT (2026-12-10)**. Claude viết từ buổi họp 14/10/2026 và file Figma Demo.
> PRD này **không** bàn UI / UX, SEO hay đo lường. Phần giao diện xem file Figma.

## 0. ĐỌC TRƯỚC KHI VÀO NỘI DUNG

**PRD này giải quyết vấn đề gì**
Khách có máy cũ chưa tra được trên web là máy mình bán được bao nhiêu và lên đời phải bù bao nhiêu. Nguyên nhân là web dùng giá của đối tác cũ, tra chậm, thiếu máy và chưa có luồng "chỉ bán".

**TRẠNG THÁI**
**Draft**, phiên bản 0.3, ngày 2026-12-12 (bản đầu 0.1 ngày 2026-12-10). Nền tảng: web TGDĐ / ĐMX (desktop + mobile web).
Người chốt: TBD. Ngày chốt: TBD.
→ Đang là Draft nên **chưa dùng làm căn cứ triển khai**.

**Vì sao có PRD này**
Đầu tháng 10/2026, đội Tận Tâm đã đưa vào chạy app thu cũ nội bộ. Siêu thị sẽ chạy song song với app đối tác 2–3 tháng rồi cắt hẳn app đối tác. Web phải chuyển sang lấy giá của mình.
Buổi họp 14/10 chốt 2 nhu cầu cần làm (lên đời, chỉ bán), cách hiện giá bằng khoảng và thứ tự phase. Đích là xong trong tháng 12/2026.

**Yêu cầu gốc (nguyên văn)**
> từ nội dung họp và file Figma, hãy viết PRD cho tôi về dự án này nhé.
> Điều chỉnh PRD skill là chỉ ko mention về UI và SEO, đo lường nhé

**AI ĐỌC PHẦN NÀO**

| Role | Đọc bắt buộc | Bỏ qua được | Sau khi đọc thì phải làm gì |
|---|---|---|---|
| Sếp / kinh doanh duyệt | §0, §1, §2, §9 | §5, §11 | Duyệt, hoặc trả lại kèm lý do. Chốt các câu ở §9.1 |
| BA | §0–§5, §9 | — | Viết user story, rà edge case từng REQ |
| Dev web | §0, §4, §5, §6, §11 | §3 | Ước lượng, báo rủi ro tích hợp giá / tồn kho |
| Đội Tận Tâm (data giá) | §0, §5.1, §6.3 | §4 | Xác nhận dữ liệu giá có đúng cấu trúc REQ-001..003 không |
| Đội Online (gọi lại) | §0, REQ-011, §8 | §5.1 | Chuẩn bị nhận yêu cầu, quy trình gọi lại |
| QA | §0, §5, §8.2 | §1, §3 | Viết test case từ các AC |
| Design | §0, §2.3, §5 | §6 | Đối chiếu Figma với REQ (UI không nằm trong PRD) |
| AI Agent | §0, §5, §6, §11 | — | Làm theo `execution_order` ở §11 |
| **KHÔNG cần đọc** | Đội SEO / Marketing | — | SEO theo hãng tách ra tài liệu riêng (xem §2.3) |

**Đọc xong thì làm được gì**
Biết web phải tính và trả về những gì cho 2 luồng lên đời và chỉ thu cũ, dữ liệu lấy ở đâu, và phần nào còn chờ chốt.

**Phần CHƯA quyết (tính đến 2026-12-10)**
- Hệ thống khai giá ("New RB") có khai được **khoảng giá 10 mốc** không? Owner: Tận Tâm. Hạn: TBD.
- Có **báo cho siêu thị** khi khách gửi yêu cầu không? Owner: vận hành.
- Có **đẩy yêu cầu sang CRM / ARB** không? Owner: anh Quân. Đang pending.
- Bậc tình trạng: họp nói "5 loại, loại 1 cao nhất", còn Figma v3 vẽ "Như mới + Loại 1–4". Owner: Tận Tâm.
- Trợ giá đi theo **SKU máy mới** (model + dung lượng) hay theo cả **màu**? Owner: kinh doanh.
→ Không tự suy diễn phần này. Hỏi PO.

---

## 0B. TL;DR

Web thu cũ đổi mới chuyển sang **giá của mình** (đội Tận Tâm). Khách chọn máy cũ, dung lượng và tình trạng thì thấy **giá thu tối đa** (1 giá).
- Nếu lên đời: chọn máy mới để thấy trợ giá, **số tiền dự kiến cần trả** (1 số) và siêu thị còn hàng.
- Nếu chỉ bán: dừng ở giá thu.

Cuối luồng khách để lại SĐT, nhân viên Online gọi lại hẹn ra siêu thị kiểm máy. **Không tạo đơn online.** Phase 1 làm lên đời, phase 2 làm chỉ thu cũ.

---

## 1. CONTEXT & PROBLEM STATEMENT

### 1.1 Background
- Công cụ thu cũ trước đây chạy trên app và bảng giá của **đối tác ngoài**.
- App thu cũ **nội bộ** của đội Tận Tâm đã chạy từ đầu tháng 10/2026. Sau 2–3 tháng chạy song song sẽ cắt hẳn app đối tác.
- Web hiện vẫn hiện giá đối tác, nên giá trên web sẽ lệch với giá thật khi kiểm máy tại siêu thị.
- Kinh doanh **chưa đẩy truyền thông** cho tới khi web ổn.

### 1.2 Problem Statement
> **Khách** có máy cũ muốn biết bán được bao nhiêu, hoặc lên máy mới phải bù bao nhiêu.
> **Bị chặn bởi:**
> - web tra giá chậm, hay treo;
> - đã tắt ô tìm máy cũ;
> - không ra máy mới vừa bán;
> - giá lấy từ đối tác;
> - chưa có luồng chỉ bán.
>
> **Dẫn đến:** khách không có con số để quyết định ra siêu thị, và mình "thua đối thủ" ở bước tra giá.

### 1.3 Root Cause

| # | Root cause | Evidence | Confidence |
|---|---|---|---|
| 1 | Khai giá cồng kềnh: bảng rất nhiều dòng, mỗi lần up giá mất khoảng 6 tiếng | Họp 14/10 | High |
| 2 | Tìm kiếm gộp online quá nặng nên phải tắt ô search máy cũ | Họp 14/10, demo trực tiếp | High |
| 3 | Danh mục máy chậm cập nhật (không ra S26 dù đang bán) | Demo trong họp | High |
| 4 | Giá là của đối tác, không khớp app nội bộ | Họp 14/10 | High |
| 5 | Web chỉ có luồng lên đời, thiếu luồng chỉ bán | Họp 14/10; research: TGDĐ thiếu, đối thủ có | High |
| 6 | Từ PDP bấm "xem chi tiết" thì về trang chung, khách phải chọn lại máy mới | Họp 14/10, research TGDĐ | High |

---

## 2. GOALS & NON-GOALS

### 2.1 Business Goals
- Web dùng **cùng nguồn giá** với app thu cũ nội bộ, sẵn sàng **cắt app đối tác**.
- Định hướng khách sang máy mới có trợ giá tốt (đẩy bán máy mới).
- Hoàn thiện trong tháng 12/2026 để kịp mùa mua sắm đầu năm.

### 2.2 User Goals
- Biết nhanh **máy cũ bán được tối đa bao nhiêu**, đúng với tình trạng máy.
- Nếu lên đời: biết **dự kiến phải trả thêm bao nhiêu** cho máy mới cụ thể.
- Biết **siêu thị nào gần** còn máy mới để ra đúng chỗ.
- Không bị hứa giá cao rồi bị ép giá khi kiểm máy.

### 2.3 Non-Goals (không thuộc PRD này)
- **Giao diện / UX**: theo Figma, xem `figma-demo-thu-cu.md`.
- **SEO** (URL con theo hãng, nội dung riêng): tách tài liệu riêng.
- **Đo lường** (metric, tracking): không có trong PRD này.
- **Tạo đơn hàng / thanh toán online** cho thu cũ: giá chỉ để tham khảo, máy bắt buộc kiểm tại siêu thị.
- **Phiếu thẩm định giữ giá 24h** kiểu đối tác cũ: đã bỏ, không khả thi.
- **Giữ hàng máy mới** cho khách thu cũ.
- **Laptop / máy tính**: không đưa vào hệ thống mới.
- **App thu cũ nội bộ tại siêu thị**: đã chạy, PRD này chỉ đọc dữ liệu từ đó.

---

## 3. USER SEGMENT

| Segment | Hành vi | Workaround hiện tại | Pain |
|---|---|---|---|
| **Khách lên đời** (chính, phase 1) | Có điện thoại / tablet cũ, đang xem máy mới, cần biết tiền bù | Tra web đối thủ, hoặc ra siêu thị hỏi | High |
| **Khách chỉ bán** (phase 2) | Muốn bán máy cũ lấy tiền, không mua máy mới | Web chưa có luồng, phải ra siêu thị hoặc sang đối thủ | Med |

Tỷ lệ traffic: TBD.

---

## 4. USER JOURNEY

### 4.1 As-Is
Vào trang thu cũ → chọn hãng (ô search đã tắt) → không thấy máy mới vừa ra → (nếu thấy) chọn tình trạng → ra 1 con số giá của đối tác → nhập tên + SĐT → Online gọi lại.
Từ PDP: đọc 1 dòng text → "xem chi tiết" → về trang chung, chọn lại từ đầu.

### 4.2 To-Be
1. Khách vào **trang thu cũ**, hoặc bấm **định giá từ PDP** (máy mới đã chọn sẵn).
2. Tìm máy cũ, chọn dung lượng và tình trạng → thấy **giá thu tối đa**.
3. Chọn nhu cầu:
   - **Lên đời** → chọn máy mới (dung lượng, màu) → thấy trợ giá và **dự kiến cần trả** → xem siêu thị còn hàng → để lại SĐT.
   - **Chỉ thu cũ** (phase 2) → thấy khoản nhận dự kiến → để lại SĐT.
4. Online gọi lại, hẹn siêu thị → khách ra siêu thị kiểm máy, giá được chốt tại đây.

### 4.3 Entry Points
- Trang thu cũ đổi mới (landing).
- PDP máy mới (điện thoại, tablet) có chương trình thu cũ.
- Danh sách máy mới trợ giá tốt nhất trên landing (REQ-009).

---

## 5. FEATURE REQUIREMENTS

> `[MUST]` bắt buộc ở MVP · `[SHOULD]` nên có, có thể dời · `[COULD]` nếu kịp · `[WON'T]` không làm lần này.
> "Khoảng giá" = cặp (thấp nhất, cao nhất). Mọi số tiền viết dạng `2.600.000đ`.

### 5.1 Phase 1A — Dữ liệu nền (phải có trước)

**[MUST] REQ-001 — Nguồn giá thu máy cũ từ hệ thống nội bộ**
- Mô tả:
  - Web lấy giá thu từ dữ liệu của đội Tận Tâm, cùng nguồn với app thu cũ tại siêu thị.
  - Mỗi tổ hợp **model + dung lượng + bậc tình trạng** có **1 khoảng giá**.
  - Một tổ hợp model + dung lượng có tổng cộng 10 mốc giá (5 bậc × 2 đầu).
- AC:
  - [ ] Khi tra 1 tổ hợp có dữ liệu → web trả đúng khoảng giá đang có hiệu lực ở hệ thống nội bộ.
  - [ ] Khi đội Tận Tâm cập nhật giá → web thấy giá mới trong thời hạn TBD, không phải chờ cỡ 6 tiếng như hiện tại.
  - [ ] Khi tổ hợp không có giá → không hiện giá, chuyển sang luồng "không định giá được" (REQ-012).
  - [ ] Web không còn đọc giá của đối tác cũ.
- Dependency: hệ thống khai giá "New RB" (?), xem §6.3.
- Notes cho AI Agent: chưa chốt hệ thống có khai được khoảng giá không. **Không** tự suy khoảng giá từ 1 giá đơn.

**[MUST] REQ-002 — Danh mục máy cũ nhận thu**
- Mô tả:
  - Chỉ **điện thoại và máy tính bảng** có trong danh mục của hệ thống nội bộ.
  - Có tìm kiếm theo tên model.
  - Máy mới bán phải tra được ngay khi có trong danh mục.
- AC:
  - [ ] Khi gõ tên model (vd "iPhone 15 Pro Max", "S25") → trả các model khớp kèm dung lượng.
  - [ ] Khi hệ thống nội bộ thêm model mới → web tìm thấy mà không cần làm gì thêm trên web.
  - [ ] Khi tìm laptop / máy tính → không có kết quả và báo là chưa nhận thu ngành này.
  - [ ] Tìm kiếm không làm treo trang khi có nhiều người tra cùng lúc (ngưỡng TBD).
- Dependency: REQ-001.

**[MUST] REQ-003 — Bậc tình trạng máy cấu hình được**
- Mô tả:
  - Mỗi bậc tình trạng có **tên + mô tả dễ hiểu**, do đội Tận Tâm khai báo.
  - Đội Tận Tâm đổi được theo kỳ mà không cần sửa code (vd quý này 2 vết trầy là loại 2, quý sau là loại 3).
  - Nội dung phải khớp với app thu cũ nội bộ.
- AC:
  - [ ] Khi Tận Tâm sửa mô tả 1 bậc → web hiện mô tả mới, không cần deploy.
  - [ ] Số bậc, tên bậc và thứ tự bậc lấy từ cấu hình, không cố định trong code.
  - [ ] Mô tả bậc trên web giống mô tả trên app nội bộ.
- Dependency: REQ-001.
- Notes: số bậc và tên bậc đang lệch giữa họp và Figma (§0). Không cố định 5.

**[MUST] REQ-004 — Trợ giá lên đời theo máy mới**
- Mô tả: mỗi máy mới tham gia chương trình có **1 mức trợ giá**. Trợ giá đi theo máy mới, không theo máy cũ.
- AC:
  - [ ] Khi khách chọn 1 máy mới → trả đúng mức trợ giá đang có hiệu lực của máy đó.
  - [ ] Máy mới không có trợ giá → trợ giá = 0đ, vẫn tính được tiền bù.
  - [ ] Luồng chỉ thu cũ **không** cộng trợ giá.
- Dependency: nguồn trợ giá TBD (kinh doanh / ngành hàng).
- Notes: chưa chốt trợ giá đi theo model + dung lượng hay theo cả màu.

### 5.2 Phase 1B — Luồng thu cũ lên đời

**[MUST] REQ-005 — Định giá máy cũ**
- Mô tả: khách chọn **model → dung lượng → bậc tình trạng** thì nhận **giá thu tối đa** (1 giá = mức cao nhất của bậc đã chọn).
- AC:
  - [ ] Khi đủ 3 lựa chọn → trả 1 giá thu tối đa = mức cao nhất của khoảng giá đúng REQ-001.
  - [ ] Khi đổi bất kỳ lựa chọn nào → giá thu và mọi số phía sau (bù, trợ giá) tính lại.
  - [ ] Mọi giá kèm câu "giá tham khảo, chốt khi kiểm máy tại siêu thị".
  - [ ] Khách không cần đăng nhập.
- Dependency: REQ-001, REQ-002, REQ-003.
- Notes: **Đã chốt 2026-12-12 (PO, Q2):** hiện 1 giá tối đa, không hiện khoảng — đồng bộ với PDP (đã dùng giá cao nhất). Dữ liệu nguồn vẫn là khoảng (REQ-001); web chỉ lấy mức cao nhất.

**[MUST] REQ-006 — Tính tiền bù khi lên đời**
- Mô tả: **dự kiến cần trả = giá máy mới − giá thu tối đa − trợ giá**, kết quả là **1 số** (đã chốt 2026-12-12, PO, Q2).
- AC:
  - [ ] Dự kiến cần trả = giá mới − giá thu **tối đa** (REQ-005) − trợ giá.
    Ví dụ: 38.690.000đ − 20.000.000đ − 2.000.000đ = 16.690.000đ.
  - [ ] Trả kèm đủ 4 thành phần: giá máy mới, giá thu tối đa, trợ giá, dự kiến cần trả.
  - [ ] Khi giá thu + trợ giá ≥ giá máy mới → tiền bù = 0đ. Cách xử lý phần dư: **TBD**.
  - [ ] Giá máy mới là giá bán hiện hành của đúng SKU (model + dung lượng + màu) khách chọn.
- Dependency: REQ-004, REQ-005.

**[MUST] REQ-007 — Định giá từ PDP máy mới**
- Mô tả:
  - Trên PDP của máy mới có thu cũ: hiện "**bù chỉ từ X**".
  - Khách mở được luồng định giá với **máy mới đã chọn sẵn** là máy đang xem, chỉ cần chọn máy cũ.
- AC:
  - [ ] X = giá máy mới − **giá thu cao nhất của bậc cao nhất** trong các máy cũ tham chiếu − trợ giá. Máy cũ tham chiếu: **TBD**.
  - [ ] Khi mở luồng từ PDP → máy mới, dung lượng và màu lấy theo lựa chọn đang có ở PDP, khách không phải chọn lại.
  - [ ] Máy không có chương trình thu cũ → không hiện "bù chỉ từ".
- Dependency: REQ-006.
- Notes: họp đã chốt dùng giá thu **cao nhất** cho "bù chỉ từ". Còn thiếu: "cao nhất" tính trên máy cũ nào. Chưa chốt, không tự chọn.

**[MUST] REQ-008 — Chọn máy mới để lên đời**
- Mô tả: trong luồng lên đời, khách chọn hoặc đổi máy mới (model, dung lượng, màu), gồm cả điện thoại và tablet.
- AC:
  - [ ] Chỉ liệt kê máy mới đang bán và có tham gia thu cũ.
  - [ ] Đổi máy mới → trợ giá, giá mới, tiền bù và tồn kho tính lại.
- Dependency: REQ-004, REQ-006.

**[MUST] REQ-009 — Danh sách máy mới trợ giá tốt nhất**
- Mô tả: trang thu cũ có danh sách **tối đa 10 máy mới** có trợ giá tốt nhất, để khách thấy trước nên đổi lên máy nào.
- AC:
  - [ ] Danh sách sắp theo mức trợ giá giảm dần. Có ghim tay hay không: **TBD**.
  - [ ] Mỗi máy trả về: tên, giá bán, mức trợ giá.
  - [ ] Chọn 1 máy trong danh sách → máy đó thành máy mới đã chọn sẵn trong luồng lên đời.
- Dependency: REQ-004.
- Notes: Figma v4 mới có 4 máy, họp nói Top 10.

**[MUST] REQ-010 — Siêu thị còn máy mới**
- Mô tả: trong luồng lên đời, khách xem **siêu thị còn máy mới** đã chọn, lọc theo tỉnh/thành và quận/huyện, chi tiết **tới màu**.
- AC:
  - [ ] Trả danh sách siêu thị có tồn của đúng SKU (model + dung lượng + màu) trong khu vực đã chọn.
  - [ ] Siêu thị có thể chuyển hàng tới thì đánh dấu riêng (khác với còn hàng sẵn).
  - [ ] Thông tin tồn kho chỉ để **tham khảo, không giữ hàng**. Câu chữ không được hứa giữ máy hay giữ lịch.
  - [ ] Khu vực không có siêu thị còn hàng → báo không có, khách vẫn gửi được yêu cầu tư vấn.
- Dependency: API tồn kho theo siêu thị (§6.3).

**[MUST] REQ-011 — Gửi yêu cầu tư vấn thu cũ (gọi lại)**
- Mô tả:
  - Cuối luồng, khách để lại thông tin.
  - Hệ thống tạo **yêu cầu tư vấn** gửi đội Online gọi lại, hẹn siêu thị kiểm máy.
  - **Không** tạo đơn hàng, **không** thanh toán.
- AC:
  - [ ] SĐT và họ tên bắt buộc. Tỉnh/quận và siêu thị đã chọn đi kèm nếu có.
  - [ ] SĐT sai định dạng hoặc bỏ trống, họ tên bỏ trống → không gửi được, báo lỗi đúng trường.
  - [ ] Yêu cầu chứa đủ: máy cũ, dung lượng, bậc, giá thu tối đa, nhu cầu (lên đời / chỉ thu), máy mới, trợ giá, dự kiến cần trả, siêu thị đã chọn, thời điểm gửi.
  - [ ] Gửi thành công → trả **mã yêu cầu** cho khách.
  - [ ] Có câu đồng ý cho nhân viên liên hệ trước khi gửi (xem §7).
  - [ ] Không cần đăng nhập.
- Dependency: hệ thống nhận yêu cầu của đội Online (§6.3).
- Notes:
  - Figma ghi "gọi trong 30 phút". Đây là **cam kết thời gian**, cần vận hành xác nhận trước khi đưa vào.
  - Có báo cho siêu thị hay không: **chưa chốt**.

**[MUST] REQ-012 — Không định giá được**
- Mô tả: xử lý khi không tìm thấy máy, hoặc máy không có giá.
- AC:
  - [ ] Tìm không ra model → báo không tìm thấy, cho tìm lại, và vẫn cho gửi yêu cầu tư vấn (REQ-011) không kèm giá.
  - [ ] Có model nhưng thiếu giá ở bậc đã chọn → không hiện số, đề nghị để lại SĐT để được định giá.
- Dependency: REQ-002, REQ-011.

### 5.3 Phase 2 — Luồng chỉ thu cũ

**[MUST] REQ-013 — Chỉ bán máy cũ**
- Mô tả: khách chọn "chỉ thu cũ" thì nhận **số tiền nhận dự kiến** = giá thu tối đa (1 giá), **không** có trợ giá và không chọn máy mới.
- AC:
  - [ ] Kết quả = đúng giá thu tối đa của REQ-005, trợ giá = 0đ.
  - [ ] Không yêu cầu chọn máy mới, không tra tồn kho máy mới.
  - [ ] Đổi qua lại giữa "lên đời" và "chỉ thu cũ" thì giữ máy cũ đã chọn.
  - [ ] Yêu cầu gửi đi (REQ-011) ghi nhu cầu = chỉ thu cũ.
  - [ ] Chọn siêu thị kiểm máy theo tỉnh/quận: **TBD** (Figma v4 chỉ có tỉnh/quận, không có danh sách siêu thị).
- Dependency: REQ-005, REQ-011.

### 5.4 Để sau / chưa làm

- **[SHOULD] REQ-014 — Báo cho siêu thị khi có yêu cầu.** Siêu thị đã chọn nhận thông tin yêu cầu của khách. Đang chờ vận hành chốt.
- **[WON'T] REQ-015 — Đẩy yêu cầu sang CRM / ARB, ghi doanh thu online.** Pending, đầu mối anh Quân.
- **[WON'T] REQ-016 — Thu laptop / máy tính.**

---

## 6. TECHNICAL REQUIREMENTS & CONSTRAINTS

### 6.1 System Constraints
- Giá thu và bậc tình trạng chỉ đọc từ hệ thống của đội Tận Tâm. Web **không** tự khai giá.
- Chạy song song 2–3 tháng với app đối tác tại siêu thị. Trên web thì chỉ dùng giá nội bộ (REQ-001).
- Không đăng nhập, không giỏ hàng, không thanh toán trong luồng thu cũ.

### 6.2 Hiệu năng
- Tra giá, tìm máy và tính bù không được treo khi tải cao. Đây là lý do trực tiếp khiến trang hiện tại phải tắt tìm kiếm.
- Cập nhật giá phải nhanh hơn nhiều so với khoảng 6 tiếng hiện tại.
- Ngưỡng cụ thể (thời gian phản hồi, thời gian cập nhật giá): **TBD, Dev đề xuất**.

### 6.3 Dependencies

| Dependency | Loại | Đầu mối | Trạng thái |
|---|---|---|---|
| Dữ liệu giá thu (khoảng giá theo model + dung lượng + bậc) | Internal | Đội Tận Tâm | Có dữ liệu. Khai khoảng 10 mốc: **TBD** |
| Cấu hình bậc tình trạng + mô tả | Internal | Đội Tận Tâm | TBD |
| Danh mục model máy cũ | Internal | Đội Tận Tâm | Có (app nội bộ) |
| Trợ giá theo máy mới | Internal | Kinh doanh / ngành hàng | TBD |
| Giá bán máy mới theo SKU | Internal | Hệ thống giá web hiện có | Có |
| Tồn kho máy mới theo siêu thị, tới màu | Internal | TBD | TBD |
| Nhận yêu cầu tư vấn cho đội Online | Internal | Đội Online | Có (luồng gọi lại hiện tại) |
| CRM / ARB | Internal | Anh Quân | Pending, ngoài scope |

---

## 7. SECURITY & COMPLIANCE

- [x] **Có xử lý dữ liệu cá nhân** (SĐT, họ tên, khu vực) → cần Legal review theo quy định bảo vệ dữ liệu cá nhân. Phải có câu đồng ý trước khi gửi (REQ-011).
- [ ] Không thay đổi luồng thanh toán: không có thanh toán.
- [ ] Không cần age-gate.
- Câu chữ về giá phải luôn ghi rõ **giá tham khảo**, tránh bị hiểu là cam kết giá thu.

---

## 8. ROLLOUT PLAN

### 8.1 Launch Strategy

| Phase | Scope | Điều kiện chuyển | Thời gian |
|---|---|---|---|
| Beta nội bộ | Phase 1 (REQ-001..012) cho nội bộ thử | Kinh doanh + Tận Tâm duyệt luồng beta | TBD |
| Phase 1 GA | Lên đời cho toàn bộ khách web | Giá web khớp giá app nội bộ | Tháng 12/2026 (đích) |
| Phase 2 | Chỉ thu cũ (REQ-013) | Phase 1 ổn định | TBD |
| Cắt đối tác | Web và siêu thị bỏ hẳn giá đối tác | Hết 2–3 tháng chạy song song | Khoảng tháng 12/2026 – 1/2027 |

Truyền thông / quảng cáo: chỉ chạy sau khi phase 1 ổn định.

### 8.2 Rollback Criteria
> Rollback khi: giá trên web lệch giá app nội bộ, hoặc trang treo khi tra giá. Ngưỡng và cách quay về (trang cũ hay tắt tạm): **TBD**.

### 8.3 Communication
- Thông báo: đội Tận Tâm, đội Online, kinh doanh, siêu thị (nếu làm REQ-014).
- Kênh: nhóm "Thu cũ đổi mới 2026".

---

## 9. OPEN QUESTIONS & RISKS

### 9.1 Open Questions

| # | Câu hỏi | Owner | Hạn | Status |
|---|---|---|---|---|
| Q1 | "New RB" có khai được khoảng giá 10 mốc không, hay phải lấy giá ở nơi khác? | Tận Tâm | TBD | Open |
| Q2 | Trang thu cũ hiện khoảng thật hay giá cao nhất? | Kinh doanh | 2026-12-12 | **Closed** — PO chốt 1 giá tối đa + 1 số «Dự kiến cần trả» |
| Q3 | Bậc tình trạng: "5 loại, loại 1 cao nhất" hay "Như mới + Loại 1–4"? | Tận Tâm | TBD | Open |
| Q4 | "Bù chỉ từ" ở PDP tính trên máy cũ tham chiếu nào? | Kinh doanh | TBD | Open |
| Q5 | Trợ giá theo model + dung lượng hay theo cả màu? Có thời hạn không? | Kinh doanh | TBD | Open |
| Q6 | Giá thu + trợ giá > giá máy mới thì xử lý phần dư thế nào? | Kinh doanh | TBD | Open |
| Q7 | Có báo cho siêu thị khi có yêu cầu? | Vận hành | TBD | Open |
| Q8 | Cam kết "gọi lại trong 30 phút" có giữ được không? | Đội Online | TBD | Open |
| Q9 | Nguồn API tồn kho theo siêu thị tới màu? | Dev | TBD | Open |
| Q10 | Chọn hướng Figma v4 (1 trang) hay v3 (popup)? Không ảnh hưởng REQ, chỉ ảnh hưởng UI | Design / PO | TBD | Open |

### 9.2 Risks & Mitigations

| Risk | Prob | Impact | Mitigation |
|---|---|---|---|
| Hệ thống khai giá không hỗ trợ khoảng giá | Med | High | Chốt Q1 sớm. Phương án dự phòng: Tận Tâm xuất file khoảng giá riêng |
| Khách thấy giá web rồi bị thu thấp hơn tại siêu thị | Med | High | Ghi rõ là giá **tối đa**, luôn ghi "giá tham khảo, chốt khi kiểm máy", mô tả bậc rõ ràng |
| Câu chữ tồn kho / "đặt lịch" bị hiểu là giữ hàng | Med | Med | Chuẩn hoá câu chữ theo REQ-010 |
| Trễ mốc tháng 12 vì phụ thuộc dữ liệu Tận Tâm | Med | High | Làm REQ-001..003 trước, chốt nguồn dữ liệu đầu tiên |
| Siêu thị không biết khách sắp đến | High | Med | REQ-014 (SHOULD) |

---

## 10. APPENDIX

### 10.1 Glossary

| Thuật ngữ | Nghĩa trong PRD này |
|---|---|
| Thu cũ lên đời | Bán máy cũ và mua máy mới cùng lúc, được thêm trợ giá |
| Chỉ thu cũ / thu xác | Chỉ bán máy cũ lấy tiền, không mua máy mới, không có trợ giá |
| Giá thu | Số tiền mình trả cho máy cũ, theo model + dung lượng + bậc tình trạng |
| Trợ giá | Tiền giảm thêm khi lên đời, đi theo máy mới |
| Tiền bù | Khách trả thêm = giá máy mới − giá thu − trợ giá |
| Bậc / loại tình trạng | Mức tình trạng máy cũ (Loại 1…), mô tả do Tận Tâm cấu hình |
| Khoảng giá | Cặp giá thấp – cao của 1 bậc |
| Đội Tận Tâm | Đội làm app thu cũ nội bộ và nắm dữ liệu giá |
| New RB | Hệ thống khai báo giá (tên nghe từ ghi âm, cần xác nhận) |

### 10.2 Related Documents
- Họp 14/10: `project/docs/hop-2026-10-14-tom-tat.md` (tóm tắt) · `hop-2026-10-14-transcript.md` (nguyên văn)
- Figma Demo (UI): `project/docs/figma-demo-thu-cu.md`
- Research đối thủ: `project/docs/research-doi-thu-thu-cu.md`

### 10.3 Phương án đã cân nhắc nhưng không chọn

| Phương án | Vì sao loại | Khi nào xem lại |
|---|---|---|
| Hiện khoảng thật (thấp – cao) cho giá thu và tiền bù | PO chốt 2026-12-12 (Q2) dùng 1 giá tối đa + 1 số «Dự kiến cần trả», đồng bộ PDP. Bản 0.1 từng chọn khoảng thật | Nếu khách phản ánh bị thu thấp hơn giá web nhiều |
| Tạo đơn online + phiếu giữ giá 24h | Máy cũ bắt buộc kiểm tại shop, giữ giá không khả thi | Khi có quy trình CRM / ARB (REQ-015) |
| Đưa laptop vào hệ thống mới | Rủi ro BIOS / RAM bị chỉnh, chủ yếu thu xác giá thấp | Khi có quy trình kiểm laptop chuẩn |
| Giữ hàng máy mới cho khách thu cũ | Chỉ giữ khi khách đặt mua online | — |

### 10.4 Pre-write summary
Không chạy vòng hỏi trước khi viết. User yêu cầu viết luôn từ họp và Figma; luật làm việc là làm ngay, chỉ dừng hỏi khi mơ hồ. Mọi chỗ thiếu thông tin ghi **TBD** và gom vào §0 "Phần CHƯA quyết" và §9.1.
Giả định đang dùng:
1. Nền tảng là web TGDĐ / ĐMX. Figma vẽ header ĐMX.
2. Thứ tự phase theo họp: lên đời trước, chỉ thu cũ sau, dù Figma vẽ cả 2 cùng lúc.

### 10.5 Revision History

| Version | Ngày | Thay đổi | Author |
|---|---|---|---|
| 0.1 | 2026-12-10 | Bản nháp đầu từ họp 14/10 + Figma Demo | Claude (cho PO) |
| 0.2 | 2026-12-12 | Chốt Q2: 1 giá thu tối đa, 1 số «Dự kiến cần trả» — sửa REQ-005, REQ-006, REQ-011, REQ-013, rủi ro, §10.3 | Claude (PO chốt qua ghi chú QC trang SF-02 · SF-03) |
| 0.3 | 2026-12-12 | REQ-011: họ tên bắt buộc (trước đây không bắt buộc) | Claude (PO chốt qua ghi chú QC trang FT-01) |

---

## PO AUDIT CHECKLIST
- [ ] §0 đủ: trạng thái, yêu cầu gốc, bảng người đọc, phần chưa quyết
- [ ] Bảng người đọc khớp role thật
- [ ] Mỗi REQ có AC test được
- [ ] Non-Goals rõ (UI, SEO, đo lường, đơn online, laptop)
- [ ] Dependencies đã xác nhận với Tận Tâm, Online, kinh doanh
- [ ] Open Questions có owner và hạn
- [ ] Rollback criteria đã chốt ngưỡng

---

## 11. AI AGENT HANDOFF NOTE

```yaml
prd_version: "0.3"
status: "Draft"
primary_audience: "BA / Dev / AI-Agent"

execution_order:
  - phase_1a: [REQ-001, REQ-002, REQ-003, REQ-004]   # dữ liệu nền
  - phase_1b: [REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012]  # lên đời
  - phase_2:  [REQ-013]                              # chỉ thu cũ
  - later:    [REQ-014]                              # SHOULD, chờ vận hành

hard_constraints:
  - "Không tạo đơn hàng, không thanh toán, không đăng nhập trong luồng thu cũ"
  - "Không giữ hàng máy mới; tồn kho chỉ tham khảo"
  - "Giá thu và bậc tình trạng chỉ đọc từ hệ thống Tận Tâm, không hardcode, không dùng giá đối tác"
  - "Không nhận laptop / máy tính"
  - "Luồng chỉ thu cũ không cộng trợ giá"
  - "Dự kiến cần trả = giá máy mới − giá thu tối đa − trợ giá, trả 1 số (Q2 đã chốt 2026-12-12)"
  - "Giá thu hiện 1 giá tối đa (mức cao nhất của bậc), không hiện khoảng"
  - "Số tiền viết dạng 2.600.000đ (chữ đ thường)"

undecided_do_not_infer:
  - "Số bậc và tên bậc tình trạng (Q3)"
  - "Máy cũ tham chiếu cho 'bù chỉ từ' ở PDP (Q4)"
  - "Trợ giá theo màu hay không (Q5)"
  - "Phần dư khi giá thu + trợ giá > giá mới (Q6)"
  - "Báo cho siêu thị (Q7), cam kết thời gian gọi lại (Q8)"

ask_before_proceeding:
  - "Nguồn khoảng giá 10 mốc (Q1) trước khi làm REQ-001"
  - "API tồn kho theo siêu thị tới màu (Q9) trước khi làm REQ-010"

definition_of_done:
  - "Mọi AC của phase đang làm pass"
  - "Giá web khớp giá app thu cũ nội bộ trên bộ máy mẫu do Tận Tâm cung cấp"
  - "PO sign-off"
```
