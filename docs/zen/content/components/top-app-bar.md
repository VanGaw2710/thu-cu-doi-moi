---
name: Top App Bar
group: Components
level: Organism
order: 70
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Thanh đầu màn mobile — tiêu đề, nút Back/Logo bên trái, tối đa 2 hành động bên phải, 3 nền Solid/Glass/Transparent, vạch tiến độ cho onboarding.
keywords: thanh tiêu đề, đầu màn hình, nút quay lại, thanh trên cùng, tiến độ onboarding, top app bar, header, navigation bar, app bar
---
## Import
```tsx
import { TopAppBar } from '@/components/organisms/TopAppBar/TopAppBar';
import { IconButton } from '@/components/atoms/IconButton/IconButton';
```

## Props API
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `title` | `ReactNode` | — | 1 dòng, tự `truncate` |
| `subtitle` | `ReactNode` | — | Lời chào, ngữ cảnh, số bước |
| `leadingAction` | `ReactNode` | — | `IconButton` Back · `ZenLogo` · `Avatar` |
| `trailingActions` | `ReactNode` | — | Tối đa 2 `IconButton` |
| `variant` | `'solid' \| 'glass' \| 'transparent'` | `'solid'` | Glass khi nội dung cuộn dưới thanh |
| `sticky` | `boolean` | — | `sticky top-0` trong khung cuộn |
| `progress` | `number` 0–100 | — | Vạch 2px sát mép dưới |
| `children` | `ReactNode` | — | Slot dưới tiêu đề: `SearchBar`, `Segmented` |
| `dataId` | `string` | `'top-app-bar'` | Hậu tố `-title` `-leading` `-trailing` `-progress` |

## Token naming
| Phần | Class |
|---|---|
| Nền Solid | `bg-bg-surface border-b border-border-neutral-pale` |
| Nền Glass | `glass bg-bg-surface-glass` (blur `--blur-popover`) |
| Tiêu đề | `text-body-extra font-bold text-content-neutral-strongest` |
| Phụ đề | `text-body-small text-content-neutral-light` |
| Vạch tiến độ | nền `bg-bg-neutral-subtle` · đầy `bg-bg-accent-solid` |
| Cao tối thiểu | `min-h-14` (56) |

## Animation
- Tiêu đề `animate-fade-in` mỗi khi đổi (key = title).
- Vạch tiến độ chạy `--motion-slow` `ease-smooth` (mượt khi sang bước).
- Nền / viền đổi `--motion-base` `ease-standard` khi đổi variant.

## Do / Don't
- **Do:** màn con luôn có Back bên trái; màn chính dùng Logo/Avatar.
- **Do:** nội dung cuộn dưới thanh → `variant="glass"` + `sticky`.
- **Don't:** quá 2 nút bên phải — gom phần còn lại vào `PopoverMenu` "…".
- **Don't:** dùng cho desktop dashboard có sidebar.

## @Demo UI Demo
Khung mobile cuộn được: thanh Glass dính đỉnh, nội dung chạy mờ phía sau.

## @Variants Biến thể · Variant
Solid · Glass · Transparent; màn chính (Logo) và màn con (Back).

## @Progress Biến thể · Tiến độ onboarding
Bấm Tiếp tục / Quay lại để xem vạch tiến độ chạy mượt.
