---
name: Alert Banner
group: Components
level: Molecule
order: 40
figma: Alert Banner › Alert-Banner
description: Thanh thông báo toàn trang dính mép trên — 5 tone màu (`tone`) nền Solid, 2 size, có nút hành động và đóng.
keywords: thông báo đầu trang, thanh thông báo, cảnh báo toàn trang, mất kết nối, bảo trì, thông báo hệ thống, banner, alert, notice, top bar
---
## Import
```tsx
import { AlertBanner } from '@/components/molecules/AlertBanner/AlertBanner';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền Default | `Color/Background/Neutral/Solid/Default` | `bg-bg-neutral-solid` |
| Chữ Default | `Color/Content/Inverse/Strongest` | `text-content-inverse-strongest` |
| Nền Info / Positive / Negative | `Color/Background/{Info,Positive,Negative}/Solid/Default` | `bg-bg-info-solid` … |
| Chữ trên màu | `Color/Content/On-Colors` | `text-content-on-colors` |
| Nền Warning + chữ | `Color/Background/Warning/Solid/Default` + `Color/Content/On-Brights` | `bg-bg-warning-solid text-content-on-brights` |
| Nút Overlay | `Color/Background/White-Overlay/*` | `bg-bg-white-overlay` |
| Chữ | `Body/Base/Medium` · `Body/Small/Medium` | `text-body-base font-medium` |

## Anatomy
`Visual` (icon) → `Text` (fill) → `Actions` (Button/Overlay Small, chỉ size md) → `Close` (icon-x-small-line).

## Kích thước
| Size | Cao | Padding | Gap | Icon | Chữ |
|---|---|---|---|---|---|
| md | 56 | 12 / 20 | 12 | 20 | Body/Base/Medium |
| sm | 32 | 8 / 16 | 8 | 16 | Body/Small/Medium |

## Animation
- Vào: `animate-slide-down` (450ms ease-smooth).
- Đóng: thu chiều cao `grid-template-rows 1fr → 0fr` + `opacity` 450ms, xong mới gọi `onDismiss`.
- Nút đóng xoay 90° khi hover; nút hành động `pressable`.

## Vì sao vuông
Alert Banner **dính mép trên của trang / app** (full-width, nằm trên cả header) nên Figma để **không bo góc** — bo góc sẽ hở nền ở 2 góc trên khi banner chạm mép màn hình. Bo góc thuộc về khung chứa (cửa sổ app, card), không thuộc banner. Docs xem banner trong khung trang mẫu để thấy đúng ngữ cảnh.
- Cần thông báo **bo góc, nằm trong nội dung** → dùng `InlineMessage`, không phải Alert Banner.

## Do / Don't
- **Do:** dùng cho thông báo cấp hệ thống (bảo trì, mất kết nối, khuyến mãi toàn site), đặt trên cùng layout, full width.
- **Don't:** dùng cho phản hồi của 1 form → `InlineMessage`. Không xếp chồng > 1 banner.
- Nội dung 1 dòng, ≤ 80 ký tự.

## A11y
`role="status"`; nút đóng có `aria-label="Đóng thông báo"`.

## @Demo UI Demo
Bấm × để thấy banner thu lại; bấm "Hiện lại" để banner trượt xuống.

## @Themes Biến thể · Tone
5 giá trị `tone`: `default · info · positive · warning · negative` — size md có nút Overlay.

## @Sizes Biến thể · Size
`md` (56) cho desktop/top layout, `sm` (32) cho thanh nhắc mảnh trên mobile.
