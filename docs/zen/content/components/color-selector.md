---
name: Color Selector
level: Atom
order: 26
figma: Color Selector › Color-Selector
description: Chọn màu biến thể sản phẩm hoặc màu chủ đề bằng swatch tròn.
keywords: chọn màu, màu sắc sản phẩm, biến thể màu, ô màu tròn, màu chủ đề, color selector, color picker, swatch
---
## Import
```tsx
import { ColorSelector, ColorSwatch } from '@/components/atoms/ColorSelector/ColorSelector';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Swatch | 32×32 tròn, fill = màu cần chọn | `size-8 rounded-full` + `style={{ background: 'var(--color-bg-support-blue-solid)' }}` |
| Viền swatch | `Color/Border/Neutral/Subtle/Hover` 1px INSIDE | `border-border-neutral-subtle-hover` |
| Vòng chọn / hover | `Color/Focus/Neutral/Solid` 2px, khung 40 | `border-2 border-focus-neutral-solid` |
| Halo focus | `Color/Background/Neutral/Flat/Hover`, khung 48 | `bg-bg-neutral-flat-hover` |
| Check | `icon-check-line` 16, `Color/Content/On-Colors` | `IconCheckLine` |

## State (Figma)
Select Yes/No × Default · Hover · Focused.

## Animation
- Vòng 40px **nở** `scale 0.75 → 1` `300ms ease-smooth` khi hover / đã chọn.
- Check **pop**. Halo focus nở khi Tab. Nhấn co `0.95`.

## Do / Don't
- **Do:** màu truyền bằng CSS var token (`--color-bg-support-*-solid`); màu sản phẩm thật (không có trong token) mới dùng hex động qua `color`.
- **Do:** luôn có `name` ("Titan tự nhiên") — tooltip native + screen reader.
- **Do:** swatch nền sáng → `light` để check đổi màu tối.
- **Don't:** > 8 màu 1 hàng trên mobile — cho xuống dòng.

## A11y
`role="radiogroup"` + mỗi swatch `role="radio" aria-checked`.

## @Demo UI Demo
Chọn màu iPhone: đổi màu → tên màu đổi theo (fade).

## @States Biến thể · State
Default · Selected · Light swatch. Hover / Tab để xem vòng chọn và halo.
