// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "ListItem",
  "level": "Molecule",
  "slug": "list-item",
  "description": "Hàng danh sách có slot avatar, tiêu đề/phụ đề, hành động cuối — 3 state Default/Hover/Selected.",
  "keywords": [
    "hàng danh sách",
    "dòng danh sách",
    "danh sách cài đặt",
    "danh sách cửa hàng",
    "mục chọn",
    "list item",
    "row",
    "cell",
    "list"
  ],
  "figma": "List-Item › List-Item · .Primitives/List-Item/Mobile/Slot",
  "import": "import { ListItem } from '@/components/molecules/ListItem';",
  "source": [
    "src/components/molecules/ListItem/ListItem.tsx"
  ],
  "docsPage": "/docs/list-item",
  "rule": "content/components/list-item.md",
  "examples": "src/examples/list-item.tsx",
  "components": [
    {
      "name": "ListItem",
      "file": "ListItem.tsx",
      "props": [
        {
          "name": "leading",
          "type": "ReactNode",
          "description": "Slot đầu — thường là <Avatar size=\"md\" /> hoặc <DockIcon />"
        },
        {
          "name": "title",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "subtitle",
          "type": "ReactNode"
        },
        {
          "name": "trailing",
          "type": "ReactNode",
          "description": "Slot cuối — IconButton / Badge / giá…"
        },
        {
          "name": "selected",
          "type": "boolean"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "onClick",
          "type": "() => void"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "ListItemProps",
      "kind": "type",
      "from": "@/components/molecules/ListItem/ListItem"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "Default · Hover (rê chuột) · Selected."
    },
    {
      "id": "Slots",
      "title": "Biến thể · Slot",
      "description": "Leading avatar chữ / ảnh vuông / không có; trailing là IconButton, giá, menu."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "danh sách chọn 1 (cửa hàng, địa chỉ) → `selected` + `onClick`, bọc `role=\"radiogroup\"`."
      },
      {
        "guidance": true,
        "description": "title 1 dòng (tự `truncate`), thông tin phụ đưa vào subtitle."
      },
      {
        "guidance": false,
        "description": "nhét nhiều hơn 1 hành động vào trailing — dùng IconButton \"…\" mở menu."
      }
    ],
    "anatomy": "`Interactive-Background` → `Leading` (Avatar md 40) → `Info-Content` (Title + Subtitle, gap 4) → `Trailing` (IconButton sm / giá / chevron).",
    "animation": [
      "Nền đổi 200ms `ease-standard`; nhấn co `0.98`.",
      "Trailing trượt `+2px` khi hover (`ease-smooth`).",
      "Icon check trong trailing nên `animate-pop` khi chọn (xem demo)."
    ],
    "a11y": "Có `onClick` → `<button aria-pressed>`. Không có → `<div>` tĩnh."
  },
  "tokens": "| Phần | Token Figma | Class |\n|---|---|---|\n| Nền Default | `Color/Background/Neutral/Flat/Default` | `bg-bg-neutral-flat` |\n| Nền Hover | `Color/Background/Neutral/Flat/Hover` | `hover:bg-bg-neutral-flat-hover` |\n| Nền Selected | `Color/Background/Active/Accent/Subtle` | `bg-bg-active-accent-subtle` |\n| Title | `Content/Neutral/Strongest` Semi Bold | `text-body-base font-semibold` |\n| Subtitle | `Content/Neutral/Light` | `text-body-small text-content-neutral-light` |\n| Bo nền tương tác | `Corner-Radius/Base` 12 | `rounded-base` |\n| Padding | 12 / 24 · gap 16 | `py-3 sm:px-(--zen-pad-xl) gap-4` |"
};
