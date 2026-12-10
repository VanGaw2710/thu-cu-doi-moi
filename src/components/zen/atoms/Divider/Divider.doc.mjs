// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Divider",
  "level": "Atom",
  "slug": "divider",
  "description": "Đường kẻ 1px phân tách nội dung — 3 mức đậm, ngang/dọc, có nhãn giữa.",
  "keywords": [
    "đường kẻ",
    "đường phân cách",
    "ngăn cách nội dung",
    "divider",
    "separator",
    "hr",
    "line"
  ],
  "figma": "Divider › Divider",
  "import": "import { Divider } from '@/components/atoms/Divider';",
  "source": [
    "src/components/atoms/Divider/Divider.tsx"
  ],
  "docsPage": "/docs/divider",
  "rule": "content/components/divider.md",
  "examples": "src/examples/divider.tsx",
  "components": [
    {
      "name": "Divider",
      "file": "Divider.tsx",
      "props": [
        {
          "name": "color",
          "type": "DividerColor",
          "values": "'default' | 'medium' | 'high'",
          "default": "'default'"
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "default": "'horizontal'"
        },
        {
          "name": "label",
          "type": "ReactNode",
          "description": "Nhãn giữa đường kẻ (vd \"hoặc\")"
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
      "name": "DividerColor",
      "kind": "type",
      "from": "@/components/atoms/Divider/Divider"
    },
    {
      "name": "DividerProps",
      "kind": "type",
      "from": "@/components/atoms/Divider/Divider"
    }
  ],
  "variants": [
    {
      "id": "Colors",
      "title": "Biến thể · Color",
      "description": "Default / Medium / High."
    },
    {
      "id": "Vertical",
      "title": "Biến thể · Dọc",
      "description": "Ngăn các mục trên cùng 1 hàng (tab text, meta info)."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "`default` giữa các item trong list/card · `medium` tách nhóm lớn · `high` hiếm khi, chỉ khi cần nhấn mạnh ranh giới."
      },
      {
        "guidance": false,
        "description": "dùng Divider thay cho khoảng trắng — ưu tiên spacing (`gap`) trước."
      }
    ],
    "anatomy": "Ngang: `line` (1px, full width). Có nhãn: `line` → `label` (Body/Small, Content/Neutral/Light) → `line`. Dọc: 1px × chiều cao cha.",
    "animation": [
      "Vào viewport (IntersectionObserver, 1 lần): đường kẻ vẽ ra từ giữa `scaleX 0 → 1` (600ms `ease-smooth`); dọc dùng `scaleY`.",
      "Nhãn fade-in đồng thời."
    ],
    "a11y": "`role=\"separator\"` (+ `aria-orientation=\"vertical\"` khi dọc)."
  },
  "tokens": "| Color | Token Figma | Class |\n|---|---|---|\n| default | `Color/Border/Neutral/Pale/Default` | `bg-border-neutral-pale` |\n| medium | `Color/Border/Neutral/Subtle/Default` | `bg-border-neutral-subtle` |\n| high | `Color/Border/Neutral/Solid/Default` | `bg-border-neutral-solid` |"
};
