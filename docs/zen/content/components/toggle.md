---
name: Toggle
level: Atom
order: 22
figma: Toggle › Toggle-Button · Toggle · .Primitives/Toggle/Content
description: Công tắc bật/tắt một cài đặt, có hiệu lực ngay không cần bấm Lưu.
keywords: công tắc, bật tắt, bật tắt cài đặt, bật thông báo, toggle, switch, on off
---
## Import
```tsx
import { Toggle } from '@/components/atoms/Toggle/Toggle';
```

## Token naming
| Phần | Token Figma | CSS var |
|---|---|---|
| Track tắt | `Toggle/Bar/Background/Unselected/{Default,Hover,Disabled}` | `--c-toggle-bar-bg-unselected[-hover/-disabled]` |
| Track bật | `Toggle/Bar/Background/Seclected/{Default,Disabled}` | `--c-toggle-bar-bg-selected[-disabled]` |
| Knob | `Toggle/Dot/Background/{Unselected,Seclected}-{Default,Disabled}` | `--c-toggle-dot-bg-*` |
| Knob size | `Toggle/Item/Size/{Small,Medium,Large}` (12/16/20 Compact · 16/20/24 Comfortable) | `--toggle-item-size-{sm,md,lg}` |
| Knob shadow | `Shadow/Action/Basic` + viền 0.5 `Border/Neutral/Pale` | `shadow-action ring-[0.5px]` |

## Kích thước
Track = 2 × knob + pad 2 mỗi bên: **sm 28×16 · md 36×20 · lg 44×24** (Compact). Bo `full`.

## Animation
- Knob **trượt** `translate-x` `450ms ease-smooth` (mượt, không nảy).
- Nhấn giữ: knob giãn ngang `scale-x 1.1` (cảm giác "kéo").
- Track đổi màu `300ms ease-standard`. Focus: ring 3px.

## Do / Don't
- **Do:** cài đặt có hiệu lực tức thì (thông báo, dark mode, lưu đăng nhập).
- **Don't:** dùng trong form phải bấm "Gửi" — dùng Checkbox.
- Nhãn mô tả trạng thái BẬT ("Nhận thông báo khuyến mãi"), không viết "Bật/Tắt …".

## A11y
`<input type="checkbox" role="switch">` → Space bật/tắt; screen reader đọc "switch, on/off".

## @Demo UI Demo
Màn cài đặt thông báo: Text-First, nhãn + caption, một mục disabled.

## @Sizes Biến thể · Size
sm / md / lg × tắt / bật.

## @Themes Biến thể · Vị trí nhãn & State
`labelPosition="start"` (Figma Text-First: chữ trước, công tắc phải — danh sách cài đặt) vs `labelPosition="end"` (Toggle-First: công tắc trước — form ngắn). Disabled bật/tắt.
