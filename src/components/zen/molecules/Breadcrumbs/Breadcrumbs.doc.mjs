// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Breadcrumbs",
  "level": "Molecule",
  "slug": "breadcrumbs",
  "description": "Đường dẫn phân cấp cho biết vị trí hiện tại và quay về cấp trên — icon home, thu gọn khi dài.",
  "keywords": [
    "đường dẫn",
    "vị trí hiện tại",
    "quay về cấp trên",
    "danh mục cha",
    "breadcrumb",
    "breadcrumbs",
    "path"
  ],
  "figma": "Breadcrumbs › Breadcrumbs · .Primitives/Breadcrumbs/Item",
  "import": "import { Breadcrumbs } from '@/components/molecules/Breadcrumbs';",
  "source": [
    "src/components/molecules/Breadcrumbs/Breadcrumbs.tsx"
  ],
  "docsPage": "/docs/breadcrumbs",
  "rule": "content/components/breadcrumbs.md",
  "examples": "src/examples/breadcrumbs.tsx",
  "components": [
    {
      "name": "Breadcrumbs",
      "file": "Breadcrumbs.tsx",
      "props": [
        {
          "name": "items",
          "type": "BreadcrumbItem[]",
          "required": true
        },
        {
          "name": "homeIcon",
          "type": "boolean",
          "description": "Mục đầu (Master) có icon home",
          "default": "true"
        },
        {
          "name": "emphasis",
          "type": "'default' | 'medium'",
          "description": "Emphasis Medium: mục hiện tại đậm hơn (font-medium)",
          "default": "'medium'"
        },
        {
          "name": "maxItems",
          "type": "number",
          "description": "Quá số mục này → thu gọn giữa thành \"…\" (bấm để mở)",
          "default": "0"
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
          "default": "'breadcrumbs'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "BreadcrumbItem",
      "kind": "type",
      "from": "@/components/molecules/Breadcrumbs/Breadcrumbs"
    },
    {
      "name": "BreadcrumbsProps",
      "kind": "type",
      "from": "@/components/molecules/Breadcrumbs/Breadcrumbs"
    }
  ],
  "variants": [
    {
      "id": "Emphasis",
      "title": "Biến thể · Emphasis",
      "description": "`emphasis=\"medium\"` (mục hiện tại đậm) và `\"default\"`; có / không icon home."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "dùng từ cấp 3 trở xuống (Trang chủ › Tivi › Samsung). Mục cuối là trang hiện tại, không bấm được."
      },
      {
        "guidance": true,
        "description": "mobile đặt `maxItems={3}` để thu gọn."
      },
      {
        "guidance": false,
        "description": "thay thế cho thanh điều hướng chính."
      }
    ],
    "anatomy": "Item **Master** (icon home 20 trong khung 28 + label) → separator → Item **Sub** (pad 4/8, cao 28) … → item hiện tại (không phải link).",
    "animation": [
      "Hover nền 200ms, nhấn `pressable`, icon home nâng lên 2px `ease-smooth`.",
      "Mở \"…\": các mục ẩn `animate-slide-in-right` so le 40ms."
    ],
    "a11y": "`<nav aria-label=\"Breadcrumb\">` + `<ol>`; mục hiện tại `aria-current=\"page\"`; separator `aria-hidden`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền item | `Color/Background/Neutral/Flat/{Default,Hover,Pressed}` | `hover:bg-bg-neutral-flat-hover` |\n| Chữ mục cha | `Color/Content/Neutral/Base` → hover Strongest | `text-content-neutral-base` |\n| Chữ hiện tại | `Color/Content/Neutral/Strongest` (+ Medium khi Emphasis=Medium) | `font-medium` |\n| Dấu phân cách | `icon-chevron-right-line-small` · `Color/Content/Neutral/Light` | `text-content-neutral-light` |\n| Bo item | `Corner-Radius/Small` (8) | `rounded-sm` |\n| Chữ | `Body/Base/Regular` | `text-body-base` |"
};
