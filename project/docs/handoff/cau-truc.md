---
name: "Cấu trúc bàn giao"
updated: 2026-12-12
owner: "Phúc PO"
---

# Cấu trúc bàn giao · Thu cũ đổi mới

> **Câu kiểm tra:** một khối trên màn Thu cũ đổi mới nằm ở tầng nào, lấy instance từ tầng nào, và vì sao không nằm ở tầng khác?
> Tạo 2026-12-12. Đọc từ dưới lên: **Token → DS component → Snowflake → Template → Screen → Flow hand-off**. Instance chỉ đi **từ tầng dưới lên** — tầng trên dùng lại tầng dưới, không bao giờ ngược lại.

## 1. Sáu tầng trong một bảng
| Tầng | Chứa gì | Lấy instance từ | Ở dự án này |
|---|---|---|---|
| 1 · Token | Giá trị gốc đặt tên: màu, chữ, khoảng cách, bo góc, bóng, chuyển động | — (tầng gốc) | ZEN `src/styles/tokens.css` + lớp thương hiệu `dmx-theme.css` · [Color](/design-system/zen-kaiz/color) · [Token Naming](/design-system/zen-kaiz/token-naming) |
| 2 · DS component (base) | Component không mang nghiệp vụ, dùng được ở mọi sản phẩm: Button, Chip, Input, BottomSheet… | Token | Thư viện [ZEN Kaiz](/design-system/zen-kaiz/introduction) — 19 atom · 16 molecule · 6 organism |
| 3 · Snowflake | Khối UI đặc thù của sản phẩm thu cũ, có luật riêng | DS component + Token | [SF-01](SF-01-chon-model-may-cu.md) · [SF-02](SF-02-tinh-trang-may.md) · [SF-03](SF-03-tam-tinh-len-doi.md) |
| 4 · Template | Bố cục trang: các vùng đặt sẵn, **chưa có dữ liệu** | DS component (vùng chung) + chỗ trống cho Snowflake | Khung trang chi tiết — [PDPTemplate](/design-system/dmx-global/templates/pdp) (DS ĐMX, tra cứu) |
| 5 · Screen | Template đổ dữ liệu thật + trạng thái cụ thể | Template + Snowflake + dữ liệu | [PDP iPhone 18 Pro](/flow/01-pdp-thu-cu/pdp-iphone-18-pro) + popup [B1](/flow/01-pdp-thu-cu/popup-b1-may-cu) · [B2](/flow/01-pdp-thu-cu/popup-b2-tinh-trang) · [B3](/flow/01-pdp-thu-cu/popup-b3-ket-qua) · [B4](/flow/01-pdp-thu-cu/popup-b4-thong-tin) · [B5](/flow/01-pdp-thu-cu/popup-b5-xong) |
| 6 · Flow hand-off | Nối các Screen thành 1 nhiệm vụ: điều hướng, luật, dữ liệu, ngoại lệ, nghiệm thu, phát hành | Screen + Snowflake (trỏ đúng bản) | [FT-01 · Định giá thu cũ lên đời từ PDP](FT-01-dinh-gia-thu-cu.md) |

**Các thư viện ở tab Design System đứng ở đâu**

| Thư viện | Vai trò | Ghi chú |
|---|---|---|
| ZEN Kaiz | Tầng 1 + 2 — **base** của dự án | Prototype nạp bản bundle `ZENKaizDesignSystem_fbdf93` |
| `dmx-theme.css` | **Lớp thương hiệu** đè lên token ZEN | Không phải thư viện riêng: đè token gốc `--color-*` → mọi component ZEN tự mang màu ĐMX |
| DMX-Global | **DS ĐMX để tra cứu** — thông số, template, pattern của site ĐMX thật | Thư viện song song, **không** dựng trên ZEN. Dự án chỉ lấy thông số (vd SF-02 tra `SheetRadioList`) và khung template, không import component |
| iOS · Device | Khung thiết bị (iPhone: status bar, tai thỏ / Dynamic Island, bo màn) dựng bằng token ZEN | Công cụ trình bày — đặt màn vào khung máy khi xem, không phải component của sản phẩm |
| TCDM Hand-off | Tầng 3 + 6 — trang bàn giao Snowflake và Feature | Chính thư viện này |
| Current | Bỏ 2026-12-12 | Chưa tới giai đoạn chốt UI mới — khi có component mới dùng chung thì mở lại |

## 2. Một ví dụ đi xuyên 6 tầng
Lấy **chip dung lượng** ở bước chọn máy cũ (bấm «iPhone 15» → hiện chip «128GB · 256GB…»).

| Tầng | Ở ví dụ này | Vì sao nằm ở đây |
|---|---|---|
| 1 · Token | ZEN đặt `--color-content-accent-base: #901d77` (tím). `dmx-theme.css` đè thành `#2a83e9` (xanh ĐMX). Cỡ chip `--chip-sm-h: 32px` giữ nguyên ZEN | Đổi thương hiệu = đổi 1 giá trị token, không đụng component |
| 2 · DS component | ZEN `Chip` · `size="xsmall"` · `theme="secondary"` · `selected` | Chip chọn 1 trong nhiều là việc chung của mọi sản phẩm — không biết gì về thu cũ |
| 3 · Snowflake | SF-01 ghép: ô model tự dựng (ảnh 40 + tên + mũi tên) + **instance `Chip`** xổ ngay dưới ô đã chọn | Có luật riêng của thu cũ: bấm lại để đóng, chỉ 1 dung lượng thì tự chọn, laptop không nhận thu. Chưa có nơi dùng thứ 2 → chưa đưa lên DS |
| 4 · Template | Khung trang chi tiết: Breadcrumb · Ảnh · Tên · **Buybox** · Thông số… Dòng «Thu cũ — Đổi mới» nằm trong vùng Buybox | Template chỉ nói «vùng nào ở đâu», không biết đang bán máy gì |
| 5 · Screen | PDP iPhone 18 Pro 256GB (giá, trợ giá 2.000.000đ) → bấm «Thu cũ» → popup B1 có iPhone 15 + chip 128GB | Có dữ liệu thật và trạng thái cụ thể (đang chọn gì) |
| 6 · Flow hand-off | FT-01 bước B1 trỏ «SF-01 v1.0», ghi điều kiện đi tiếp: chọn model + dung lượng → «Tiếp tục» → B2 | Flow không mô tả lại chip — chỉ trỏ tới bản Snowflake và giữ phần điều phối |

## 3. Luật đặt một khối vào đúng tầng
Hỏi lần lượt, gặp «có» đầu tiên thì dừng:

1. **Chỉ là một giá trị** (màu, cỡ, khoảng cách)? → **Token**
2. **Không mang nghiệp vụ, dùng được ở sản phẩm khác** nguyên như vậy? → **DS component**
3. **Mang luật riêng của thu cũ** mà ghép DS có sẵn không đủ? → **Snowflake** (mục «Giải pháp có sẵn đã thử» ở mỗi trang SF ghi bằng chứng)
4. **Chỉ là bố cục vùng**, chưa có dữ liệu? → **Template**
5. **Có dữ liệu thật và trạng thái** cụ thể? → **Screen**
6. **Nối nhiều Screen** thành 1 việc của khách, có luật / ngoại lệ / nghiệm thu? → **Flow hand-off**

**Khi nào đổi tầng:** Snowflake có **nơi dùng thứ 2** ở sản phẩm khác (vd SF-01 dùng cho trang thu cũ độc lập REQ-012, so sánh máy) → tách phần chung thành pattern / component DS, phần luật riêng ở lại Snowflake.

## 4. Ca ngược: khối không cần Snowflake
| Khối | Quyết định | Lý do |
|---|---|---|
| Form liên hệ (họ tên · SĐT · đồng ý) ở B3 / B4 | Giữ ở **DS component** — ghép thẳng ZEN `Input` + `Checkbox` | Không có luật hiển thị riêng; kiểm SĐT, bắt buộc họ tên là luật nghiệp vụ nên ghi ở FT-01 §5 (R6 · R7 · R8), không cần khối mới |
| Bước Xong (B5) | ZEN `EmptyState` + tóm tắt | Thông báo thành công là mẫu chung — chỉ đổi nội dung |
| Khung popup / sheet | ZEN `BottomSheet` (mobile) · popup 480 (≥ 1024) | Hành vi sheet (kéo, đóng, Esc) là việc của DS |

## 5. Component ZEN dùng trong popup thu cũ
Đếm theo số chỗ gọi trong `project/demos/dmx/DMXTradeIn.dc.html` (2026-12-12):

| Component ZEN | Số chỗ | Dùng cho |
|---|---|---|
| [Input](/design-system/zen-kaiz/input) | 4 | Ô tìm máy, họ tên, SĐT |
| [EmptyState](/design-system/zen-kaiz/empty-state) | 4 | Không tìm thấy, tải lỗi, chưa có giá, Xong |
| [InlineMessage](/design-system/zen-kaiz/inline-message) | 4 | Báo lỗi / lưu ý trong bước |
| [Chip](/design-system/zen-kaiz/chip) | 3 | Dung lượng máy cũ, phiên bản máy mới |
| [Badge](/design-system/zen-kaiz/badge) | 3 | Nhãn «Sản phẩm muốn đổi», bậc |
| [IconButton](/design-system/zen-kaiz/button) | 2 | Đổi máy cũ, xoá từ khoá |
| [BottomSheet](/design-system/zen-kaiz/bottom-sheet) · [Button](/design-system/zen-kaiz/button) · [Checkbox](/design-system/zen-kaiz/checkbox) | 1 mỗi loại | Khung popup, nút đáy, ô đồng ý |

Phần tự dựng (không phải component DS) đều nằm trong 3 trang Snowflake, mục 3 «Cấu tạo», cột «Kế thừa».
