---
name: Stepper
group: Components
level: Molecule
order: 32
figma: Stepper › Stepper-Bar/Horizontal · Stepper-Bar/Vertical · .Primitives/Stepper/Item
description: Hiển thị tiến trình nhiều bước (checkout, đăng ký) — ngang hoặc dọc, item Text/Icon, 4 trạng thái.
keywords: các bước, tiến trình nhiều bước, bước thanh toán, quy trình đăng ký, đang ở bước mấy, stepper, wizard, progress steps, checkout steps
---
## Import
```tsx
import { Stepper, StepIndicator } from '@/components/molecules/Stepper/Stepper';
```

## Token naming
| State | Nền item | Chữ / icon | Ring |
|---|---|---|---|
| default | `Date-Picker-Item/Background/Unselected/Hover` → `bg-bg-neutral-flat-hover` | `Color/Content/Neutral/Light` | — |
| focused | `Color/Background/Neutral/Solid/Default` | `Color/Content/Inverse/Strongest` | `Color/Border/Active/Neutral/Subtle` 3px |
| passed | `Color/Background/Inverse/Solid/Default` + viền `Color/Border/Active/Neutral/Solid` | check `icon-check-solid` | — |
| error | `Color/Background/Negative/Subtle/Default` | `icon-info-octagon-solid` `Content/Negative/Light` | `Color/Focus/Negative/Subtle` 3px |

Đường nối: đã qua `Color/Background/Neutral/Solid/Default`, chưa qua `Color/Background/Neutral/Subtle/Default` (2px).
Tiêu đề `Body/Base/Bold`, caption `Body/Small/Regular` + `Content/Neutral/Light`.

## Anatomy
Horizontal: `Step-style-container` [line · Item 24 · line] (gap 8) → `Contents` (Title + Caption, pad 0/8, căn giữa).
Vertical: Item cột trái + line dọc, nội dung bên phải; bước hiện tại có thể mở form inline.

## Animation
- Tiến bước: item cũ thành passed ngay; **item mới chỉ đổi trạng thái khi đường nối chạy tới nơi** (900ms = 2 nửa × `--motion-slow`). Lùi bước đổi ngay.
- Đổi bước: đường nối giữa 2 item gồm 2 nửa, tô **nối tiếp** như 1 đường liền: nửa sau item trước chạy trước (450ms `ease-exit`, tăng tốc) → nửa trước item sau chạy tiếp (`delay 450ms`, `ease-standard`, giảm tốc). Lùi bước thì ngược lại. Đầu nối giữa 2 nửa vuông, chỉ bo phía sát item.
- Item: đổi màu + ring nở 450ms `ease-smooth`; check / cảnh báo `animate-pop`; số `animate-fade-in`.
- Vertical: nội dung bước hiện tại `animate-slide-down`.

## Do / Don't
- **Do:** 3–5 bước, tiêu đề ≤ 2 từ (Giỏ hàng · Giao hàng · Thanh toán).
- **Don't:** dùng cho điều hướng tự do giữa các trang → Tabs.

## A11y
`<ol>`, bước hiện tại `aria-current="step"`.

## @Demo UI Demo
Bấm Tiếp / Quay lại để thấy đường nối tô dần và item chuyển trạng thái.

## @Horizontal Biến thể · Horizontal
`indicator` `icon` và `text`, có bước lỗi.

## @Vertical Biến thể · Vertical
Stepper dọc, bước hiện tại mở nội dung inline.

## @Items Biến thể · Item state
4 state × 2 style của `.Primitives/Stepper/Item`.
