---
name: Color
order: 2
figma: Color Tokens
description: 4 tầng màu Global → Base → Semantic → Component. 399 semantic token có đủ Light/Dark, 114 component token có 2 emphasis.
keywords: mau color token palette semantic dark light brand neutral support
---
## Kiến trúc 4 tầng
| Tầng | Collection Figma | Ví dụ | Được dùng trong code? |
|---|---|---|---|
| 1. Global | `Global Colors` (960 biến) | `Zen-Light/Pink/9 = #F263CA` | **Không** |
| 2. Base (Project) | `Base Colors (Project)` | `Light/Brand/9 → Zen-Light/Zen/9` | **Không** |
| 3. Semantic | `Mode Colors (Semantic)` · Light/Dark | `Color/Background/Accent/Solid/Default` | **Có** — `bg-bg-accent-solid` |
| 4. Component | `Component Colors (Theme)` · Neutral/Brand | `Button-Primary/Background/Default` | **Có** — `bg-(--c-button-primary-bg)` |

## Quy tắc dùng màu
- Chỉ dùng tầng 3 + 4. Màu thương hiệu ZEN = hồng `Brand/9 #F263CA` (Light & Dark).
- **Content** (chữ, icon) · **Background** (nền) · **Border** (viền) · **Focus** · **Shadow** — chọn đúng nhóm, KHÔNG lấy token Background tô chữ.
- Cấp độ nền: `solid` (đặc, CTA) › `subtle` (alpha 3, nền nhẹ) › `pale` (alpha 2) › `flat` (trong suốt, chỉ hiện khi hover) › `ghost` (nền surface, hover alpha).
- Trạng thái: thêm hậu tố `-hover`, `-pressed`. Ví dụ `hover:bg-bg-accent-solid-hover active:bg-bg-accent-solid-pressed`.
- Chữ trên nền đặc màu: `text-content-on-colors` (trắng) · trên nền vàng/sáng: `text-content-on-brights` · trên Accent: `text-content-on-accent`.
- Nền trang: `bg-bg-canvas` (#F7F7F7 / #111111) · thẻ: `bg-bg-surface` (#FFF / #191919) · popover: `bg-bg-popover` + `glass`.
- Support color (Red, Blue…) dùng cho badge, avatar, chart, tag phân loại — **không** dùng để báo trạng thái (đã có Positive/Negative/Warning/Info).

## Animation
Chuyển light/dark: `body` transition `background-color, color 450ms ease-standard`. Component dùng semantic token nên tự đổi mượt.

## @Semantic Semantic · Light / Dark
Lọc theo nhóm và tên. Mỗi ô chia đôi **trái Light · phải Dark**. Bấm chip để copy CSS var. Dòng `↳` là alias Base gốc trong Figma.

## @Component Component · Emphasis
`Component Colors (Theme)` có 2 mode: **Neutral Emphasis** (mặc định — Primary đen) và **Brand Emphasis** (Primary hồng). Đổi ở nút Cài đặt (góc phải header) (`data-emphasis`).

## @Support Support colors
18 hue × 5 cấp `Solid · Soft · Subtle · Pale · Deep` → `bg-bg-support-{hue}-{level}`; chữ tương ứng `text-content-support-{hue}-{light|base|strongest}`; viền `border-border-support-{hue}-{solid|subtle}`.

## @Global Global ramps
Dải 12 bước kiểu Radix: 1–2 nền app · 3–5 nền component · 6–8 viền · 9–10 nền đặc · 11–12 chữ. Bấm ô để copy hex.

