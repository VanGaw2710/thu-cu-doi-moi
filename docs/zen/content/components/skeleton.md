---
name: Skeleton
group: Components
level: Atom
order: 33
figma: Skeleton › Skeleton/Shapes · Skeleton/Body-Text · Skeleton/Heading-Text
description: Khối giữ chỗ khi tải dữ liệu — hình (Rectangle/Pill/Round/Square), dòng chữ, tiêu đề; có shimmer.
keywords: khung giữ chỗ, đang tải, tải dữ liệu, hiệu ứng shimmer, skeleton, placeholder, loading placeholder
---
## Import
```tsx
import { Skeleton, SkeletonText, SkeletonHeading } from '@/components/atoms/Skeleton/Skeleton';
```

## Token naming
| Phần | Token Figma | Class |
|---|---|---|
| Nền | `Color/Background/Neutral/Subtle/Default` | `bg-bg-neutral-subtle` |
| Vệt shimmer | `Color/Background/Neutral/Pale` (DỰNG — Figma tĩnh) | gradient trong `SHIMMER` |
| Bo Rectangle/Square | `Corner-Radius/Base` 12 | `rounded-base` |
| Bo Pill/Round, Text, Heading | `Corner-Radius/Rounded` | `rounded-full` |

## Kích thước
Shapes: `lg` 48 · `md` 40 · `sm` 32 · `xs` 24 · `2xs` 16 (cao; Round/Square vuông). Body-Text: dòng cao 8, cách 8, dòng cuối ngắn hơn 40px. Heading: L 32 · M 24 · S 16 cao.

- **Khối tuỳ kích thước:** `<Skeleton block className="h-36" />` — `block` bỏ cao/rộng mặc định để skeleton khớp đúng bố cục màn thật (`cn` không gộp class, truyền `h-*` mà thiếu `block` sẽ xung đột với cao mặc định).

## Animation
- `animate-shimmer`: dải sáng chạy ngang 1,4s lặp.
- Khi dữ liệu về: thay skeleton bằng nội dung bọc `animate-fade-in`.

## Do / Don't
- **Do:** skeleton giống bố cục thật (avatar tròn, tiêu đề, 2–3 dòng).
- **Do:** đặt `aria-busy` trên vùng đang tải.
- **Don't:** dùng skeleton cho thao tác < 300ms — chỉ gây nháy.

## A11y
Skeleton `aria-hidden`; vùng chứa có `aria-busy={loading}`.

## @Demo UI Demo
Card đánh giá: bật/tắt loading để thấy chuyển từ skeleton sang nội dung fade-in.

## @Shapes Biến thể · Shapes
4 hình × 5 size.

## @Text Biến thể · Heading & Body text
Heading L/M/S · Body 1/2/5 dòng.
