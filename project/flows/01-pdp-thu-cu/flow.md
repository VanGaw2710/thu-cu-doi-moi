---
# Flow "PDP · Thu cũ đổi mới" — tạo bởi ws_flow_state_add. Thứ tự states = thứ tự ở side panel. Thân file = khung project/flows/TEMPLATE.md
title: PDP · Thu cũ đổi mới
group: Thu cũ đổi mới
source: project/demos/01-pdp-thu-cu
docs: [ft-01-dinh-gia]
states:
  - id: pdp-iphone-18-pro
    title: Chi tiết SP · iPhone 18 Pro 256GB (TGDĐ)
    path: project/demos/dmx/DMX Core Flow v-pre-AI.dc.html?brand=tgdd#/pdp/0131491005393
    breakpoints: [1440, 375, 390]
  - id: popup-b1-may-cu
    title: Popup B1 · Máy cũ (SF-01)
    path: project/demos/dmx/SFTradeInHost.dc.html#step=b1
    breakpoints: [375, 1024]
    focus: [ti-sheet]
  - id: popup-b2-tinh-trang
    title: Popup B2 · Tình trạng (SF-02)
    path: project/demos/dmx/SFTradeInHost.dc.html#step=b2
    breakpoints: [375, 1024]
    focus: [ti-sheet]
  - id: popup-b3-ket-qua
    title: Popup B3 · Kết quả + form (SF-03)
    path: project/demos/dmx/SFTradeInHost.dc.html#step=b3
    breakpoints: [375, 1024]
    focus: [ti-sheet]
  - id: popup-b4-thong-tin
    title: Popup B4 · Thông tin — không định giá được
    path: project/demos/dmx/SFTradeInHost.dc.html#step=b4
    breakpoints: [375, 1024]
    focus: [ti-sheet]
  - id: popup-b5-xong
    title: Popup B5 · Xong
    path: project/demos/dmx/SFTradeInHost.dc.html#step=b5
    breakpoints: [375, 1024]
    focus: [ti-sheet]
---

## Luồng này là gì

Trang chi tiết iPhone 18 Pro 256GB trên site TGDĐ — bản clone từ prototype Core Flow của DMX-AI-UI (2026-12-10), làm nền để thiết kế luồng thu cũ đổi mới.

Từ 2026-12-12 luồng gồm **6 màn** = các Screen của trang bàn giao FT-01 (tab Design System › TCDM Hand-off): PDP (điểm vào) + popup định giá B1 → B5.

| Màn | Snowflake / component | Cách dựng |
|---|---|---|
| PDP iPhone 18 Pro | Khung trang chi tiết (template PDP) | Core Flow thật, bấm dòng «Thu cũ» để mở popup |
| B1 Máy cũ | SF-01 | Trang chứa độc lập `SFTradeInHost` `#step=b1` |
| B2 Tình trạng | SF-02 | `#step=b2` — tự chọn iPhone 15 · 128GB |
| B3 Kết quả + form | SF-03 + ZEN Input / Checkbox | `#step=b3` — thêm Loại 1 |
| B4 Thông tin (không định giá được) | Form liên hệ (ZEN) | `#step=b4` — gõ «nokia 3310» |
| B5 Xong | ZEN EmptyState | `#step=b5` — điền form mẫu rồi gửi |

`#step=` tự bấm / gõ như ca F-AC1 · F-AC6 của FT-01, không sửa component `DMXTradeIn`. Dữ liệu DỰNG (`trade-in-data.js`).

## Mục tiêu

- Có trang PDP điện thoại thật để gắn điểm vào thu cũ đổi mới
- Giữ nguyên UI hiện tại của Core Flow làm mốc so sánh

## Bối cảnh · yêu cầu

- Clone 2026-12-10 từ `~/DMX-AI-UI/project/demos/dmx` (Core Flow, `?brand=tgdd#/pdp/0131491005393`). Bản chép — sửa ở đây không về lại DMX-AI-UI
