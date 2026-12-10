---
name: Segmented
level: Molecule
order: 27
figma: Segmented › Segmented · Primitives/Segmented/Item
description: Điều khiển gọn để chuyển giữa các view/danh mục loại trừ nhau trong cùng ngữ cảnh.
keywords: chuyển chế độ xem, chuyển ngày tuần tháng, nút chuyển đổi, nhóm lựa chọn loại trừ, lọc theo thời gian, segmented control, toggle group, switcher
---
## Import
```tsx
import { Segmented } from '@/components/molecules/Segmented/Segmented';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Container | `Color/Background/Neutral/Subtle` · pad 4 | `bg-bg-neutral-subtle p-1` |
| Bo container | `Segmented/Container-Corner-Radius-{Medium,Small}` 16 / full | `--segmented-container-corner-radius-medium` |
| Bo item | `Segmented/Item-Corner-Radius-{Medium,Small}` 12 / full | `--segmented-item-corner-radius-medium` |
| Item chọn Primary | `Segmented-Item-Primary/Background/Seclected` + `Content/Selected` | `--c-segmented-item-primary-bg-selected` · `-fg-selected` |
| Item chọn Secondary | `Segmented-Item-Secondary/Background/Seclected` (Inverse/Solid) + viền Pale 0.5 + shadow | `--c-segmented-item-secondary-bg-selected` |
| Item chưa chọn | `Segmented-Item-*/Background/Unselected/{Default,Hover}` + `Content/Neutral/Light` | `hover:bg-bg-neutral-flat-hover` |
| Cao item | `Segmented/Size/{Medium,Small,XSmall}` 32/24/16 (Compact) | `--segmented-{md,sm}-h` |
| Padding / gap | `Segmented/Spacing/{Size}/*` | `--segmented-md-px` · `--segmented-md-gap` |

## Animation
- **Thumb trượt** sang item mới: `translateX + width` `450ms ease-smooth` (đo bằng ResizeObserver — tự cập nhật khi đổi size/density).
- Chữ đổi màu `200ms`, nhấn co `0.95`, hover nền Flat.

## Segmented vs Tab
Segmented: 2–5 lựa chọn ngắn, đổi **cách xem** cùng dữ liệu (Ngày/Tuần/Tháng, Lưới/Danh sách). Tab: chuyển **nội dung** khác nhau.

## Do / Don't
- **Do:** nhãn ngắn 1–2 từ, độ dài tương đương. `block` để chia đều trên mobile.
- **Don't:** > 5 lựa chọn · trộn item có icon và không icon.

## A11y
`role="tablist"` + item `role="tab" aria-selected`.

## @Demo UI Demo
Báo cáo doanh số đổi Ngày / Tuần / Tháng — số liệu đổi theo (DỰNG).

## @Levels Biến thể · Level
Secondary (mặc định — thumb trắng nổi) và Primary (thumb đặc).

## @Sizes Biến thể · Size & Icon
md / sm, có icon, icon-only (cần `aria-label` qua label ẩn), block full-width.
