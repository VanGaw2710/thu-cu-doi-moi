---
name: Toast
group: Components
level: Molecule
order: 42
figma: Toast-Message › Toast-Message
description: Phản hồi tạm thời ở mép dưới màn hình — 6 tone màu (`tone`), tự đóng có thanh thời gian, vuốt ngang để đóng.
keywords: thông báo tạm thời, thông báo ngắn, đã lưu, lưu thành công, thêm vào giỏ thành công, tự biến mất, hoàn tác, toast, snackbar, notification, feedback
---
## Import
```tsx
import { Toaster, useToast } from '@/components/molecules/Toast/Toaster';
import { Toast } from '@/components/molecules/Toast/Toast'; // khối tĩnh
```
Bọc vùng app bằng `<Toaster>` 1 lần, gọi `const { toast } = useToast(); toast({ tone: 'positive', title: 'Đã lưu' })`.

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền Neutral | `Color/Background/Neutral/Solid/Default` | `bg-bg-neutral-solid` |
| Nền Info/Positive/Warning/Negative | `Color/Background/{Type}/Solid/Default` | `bg-bg-positive-solid` … |
| Chữ trên màu | `Color/Content/On-Colors` · `On-Brights` (warning) · `Inverse/Strongest` (neutral) | `text-content-on-colors` |
| Nền Subtle | `Color/Background/Popover/Default` + `Color/Border/Popover/Subtle` + `Shadow/Bottom/Level-2` + `Effect/Popover` blur | `bg-bg-popover border-border-popover-subtle shadow-bottom-2 glass` |
| Nút | Button/Overlay (`White-Overlay`) · Button/Main Tertiary (Subtle) | `bg-bg-white-overlay` |
| Bo góc | `Corner-Radius/2XLarge` (24) | `rounded-2xl` |
| Chữ | Title `Body/Base/Bold` · Mô tả `Body/Base/Regular` | `text-body-base font-semibold` |

## Anatomy
`icon-Container` (20) → `Body` [Content (Title + Description, gap 2) · Button Small] → `Close`. Padding 16/20, gap 16.

## Hành vi
- Tối đa 3 toast cùng lúc (mới nhất ở dưới), mặc định tự đóng sau **4000ms**; `duration: 0` = giữ đến khi đóng.
- Hover → dừng đếm + dừng thanh thời gian. Vuốt ngang > 80px → đóng.

## Animation
- Vào: `animate-slide-up` (450ms ease-smooth), icon `animate-pop`.
- Thanh thời gian: scaleX 1 → 0 linear theo `duration` (WAAPI, pause được).
- Ra: trượt xuống + scale 0.95 + mờ 200ms `ease-exit`; vuốt → bay theo hướng vuốt. Thả tay chưa đủ ngưỡng → bật về `ease-smooth`.

## Do / Don't
- **Do:** xác nhận hành động vừa làm ("Đã thêm vào giỏ"), có nút Hoàn tác nếu đảo ngược được.
- **Don't:** dùng cho lỗi cần người dùng xử lý → `InlineMessage` / `Modal`. Không quá 1 dòng tiêu đề.

## A11y
Vùng `aria-live="polite"`; `negative` dùng `role="alert"`.

## @Demo UI Demo
Bấm các nút để bắn toast thật (hover để dừng, vuốt ngang để đóng).

## @Types Biến thể · Tone
6 giá trị `tone`: `neutral · info · positive · warning · negative · subtle`.

## @Content Biến thể · Nội dung
Chỉ tiêu đề · tiêu đề + mô tả · có nút hành động · có thanh thời gian.
