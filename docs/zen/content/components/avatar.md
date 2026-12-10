---
name: Avatar
group: Components
level: Atom
order: 21
figma: Avatar › Avatar/Single · Avatar/Group · .Primitives/Avatar/Status
description: Đại diện người dùng bằng ảnh, chữ cái hoặc icon — 8 size, Circle/Square, 16 tone màu (`tone`), trạng thái online, nhóm chồng.
keywords: ảnh đại diện, người dùng, hồ sơ, chữ cái đầu tên, trạng thái online, nhóm người, avatar, profile picture, user, avatar group
---
## Import
```tsx
import { Avatar, AvatarGroup } from '@/components/atoms/Avatar/Avatar';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Kích thước | `Image-Size/{2XSmall…3XLarge}` | `size-(--image-size-md)` |
| Viền tách nền | `Color/Border/Inverse` (1px, 2px ở 3XL) | `ring-1 ring-border-inverse` |
| Nền chữ Subtle | `Color/Background/Support/{Hue}/Subtle` + chữ `Content/Support/{Hue}/Strongest` | `TONE_SUBTLE` |
| Nền chữ Solid | `Color/Background/Support/{Hue}/Solid` + `Content/On-Colors` | `TONE_SOLID` |
| Bo Square | `Corner-Radius/{XSmall,Small,Base,Large,XLarge,3XLarge}` | `rounded-xs … rounded-3xl` |
| Status | `Background/{Positive,Warning,Negative}/Solid` · `Fill/Disabled/Neutral/Solid` + viền `Border/Inverse` | `bg-bg-positive-solid ring-2 ring-border-inverse` |

## Anatomy
`Container` → `Image` (Theme=Photo) **hoặc** `Text` (chữ cái) → `Status` (chấm góc phải dưới) · `Focus-Ring` (3px Active/Accent — dùng focus global).

## Kích thước (Compact)
| Size | px | Chữ | Bo Square | Status |
|---|---|---|---|---|
| 2xs | 20 | Caption 10 | 4 | 8 |
| xs | 24 | Body Small | 4 | 8 |
| sm | 32 | Body Base | 8 | 8 |
| md | 40 | Subheading Medium | 12 | 8 |
| lg | 48 | Heading 4 Semi Bold | 12 | 8 |
| xl | 56 | Heading 3 | 16 | 12 |
| 2xl | 80 | Heading 2 | 20 | 16 |
| 3xl | 112 | Display 3 | 28 | 16 |

## Animation
- Hover: nâng `-2px` + scale 1.05 (`ease-smooth`, 300ms), nổi lên trên nhóm (`z-10`).
- Status Active: vòng `animate-ping` lan toả liên tục.
- Avatar Group: hover cả nhóm → khoảng chồng `-8px` giãn thành `+4px` (450ms `ease-smooth`).

## Do / Don't
- **Do:** luôn truyền `name` — dùng cho `alt`, `title` và chữ cái dự phòng (lấy 2 chữ cuối tên tiếng Việt: "Nguyễn Hoàng" → "NH").
- **Do:** Circle cho người, Square cho thương hiệu / cửa hàng / sản phẩm.
- **Don't:** dùng size < `md` cho vùng chạm — Avatar không phải nút, bọc trong `button` nếu cần bấm.

## A11y
Ảnh có `alt={name}`. Status có `role="status"` + `aria-label`.

## @Demo UI Demo
Hồ sơ nhân viên với trạng thái đổi được + nhóm 7 người gom "+2". Rê chuột lên nhóm để giãn.

## @Sizes Biến thể · Size × Shape
8 size Circle (ảnh) và Square (chữ cái).

## @Themes Biến thể · Tone × Variant
16 tone chữ cái (`tone`), nền Solid và Subtle (`variant`).

## @StatusGroup Biến thể · Status & Group
Status: Active (ping) · Pending · Inactive · Disabled. Group: size `md`/`sm`, `max` gom phần dư thành "+N".
