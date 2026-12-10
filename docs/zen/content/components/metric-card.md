---
name: Metric Card
group: Components
level: Molecule
order: 73
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Thẻ chỉ số cho app và dashboard — số lớn, đơn vị, delta tăng/giảm có ý nghĩa tốt/xấu, đường xu hướng hoặc vòng tiến độ.
keywords: thẻ chỉ số, số liệu, kpi, thống kê, tăng giảm so với kỳ trước, xu hướng, vòng tiến độ, dashboard, metric card, stat card, sparkline
---
## Import
```tsx
import { MetricCard } from '@/components/molecules/MetricCard/MetricCard';
```

## Props API
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `label` | `string` | — | Tên chỉ số, 1 dòng |
| `value` · `unit` | `string \| number` · `string` | — | Viết số theo chuẩn VN: `1.250`, `2,6tr` |
| `delta` | `{ value; trend: 'up'\|'down'\|'flat'; positiveIsGood? }` | — | `positiveIsGood=false` cho chỉ số càng thấp càng tốt |
| `sparkline` | `number[]` | — | 5–12 điểm |
| `chart` | `'line' \| 'bar'` | `'line'` | `line` = đường + vùng nhạt · `bar` = cột, cột cuối đậm (kỳ hiện tại) |
| `progress` | `number` 0–100 | — | Vòng tiến độ (khi không có sparkline) |
| `icon` | `IconGlyph` | — | Trong chip tròn theo `tone` |
| `tone` | `'neutral' \| 'accent' \| 'positive' \| 'warning' \| 'negative'` | `'neutral'` | Màu icon + đường |
| `caption` | `string` | — | Nguồn / kỳ so sánh |
| `selected` · `onClick` | | | Có `onClick` → thẻ bấm được (lọc dashboard) |
| `dataId` | `string` | `'metric-card'` | `-label` `-value` `-delta` |

## Token naming
| Phần | Class |
|---|---|
| Khung | `Card theme="border" spacing="sm"` |
| Số | `text-heading-3 font-bold tabular-nums` |
| Delta tốt / xấu / phẳng | `bg-bg-positive-subtle` · `bg-bg-negative-subtle` · `bg-bg-neutral-subtle` |
| Đường / vòng | `text-content-{tone}-light` (stroke = currentColor) |

## Animation
- Số đổi → `animate-pop` (key = value).
- Line lộ dần trái → phải bằng `zen-reveal-x` 600ms (clip-path); vùng dưới đường nhạt 10% `animate-fade-in`.
- Bar mọc từ đáy `zen-grow-y` (smooth) lệch nhịp 40ms/cột; cột trước 30%, cột cuối 100%.
- Vòng tiến độ chạy `--motion-slower` `ease-smooth`.
- Bấm được: Card nâng `-4px` + shadow Level-2, nhấn co.

## Do / Don't
- **Do:** số theo kỳ (tháng, tuần) → `chart="bar"`; xu hướng liên tục → `line`.
- **Do:** màu delta theo **ý nghĩa** (giảm rác thải = tốt = xanh), không theo chiều mũi tên.
- **Do:** báo cáo có số liệu → ghi nguồn ở `caption`; số demo ghi **DỰNG**.
- **Don't:** quá 4 thẻ một hàng trên desktop, quá 2 trên mobile 390.

## @Demo UI Demo
Hàng chỉ số tác động — bấm thẻ để chọn, số cập nhật pop.

## @Visuals Biến thể · Line / Bar / Ring
3 kiểu hiển thị phụ và delta tốt / xấu / phẳng.
