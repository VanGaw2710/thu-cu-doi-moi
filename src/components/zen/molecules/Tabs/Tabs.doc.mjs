// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Tabs",
  "level": "Molecule",
  "slug": "tabs",
  "description": "Thanh tab chuyển giữa các nhóm nội dung cùng cấp — 2 style (Indicator / Subtle), 2 size, icon + badge.",
  "keywords": [
    "thẻ tab",
    "chuyển tab",
    "chuyển nhóm nội dung",
    "chuyên mục",
    "tab",
    "tabs",
    "tab bar"
  ],
  "figma": "Tab › Tab-Bar · Primitives/Tab-Item",
  "import": "import { Tabs } from '@/components/molecules/Tabs';",
  "source": [
    "src/components/molecules/Tabs/Tabs.tsx"
  ],
  "docsPage": "/docs/tabs",
  "rule": "content/components/tabs.md",
  "examples": "src/examples/tabs.tsx",
  "components": [
    {
      "name": "Tabs",
      "file": "Tabs.tsx",
      "props": [
        {
          "name": "items",
          "type": "TabItem[]",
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
          "name": "variant",
          "type": "'indicator' | 'subtle'",
          "values": "'subtle' | 'indicator'",
          "description": "indicator: gạch chân 2px trượt · subtle: nền pill trượt (Tab/Background/Selected)",
          "default": "'indicator'"
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
          "default": "'md'"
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
          "default": "'tabs'"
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
      "name": "TabItem",
      "kind": "type",
      "from": "@/components/molecules/Tabs/Tabs"
    },
    {
      "name": "TabsProps",
      "kind": "type",
      "from": "@/components/molecules/Tabs/Tabs"
    }
  ],
  "variants": [
    {
      "id": "Styles",
      "title": "Biến thể · Style",
      "description": "`indicator` (gạch chân) và `subtle` (nền pill)."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size & Icon",
      "description": "`md` / `sm`, có icon, có tab disabled."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "2–6 tab, nhãn 1–2 từ. Tràn ngang trên mobile → cuộn ngang (đã ẩn scrollbar)."
      },
      {
        "guidance": false,
        "description": "dùng Tabs để điều hướng giữa các trang khác cấp → `Breadcrumbs` / `BottomNavigation`. Chọn 2–3 view ngắn gọn → `Segmented`."
      }
    ],
    "animation": [
      "Indicator / nền pill trượt sang tab mới: `transform + width` 450ms `ease-smooth`.",
      "Chữ đổi màu 200ms; icon co 0.9 khi nhấn; panel nội dung `animate-fade-in` khi đổi tab (đặt `key={value}`)."
    ],
    "a11y": "`role=\"tablist\"` / `role=\"tab\"` + `aria-selected`, roving tabindex, phím ← → Home End."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Chữ default / hover / selected | `Tab/Content/{Default,Hover,Selected}` | `text-(--c-tab-fg)` · `-hover` · `-selected` |\n| Nền hover | `Tab/Background/Hover` | `bg-(--c-tab-bg-hover)` |\n| Nền selected (Subtle) | `Tab/Background/Selected` | `bg-(--c-tab-bg-selected)` |\n| Gạch chân (Indicator) | `Tab/Border/Selected` (2px = `Emphasis/Border-Weight/Active`) | `bg-(--c-tab-border-selected)` |\n| Cao | `Tab-Item/Size/{Medium,Small}/Height` | `h-(--tab-item-md-h-height)` |\n| Bo item | `Corner-Radius/Base` | `rounded-base` |\n| Chữ | Selected `Body/Base/Bold` · Default `Body/Base/Medium` | `text-body-base font-semibold` |\n\n> Emphasis Brand: nền Subtle selected = Accent Subtle, gạch chân = Accent Solid (tự đổi theo `data-emphasis`).",
  "extra": {
    "Kích thước": "| Size | Cao (Compact/Comfortable) | Chữ | Icon |\n|---|---|---|---|\n| md | 40 / 48 | Body Base | 20 |\n| sm | 32 / 40 | Body Small | 16 |"
  }
};
