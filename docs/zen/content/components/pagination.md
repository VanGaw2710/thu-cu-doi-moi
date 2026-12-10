---
name: Pagination
level: Molecule
order: 28
figma: Pagination › Pagination · .Primitives/Pagination/Item
description: Chia tập dữ liệu lớn thành trang, điều hướng trước/sau hoặc nhảy trang.
keywords: phân trang, trang trước, trang sau, chuyển trang, số trang, số dòng mỗi trang, pagination, pager
---
## Import
```tsx
import { Pagination, pageRange } from '@/components/molecules/Pagination/Pagination';
```

## Token naming
| Phần | Token Figma | CSS var / class |
|---|---|---|
| Item chọn Primary | `Color/Background/Active/Neutral/Solid` + `Color/Content/Inverse/Strongest` | `bg-bg-active-neutral-solid text-content-inverse-strongest` |
| Item chọn Secondary | `Color/Background/Active/Neutral/Subtle` + `Content/Neutral/Strongest` | `bg-bg-active-neutral-subtle` |
| Item hover | `Color/Background/Neutral/Flat/Hover` | `hover:bg-bg-neutral-flat-hover` |
| Item size | Small 32 · XSmall 24, tròn | `size-8` · `size-6` `rounded-full` |
| Chữ | Inter Medium 14/20 | `text-body-base font-medium` |
| Mũi tên | `Button/Icon-Main` Tertiary XSmall | `IconButton level="tertiary" size="xs"` |
| Gap | trang 4 · cụm 16 | `gap-1` · `gap-4` |

## Variant (Figma: Theme)
| `variant` | Dùng khi |
|---|---|
| Primary | Danh sách sản phẩm, kết quả tìm kiếm (mặc định) |
| Secondary | Bảng dữ liệu trong card, nhẹ thị giác |
| Inline | Bảng admin: "1 - 50 / 100 kết quả" + số dòng/trang |
| Manually | Dữ liệu rất nhiều trang: nhập số trang |

## Animation
- Nền trang chọn **trượt** sang trang mới `450ms ease-smooth`; số mới **pop**.
- Hover nền `200ms`, mũi tên nhấn co. Inline: dòng "1 - 50" fade khi đổi trang.

## Do / Don't
- **Do:** luôn hiện trang đầu + cuối, `…` ở giữa (`pageRange` xử lý, siblings = 1).
- **Do:** mobile e-commerce ưu tiên "Xem thêm" / cuộn vô hạn; Pagination cho desktop & bảng.
- **Don't:** disable mà ẩn mũi tên — giữ vị trí, chỉ disabled.

## A11y
`<nav aria-label="Phân trang">`, trang hiện tại `aria-current="page"`.

## @Demo UI Demo
Danh sách 12 trang — bấm số hoặc mũi tên để thấy nền trượt.

## @Themes Biến thể · Variant
`variant`: `primary` · `secondary` · `inline` · `manually`.
