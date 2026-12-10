---
name: Breadcrumbs
group: Components
level: Molecule
order: 31
figma: Breadcrumbs › Breadcrumbs · .Primitives/Breadcrumbs/Item
description: Đường dẫn phân cấp cho biết vị trí hiện tại và quay về cấp trên — icon home, thu gọn khi dài.
keywords: đường dẫn, vị trí hiện tại, quay về cấp trên, danh mục cha, breadcrumb, breadcrumbs, path
---
## Import
```tsx
import { Breadcrumbs } from '@/components/molecules/Breadcrumbs/Breadcrumbs';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền item | `Color/Background/Neutral/Flat/{Default,Hover,Pressed}` | `hover:bg-bg-neutral-flat-hover` |
| Chữ mục cha | `Color/Content/Neutral/Base` → hover Strongest | `text-content-neutral-base` |
| Chữ hiện tại | `Color/Content/Neutral/Strongest` (+ Medium khi Emphasis=Medium) | `font-medium` |
| Dấu phân cách | `icon-chevron-right-line-small` · `Color/Content/Neutral/Light` | `text-content-neutral-light` |
| Bo item | `Corner-Radius/Small` (8) | `rounded-sm` |
| Chữ | `Body/Base/Regular` | `text-body-base` |

## Anatomy
Item **Master** (icon home 20 trong khung 28 + label) → separator → Item **Sub** (pad 4/8, cao 28) … → item hiện tại (không phải link).

## Animation
- Hover nền 200ms, nhấn `pressable`, icon home nâng lên 2px `ease-smooth`.
- Mở "…": các mục ẩn `animate-slide-in-right` so le 40ms.

## Do / Don't
- **Do:** dùng từ cấp 3 trở xuống (Trang chủ › Tivi › Samsung). Mục cuối là trang hiện tại, không bấm được.
- **Do:** mobile đặt `maxItems={3}` để thu gọn.
- **Don't:** thay thế cho thanh điều hướng chính.

## A11y
`<nav aria-label="Breadcrumb">` + `<ol>`; mục hiện tại `aria-current="page"`; separator `aria-hidden`.

## @Demo UI Demo
Đường dẫn dài tự thu gọn — bấm "…" để mở đầy đủ.

## @Emphasis Biến thể · Emphasis
`emphasis="medium"` (mục hiện tại đậm) và `"default"`; có / không icon home.
