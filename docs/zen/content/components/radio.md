---
name: Radio Button
level: Atom
order: 21
figma: Radio Button › Radio-Button/Radio-Mark · Radio-Button/Radio-Button
description: Chọn đúng 1 lựa chọn trong một nhóm loại trừ nhau. Dùng kèm RadioGroup.
keywords: chọn một, nút tròn, chọn một trong nhiều, phương thức thanh toán, phương thức giao hàng, radio, radio button, radio group
---
## Import
```tsx
import { Radio, RadioGroup } from '@/components/atoms/Radio/Radio';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Nền chưa chọn | `Radio-Button/Background/Unselected/{Default,Hover}` | `--c-radio-button-bg-unselected[-hover]` |
| Nền đã chọn | `Radio-Button/Background/Seclected/{Default,Hover}` | `--c-radio-button-bg-selected[-hover]` |
| Viền | `Radio-Button/Border/{Default,Hover,Pressed}` | `--c-radio-button-border[-hover/-pressed]` |
| Chấm giữa | `Radio-Button/Icon-Radio/Default` (glyph `icon-circle-small-solid`) | `--c-radio-button-icon-radio` |
| Disabled | `Color/Background/Solid-Disabled` · `Fill/Disabled/Neutral/Solid` | `bg-bg-solid-disabled` · `bg-bg-fill-disabled-neutral-solid` |
| Kích thước | `Radio-Button/Size/Medium` (16 / 20) | `--radio-button-md-h` |
| Gap | `Radio-Button/Spacing/Medium/Gap` (8) | `--radio-button-md-gap` |

## Anatomy
Giống Checkbox nhưng mark tròn (`rounded-full`) và chấm giữa 1/3 đường kính.

## Animation
- Chấm giữa **pop** `scale 0 → 1` `300ms ease-smooth`; bỏ chọn thu về 0.
- Halo hover 32px nở `ease-smooth`. Nền/viền `200ms`.

## Do / Don't
- **Do:** 2–6 lựa chọn, luôn có 1 mặc định hợp lý (vd phương thức giao hàng phổ biến nhất).
- **Do:** > 6 lựa chọn → `SelectField`. Lựa chọn có giá/mô tả → dùng `caption`.
- **Don't:** radio đơn lẻ (không bỏ chọn được) — dùng Checkbox.

## A11y
`<input type="radio">` thật cùng `name` (RadioGroup tự sinh) → phím mũi tên đổi lựa chọn. Nhóm có `role="radiogroup"` + `aria-label`.

## @Demo UI Demo
Chọn phương thức nhận hàng (giao tận nơi / nhận tại siêu thị / giao nhanh 2h) — kèm caption phí và thời gian.

## @States Biến thể · State
Select No/Yes × Default/Disabled. Hover để xem halo.

## @Layout Biến thể · Bố cục
Ngang (horizontal) cho 2–3 lựa chọn ngắn; `labelPosition="start"` (Figma Radio-Side Right) cho danh sách cài đặt.
