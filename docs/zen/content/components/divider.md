---
name: Divider
group: Components
level: Atom
order: 23
figma: Divider › Divider
description: Đường kẻ 1px phân tách nội dung — 3 mức đậm, ngang/dọc, có nhãn giữa.
keywords: đường kẻ, đường phân cách, ngăn cách nội dung, divider, separator, hr, line
---
## Import
```tsx
import { Divider } from '@/components/atoms/Divider/Divider';
```

## Token naming
| Color | Token Figma | Class |
|---|---|---|
| default | `Color/Border/Neutral/Pale/Default` | `bg-border-neutral-pale` |
| medium | `Color/Border/Neutral/Subtle/Default` | `bg-border-neutral-subtle` |
| high | `Color/Border/Neutral/Solid/Default` | `bg-border-neutral-solid` |

## Anatomy
Ngang: `line` (1px, full width). Có nhãn: `line` → `label` (Body/Small, Content/Neutral/Light) → `line`. Dọc: 1px × chiều cao cha.

## Animation
- Vào viewport (IntersectionObserver, 1 lần): đường kẻ vẽ ra từ giữa `scaleX 0 → 1` (600ms `ease-smooth`); dọc dùng `scaleY`.
- Nhãn fade-in đồng thời.

## Do / Don't
- **Do:** `default` giữa các item trong list/card · `medium` tách nhóm lớn · `high` hiếm khi, chỉ khi cần nhấn mạnh ranh giới.
- **Don't:** dùng Divider thay cho khoảng trắng — ưu tiên spacing (`gap`) trước.

## A11y
`role="separator"` (+ `aria-orientation="vertical"` khi dọc).

## @Demo UI Demo
Chia 2 phương thức đăng nhập bằng nhãn "hoặc".

## @Colors Biến thể · Color
Default / Medium / High.

## @Vertical Biến thể · Dọc
Ngăn các mục trên cùng 1 hàng (tab text, meta info).
