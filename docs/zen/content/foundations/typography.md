---
name: Typography
order: 3
figma: Typography
description: 26 cấp chữ Inter từ Display-Extra 78px tới Label 8px, 2 thang Base 14 (mặc định) / Base 16, letter-spacing âm theo ZEN.
keywords: chu font text inter heading body caption display typography co chu
---
## Nguồn
- Collection **Typography Configuration** (mode `Global - Base 14` · `Global - Base 16`) + 63 Text style.
- Font: `Inter` (Sans, Display, Heading, Button) · `JetBrains Mono` (Dev). Weight: Regular 400 · Medium 500 · **Bold = 600**.

## Token → class
Mỗi cấp sinh 1 class gồm **size + line-height + letter-spacing**: `text-heading-1` = 32/40, ls −1,44 (Base 14).

| Nhóm | Class | Dùng cho |
|---|---|---|
| Display-Extra 1–3 | `text-display-extra-{1..3}` | Hero landing, số liệu khổng lồ |
| Display 1–4 | `text-display-{1..4}` | Tiêu đề trang marketing, số metric |
| Heading 1–4 | `text-heading-{1..4}` | Tiêu đề trang / section / card |
| Subheading | `text-subheading` | Tiêu đề phụ |
| Body Extra / Base / Small | `text-body-extra` · `text-body-base` · `text-body-small` | Nội dung (mặc định `body-base` 14/20) |
| Caption · Label-Small | `text-caption` · `text-label-small` | Chú thích 10px, nhãn 8px |
| Button-Label XL…XS | `text-button-{xl,l,m,s,xs}` | Chữ trong Button (luôn `font-semibold`) |
| Badge-Label M/S | `text-badge-m` · `text-badge-s` | Chữ Badge/Tag (`font-medium`) |
| ALL-CAPS M/S | `text-caps-m` · `text-caps-s` + `uppercase` | Nhãn nhóm, eyebrow |

## Quy tắc
- Heading/Display/Button = `font-semibold` (600). Body = `font-regular`/`font-medium`. KHÔNG dùng 700.
- Ghép đúng cặp: KHÔNG tự đổi `leading-*` / `tracking-*` ngoài token (trừ code `font-mono` dùng `tracking-normal`).
- Chữ có dấu Việt: sàn 12px cho nội dung; `caption` 10px chỉ cho nhãn phụ ngắn.
- Mobile: tiêu đề màn hình `text-heading-3`/`heading-4`; desktop `text-heading-1`.

## Animation
Hover dòng mẫu trượt nhẹ `translate-x-1` 300ms — minh hoạ. Chữ trong component không tự animate trừ đổi màu theo state.

## @Scale Type scale
Gõ nội dung để xem trước. Bảng đổi theo mode Base 14 / Base 16.

## @Weights Font weight
`Emphasis Level` của ZEN: Regular 400 · Medium 500 · Bold 600.

## @Families Font family
`--font-sans` (Inter qua `next/font`, subset vietnamese) · `--font-mono` (JetBrains Mono).
