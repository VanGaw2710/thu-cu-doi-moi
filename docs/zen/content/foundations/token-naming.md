---
name: Token Naming
order: 1
figma: Token Naming
description: Cấu trúc tên token ZEN Kaiz (Category / Property / Role / Level / State) và quy tắc chuyển sang CSS var + class Tailwind.
keywords: dat ten token naming convention quy uoc css var class
---
## Cấu trúc tên (theo trang Token Naming của Figma)
`{Category}/{Property}/{Role}/{Level}/{State}` — ví dụ `Color/Background/Accent/Solid/Hover`.

## Quy tắc chuyển Figma → code
1. Bỏ tiền tố `Color/`, viết thường, `/` → `-`: `--color-…`
2. `Background` → `bg` · bỏ hậu tố `/Default`
3. Component token: tiền tố `--c-`, `Background → bg`, `Content → fg`, sửa typo `Seclected → selected`
4. Size: `{Comp}/Size/{Size}` → `--{comp}-{size}-h`; `{Comp}/Spacing/{Size}/{Prop}` → `--{comp}-{size}-{px|py|gap|text-px}`
5. Size viết tắt: `2XSmall 2xs · XSmall xs · Small sm · Medium md · Base base · Large lg · XLarge xl · 2XLarge 2xl · 3XLarge 3xl`
6. Radius: `Corner-Radius/{X}` → `--radius-{x}` → `rounded-{x}`; `Action/*` → `rounded-action-*`; `Input/*` → `rounded-input-*`
7. Text style `Heading/1` → `text-heading-1`; `Button-Label/M` → `text-button-m`
8. Effect `Shadow/Bottom/Level-2` → `shadow-bottom-2`

## Quy tắc dùng
- Luôn chọn token **ngữ nghĩa** gần nhất với mục đích; không chọn theo "màu trông giống".
- Không có token phù hợp → hỏi / ghi chú `DỰNG`, KHÔNG gõ hex.
- Tên class phải tồn tại trong `src/styles/tokens.css` (Tailwind không báo lỗi khi sai tên).

## Animation
Rê/Tab qua từng tầng của tên mẫu để xem giải thích (slide-up).

## @Structure Cấu trúc 5 tầng
Rê chuột vào từng phần của tên token.

## @Mapping Bảng chuyển đổi mẫu
Bấm chip để copy.
