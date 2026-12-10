// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Card",
  "level": "Molecule",
  "slug": "card",
  "description": "Khung nhóm thông tin, media, hành động — 5 kiểu khung (`appearance`), 2 spacing, trạng thái được chọn (`selected`), có thể bấm.",
  "keywords": [
    "thẻ",
    "khung nội dung",
    "thẻ sản phẩm",
    "thẻ chọn gói",
    "chọn phương thức",
    "khối thông tin",
    "card",
    "tile",
    "container",
    "product card"
  ],
  "figma": "Card › Card",
  "import": "import { Card } from '@/components/molecules/Card';",
  "source": [
    "src/components/molecules/Card/Card.tsx"
  ],
  "docsPage": "/docs/card",
  "rule": "content/components/card.md",
  "examples": "src/examples/card.tsx",
  "components": [
    {
      "name": "Card",
      "file": "Card.tsx",
      "props": [
        {
          "name": "appearance",
          "type": "CardTheme",
          "values": "'pale' | 'default' | 'border' | 'shadow' | 'semi-pale'",
          "description": "Kiểu khung: nền, viền, bóng",
          "default": "'default'"
        },
        {
          "name": "theme",
          "type": "CardTheme",
          "values": "'pale' | 'default' | 'border' | 'shadow' | 'semi-pale'",
          "deprecated": "Dùng `appearance` — sẽ gỡ ở bản sau"
        },
        {
          "name": "spacing",
          "type": "CardSpacing",
          "values": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "selected",
          "type": "boolean",
          "description": "Card đang được chọn trong nhóm (gói, phương thức) — viền 2px Border/Active/Neutral/Solid"
        },
        {
          "name": "active",
          "type": "boolean",
          "deprecated": "Dùng `selected` (`active` dành cho vị trí điều hướng) — sẽ gỡ ở bản sau"
        },
        {
          "name": "interactive",
          "type": "boolean",
          "description": "Card bấm được: hover nâng + shadow, nhấn co. Render <button> nếu có onClick"
        },
        {
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        },
        {
          "name": "...rest",
          "type": "HTML attributes",
          "description": "Nhận thêm thuộc tính HTML gốc của phần tử"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "CardTheme",
      "kind": "type",
      "from": "@/components/molecules/Card/Card"
    },
    {
      "name": "CardSpacing",
      "kind": "type",
      "from": "@/components/molecules/Card/Card"
    },
    {
      "name": "CardProps",
      "kind": "type",
      "from": "@/components/molecules/Card/Card"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Appearance",
      "description": "Default · Pale · Border · Shadow · Semi-Pale trên nền canvas."
    },
    {
      "id": "Metric",
      "title": "Biến thể · Metric chọn được (template HR)",
      "description": "Card số liệu \"Phép năm 15\" như template ZEN HR — bấm để chuyển Active."
    },
    {
      "id": "Spacing",
      "title": "Biến thể · Spacing & Active",
      "description": "Medium (pad 24 bo 24) · Small (pad 16 bo 16) · Active."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "card trên nền `bg-bg-canvas` dùng `appearance` `default`/`shadow`; card trên nền trắng dùng `border`/`pale`."
      },
      {
        "guidance": true,
        "description": "card chọn được (gói, phương thức) → `onClick` + `selected` (render `<button aria-pressed>`)."
      },
      {
        "guidance": false,
        "description": "lồng card trong card cùng `appearance`."
      },
      {
        "guidance": false,
        "description": "truyền class bo/nền qua `className`."
      }
    ],
    "anatomy": "`Container` (auto-layout dọc, gap 10) → `Content` (slot tự do) → `Sub-Action` (tuỳ chọn, Button Small góc phải).",
    "animation": [
      "`interactive` / có `onClick`: hover nâng `-4px` + `shadow-bottom-2` (450ms `ease-smooth`), nhấn co `0.98`.",
      "Đổi `selected`: viền 2px hiện mượt. Ảnh trong card nên zoom 1.05 khi hover (xem demo)."
    ],
    "a11y": "Card có `onClick` tự thành `<button>` (Tab + Enter được). Card tĩnh là `<div>`."
  },
  "tokens": "| Theme | Token Figma | Class |\n|---|---|---|\n| default | `Card/Background` = `Color/Background/Surface/Default` | `bg-bg-surface` |\n| pale | `Color/Background/Support/Neutral/Pale` | `bg-bg-support-neutral-pale` |\n| border | Surface + `Card/Border` = `Color/Border/Neutral/Pale` 1px | `ring-1 ring-inset ring-border-neutral-pale` |\n| shadow | Surface + `Shadow/Bottom/Level-1` | `shadow-bottom-1` |\n| semi-pale | Fill style `Semi-Pale` (gradient Neutral-Alpha 2 → 3) | `bg-linear-to-b from-bg-neutral-pale to-bg-neutral-subtle` |\n| Selected (`selected`) | `Color/Border/Active/Neutral/Solid` · `Emphasis/Border-Weight/Active` (2) | `ring-(length:--border-active) ring-border-active-neutral-solid` |\n| Padding | `Card-padding-medium` 24 · `Card-padding-small` 16 | `p-(--zen-pad-xl)` · `p-(--zen-pad-md)` |\n| Bo góc | `Corner-Radius/2XLarge` 24 · `Corner-Radius/Large` 16 | `rounded-2xl` · `rounded-lg` |"
};
