---
name: Number Stepper & Slider
group: Components
level: Atom
order: 77
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Ô số có nút − / + để tăng giảm từng đơn vị (số lượng, số khách) — giới hạn min / max, có bàn phím.
description.RangeSlider: Thanh kéo chọn 1 giá trị hoặc 1 khoảng (giá từ – đến) trong miền liên tục — 1 hoặc 2 núm, nhãn giá trị nổi, có bàn phím.
keywords: số lượng, tăng giảm số lượng, nút cộng trừ, chọn số khách, số người, quantity, number stepper, stepper input
keywords.RangeSlider: thanh kéo, khoảng giá, lọc theo giá, giá từ đến, chọn khoảng, bán kính, ngân sách, slider, range slider
---
## Import
```tsx
import { NumberStepper } from '@/components/atoms/NumberStepper/NumberStepper';
import { RangeSlider } from '@/components/atoms/RangeSlider/RangeSlider';
```

## Props API · NumberStepper
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `value` · `onChange` | `number` · `(n) => void` | — | Controlled, tự kẹp trong min/max |
| `min` · `max` · `step` | `number` | `0` · ∞ · `1` | Nút tự disable ở 2 đầu |
| `unit` | `string` | — | "người", "kg", "hộp" |
| `size` | `'md' \| 'sm'` | `'md'` | md = IconButton sm · sm = IconButton xs |
| `label` | `string` | `'Số lượng'` | Nhãn trình đọc màn hình |
| `disabled` · `dataId` | | `'number-stepper'` | `-minus` `-value` `-plus` |

## Props API · RangeSlider
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `value` · `onChange` | `number \| [number, number]` | — | Cặp → 2 nút kéo, không cho vượt nhau |
| `min` · `max` · `step` | `number` | `0` · `100` · `1` | |
| `label` | `string` | — | Hàng nhãn + giá trị phía trên |
| `formatValue` | `(v) => string` | `String` | `(v) => \`${v} km\`` · `${v.toLocaleString('vi-VN')}đ` |
| `showTicks` | `boolean` | — | Tối đa 11 vạch |
| `disabled` · `dataId` | | `'range-slider'` | `-value` `-thumb-{i}` |

## Token naming
| Phần | Class |
|---|---|
| Vỏ stepper | `rounded-full border border-border-neutral-subtle bg-bg-surface` · nút `IconButton level="tertiary"` |
| Số | `font-bold tabular-nums` |
| Thanh nền / đầy | `bg-bg-neutral-subtle` · `bg-bg-accent-solid` |
| Nút kéo | `size-5 border-2 border-border-accent-solid bg-bg-surface shadow-action` |
| Nhãn nổi | `bg-bg-neutral-solid text-content-inverse-strongest` |

## Animation
- Stepper: số đổi → `animate-pop`; nút `pressable`.
- Slider: nút kéo hover/kéo/focus phóng `1.1` `ease-smooth` + nhãn giá trị nổi (scale 0.75→1 + fade, mượt); thanh đầy chạy mượt khi bấm/bàn phím, bám tay khi kéo.

## Bàn phím
Stepper (focus ô số): `↑ ↓ PageUp PageDown Home End`. Slider: `← → ↑ ↓` 1 bước · `PageUp PageDown` 10% · `Home End`.

## Do / Don't
- **Do:** số lượng nhỏ (1–20) → Stepper; khoảng liên tục (giá, bán kính) → Slider.
- **Do:** giá trị tiền theo chuẩn VN qua `formatValue` (`2.600.000đ`).
- **Don't:** chọn trong khoảng liên tục (giá, bán kính) → `RangeSlider` · số lớn cần nhập chính xác (số tiền, số điện thoại) → `TextField`.

## @Demo UI Demo
Bộ lọc tìm điểm thu gom: số người, bán kính, khoảng ngân sách.

## @Sizes Biến thể · Size & State
Stepper md / sm / disabled · Slider có vạch / disabled.
