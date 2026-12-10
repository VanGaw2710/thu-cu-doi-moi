---
name: List Item
group: Components
level: Molecule
order: 31
figma: List-Item › List-Item · .Primitives/List-Item/Mobile/Slot
description: Hàng danh sách có slot avatar, tiêu đề/phụ đề, hành động cuối — 3 state Default/Hover/Selected.
keywords: hàng danh sách, dòng danh sách, danh sách cài đặt, danh sách cửa hàng, mục chọn, list item, row, cell, list
---
## Import
```tsx
import { ListItem } from '@/components/molecules/ListItem/ListItem';
import { Avatar } from '@/components/atoms/Avatar/Avatar';
```

## Token naming
| Phần | Token Figma | Class |
|---|---|---|
| Nền Default | `Color/Background/Neutral/Flat/Default` | `bg-bg-neutral-flat` |
| Nền Hover | `Color/Background/Neutral/Flat/Hover` | `hover:bg-bg-neutral-flat-hover` |
| Nền Selected | `Color/Background/Active/Accent/Subtle` | `bg-bg-active-accent-subtle` |
| Title | `Content/Neutral/Strongest` Semi Bold | `text-body-base font-semibold` |
| Subtitle | `Content/Neutral/Light` | `text-body-small text-content-neutral-light` |
| Bo nền tương tác | `Corner-Radius/Base` 12 | `rounded-base` |
| Padding | 12 / 24 · gap 16 | `py-3 sm:px-(--zen-pad-xl) gap-4` |

## Anatomy
`Interactive-Background` → `Leading` (Avatar md 40) → `Info-Content` (Title + Subtitle, gap 4) → `Trailing` (IconButton sm / giá / chevron).

## Animation
- Nền đổi 200ms `ease-standard`; nhấn co `0.98`.
- Trailing trượt `+2px` khi hover (`ease-smooth`).
- Icon check trong trailing nên `animate-pop` khi chọn (xem demo).

## Do / Don't
- **Do:** danh sách chọn 1 (cửa hàng, địa chỉ) → `selected` + `onClick`, bọc `role="radiogroup"`.
- **Do:** title 1 dòng (tự `truncate`), thông tin phụ đưa vào subtitle.
- **Don't:** nhét nhiều hơn 1 hành động vào trailing — dùng IconButton "…" mở menu.

## A11y
Có `onClick` → `<button aria-pressed>`. Không có → `<div>` tĩnh.

## @Demo UI Demo
Chọn cửa hàng nhận máy ZEN Store — item chọn đổi nền Accent Subtle, check pop.

## @States Biến thể · State
Default · Hover (rê chuột) · Selected.

## @Slots Biến thể · Slot
Leading avatar chữ / ảnh vuông / không có; trailing là IconButton, giá, menu.
