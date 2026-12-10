---
name: Tooltip
group: Components
level: Atom
order: 43
figma: Tooltip › Tooltip · .Primitives/Tooltip/Content/Simple-Label
description: Nhãn giải thích ngắn khi hover hoặc focus — 4 màu, 2 size, 4 hướng.
keywords: chú thích khi rê chuột, giải thích ngắn, gợi ý khi hover, nhãn icon, tooltip, hint, hover text
---
## Import
```tsx
import { Tooltip } from '@/components/atoms/Tooltip/Tooltip';
```

## Token naming
| Color | Nền | Chữ |
|---|---|---|
| default | `Color/Background/Neutral/Solid/Default` → `bg-bg-neutral-solid` | `Color/Content/Inverse/Strongest` |
| accent | `Color/Background/Accent/Solid/Default` → `bg-bg-accent-solid` + `Effect/Popover` | `Color/Content/On-Accent/Default` |
| white | `Color/Background/White-Solid/Default` → `bg-bg-white-solid` | `Color/Content/On-White-Overlay/Strongest` |
| black | `Color/Background/Black-Overlay/Default` → `bg-bg-black-overlay` + blur | `Color/Content/On-Dark-Overlay/Strongest` |

Chữ: `Caption/Medium` (sm) · `Body/Small/Medium` (md).

## Kích thước
| Size | Padding | Bo góc |
|---|---|---|
| md | 4 / 8 | `Corner-Radius/Small` 8 → `rounded-sm` |
| sm | 2 / 8 | pill → `rounded-full` |

## Animation
- Hiện sau `delay` 300ms, `animate-scale-in` (300ms ease-smooth), `transform-origin` = phía trigger.
- Ẩn ngay lập tức khi rời chuột / blur / Esc.

## Do / Don't
- **Do:** dùng cho IconButton, chữ viết tắt, thông tin phụ ≤ 1 câu.
- **Don't:** đặt nội dung quan trọng / tương tác (link, nút) trong tooltip; mobile không có hover → hiển thị text trực tiếp.

## A11y
Nội dung có `role="tooltip"` và nối bằng `aria-describedby`; trigger phải focus được.

## @Demo UI Demo
Rê chuột hoặc Tab vào các nút để xem tooltip.

## @Colors Biến thể · Color
4 màu `default · accent · white · black` (hiển thị tĩnh).

## @Sides Biến thể · Hướng & Size
4 hướng `top · bottom · left · right`, size `md` và `sm`.
