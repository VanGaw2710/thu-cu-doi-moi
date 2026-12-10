---
name: Empty State
group: Components
level: Organism
order: 34
figma: Empty State › Empty-State · Empty-State/Illustration/Placeholder · .Empty-State/CTAs
description: Màn hình/khối trống có illustration, tiêu đề, mô tả và hành động gợi ý bước tiếp theo.
keywords: trạng thái trống, không có dữ liệu, giỏ hàng trống, không có kết quả, chưa có đơn hàng, empty state, no data, no results
---
## Import
```tsx
import { EmptyState } from '@/components/organisms/EmptyState/EmptyState';
```

## Token naming
| Phần | Token Figma | Class |
|---|---|---|
| Lưới illustration | `Color/Border/Neutral/Pale/Default` 1px | `border-border-neutral-pale` |
| Vòng tròn | `Color/Background/Surface/Default` + viền `Color/Border/Neutral/Subtle` 2px | `bg-bg-surface border-2 border-border-neutral-subtle` |
| Lõi icon | `Color/Background/Neutral/Pale/Default` | `bg-bg-neutral-pale` |
| Title | `Content/Neutral/Strongest` Semi Bold 20/28 | `text-heading-4 font-semibold` |
| Caption | `Content/Neutral/Light` | `text-body-base text-content-neutral-light` |
| CTA | Button Medium Primary + Tertiary, rộng 240, gap 12 | `<Button block>` |

## Anatomy
`Illustration` 240×240 (lưới 4×4 mờ dần + 2 vòng 100px, vòng trái nét đứt + lõi 80px chứa icon 44) → `Content` (Title + Caption, gap 4) → `CTAs` (cách 32).

## Animation
- Vòng chứa icon `animate-float` (lên xuống 6px, 3,2s).
- Nội dung `animate-slide-up` khi xuất hiện.

## Do / Don't
- **Do:** nói rõ vì sao trống + 1 hành động chính (tối đa 2 nút).
- **Do:** icon đúng ngữ cảnh (giỏ hàng, lịch, tìm kiếm).
- **Don't:** chỉ ghi "Không có dữ liệu" mà không có hướng đi tiếp.

## @Demo UI Demo
Empty state "Chưa có đơn nghỉ phép" như template ZEN HR — bấm nút để chuyển sang có dữ liệu.

## @Cart Biến thể · 2 CTA
Giỏ hàng trống với Primary + Tertiary.

## @Small Biến thể · Small
Size `sm` (illustration 160) cho khối nhỏ như kết quả tìm kiếm trống.
