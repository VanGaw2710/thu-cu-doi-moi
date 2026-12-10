// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "PopoverMenu",
  "level": "Molecule",
  "slug": "popover-menu",
  "status": "DỰNG",
  "description": "Menu thả xuống cho nút \"…\", Avatar, sắp xếp — nhóm có đường kẻ, mục nguy hiểm, phím tắt; đóng bằng Esc hoặc click ngoài.",
  "keywords": [
    "menu thả xuống",
    "menu ba chấm",
    "tuỳ chọn thêm",
    "sắp xếp",
    "menu tài khoản",
    "menu ngữ cảnh",
    "popover",
    "dropdown menu",
    "context menu",
    "overflow menu"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { PopoverMenu } from '@/components/molecules/PopoverMenu';",
  "source": [
    "src/components/molecules/PopoverMenu/PopoverMenu.tsx"
  ],
  "docsPage": "/docs/popover-menu",
  "rule": "content/components/popover-menu.md",
  "examples": "src/examples/popover-menu.tsx",
  "components": [
    {
      "name": "PopoverMenu",
      "file": "PopoverMenu.tsx",
      "props": [
        {
          "name": "trigger",
          "type": "ReactNode",
          "required": true,
          "description": "Nút mở menu — thường là IconButton \"…\" hoặc Avatar. KHÔNG bọc thêm <button>"
        },
        {
          "name": "groups",
          "type": "PopoverMenuItem[][]",
          "required": true,
          "description": "Mỗi mảng con là 1 nhóm — tự chèn đường kẻ giữa các nhóm"
        },
        {
          "name": "align",
          "type": "'start' | 'end'",
          "default": "'end'"
        },
        {
          "name": "side",
          "type": "'bottom' | 'top'",
          "values": "'top' | 'bottom'",
          "default": "'bottom'"
        },
        {
          "name": "label",
          "type": "string",
          "description": "Nhãn cho trình đọc màn hình",
          "default": "'Menu'"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`",
          "default": "'popover-menu'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "PopoverMenuItem",
      "kind": "type",
      "from": "@/components/molecules/PopoverMenu/PopoverMenu"
    },
    {
      "name": "PopoverMenuProps",
      "kind": "type",
      "from": "@/components/molecules/PopoverMenu/PopoverMenu"
    }
  ],
  "variants": [
    {
      "id": "Account",
      "title": "Biến thể · Menu tài khoản",
      "description": "Neo trái, mở lên trên (`side=\"top\"`) như khi nằm sát đáy màn hình."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "hành động phá huỷ (Xoá) để nhóm cuối, `danger`."
      },
      {
        "guidance": true,
        "description": "tối đa ~7 mục; nhiều hơn → `BottomSheet` trên mobile."
      },
      {
        "guidance": false,
        "description": "dùng cho quyết định cần xác nhận — chọn \"Xoá\" xong mở `Modal` xác nhận."
      }
    ],
    "animation": [
      "Mở `animate-scale-in` (smooth) từ góc neo · đóng `animate-scale-out` (`ease-exit`).",
      "Item `pressable`; icon trượt `+2px` khi hover (`ease-smooth`)."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Nền | `glass bg-bg-popover border border-border-popover-subtle shadow-popover rounded-base` |\n| Item hover | `bg-bg-neutral-flat-hover` |\n| Item nguy hiểm | `text-content-negative-base` · hover `bg-bg-negative-flat-hover` |\n| Đường kẻ nhóm | `bg-border-neutral-pale` |",
  "extra": {
    "Props API": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `trigger` | `ReactNode` | — | `IconButton` \"…\" / `Avatar` — **không** bọc thêm `<button>` |\n| `groups` | `PopoverMenuItem[][]` | — | Mỗi mảng con là 1 nhóm, tự chèn đường kẻ |\n| `align` | `'start' \\| 'end'` | `'end'` | Neo mép trái / phải của nút |\n| `side` | `'bottom' \\| 'top'` | `'bottom'` | `top` khi nút nằm sát đáy (bottom nav) |\n| `label` | `string` | `'Menu'` | `aria-label` của menu |\n| `dataId` | `string` | `'popover-menu'` | Item: `${dataId}-item-${id}` |\n\n`PopoverMenuItem`: `id` · `label` · `description?` · `icon?: IconGlyph` · `shortcut?` · `danger?` · `disabled?` · `onSelect()`.",
    "Bàn phím": "`↓` trên nút mở menu · `↑ ↓ Home End` di chuyển · `Enter` chọn · `Esc` / `Tab` đóng và trả focus về nút mở."
  }
};
