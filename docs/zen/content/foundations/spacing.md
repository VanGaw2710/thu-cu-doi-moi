---
name: Spacing
order: 4
figma: Spacing
description: Thang khoảng cách 2→144px chia 2 nhóm Gap (giữa phần tử) và Padding (trong khung), bội số 2/4.
keywords: khoang cach spacing gap padding margin
---
## Token
| Figma | CSS var | Tailwind tương đương |
|---|---|---|
| `Spacing/Gap/3XSmall` 2 | `--zen-gap-3xs` | `gap-0.5` |
| `Spacing/Gap/2XSmall` 4 | `--zen-gap-2xs` | `gap-1` |
| `Spacing/Gap/XSmall` 8 | `--zen-gap-xs` | `gap-2` |
| `Spacing/Gap/Small` 12 | `--zen-gap-sm` | `gap-3` |
| `Spacing/Gap/Medium` 16 | `--zen-gap-md` | `gap-4` |
| `Spacing/Gap/Large` 24 | `--zen-gap-lg` | `gap-6` |
| `Spacing/Gap/XLarge` 32 | `--zen-gap-xl` | `gap-8` |
| `Spacing/Gap/2XLarge` 40 · 3XLarge 48 · Giant 64 · XGiant 88 · 2XGiant 144 | `--zen-gap-2xl…2xgiant` | `gap-10` `gap-12` `gap-16` `gap-22` `gap-36` |
| `Spacing/Padding/3XSmall…4XLarge` 2·4·8·12·16·20·24·32·40·48 | `--zen-pad-3xs…4xl` | `p-0.5 … p-12` |

## Quy tắc
- Tailwind thang 4px trùng 100% với ZEN (`zen-dm-*`), nên dùng thẳng `gap-4`, `p-6`… là đúng token. Muốn đọc tên ZEN: `gap-(--zen-gap-md)`.
- **Gap** = khoảng giữa phần tử anh em · **Padding** = khoảng trong khung chứa.
- Layout (Breakpoint & Grids): Margin mobile 20 · tablet/desktop 24; Gutter 12 / 16; Card padding medium 24 (mobile 20), small 16; Modal padding 24 (mobile 20).
- Component đã có padding riêng (`--button-md-px`…) — KHÔNG đè.

## Animation
Thanh minh hoạ "mọc" từ trái `600ms ease-smooth`; ví dụ Usage đổi gap có transition `450ms`.

## @Scale Thang spacing
Bấm chip để copy CSS var. Cột phải là class Tailwind tương đương.

## @Usage Ví dụ dùng gap
Đổi gap để thấy nhịp layout — card dùng `Card-padding-small` 16.
