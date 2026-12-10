---
name: Input
level: Molecule
order: 23
figma: Input › Input/Text-Field · Input/Select-Field · Input/Text-Area · .Primitives/Input/Field-Only
description: Ô nhập liệu — Text Field, Select Field, Text Area với 4 size và đủ 9 state Figma (focus, lỗi, chỉ đọc, disabled).
keywords: ô nhập, ô nhập liệu, nhập chữ, số điện thoại, đăng nhập, email, mật khẩu, họ tên, địa chỉ, báo lỗi dưới ô, chọn từ danh sách, ghi chú nhiều dòng, form, text field, select, dropdown, textarea, input
---
## Import
```tsx
import { TextField, SelectField, TextArea, Field } from '@/components/molecules/Input/Input';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Nền | `Input/Background/{Default,Hover,Focused}` (= Neutral/Pale) | `--c-input-bg[-hover/-focused]` |
| Viền mặc định | `Input/Border/{Default,Hover}` (trong suốt) | `--c-input-border` |
| Viền focus (trong) | `Color/Focus/Neutral/Solid` 1px | `border-focus-neutral-solid` |
| Vòng focus (ngoài) | `Color/Border/Active/Neutral/Subtle` 3px OUTSIDE | `shadow-[0_0_0_3px_var(--color-border-active-neutral-subtle)]` |
| Viền lỗi | `Color/Border/Negative/Solid/Default` | `border-border-negative-solid` |
| Read-only | bỏ nền + `Color/Border/Neutral/Subtle` | `border-border-neutral-subtle` |
| Hiệu ứng | Effect style `Effect/Input` (inner shadow 3 + 1) | `shadow-input` |
| Cao | `Input/Size/{Small,Medium,Large,XLarge}` 32/40/48/56 (Compact) | `--input-{sm,md,lg,xl}-h` |
| Padding | `Input/Spacing/{Size}/{Horizontal,Vertical}-Padding` | `--input-md-px` · `--input-md-py` |
| Gap trong / ngoài | `Inside-Field-Gap` 8 · `Outside-Field-Gap` 8 (sm 4) | `--input-md-inner-gap` · `--input-md-outer-gap` |
| Bo góc | `Corner-Radius/Input/{Size}` 8/12/16/16 (Rounded) | `rounded-input-{sm,md,lg,xl}` |
| Text Area cao | `Text-Area/Size/{Small,Medium,Large}` 96/112/144 | `--text-area-{sm,md,lg}-h` |
| Placeholder | `Color/Content/Placeholder` | `placeholder:text-content-placeholder` |
| Label / Help | `Body/Small` Medium / Regular | `text-body-small` |

## Anatomy
`Label` (+ `*` bắt buộc, + bộ đếm) → `Field` [Leading icon/prefix · Content · Clear · Trailing/suffix] → `Help-Text` (Neutral · Negative · Positive).

## State (9 state Figma)
| State | Hiển thị |
|---|---|
| Default | nền Pale, không viền |
| Hover | nền Pale/Hover |
| Focused / Typing | viền trong Focus/Neutral/Solid + vòng ngoài 3px |
| Inputted | như Default, có giá trị (+ nút xoá nếu `clearable`) |
| Read-Only | không nền, viền Neutral/Subtle, icon khoá |
| Disabled | chữ Content/Disabled, không hover |
| Inputted-Error / Blank-Error | viền Negative/Solid, help text đỏ có icon |

## Animation
- Nền/viền/vòng focus `200ms ease-standard`.
- Chuyển sang lỗi: field **rung** 360ms (Web Animations API); help text **trượt xuống** + fade.
- Nút xoá & icon mắt mật khẩu **pop**. Select: chevron xoay 180° `ease-smooth`, danh sách **scale-in** từ trên, dấu check pop.

## Do / Don't
- **Do:** luôn có `label` (không dùng placeholder thay label). Lỗi phải nói cách sửa: "Số điện thoại cần 10 số".
- **Do:** form mobile dùng `md`/`lg`; `inputMode` đúng (`numeric`, `tel`, `email`).
- **Don't:** báo lỗi khi người dùng đang gõ lần đầu — validate khi blur/submit.
- **Don't:** dùng `<select>` native cho select có icon/mô tả — dùng `SelectField`.

## A11y
Label gắn `htmlFor`; lỗi đặt `aria-invalid`. Select là `role="combobox"` + `listbox`, bàn phím ↑↓ Enter Esc.

## @Demo UI Demo
Form thông tin nhận hàng: họ tên, số điện thoại (validate khi blur → rung + báo lỗi), tỉnh/thành (Select), ghi chú (Text Area có đếm ký tự).

## @States Biến thể · State
Default · Focused (click vào) · Inputted · Read-Only · Disabled · Error · Success.

## @Sizes Biến thể · Size
sm 32 · md 40 · lg 48 · xl 56 (Compact). Đổi Density → +8px mỗi size.

## @Types Biến thể · Loại field
Leading icon (tìm kiếm), prefix/suffix (+84, đ), mật khẩu (hiện/ẩn), Select có icon + mô tả, Text Area.
