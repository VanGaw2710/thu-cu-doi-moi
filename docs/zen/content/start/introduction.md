---
name: Giới thiệu
order: 1
description: ZEN Kaiz Design System dựng lại 100% từ file .fig — token, foundation, 30 component có animation, light/dark. Sẵn sàng vibecode.
keywords: intro bắt đầu getting started license ban quyen
noticeTitle: ZEN Kaiz Design System
noticeBadge: Free · Dizai Studio
notice: Bản code hoá từ file Free do Dizai Studio phát hành. Xem điều kiện sử dụng trước khi đưa vào sản phẩm thật.
noticeHref: https://zen.dizai.studio/#faq
noticeLabel: Điều kiện sử dụng
---
## @Overview Tổng quan
**ZEN Kaiz Design System** là bản code hoá file `ZEN Kaiz - Design System (FREE).fig`. Mọi giá trị (màu, size, radius, chữ, shadow, icon) được **giải mã thẳng từ file .fig** bằng script — không gõ tay, không đoán.

| Hạng mục | Số lượng | Nguồn |
|---|---|---|
| Semantic color (Light + Dark) | 399 | Collection `Mode Colors (Semantic)` |
| Component color (Neutral + Brand) | 114 | `Component Colors (Theme)` |
| Component size (Compact + Comfortable) | 182 | `Component Size` |
| Radius (Rounded + Standard) | 25 | `Corner Radius` |
| Text style (Base 14 + Base 16) | 26 | `Typography Configuration` + Text styles |
| Effect / Shadow | 15 + 6 blur | Effect styles |
| Icon | 1.585 | Component `icon-*` |

### 5 mode chuyển được ngay (nút trên header)
- **Light / Dark** — `data-theme`
- **Emphasis** Neutral / Brand — `data-emphasis` (Primary đen ↔ hồng)
- **Radius** Rounded / Standard — `data-radius`
- **Density** Compact / Comfortable — `data-density`
- **Type scale** Base 14 / Base 16 — `data-type`

## @Workflow Cách dùng với AI (vibecode)
1. Mở dự án: `npm run dev` → http://localhost:4190
2. Prompt cho AI: *"Đọc `CLAUDE.md` và `ai/ZEN-KAIZ-DS.md`, dựng màn hình X chỉ dùng component trong `src/components`"*.
3. AI tìm component bằng ô **Tìm component (⌘K)** hoặc đọc tab **Rule** + **Code** của từng section.
4. Mỗi section có 3 tab: **Hiển thị** (UI chạy thật) · **Rule** (spec + token + do/don't) · **Code** (copy dán được ngay).

### Cấu trúc
```
content/components/*.md   ← Rule (người + AI đọc)
src/examples/*.tsx        ← Code demo (tab Hiển thị + Code)
src/components/atoms|molecules|organisms  ← Component thật
src/styles/tokens.css     ← Token (sinh từ .fig, không sửa tay)
ai/ZEN-KAIZ-DS.md         ← Bản gộp tất cả rule + code cho AI
```
