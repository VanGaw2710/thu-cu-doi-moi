---
name: Search Bar
group: Components
level: Molecule
order: 72
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Ô tìm kiếm có gợi ý theo từ khoá, lịch sử tìm gần đây, nút xoá nhanh và trạng thái đang tải — điều khiển bằng phím mũi tên.
keywords: ô tìm kiếm, tìm sản phẩm, gợi ý tìm kiếm, lịch sử tìm kiếm, tìm gần đây, từ khoá, search bar, search box, autocomplete, combobox
---
## Import
```tsx
import { SearchBar, type SearchSuggestion } from '@/components/molecules/SearchBar/SearchBar';
```

## Props API
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `value` · `onChange` | `string` · `(v) => void` | — | Controlled |
| `onSubmit` | `(v) => void` | — | Enter khi không chọn gợi ý |
| `suggestions` | `SearchSuggestion[]` | `[]` | **Cha tự lọc** theo `value` |
| `recentSearches` | `string[]` | `[]` | Hiện khi ô trống |
| `onSelectSuggestion` | `(item) => void` | — | Chọn bằng click hoặc Enter |
| `size` | `'lg' \| 'md' \| 'sm'` | `'md'` | Dùng chung token `--input-*` |
| `loading` | `boolean` | — | Spinner thay nút xoá |
| `placeholder` · `disabled` · `autoFocus` · `label` | | | `label` = `aria-label` |
| `dataId` | `string` | `'search-bar'` | `-input` `-clear` `-list` `-option-{id}` |

`SearchSuggestion`: `id` · `label` · `category?` · `icon?: IconGlyph`.

## Token naming
| Phần | Class |
|---|---|
| Vỏ | `fieldShell()` + `FIELD_SIZE[size]` của Input (nền, viền, vòng focus giống Input) |
| Danh sách | `glass bg-bg-popover border-border-popover-subtle shadow-popover rounded-base` |
| Phần khớp | `font-bold text-content-neutral-strongest` (so khớp bỏ dấu) |

## Animation
- Nút xoá `animate-pop` khi bắt đầu gõ · spinner `animate-spin`.
- Danh sách `animate-scale-in` từ mép trên · item đổi nền `ease-standard`.
- Vỏ focus: viền + vòng 3px chuyển `--motion-fast` (từ Input).

## Bàn phím
`↑ ↓` chọn gợi ý · `Enter` chọn / gửi · `Esc` đóng danh sách, bấm lần 2 xoá từ khoá.

## Do / Don't
- **Do:** lọc gợi ý ở cha (bỏ dấu), tối đa ~8 mục, có `category` khi trộn nhiều loại.
- **Do:** từ khoá không có kết quả → `EmptyState` + nút "Xoá bộ lọc" ở danh sách kết quả bên dưới.
- **Don't:** dùng làm ô nhập form — dùng `Input`.

## @Demo UI Demo
Gõ "ve", "pin", "dien" (không dấu vẫn khớp). Ô trống + focus → lịch sử tìm gần đây.

## @States Biến thể · Size & State
lg / md / sm · đang tải · disabled.
