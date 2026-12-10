---
name: Date Picker
group: Components
level: Molecule
order: 76
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Chọn ngày và khung giờ — dải ngày trượt ngang cho mobile hoặc lịch tháng, kèm chọn nhanh, chấm đánh dấu ngày có lịch, giới hạn min/max.
keywords: chọn ngày, lịch, chọn giờ, khung giờ, đặt lịch hẹn, ngày giao hàng, dải ngày, date picker, calendar, time slot, booking
---
## Import
```tsx
import { DatePicker } from '@/components/molecules/DatePicker/DatePicker';
```

## Props API
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `mode` | `'strip' \| 'calendar'` | `'strip'` | Mobile ưu tiên strip |
| `value` · `onChange` | `Date \| null` · `(d) => void` | — | Ngày trả về đã cắt giờ (00:00) |
| `startDate` | `Date` | `value` → `minDate` | **Luôn truyền ngày neo** (xem lưu ý) |
| `days` | `number` | `14` | Độ dài dải strip |
| `minDate` · `maxDate` | `Date` | — | Ngoài khoảng → disabled |
| `quickPresets` | `{ label; date }[]` | — | Chip chọn nhanh phía trên |
| `showTimeSlots` · `timeSlots` · `selectedTime` · `onTimeChange` | | | Khung giờ dạng Chip |
| `highlightDates` | `{ date; status?: 'accent'\|'warning'\|'negative' }[]` | `[]` | Chấm dưới ngày |
| `dataId` | `string` | `'date-picker'` | `-day-{y-m-d}` `-preset-{label}` `-time-{t}` `-prev` `-next` |

**Lưu ý hydration:** không truyền `startDate` / `value` / `minDate` thì component dùng ngày của máy — server (UTC) và client (ICT) có thể lệch 1 ngày quanh nửa đêm. Data demo dùng ngày cố định.

## Token naming
| Phần | Class |
|---|---|
| Ô chọn | `bg-bg-accent-solid text-content-on-accent` |
| Ô hover | `bg-bg-neutral-flat-hover` |
| Ô strip | `h-16 w-12 rounded-base` · số `text-body-extra font-bold` |
| Chấm trạng thái | `bg-bg-accent-solid` · `bg-bg-warning-solid` · `bg-bg-negative-solid` |

## Animation
- Ô chọn `animate-pop`; ô ngày `pressable`.
- Strip: ngày chọn tự cuộn vào giữa (smooth), snap theo ô.
- Calendar: đổi tháng trượt theo hướng — sau `animate-slide-in-right`, trước `zen-slide-in-left`; tiêu đề tháng `animate-fade-in`.

## Do / Don't
- **Do:** đặt lịch trên mobile → strip + quick presets + time slots trong `BottomSheet`.
- **Do:** đánh dấu ngày đã có lịch / sắp hết hạn bằng `highlightDates`.
- **Don't:** chọn khoảng ngày dài (chưa hỗ trợ range) — dùng 2 picker hoặc preset.

## @Demo UI Demo
Đặt lịch hẹn: chọn nhanh, dải ngày, khung giờ.

## @Calendar Biến thể · Lịch tháng
Giới hạn trong 2 tháng, chấm vàng/đỏ = lịch đã có.
