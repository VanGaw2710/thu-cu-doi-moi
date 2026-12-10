---
name: Accordion
group: Components
level: Molecule
order: 35
figma: Accordion › Accordion/Text · .Primitives/Accordion/Content
description: Mở/đóng từng phần nội dung (FAQ, thông số) — 4 size, kiểu khung Divider/Box (`appearance`), mở 1 hoặc nhiều mục (`type`).
keywords: câu hỏi thường gặp, hỏi đáp, bấm để mở câu trả lời, mở rộng, thu gọn, thông số, chính sách đổi trả, faq, collapse, expand, accordion
---
## Import
```tsx
import { Accordion } from '@/components/molecules/Accordion/Accordion';
```

## Token naming
| Phần | Token Figma | Class |
|---|---|---|
| Box nền | `Color/Background/Support/Neutral/Pale` | `bg-bg-support-neutral-pale` |
| Divider viền | `Color/Border/Neutral/Subtle/Default` 1px | `border-b border-border-neutral-subtle` |
| Title | `Content/Neutral/Strongest` | `text-heading-4` (md) · `text-heading-3` (lg) · `text-heading-2` (xl) |
| Nội dung | `Content/Neutral/Base` | `text-body-base text-content-neutral-base` |
| Chevron | `icon-chevron-down-line` 20 / 24 / 28 | `IconChevronDownLine` |
| Bo Box | `Corner-Radius/Large` 16 · XL `Corner-Radius/2XLarge` 24 | `rounded-lg` · `rounded-2xl` |

## Kích thước
| Size | Pad (Box) | Title | Gap nội dung | Chevron |
|---|---|---|---|---|
| sm *(DỰNG — không có trong .fig)* | 16 | 16/24 Medium | 8 | 20 |
| md | 16 | 20/28 Medium | 8 | 20 |
| lg | 16 | 24/32 Semi Bold | 12 | 24 |
| xl | 24 | 28/36 Semi Bold | 16 | 28 |

## Animation
- Chiều cao: `grid-template-rows 0fr → 1fr` 450ms `ease-smooth` (không đo JS, không giật).
- Nội dung fade + trượt `-4px → 0`. Chevron xoay 180° `ease-smooth`.
- Box chưa mở: hover đổi nền.
- Nội dung **luôn trong DOM** (sửa lỗi bản DS cũ gỡ nội dung) — Ctrl+F và SEO vẫn thấy.

## Do / Don't
- **Do:** FAQ, chính sách, thông số chi tiết PDP. `type="single"` cho FAQ dài, `multiple` cho so sánh.
- **Don't:** giấu thông tin quyết định mua (giá, khuyến mãi) trong accordion — vi phạm Full-Cost Transparency.

## A11y
Nút có `aria-expanded` + `aria-controls`; panel `role="region"` + `aria-hidden` khi đóng.

## @Demo UI Demo
FAQ giao hàng/lắp đặt/đổi trả, `appearance="divider"`, mở 1 mục mỗi lần.

## @Box Biến thể · Khung Box
`appearance="box"`, mở nhiều mục (`type="multiple"`).

## @Sizes Biến thể · Size
Medium · Large · XLarge.
