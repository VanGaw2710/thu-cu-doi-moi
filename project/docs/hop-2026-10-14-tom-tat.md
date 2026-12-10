---
# THẬT (2026-12-10) — Claude diễn giải từ transcript họp 2026-10-14 (NotebookLM). Nguyên văn: hop-2026-10-14-transcript.md
title: Note — Họp 14/10 Tối ưu giao diện Thu cũ đổi mới (tóm tắt + yêu cầu)
---

# Họp 14/10/2026 — Tối ưu giao diện Thu cũ đổi mới

> **THẬT** — nguồn: NotebookLM "Tối Ưu Hóa Giao Diện Thu Cũ Đổi Mới", source *New Recording 22.m4a* (kéo về 2026-12-10).
> Transcript là speech-to-text, nhiều chỗ nghe nhầm → các ý dưới là **Claude diễn giải**; chỗ chưa chắc ghi `(?)`.
> Lưu ý: tóm tắt tiếng Anh của NotebookLM ghi "FPT Shop is transitioning…" — **sai**. FPT Shop chỉ là đối thủ được demo để tham khảo; bên làm là phía mình (web TGDĐ/ĐMX).

## 1. Bối cảnh

- Trước đây công cụ thu cũ chạy trên **app + bảng giá của đối tác** (nghe là "Echo / EcoSquat"). Phía mình đã xây xong **app thu cũ nội bộ** (đội "Tận Tâm"), go-live **đầu tháng 10/2026**.
- Siêu thị chạy **song song 2 app ~2–3 tháng**, sau đó **cắt hẳn app đối tác**. Web hiện vẫn hiện giá đối tác → sắp tới web lấy **giá của mình**.
- Trang web thu cũ hiện tại bị **nặng, treo, lag** khi tra giá. Một phần do khai báo giá cồng kềnh (bảng ~900 dòng (?) / "triệu dòng", **mỗi lần up giá mất ~6 tiếng**).
- Ô **search máy cũ đã bị tắt** vì search gộp online quá nặng → hiện chỉ còn chọn hãng.
- Web **không tìm ra máy mới vừa bán** (demo: không ra S26 trong khi đang bán) → "thua đối thủ".
- Mục tiêu dự kiến: app + web hoàn thiện **trong tháng 12** để sẵn sàng cho năm mới. Chưa đẩy truyền thông/quảng cáo cho tới khi web ổn.

## 2. Mục tiêu trang

1. **Hấp dẫn về hình ảnh** — thu cũ đổi mới phải "nhìn là muốn đổi".
2. **Tra giá nhanh, gọn** — khách có máy cũ (vd S25) muốn lên máy mới (vd S27): chọn → ra giá ngay.

## 3. Hai nhu cầu phải tra được trên web

| Nhu cầu | Khách thấy gì | Ghi chú |
|---|---|---|
| **Chỉ bán máy cũ** (thu xác, không lên đời) | Giá thu máy cũ | **Không** cộng trợ giá. Web hiện **chưa có** luồng này |
| **Thu cũ lên đời** | Giá thu + **trợ giá** theo máy mới → tổng giảm + **số tiền bù thêm** | Trợ giá đi theo **máy mới** (mỗi máy mới 1 mức), giá thu đi theo **máy cũ + loại** |

Ví dụ trong họp: thu xác 5 triệu → chỉ bán = 5 triệu; lên đời được trợ giá thêm 1 triệu → tổng 6 triệu.

**Thứ tự làm:** phase 1 = **thu cũ lên đời** → phase 2 = **chỉ thu xác**.

## 4. Cách hiển thị giá — KHOẢNG GIÁ, không phải 1 con số

- App mới định giá theo **tỷ lệ trừ dần** (chọn lỗi nào trừ bao nhiêu %, từ 100% xuống). Mỗi **loại máy** (5 loại) ứng với **1 khoảng giá** (vd loại 1: 4,4tr – 4,95tr) → khai báo **10 mốc** (đầu/cuối của 5 loại) thay vì 5 giá cố định.
- Web hiện **khoảng giá** cho cả **giá thu** và **tiền cần bù** (vd bù 12 – 15 triệu).
- Tranh luận trong họp:
  - Phía app: ghi giá **cao nhất** ("giá thu đến…") cho hấp dẫn.
  - Phía kinh doanh (chốt): **ghi đúng thực tế** — hứa 10tr thu 8tr thì khách không vui; ghi khoảng "9–10 triệu" là thật.
  - Riêng **ở trang chi tiết sản phẩm mới** (mục "bù chỉ từ…"): dùng **giá thu cao nhất (loại 1)** để tính số bù "chỉ từ".
- **Công thức:** tiền bù = giá máy mới − giá thu máy cũ − trợ giá (máy mới).

## 5. Chọn tình trạng máy (loại 1…5)

- Khách tự chọn loại trên web bằng **mô tả dễ hiểu** (vd loại 1: "màn chính hãng, chức năng tốt, không trầy xước"; trầy xước nặng → loại 2).
- Mô tả mỗi loại **do đội Tận Tâm khai báo**, phải **đổi được linh hoạt** (quý này 2 vết trầy = loại 2, quý sau có thể = loại 3) — **không hardcode** như hiện tại.
- Phải khớp với khai báo trên app thu cũ nội bộ.

## 6. Cấu trúc trang landing thu cũ (đề xuất trong họp)

1. **Vùng trên cùng** — banner chung "Thu cũ đổi mới / lên đời".
2. **Top 10 máy mới trợ giá tốt nhất** (vd trợ giá đến 5 triệu, 50–70%) — định hướng bán hàng, khách thấy trước "đổi lên con nào ngon".
3. **Định giá máy cũ** — **ô search máy cũ** đặt trên đầu (giống FPT Shop), chọn máy → dung lượng → loại → ra **giá thu**. Sau đó 2 lựa chọn:
   - **Chỉ bán** → dừng ở giá thu.
   - **Lên đời** → chọn máy mới (dung lượng, màu) → hiện trợ giá, tổng giảm, tiền bù.
- Chọn dung lượng máy cũ nên **bấm chọn sẵn** (như đối thủ) thay vì gõ tay.

## 7. Trang chi tiết sản phẩm (PDP) máy mới

- Hiện PDP chỉ có **1 câu text** + "xem chi tiết" → nhảy về trang thu cũ chung, khách phải tìm lại từ đầu.
- Muốn giống đối thủ (nghe là "Cone" (?) — có thể CellphoneS): **nút "Định giá" ngay dưới thông tin sản phẩm** → mở luồng định giá với **máy mới đã chọn sẵn** = máy đang xem; khách chỉ tìm máy cũ.
- Hiện **"bù chỉ từ …"** ngay ở PDP (tính bằng giá thu cao nhất).
- Trang tổng tham khảo kiểu **Apple Trade In**.

## 8. Tồn kho & siêu thị

- Khi lên đời: cho xem **siêu thị nào còn máy mới** (theo tỉnh/thành, tới **màu**) để khách ra đúng shop.
- **Không giữ hàng** — chỉ tham khảo (giữ hàng chỉ khi khách đặt mua online).
- Hiện sau khi khách để lại thông tin, **online gọi lại** mời ra shop; **siêu thị không nhận được thông tin/notify** gì → "suy nghĩ thêm".

## 9. Không làm / để sau

- **Không tạo đơn online** cho thu cũ: giá chỉ là **tham khảo**, máy cũ bắt buộc thẩm định tại shop. Phiếu thẩm định 24h kiểu đối tác cũ → **không khả thi**, bỏ.
- Đẩy xuống ARB/CRM tạo đơn, ghi nhận doanh thu online → bàn tiếp với anh Quân, **pending**.
- **Laptop: không đưa vào** hệ thống mới — rủi ro (BIOS/RAM bị chỉnh), đang dùng tool thủ công bên ngoài, chủ yếu thu xác 2–3 triệu. App mới chỉ **điện thoại, tablet**.

## 10. SEO

- Khách search nhiều theo **hãng**: "thu cũ đổi mới Samsung", "thu cũ iPhone"… Trang hiện chỉ là 1 landing chung → không ăn từ khoá.
- Đề xuất: **mỗi hãng 1 URL con** (danh mục theo hãng) + **nội dung riêng** (infobox, tin tức) để kéo từ khoá.
- Lo ngại phía kinh doanh: 10 hãng = 10 landing riêng → khai báo nhiều, rối. Cần cách nhẹ hơn (URL con dùng chung khung + nội dung riêng).
- Tiến độ kinh doanh sẵn sàng chờ **4–6 ngày (?)** để làm bài bản.

## 11. Đầu mối / việc tiếp

- Data giá thu cũ: liên hệ đội **Tận Tâm** (có đủ SKU, khoảng giá, loại máy). Đã mời nhóm "**Thu cũ đổi mới 2026**".
- Flow đơn/CRM: **anh Quân**. Người chủ trì nhắc tới: anh Thanh, anh Sang, anh Hưng (?), chị Tâm (?).
- Bước tiếp theo trong họp: team web **mô tả luồng beta** trước → duyệt → làm từng phase.

## Câu hỏi còn mở (cần hỏi lại)

1. Hệ thống khai báo giá ("New RB") có khai được **khoảng giá** không, hay phải đổi nơi lấy giá?
2. Ở landing: hiện **khoảng giá thật** hay **giá cao nhất**? (PDP đã chốt dùng giá cao nhất cho "bù chỉ từ")
3. Có thông báo cho siêu thị khi khách để lại yêu cầu thu cũ online không?
4. SEO theo hãng: URL con có nội dung riêng ở mức nào?
