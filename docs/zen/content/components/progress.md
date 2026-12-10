---
name: Progress
group: Components
level: Atom
order: 32
figma: Progress › Progress-Bar
description: Thanh tiến độ ngang — theme Status (đổi màu theo mức), Accent, Neutral; có indeterminate.
keywords: thanh tiến độ, phần trăm hoàn thành, đang tải, tiến trình tải lên, progress bar, loading bar, percent
---
## Import
```tsx
import { ProgressBar } from '@/components/atoms/ProgressBar/ProgressBar';
```

## Token naming
| Phần | Token Figma | Class |
|---|---|---|
| Track | `Color/Background/Neutral/Subtle/Default` · cao 8 · bo full | `h-2 rounded-full bg-bg-neutral-subtle` |
| Status Low | `Color/Background/Negative/Solid/Default` | `bg-bg-negative-solid` |
| Status Medium | `Color/Background/Warning/Solid/Default` | `bg-bg-warning-solid` |
| Status Good / Done | `Color/Background/Positive/Solid/Default` | `bg-bg-positive-solid` |
| Accent | `Color/Background/Active/Accent/Solid` | `bg-bg-active-accent-solid` |
| Neutral | `Color/Background/Active/Neutral/Solid` | `bg-bg-active-neutral-solid` |
| Label | Body/Base Regular, `Content/Neutral/Strongest` | `text-body-base` |

## Mức Status (theo Figma)
None 0% · Low 20% (đỏ) · Medium 40% (vàng) · Good 80% · Done 100% (xanh). Ngưỡng code: `< 34` đỏ · `< 67` vàng · còn lại xanh.

## Animation
- Fill **và con số %** chạy liền mạch từ giá trị cũ → mới bằng tween `requestAnimationFrame` (ease-out, 0 → 100% ≈ 900ms), số đếm 0, 1, 2… không nhảy nấc. Giá trị đổi liên tục (đang tải) → bám theo mượt, không khựng.
- KHÔNG dùng CSS transition + spring cho `width`: mỗi lần đổi giá trị lại tăng tốc – nảy – dừng, nhìn giật từng nấc.
- Theme Status: màu nền chuyển mượt khi vượt ngưỡng.
- Indeterminate: dải 40% trượt lặp `animate-indeterminate`.

## Do / Don't
- **Do:** Status cho chỉ số tốt/xấu (pin, độ đầy kho, điểm hồ sơ); Accent/Neutral cho tiến trình thao tác.
- **Don't:** dùng cho bước nhiều giai đoạn có tên — dùng Stepper.

## A11y
`role="progressbar"` + `aria-valuenow`; truyền `aria-label` mô tả việc đang chạy.

## @Demo UI Demo
Bấm "Bắt đầu" — thanh chạy và đổi màu đỏ → vàng → xanh.

## @Status Biến thể · Status
None / Low / Medium / Good / Done.

## @Themes Biến thể · Theme
Accent · Neutral · Indeterminate.
