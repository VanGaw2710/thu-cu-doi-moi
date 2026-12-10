---
name: Popover Menu
group: Components
level: Molecule
order: 71
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Menu thả xuống cho nút "…", Avatar, sắp xếp — nhóm có đường kẻ, mục nguy hiểm, phím tắt; đóng bằng Esc hoặc click ngoài.
keywords: menu thả xuống, menu ba chấm, tuỳ chọn thêm, sắp xếp, menu tài khoản, menu ngữ cảnh, popover, dropdown menu, context menu, overflow menu
---
## Import
```tsx
import { PopoverMenu } from '@/components/molecules/PopoverMenu/PopoverMenu';
```

## Props API
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `trigger` | `ReactNode` | — | `IconButton` "…" / `Avatar` — **không** bọc thêm `<button>` |
| `groups` | `PopoverMenuItem[][]` | — | Mỗi mảng con là 1 nhóm, tự chèn đường kẻ |
| `align` | `'start' \| 'end'` | `'end'` | Neo mép trái / phải của nút |
| `side` | `'bottom' \| 'top'` | `'bottom'` | `top` khi nút nằm sát đáy (bottom nav) |
| `label` | `string` | `'Menu'` | `aria-label` của menu |
| `dataId` | `string` | `'popover-menu'` | Item: `${dataId}-item-${id}` |

`PopoverMenuItem`: `id` · `label` · `description?` · `icon?: IconGlyph` · `shortcut?` · `danger?` · `disabled?` · `onSelect()`.

## Token naming
| Phần | Class |
|---|---|
| Nền | `glass bg-bg-popover border border-border-popover-subtle shadow-popover rounded-base` |
| Item hover | `bg-bg-neutral-flat-hover` |
| Item nguy hiểm | `text-content-negative-base` · hover `bg-bg-negative-flat-hover` |
| Đường kẻ nhóm | `bg-border-neutral-pale` |

## Animation
- Mở `animate-scale-in` (smooth) từ góc neo · đóng `animate-scale-out` (`ease-exit`).
- Item `pressable`; icon trượt `+2px` khi hover (`ease-smooth`).

## Bàn phím
`↓` trên nút mở menu · `↑ ↓ Home End` di chuyển · `Enter` chọn · `Esc` / `Tab` đóng và trả focus về nút mở.

## Do / Don't
- **Do:** hành động phá huỷ (Xoá) để nhóm cuối, `danger`.
- **Do:** tối đa ~7 mục; nhiều hơn → `BottomSheet` trên mobile.
- **Don't:** dùng cho quyết định cần xác nhận — chọn "Xoá" xong mở `Modal` xác nhận.

## @Demo UI Demo
Nút "…" trên hàng danh sách — chọn mục để thấy kết quả.

## @Account Biến thể · Menu tài khoản
Neo trái, mở lên trên (`side="top"`) như khi nằm sát đáy màn hình.
