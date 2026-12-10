---
name: Bottom Sheet
group: Components
level: Organism
order: 51
figma: Bottom Sheet › Bottom-Sheet · Primitives/Sheet-Actions/Item · .Primitives/Bottom-Sheet/Header
description: Bề mặt trượt lên từ đáy màn hình cho nội dung bổ sung hoặc danh sách lựa chọn — kéo xuống để đóng.
keywords: bảng trượt từ đáy, trượt lên từ dưới, kéo xuống để đóng, chọn size, chọn biến thể, chọn địa chỉ, chọn phương thức thanh toán, danh sách lựa chọn, bottom sheet, action sheet, drawer
---
## Import
```tsx
import { BottomSheet, BottomSheetPanel, SheetActionItem } from '@/components/organisms/BottomSheet/BottomSheet';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền | `Color/Background/Container` | `bg-bg-container` |
| Viền | `Color/Border/Container/Subtle` | `border-border-container-subtle` |
| Bo góc trên | `Corner-Radius/3XLarge` (28 Rounded) | `rounded-t-3xl` |
| Shadow | DROP_SHADOW 4/24 (hướng lên) | `shadow-top-3` |
| Nền mờ | `Color/Background/Overlay` | `bg-bg-overlay` |
| Item chọn | `Color/Background/Active/Accent/Subtle` | `bg-bg-active-accent-subtle` |
| Item hover / pressed | `Color/Background/Neutral/Flat/Hover` · `Neutral/Subtle/Pressed` | `hover:bg-bg-neutral-flat-hover` |
| Bo item | `Corner-Radius/Base` (12) | `rounded-base` |

## Anatomy
`System/Top-Indicator` (thanh kéo, pad 8/20) → `Header` (pad 20, tiêu đề + ×) → `Body` (pad 20) → `Footer` (pad 16/20, nút Dual) → `System/Bottom-Indicator`.
Type **Action**: Body pad 4, danh sách `Sheet-Actions/Item` (cao 44, pad 12/16, gap 8).

## Animation
- Mở: nền `animate-fade-in`, sheet `animate-sheet-up` (600ms ease-smooth).
- Thanh kéo (handle) **tĩnh**, không hover/animation riêng — chỉ là điểm bám.
- Kéo thanh trên: **mép trên sheet bám đúng vị trí con trỏ**.
  - Lên: sheet cao dần, chạm 85% khung thì đứng yên. Thả ở đâu giữ chiều cao ở đó.
  - Xuống: thấp dần về chiều cao gốc (theo nội dung), kéo tiếp thì cả sheet trượt xuống; thả > 120px hoặc vuốt nhanh → đóng, chưa đủ → trượt về `ease-smooth`.
- Sau khi trượt lên xong, `animate-sheet-up` được gỡ (fill `both` của keyframe đè transform lúc kéo).
- Đóng (×, nền, Esc **và** cha tự set `open={false}`, vd nút Xác nhận): luôn trượt xuống 200ms `ease-exit` rồi mới gỡ khỏi DOM. Item chọn: check `animate-pop`.
- Footer: padding đều 16px 4 phía; cụm 2 nút dùng `grid grid-cols-2 gap-3` để 2 nút bằng nhau.

## Do / Don't
- **Do:** mobile ưu tiên Bottom Sheet thay Modal (nguyên tắc Mobile-Native): chọn biến thể, địa chỉ, phương thức thanh toán.
- **Don't:** chồng 2 sheet; cao quá 85% màn hình (giới hạn `max-h-[85%]`).

## A11y
`role="dialog" aria-modal`, Esc đóng, nút × có nhãn. Item lựa chọn `role="menuitemradio"` + `aria-checked`.

## @Demo UI Demo
Trong khung mobile 390px: mở sheet chọn phương thức giao hàng, kéo thanh trên xuống để đóng.

## @Modal Biến thể · Type Modal
Sheet nội dung có tiêu đề, body, footer 2 nút (tĩnh).

## @Action Biến thể · Type Action
Action sheet: item Default · Single-Selected · destructive (tĩnh).
