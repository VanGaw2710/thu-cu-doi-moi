---
name: Chip / Pill
level: Atom
order: 24
figma: Chip/Pill › Chip/Normal · Chip/Number-Only · Chip/Advanced
description: Phần tử nhỏ để lọc, chọn nhanh, phân loại — chọn đơn hoặc nhiều. Có icon, ảnh, số.
keywords: bộ lọc, lọc nhanh, lọc sản phẩm, chọn nhanh, chọn nhiều danh mục, nhãn chọn được, cuộn ngang, chip, filter chip, choice chip, pill
---
## Import
```tsx
import { Chip } from '@/components/atoms/Chip/Chip';
```

## Token naming
| Phần | Token Figma | CSS var |
|---|---|---|
| Primary chưa chọn | `Chip-Primary/Background/Unselected/{Default,Hover}` · `Chip-Primary/Border/*` | `--c-chip-primary-bg-unselected*` · `--c-chip-primary-border*` |
| Primary đã chọn | `Chip-Primary/Background/Seclected/*` · `Chip-Primary/Content/Selected` | `--c-chip-primary-bg-selected*` · `--c-chip-primary-fg-selected` |
| Secondary đã chọn | `Chip-Secondary/Background/Seclected/*` · `Chip-Secondary/Border/Selected` · `Content/Selected` | `--c-chip-secondary-*-selected` |
| Cao | `Chip/Size/{Medium,Small,XSmall}` 40/32/28 (Compact) | `--chip-{md,sm,xs}-h` |
| Padding | `Chip/Spacing/{Size}/Horizontal-Padding` 16/12/8 · `Customized-Padding` (cạnh có icon) 10/8/6 · `Minimum-Padding` (cạnh có ảnh) 4 | `--chip-md-px` · `--chip-md-px-custom` · `--chip-md-px-min` |
| Gap | `Chip/Spacing/{Size}/Gap` 8/4/4 | `--chip-md-gap` |
| Bo | Action radius (pill) | `rounded-action-{md,sm,xs}` |
| Chữ | Semi Bold, ls -2% | `text-button-m font-semibold` |

## Level
- **Primary**: chọn = nền đặc (đen/hồng theo emphasis) — filter chính, ít lựa chọn.
- **Secondary**: chọn = nền trắng + viền đặc — nhiều chip cạnh nhau, nhẹ thị giác hơn.

## Animation
- Nền/viền `200ms`, nhấn co `0.95`.
- Vừa chọn: nội dung **pop** (`ease-smooth`), dấu check xuất hiện (`showCheck`).
- Nút xoá xoay 90° khi hover; chevron dropdown nhích xuống.

## Do / Don't
- **Do:** nhóm chip filter cuộn ngang trên mobile (`overflow-x-auto no-scrollbar`).
- **Do:** chip lọc nhiều lựa chọn → `showCheck` để không chỉ dựa vào màu.
- **Don't:** dùng chip làm CTA — dùng Button. Không trộn Primary và Secondary trong 1 nhóm.

## A11y
`<button aria-pressed>` → screen reader đọc "đã nhấn/chưa nhấn". Nút xoá có `aria-label`.

## @Demo UI Demo
Bộ lọc điện thoại: hãng (chọn nhiều, có check), mức giá (chọn 1), chip đang áp dụng có nút xoá.

## @Levels Biến thể · Level & Select
Primary / Secondary × chưa chọn / đã chọn.

## @Themes Biến thể · Theme
Text-Only · Leading-Icon · Leading-Photo · Number-Only · Trailing dropdown.

## @Sizes Biến thể · Size
md 40 · sm 32 · xs 28.
