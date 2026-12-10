---
name: Tabs
group: Components
level: Molecule
order: 30
figma: Tab › Tab-Bar · Primitives/Tab-Item
description: Thanh tab chuyển giữa các nhóm nội dung cùng cấp — 2 style (Indicator / Subtle), 2 size, icon + badge.
keywords: thẻ tab, chuyển tab, chuyển nhóm nội dung, chuyên mục, tab, tabs, tab bar
---
## Import
```tsx
import { Tabs } from '@/components/molecules/Tabs/Tabs';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Chữ default / hover / selected | `Tab/Content/{Default,Hover,Selected}` | `text-(--c-tab-fg)` · `-hover` · `-selected` |
| Nền hover | `Tab/Background/Hover` | `bg-(--c-tab-bg-hover)` |
| Nền selected (Subtle) | `Tab/Background/Selected` | `bg-(--c-tab-bg-selected)` |
| Gạch chân (Indicator) | `Tab/Border/Selected` (2px = `Emphasis/Border-Weight/Active`) | `bg-(--c-tab-border-selected)` |
| Cao | `Tab-Item/Size/{Medium,Small}/Height` | `h-(--tab-item-md-h-height)` |
| Bo item | `Corner-Radius/Base` | `rounded-base` |
| Chữ | Selected `Body/Base/Bold` · Default `Body/Base/Medium` | `text-body-base font-semibold` |

> Emphasis Brand: nền Subtle selected = Accent Subtle, gạch chân = Accent Solid (tự đổi theo `data-emphasis`).

## Kích thước
| Size | Cao (Compact/Comfortable) | Chữ | Icon |
|---|---|---|---|
| md | 40 / 48 | Body Base | 20 |
| sm | 32 / 40 | Body Small | 16 |

## Animation
- Indicator / nền pill trượt sang tab mới: `transform + width` 450ms `ease-smooth`.
- Chữ đổi màu 200ms; icon co 0.9 khi nhấn; panel nội dung `animate-fade-in` khi đổi tab (đặt `key={value}`).

## Do / Don't
- **Do:** 2–6 tab, nhãn 1–2 từ. Tràn ngang trên mobile → cuộn ngang (đã ẩn scrollbar).
- **Don't:** dùng Tabs để điều hướng giữa các trang khác cấp → `Breadcrumbs` / `BottomNavigation`. Chọn 2–3 view ngắn gọn → `Segmented`.

## A11y
`role="tablist"` / `role="tab"` + `aria-selected`, roving tabindex, phím ← → Home End.

## @Demo UI Demo
Tab Indicator có badge, đổi tab để thấy gạch chân trượt và panel fade.

## @Styles Biến thể · Style
`indicator` (gạch chân) và `subtle` (nền pill).

## @Sizes Biến thể · Size & Icon
`md` / `sm`, có icon, có tab disabled.
