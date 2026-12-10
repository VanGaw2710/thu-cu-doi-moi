---
name: Inline Message
group: Components
level: Molecule
order: 41
figma: Inline Message › Inline-Message
description: Thông điệp theo ngữ cảnh nằm trong nội dung — 6 tone màu (`tone`) nền Subtle, có tiêu đề, mô tả, hành động, đóng.
keywords: thông điệp trong nội dung, cảnh báo trong trang, báo lỗi cần xử lý, thông tin lưu ý, hướng dẫn, inline message, callout, notice, note
---
## Import
```tsx
import { InlineMessage } from '@/components/molecules/InlineMessage/InlineMessage';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền | `Color/Background/{Negative,Warning,Positive,Info,Neutral}/Subtle/Default` | `bg-bg-info-subtle` … |
| Nền Custom | `Color/Background/Accent/Subtle/Default` | `bg-bg-accent-subtle` |
| Icon | `Color/Content/{Theme}/Light` | `text-content-info-light` |
| Tiêu đề | `Color/Content/{Theme}/Strongest` + `Body/Base/Bold` | `text-content-info-strongest font-semibold` |
| Nội dung | `Color/Content/Neutral/Strongest` + `Body/Base/Regular` | `text-body-base` |
| Bo góc | `Corner-Radius/Large` (16) | `rounded-lg` |

## Anatomy
`Icon-Wrapper` (20) → `Content` (Title + Caption, gap 2) → `Action` (Button Small Tertiary, ẩn mặc định) → `Close`.
Container: auto-layout ngang, padding 16, gap 12.

## Animation
- Vào: `animate-slide-up`; icon `animate-pop`.
- Đóng: thu chiều cao + mờ 450ms `ease-smooth`, nút đóng xoay 90° khi hover.

## Do / Don't
- **Do:** đặt ngay trên/dưới khối liên quan (form, bảng giá, giỏ hàng).
- **Do:** `negative` cho lỗi chặn thao tác, `warning` cho rủi ro, `positive` xác nhận, `info` gợi ý.
- **Don't:** dùng thay Toast cho phản hồi tạm thời; không đặt > 2 message liền nhau.

## A11y
`negative` → `role="alert"`, còn lại `role="status"`.

## @Demo UI Demo
Message có hành động + đóng — bấm × để thấy hiệu ứng thu gọn.

## @Themes Biến thể · Tone
6 giá trị `tone`: `negative · warning · positive · info · neutral · custom`.

## @Content Biến thể · Nội dung
Chỉ tiêu đề · chỉ mô tả · đủ tiêu đề + mô tả + hành động.
