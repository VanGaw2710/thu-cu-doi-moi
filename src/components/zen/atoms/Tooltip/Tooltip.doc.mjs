// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Tooltip",
  "level": "Atom",
  "slug": "tooltip",
  "description": "Nhãn giải thích ngắn khi hover hoặc focus — 4 màu, 2 size, 4 hướng.",
  "keywords": [
    "chú thích khi rê chuột",
    "giải thích ngắn",
    "gợi ý khi hover",
    "nhãn icon",
    "tooltip",
    "hint",
    "hover text"
  ],
  "figma": "Tooltip › Tooltip · .Primitives/Tooltip/Content/Simple-Label",
  "import": "import { Tooltip } from '@/components/atoms/Tooltip';",
  "source": [
    "src/components/atoms/Tooltip/Tooltip.tsx"
  ],
  "docsPage": "/docs/tooltip",
  "rule": "content/components/tooltip.md",
  "examples": "src/examples/tooltip.tsx",
  "components": [
    {
      "name": "Tooltip",
      "file": "Tooltip.tsx",
      "props": [
        {
          "name": "content",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "color",
          "type": "TooltipColor",
          "values": "'accent' | 'default' | 'white' | 'black'",
          "default": "'default'"
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "side",
          "type": "TooltipSide",
          "values": "'left' | 'right' | 'top' | 'bottom'",
          "default": "'top'"
        },
        {
          "name": "delay",
          "type": "number",
          "description": "Độ trễ trước khi hiện (ms)",
          "default": "300"
        },
        {
          "name": "open",
          "type": "boolean",
          "description": "Luôn hiện — dùng cho tài liệu / UI tĩnh"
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
          "default": "'tooltip'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "TooltipColor",
      "kind": "type",
      "from": "@/components/atoms/Tooltip/Tooltip"
    },
    {
      "name": "TooltipSide",
      "kind": "type",
      "from": "@/components/atoms/Tooltip/Tooltip"
    },
    {
      "name": "TooltipProps",
      "kind": "type",
      "from": "@/components/atoms/Tooltip/Tooltip"
    }
  ],
  "variants": [
    {
      "id": "Colors",
      "title": "Biến thể · Color",
      "description": "4 màu `default · accent · white · black` (hiển thị tĩnh)."
    },
    {
      "id": "Sides",
      "title": "Biến thể · Hướng & Size",
      "description": "4 hướng `top · bottom · left · right`, size `md` và `sm`."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "dùng cho IconButton, chữ viết tắt, thông tin phụ ≤ 1 câu."
      },
      {
        "guidance": false,
        "description": "đặt nội dung quan trọng / tương tác (link, nút) trong tooltip; mobile không có hover → hiển thị text trực tiếp."
      }
    ],
    "animation": [
      "Hiện sau `delay` 300ms, `animate-scale-in` (300ms ease-smooth), `transform-origin` = phía trigger.",
      "Ẩn ngay lập tức khi rời chuột / blur / Esc."
    ],
    "a11y": "Nội dung có `role=\"tooltip\"` và nối bằng `aria-describedby`; trigger phải focus được."
  },
  "tokens": "| Color | Nền | Chữ |\n|---|---|---|\n| default | `Color/Background/Neutral/Solid/Default` → `bg-bg-neutral-solid` | `Color/Content/Inverse/Strongest` |\n| accent | `Color/Background/Accent/Solid/Default` → `bg-bg-accent-solid` + `Effect/Popover` | `Color/Content/On-Accent/Default` |\n| white | `Color/Background/White-Solid/Default` → `bg-bg-white-solid` | `Color/Content/On-White-Overlay/Strongest` |\n| black | `Color/Background/Black-Overlay/Default` → `bg-bg-black-overlay` + blur | `Color/Content/On-Dark-Overlay/Strongest` |\n\nChữ: `Caption/Medium` (sm) · `Body/Small/Medium` (md).",
  "extra": {
    "Kích thước": "| Size | Padding | Bo góc |\n|---|---|---|\n| md | 4 / 8 | `Corner-Radius/Small` 8 → `rounded-sm` |\n| sm | 2 / 8 | pill → `rounded-full` |"
  }
};
