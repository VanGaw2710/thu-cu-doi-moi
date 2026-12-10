---
name: Badge
group: Components
level: Atom
order: 20
figma: Badge › Badge
description: Nhãn ngắn cho trạng thái, số đếm, phân loại — 3 size, 20 tone màu (`tone`), nền Solid/Subtle (`variant`).
keywords: nhãn trạng thái, số đếm, số thông báo chưa đọc, chấm đỏ, nhãn mới, nhãn giảm giá, badge, count, status pill, label
---
## Import
```tsx
import { Badge } from '@/components/atoms/Badge/Badge';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền Solid màu | `Color/Background/Support/{Hue}/Solid` | `bg-bg-support-{hue}-solid` |
| Chữ trên Solid | `Color/Content/On-Colors` (Yellow: `On-Brights`) | `text-content-on-colors` |
| Nền Subtle màu | `Color/Background/Support/{Hue}/Subtle` | `bg-bg-support-{hue}-subtle` |
| Chữ trên Subtle | `Color/Content/Support/{Hue}/Strongest` | `text-content-support-{hue}-strongest` |
| Accent | `Color/Background/Accent/{Solid,Subtle}` | `bg-bg-accent-solid` · `bg-bg-accent-subtle` |
| Inverse / On-Color | `Background/Inverse/Solid` · `Background/White-Solid` | `bg-bg-inverse-solid` · `bg-bg-white-solid` |
| Kích thước | `Badge/Size/{XSmall,Small,Medium}` | `--badge-{xs,sm,md}-h` |
| Padding / gap | `Badge/Spacing/{Size}/{Horizontal-Padding,Gap,Text-Wrapper-Padding}` | `--badge-sm-px` … |
| Chữ | `Typography/Font-Size/Badge-Label-{S,M}` | `text-badge-s` · `text-badge-m` · `font-medium` |

Map màu dùng chung ở `src/lib/tones.ts` (`TONE_SOLID`, `TONE_SUBTLE`) — Badge, Avatar, Dock Icon cùng một bảng.

## Anatomy
`Container` (bo full) → `Leading` (chấm `icon-circle-small-solid` hoặc icon) → `Text-Wrapper` → `Remove` (`icon-x-circle-solid`, tuỳ chọn).

## Kích thước (Compact)
| Size | Cao | Pad ngang | Gap | Chữ | Icon |
|---|---|---|---|---|---|
| xs | 16 | 2 | 2 | Body/Small 12/16 | 12 |
| sm | 20 | 6 | 0 | Badge-Label/S | 12 |
| md | 28 | 8 | 4 | Badge-Label/M | 16 |

## Animation
- Xuất hiện: `animate-pop` (scale 0.6 → 1.08 → 1, ease-smooth).
- Đổi nội dung (số đếm): chữ remount theo `key` → `animate-fade-in`.
- Xoá: nút Remove phóng 1.25 khi hover; bấm → `animate-scale-out` rồi mới gọi `onRemove`.

## Do / Don't
- **Do:** tối đa 1–2 từ; số > 99 viết `99+`.
- **Do:** trạng thái dùng màu ngữ nghĩa: xanh (thành công), cam/vàng (chờ), đỏ (lỗi/huỷ).
- **Don't:** dùng Badge làm nút bấm — cần chọn/lọc dùng Chip, cần gắn nhãn có tương tác dùng Tag.
- **Don't:** đặt chữ dài có dấu chồng trong size `xs` (10–12px dễ cắt dấu).

## A11y
Badge số đếm trên icon: thêm `aria-label` cho nút cha (vd "Thông báo, 3 chưa đọc"). Nút xoá có sẵn `aria-label="Xoá nhãn"`.

## @Demo UI Demo
Bấm "Thêm thông báo" — badge số pop khi đổi giá trị. Bấm dấu x trên tag để thấy hiệu ứng thu nhỏ khi xoá.

## @Themes Biến thể · Tone × Variant
16 tone màu × `variant` Solid/Subtle + 3 tone đặc biệt Inverse / On-Color (dùng trên nền đậm). Hue `green` = ramp Grass, `red` = Tomato trong Figma.

## @Sizes Biến thể · Size
`xs` (16) cho số đếm đè lên icon · `sm` (20) mặc định trong bảng/list · `md` (28) cho bộ lọc đã chọn, header.

## @WithIcon Biến thể · Leading / Remove
`dot` = chấm tròn trạng thái · `icon` = glyph tuỳ chọn · `onRemove` = hiện nút xoá.
