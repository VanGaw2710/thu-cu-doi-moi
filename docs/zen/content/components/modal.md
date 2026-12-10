---
name: Modal & Dialog
group: Components
level: Organism
order: 50
figma: Modal & Dialog › Modal/Dialog · .Primitives/Modal/Actions · .Primitives/Modal/Header
description: Lớp phủ ưu tiên cao cho quyết định quan trọng — 5 tone màu (`tone`), 1–3 nút ngang/dọc, đóng bằng Esc / nền / nút ×.
keywords: hộp thoại, xác nhận, xác nhận xoá, cảnh báo quan trọng, cửa sổ nổi, popup, modal, dialog, confirm dialog, overlay
---
## Import
```tsx
import { Modal, ModalPanel } from '@/components/organisms/Modal/Modal';
```

## Token naming
| Phần | Token Figma | CSS / class |
|---|---|---|
| Nền panel | `Color/Background/Container` | `bg-bg-container` |
| Viền | `Container/Border` → `Color/Border/Container/Subtle` | `border-border-container-subtle` |
| Bo góc | `Corner-Radius/XGiant` (36 Rounded / 32 Standard) | `rounded-xgiant` |
| Shadow | DROP_SHADOW 4/24 + blur 120 | `shadow-bottom-3` |
| Nền mờ | `Color/Background/Overlay` | `bg-bg-overlay` |
| Tiêu đề | `.Primitives/Modal/Heading-Text` | `text-heading-4 font-semibold` |
| Mô tả | `Color/Content/Neutral/Base` + Body | `text-body-base text-content-neutral-base` |
| Icon theme | `Color/Content/{Negative,Warning,Info,Positive}/Light` | `text-content-negative-light` … |

## Anatomy
`Content-Container` (pad 24, gap 16): [Icon-Wrapper 48 (theo theme) · Heading · Close] + Caption → `Actions` (pad 12/24/24/24, gap 12, căn phải).
Rộng 440 (`max-w-md`), mobile co theo màn hình (pad 16).

## Actions (.Primitives/Modal/Actions)
| Button | Horizontal | Vertical |
|---|---|---|
| Single | 1 nút chính | full width |
| Dual | Phụ (Tertiary) · Chính | Chính trên, Phụ dưới |
| Triple | Phụ 2 · Phụ · Chính | xếp dọc |

Nút chính tự đổi level theo `tone`: negative → `danger`, positive → `positive`, còn lại `primary`.

## Animation
- Mở: nền `animate-fade-in`, panel `animate-scale-in` (300ms ease-smooth), icon theme `animate-pop`.
- Đóng (Esc · bấm nền · ×): panel scale 0.95 + mờ, nền mờ dần 200ms `ease-exit` → rồi mới `onClose`.

## Do / Don't
- **Do:** xác nhận hành động không hoàn tác (xoá, huỷ đơn), form ngắn ≤ 3 trường.
- **Don't:** dùng trên mobile cho lựa chọn danh sách → `BottomSheet`. Không lồng modal trong modal.

## A11y
`<dialog>` + `showModal()` → focus trap, Esc, `inert` nền native. Nút × có nhãn "Đóng".

## @Demo UI Demo
Bấm để mở modal thật — thử Esc, bấm nền, Tab vòng trong modal.

## @Themes Biến thể · Tone
5 giá trị `tone`: `default · negative · warning · info · positive` (panel tĩnh).

## @Actions Biến thể · Actions
Single / Dual / Triple × Horizontal / Vertical.
