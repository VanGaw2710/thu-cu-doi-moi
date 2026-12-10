---
name: Checkbox
level: Atom
order: 20
figma: Checkbox › Checkbox/Mark · Checkbox/Text · .Primitives/Checkbox/Content
description: Chọn một hoặc nhiều lựa chọn độc lập. Có trạng thái lưng chừng (indeterminate) cho "chọn tất cả".
keywords: ô tick, ô đánh dấu, chọn nhiều, đồng ý điều khoản, chọn tất cả, checkbox, check box, tick box, indeterminate
---
## Import
```tsx
import { Checkbox } from '@/components/atoms/Checkbox/Checkbox';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Nền chưa chọn | `Checkbox/Background/Unselected/{Default,Hover}` | `--c-checkbox-bg-unselected[-hover]` |
| Nền đã chọn | `Checkbox/Background/Seclected/{Default,Hover}` | `--c-checkbox-bg-selected[-hover]` |
| Viền | `Checkbox/Border/{Default,Hover}` | `--c-checkbox-border[-hover]` |
| Dấu tick | `Checkbox/Icon-Check/Default` | `--c-checkbox-icon-check` |
| Disabled chưa chọn | `Color/Background/Solid-Disabled` + `Color/Border/Disabled` | `bg-bg-solid-disabled` · `border-border-disabled` |
| Disabled đã chọn | `Color/Background/Fill/Disabled/Neutral/Solid` | `bg-bg-fill-disabled-neutral-solid` |
| Kích thước | `Checkbox/Size/Medium` (16 Compact · 20 Comfortable) | `--checkbox-md-h` |
| Khoảng cách mark–chữ | `Checkbox/Spacing/Medium/Gap` (8) | `--checkbox-md-gap` |
| Bo góc mark | 4px | `rounded-xs` |
| Nhãn | `Body/Base/Regular` (Bold=Yes → Semi Bold) | `text-body-base` |
| Caption | `Body/Small` · `Color/Content/Neutral/Light` | `text-body-small text-content-neutral-light` |

> Emphasis: Neutral (mặc định) mark chọn = đen; Brand = hồng `#F263CA`.

## Anatomy
`Container` ngang gap 8 → `Check-Wrapper` (pad dọc 2 để mark căn dòng chữ 20) → `Check-Mark` 16×16 → `Content` (Label + Caption tuỳ chọn).

## State
Figma `Checkbox/Mark`: Default · Hover-Mark · Hover-Row · Focus · Disabled × Select No/Yes × Type Default/Indeterminate.
Hover cả hàng (Hover-Row) và hover ô (Hover-Mark) đều hiện halo tròn 32px `Neutral/Flat/Hover`.

## Animation
- Dấu tick **vẽ** bằng `stroke-dashoffset` 14 → 0, `300ms ease-standard`.
- Mark **pop** (scale 0.6 → 1.08 → 1, `ease-smooth`) khi vừa chọn.
- Halo hover nở `scale 0.5 → 1` + fade `300ms ease-smooth`.
- Nền/viền đổi `200ms`. Focus bàn phím: ring 3px `--focus-ring`.

## Do / Don't
- **Do:** dùng cho lựa chọn độc lập, có thể chọn 0..n. Chọn 1 trong nhiều → `Radio`. Bật/tắt có hiệu lực ngay → `Toggle`.
- **Do:** "Chọn tất cả" khi danh sách mới chọn một phần → `indeterminate`.
- **Don't:** dùng checkbox làm nút hành động; đổi màu mark bằng className.
- Nhãn bấm được toàn hàng (component đã bọc `<label>`).

## A11y
`<input type="checkbox">` thật (ẩn opacity 0, phủ lên mark) → Space để tick, Tab di chuyển. `indeterminate` gán qua DOM property.

## @Demo UI Demo
Danh sách sản phẩm trong giỏ với "Chọn tất cả" — chọn một phần sẽ chuyển sang indeterminate. Tick để xem dấu check vẽ + pop.

## @States Biến thể · State & Type
Ma trận Select No/Yes/Indeterminate × Default/Disabled. Rê chuột để xem Hover (halo).

## @Content Biến thể · Nội dung
Có caption, nhãn đậm (Bold=Yes) và `labelPosition="start"` (Figma Check-Side Right — ô tick bên phải — dùng cho danh sách cài đặt full-width).
