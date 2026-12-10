// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Segmented",
  "level": "Molecule",
  "slug": "segmented",
  "description": "Điều khiển gọn để chuyển giữa các view/danh mục loại trừ nhau trong cùng ngữ cảnh.",
  "keywords": [
    "chuyển chế độ xem",
    "chuyển ngày tuần tháng",
    "nút chuyển đổi",
    "nhóm lựa chọn loại trừ",
    "lọc theo thời gian",
    "segmented control",
    "toggle group",
    "switcher"
  ],
  "figma": "Segmented › Segmented · Primitives/Segmented/Item",
  "import": "import { Segmented } from '@/components/molecules/Segmented';",
  "source": [
    "src/components/molecules/Segmented/Segmented.tsx"
  ],
  "docsPage": "/docs/segmented",
  "rule": "content/components/segmented.md",
  "examples": "src/examples/segmented.tsx",
  "components": [
    {
      "name": "Segmented",
      "file": "Segmented.tsx",
      "props": [
        {
          "name": "options",
          "type": "SegmentedOption[]",
          "required": true
        },
        {
          "name": "value",
          "type": "string",
          "required": true
        },
        {
          "name": "onChange",
          "type": "(value: string) => void",
          "required": true
        },
        {
          "name": "level",
          "type": "'primary' | 'secondary'",
          "description": "primary: item chọn nền đặc (Segmented-Item-Primary) · secondary: item chọn nền trắng nổi (Segmented-Item-Secondary)",
          "default": "'secondary'"
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "block",
          "type": "boolean"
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
        },
        {
          "name": "aria-label",
          "type": "string"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "SegmentedOption",
      "kind": "type",
      "from": "@/components/molecules/Segmented/Segmented"
    },
    {
      "name": "SegmentedProps",
      "kind": "type",
      "from": "@/components/molecules/Segmented/Segmented"
    }
  ],
  "variants": [
    {
      "id": "Levels",
      "title": "Biến thể · Level",
      "description": "Secondary (mặc định — thumb trắng nổi) và Primary (thumb đặc)."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size & Icon",
      "description": "md / sm, có icon, icon-only (cần `aria-label` qua label ẩn), block full-width."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "nhãn ngắn 1–2 từ, độ dài tương đương. `block` để chia đều trên mobile."
      },
      {
        "guidance": false,
        "description": "> 5 lựa chọn · trộn item có icon và không icon."
      }
    ],
    "animation": [
      "**Thumb trượt** sang item mới: `translateX + width` `450ms ease-smooth` (đo bằng ResizeObserver — tự cập nhật khi đổi size/density).",
      "Chữ đổi màu `200ms`, nhấn co `0.95`, hover nền Flat."
    ],
    "a11y": "`role=\"tablist\"` + item `role=\"tab\" aria-selected`."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Container | `Color/Background/Neutral/Subtle` · pad 4 | `bg-bg-neutral-subtle p-1` |\n| Bo container | `Segmented/Container-Corner-Radius-{Medium,Small}` 16 / full | `--segmented-container-corner-radius-medium` |\n| Bo item | `Segmented/Item-Corner-Radius-{Medium,Small}` 12 / full | `--segmented-item-corner-radius-medium` |\n| Item chọn Primary | `Segmented-Item-Primary/Background/Seclected` + `Content/Selected` | `--c-segmented-item-primary-bg-selected` · `-fg-selected` |\n| Item chọn Secondary | `Segmented-Item-Secondary/Background/Seclected` (Inverse/Solid) + viền Pale 0.5 + shadow | `--c-segmented-item-secondary-bg-selected` |\n| Item chưa chọn | `Segmented-Item-*/Background/Unselected/{Default,Hover}` + `Content/Neutral/Light` | `hover:bg-bg-neutral-flat-hover` |\n| Cao item | `Segmented/Size/{Medium,Small,XSmall}` 32/24/16 (Compact) | `--segmented-{md,sm}-h` |\n| Padding / gap | `Segmented/Spacing/{Size}/*` | `--segmented-md-px` · `--segmented-md-gap` |",
  "extra": {
    "Segmented vs Tab": "Segmented: 2–5 lựa chọn ngắn, đổi **cách xem** cùng dữ liệu (Ngày/Tuần/Tháng, Lưới/Danh sách). Tab: chuyển **nội dung** khác nhau."
  }
};
