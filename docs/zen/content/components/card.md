---
name: Card
group: Components
level: Molecule
order: 30
figma: Card › Card
description: Khung nhóm thông tin, media, hành động — 5 kiểu khung (`appearance`), 2 spacing, trạng thái được chọn (`selected`), có thể bấm.
keywords: thẻ, khung nội dung, thẻ sản phẩm, thẻ chọn gói, chọn phương thức, khối thông tin, card, tile, container, product card
---
## Import
```tsx
import { Card } from '@/components/molecules/Card/Card';
```

## Token naming
| Theme | Token Figma | Class |
|---|---|---|
| default | `Card/Background` = `Color/Background/Surface/Default` | `bg-bg-surface` |
| pale | `Color/Background/Support/Neutral/Pale` | `bg-bg-support-neutral-pale` |
| border | Surface + `Card/Border` = `Color/Border/Neutral/Pale` 1px | `ring-1 ring-inset ring-border-neutral-pale` |
| shadow | Surface + `Shadow/Bottom/Level-1` | `shadow-bottom-1` |
| semi-pale | Fill style `Semi-Pale` (gradient Neutral-Alpha 2 → 3) | `bg-linear-to-b from-bg-neutral-pale to-bg-neutral-subtle` |
| Selected (`selected`) | `Color/Border/Active/Neutral/Solid` · `Emphasis/Border-Weight/Active` (2) | `ring-(length:--border-active) ring-border-active-neutral-solid` |
| Padding | `Card-padding-medium` 24 · `Card-padding-small` 16 | `p-(--zen-pad-xl)` · `p-(--zen-pad-md)` |
| Bo góc | `Corner-Radius/2XLarge` 24 · `Corner-Radius/Large` 16 | `rounded-2xl` · `rounded-lg` |

## Anatomy
`Container` (auto-layout dọc, gap 10) → `Content` (slot tự do) → `Sub-Action` (tuỳ chọn, Button Small góc phải).

## Animation
- `interactive` / có `onClick`: hover nâng `-4px` + `shadow-bottom-2` (450ms `ease-smooth`), nhấn co `0.98`.
- Đổi `selected`: viền 2px hiện mượt. Ảnh trong card nên zoom 1.05 khi hover (xem demo).

## Do / Don't
- **Do:** card trên nền `bg-bg-canvas` dùng `appearance` `default`/`shadow`; card trên nền trắng dùng `border`/`pale`.
- **Do:** card chọn được (gói, phương thức) → `onClick` + `selected` (render `<button aria-pressed>`).
- **Don't:** lồng card trong card cùng `appearance`.
- **Don't:** truyền class bo/nền qua `className`.

## A11y
Card có `onClick` tự thành `<button>` (Tab + Enter được). Card tĩnh là `<div>`.

## @Demo UI Demo
Card sản phẩm: hover nâng card, ảnh zoom, bấm tim pop.

## @Themes Biến thể · Appearance
Default · Pale · Border · Shadow · Semi-Pale trên nền canvas.

## @Metric Biến thể · Metric chọn được (template HR)
Card số liệu "Phép năm 15" như template ZEN HR — bấm để chuyển Active.

## @Spacing Biến thể · Spacing & Active
Medium (pad 24 bo 24) · Small (pad 16 bo 16) · Active.
