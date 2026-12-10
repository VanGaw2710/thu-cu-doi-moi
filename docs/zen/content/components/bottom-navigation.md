---
name: Bottom Navigation
group: Components
level: Organism
order: 52
figma: Bottom-Navigations (Mobile) › Bottom-Navigation/Mobile/Default · Floating · Floating-Glass
description: Thanh điều hướng gốc của app mobile — 3 kiểu (Default / Floating / Floating-Glass), theme Neutral/Accent, chấm thông báo.
keywords: thanh điều hướng dưới, menu dưới đáy, thanh tab dưới, chuyển màn chính, trang chủ, bottom navigation, tab bar, nav bar
---
## Import
```tsx
import { BottomNavigation } from '@/components/organisms/BottomNavigation/BottomNavigation';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền Default | `Color/Background/Surface/Default` + shadow trên | `bg-bg-surface shadow-top-1` |
| Nền Floating-Glass | `Color/Background/Surface/Glass` + `Effect/Popover` blur | `bg-bg-surface-glass glass` |
| Viền pill | `Color/Border/Neutral/Pale/Default` 0.5px | `border-border-neutral-pale` |
| Shadow pill | `Effect/Container` | `shadow-container` |
| Item chọn (Surface) | `Color/Background/Surface/Default` | `bg-bg-surface` |
| Item chọn (Solid) | `Color/Background/Active/{Neutral,Accent}/Solid` | `bg-bg-active-neutral-solid` |
| Icon chọn | `Color/Content/Neutral/Strongest` · `Accent/Base` | `text-content-neutral-strongest` |
| Icon chưa chọn | `Color/Content/Neutral/Light` | `text-content-neutral-light` |
| Chấm noti | `Color/Background/Negative/Solid` + viền `Color/Border/Inverse` 2px | `bg-bg-negative-solid ring-border-inverse` |
| Nhãn | `Label/Small` → Caption (Base 14) | `text-caption` |

## Anatomy
- **Default:** Items (4 × flex-1, cao 56, icon 24) + `System/Bottom-Indicator` (28).
- **Floating:** pill (cao 64, pad 4, radius full) chứa item 56 + nút CTA tròn 64 bên phải (gap 12, lề 16).

## Animation
- Item chọn: vạch (Default) / pill (Floating) trượt `transform + width` 450ms `ease-smooth`.
- Icon đổi sang bản solid + `animate-pop`; nhấn `pressable`; chấm thông báo `animate-ping`.
- CTA xoay 90° khi hover `ease-smooth`.

## Do / Don't
- **Do:** 3–5 mục cấp gốc, icon line khi chưa chọn → solid khi chọn.
- **Don't:** dùng trên desktop; không đặt hành động phá huỷ trong thanh.
- Tap target 56 ≥ 44pt (nguyên tắc Mobile-Native).

## A11y
`role="tablist"`, item `role="tab"` + `aria-selected` + `aria-label`.

## @Demo UI Demo
Khung mobile 390px với Floating-Glass + CTA — bấm từng mục để thấy pill trượt.

## @Default Biến thể · Default
Thanh full width, theme `neutral` và `accent`, có nhãn.

## @Floating Biến thể · Floating
Pill nổi: item chọn `surface` / `solid`, theme `neutral` / `accent`.
