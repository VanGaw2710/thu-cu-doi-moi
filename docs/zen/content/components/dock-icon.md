---
name: Dock Icon
group: Components
level: Atom
order: 22
figma: Dock Icon › Dock-Icon
description: Icon trong khối tròn để phân loại nội dung (danh mục, tiện ích, loại giao dịch) — 5 size, 20 tone màu (`tone`), nền Solid/Subtle (`variant`).
keywords: icon tròn, icon danh mục, lối tắt, tiện ích, loại giao dịch, dock icon, category icon, shortcut
---
## Import
```tsx
import { DockIcon } from '@/components/atoms/DockIcon/DockIcon';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền / icon | `Color/Background/Support/{Hue}/{Solid,Subtle}` · `Content/Support/{Hue}/Strongest` · `Content/On-Colors` | `toneClass(tone, variant)` (`src/lib/tones.ts`) |
| Pale | `Color/Background/Neutral/{Pale,Subtle}` | tone `pale` |
| Bo góc | `Corner-Radius/Rounded` | `rounded-full` |

## Kích thước
| Size | Khối | Icon |
|---|---|---|
| xs | 24 | 12 |
| sm | 32 | 16 |
| md | 40 | 20 |
| lg | 56 | 28 |
| xl | 80 | 44 |
Size cố định (Figma không gắn Component Size) → dùng thang Tailwind 4px = `zen-dm-*`.

## Animation
- Hover: nâng lên `-4px` (`ease-smooth` 300ms) + icon xoay 6° (450ms).
- Nhấn: co `0.95`.

## Do / Don't
- **Do:** lưới danh mục / tiện ích (mỗi ô Dock Icon `lg` + nhãn 12px bên dưới).
- **Do:** mỗi danh mục 1 màu cố định xuyên suốt app.
- **Don't:** dùng như nút chính — `DockIcon` là phần tử trình bày, bọc `button` bên ngoài nếu bấm được.

## A11y
Truyền `label` khi icon mang nghĩa độc lập; đứng cạnh chữ thì bỏ trống (trang trí).

## @Demo UI Demo
Lưới tiện ích tài khoản e-commerce. Rê chuột từng ô để thấy nâng.

## @Sizes Biến thể · Size
5 size 24 → 80.

## @Themes Biến thể · Tone × Variant
Accent, Neutral, Pale + 15 hue (có Golden) × Solid/Subtle.
