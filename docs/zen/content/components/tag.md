---
name: Tag
level: Atom
order: 25
figma: Tag
description: Nhãn gắn để phân loại hoặc thể hiện giá trị đã nhập (vd kỹ năng, từ khoá) — có thể xoá.
keywords: nhãn, nhãn có thể xoá, từ khoá đã nhập, kỹ năng, nhãn phân loại, tag, token, removable tag
---
## Import
```tsx
import { Tag } from '@/components/atoms/Tag/Tag';
```

## Token naming
| Phần | Token Figma | CSS var |
|---|---|---|
| Nền | `Tag/Background/{Default,Hover}` (Neutral/Ghost) | `--c-tag-bg[-hover]` |
| Viền | `Tag/Border/{Default,Hover}` | `--c-tag-border[-hover]` |
| Error | `Color/Background/Negative/Subtle` + `Color/Border/Negative/Solid` | `bg-bg-negative-subtle border-border-negative-solid` |
| Disabled | `Color/Border/Disabled` + `Color/Content/Disabled` | `border-border-disabled text-content-disabled` |
| Cao | `Tag/Size/{Medium,Small}` 28/20 (Compact) | `--tag-{md,sm}-h` |
| Padding | `Tag/Spacing/{Size}/Horizontal-Padding` 6/4 · `Text-Wrapper-Padding` 4 · `Gap` 2 | `--tag-md-px` · `--tag-md-text-px` · `--tag-md-gap` |
| Chữ | Inter Medium | `text-body-base font-medium` |
| Remove | glyph `icon-x-circle-solid` 16 | `IconXCircleSolid` |

## Tag vs Chip vs Badge
- **Tag**: giá trị/nhãn có thể xoá, không chọn được.
- **Chip**: chọn/bỏ chọn (filter).
- **Badge**: trạng thái/số đếm chỉ đọc.

## Animation
- Xuất hiện: **pop**. Hover nền/viền `200ms`.
- Nút xoá xoay 90° khi hover.
- Xoá: 1 animation duy nhất 300ms — mờ + thu nhỏ 0.6, đồng thời co từ **bề rộng thật** về 0 và nuốt luôn `gap` của hàng (margin âm) → tag bên cạnh trượt vào liền mạch. `onRemove` gọi khi xong.

## Do / Don't
- **Do:** dùng trong ô nhập nhiều giá trị, bộ lọc đã áp dụng, thuộc tính sản phẩm.
- **Don't:** nhãn > 24 ký tự (sẽ truncate) · không dùng màu tuỳ ý — Error là biến thể màu duy nhất.

## A11y
Tag focus được (Tab), nút xoá có `aria-label="Xoá {tên}"`.

## @Demo UI Demo
Ô nhập kỹ năng: gõ + Enter để thêm tag (pop), bấm x để xoá (thu nhỏ biến mất).

## @Themes Biến thể · Theme
Text-Only · Leading-Icon · Leading-Photo · Remove Yes/No · size md/sm.

## @States Biến thể · State
Default · Hover · Focused (Tab) · Disabled · Error.
