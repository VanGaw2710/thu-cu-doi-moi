// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "ColorSelector",
  "level": "Atom",
  "slug": "color-selector",
  "description": "Chọn màu biến thể sản phẩm hoặc màu chủ đề bằng swatch tròn.",
  "keywords": [
    "chọn màu",
    "màu sắc sản phẩm",
    "biến thể màu",
    "ô màu tròn",
    "màu chủ đề",
    "color selector",
    "color picker",
    "swatch"
  ],
  "figma": "Color Selector › Color-Selector",
  "import": "import { ColorSwatch, ColorSelector } from '@/components/atoms/ColorSelector';",
  "source": [
    "src/components/atoms/ColorSelector/ColorSelector.tsx"
  ],
  "docsPage": "/docs/color-selector",
  "rule": "content/components/color-selector.md",
  "examples": "src/examples/color-selector.tsx",
  "components": [
    {
      "name": "ColorSwatch",
      "file": "ColorSelector.tsx",
      "props": [
        {
          "name": "name",
          "type": "string",
          "required": true,
          "description": "Tên màu cho screen reader, vd \"Xanh dương\""
        },
        {
          "name": "color",
          "type": "string",
          "required": true,
          "description": "Màu hiển thị — truyền CSS var token (vd 'var(--color-bg-support-blue-solid)'). Đây là giá trị động nên dùng style"
        },
        {
          "name": "selected",
          "type": "boolean"
        },
        {
          "name": "light",
          "type": "boolean",
          "description": "Màu nền sáng → dấu check đổi sang màu tối"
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
    },
    {
      "name": "ColorSelector",
      "file": "ColorSelector.tsx",
      "props": [
        {
          "name": "colors",
          "type": "Array<{ value: string; name: string; color: string; light?: boolean }>",
          "required": true
        },
        {
          "name": "value",
          "type": "string"
        },
        {
          "name": "onChange",
          "type": "(value: string) => void"
        },
        {
          "name": "label",
          "type": "string"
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
      "name": "ColorSwatchProps",
      "kind": "type",
      "from": "@/components/atoms/ColorSelector/ColorSelector"
    },
    {
      "name": "ColorSelectorProps",
      "kind": "type",
      "from": "@/components/atoms/ColorSelector/ColorSelector"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "Default · Selected · Light swatch. Hover / Tab để xem vòng chọn và halo."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "màu truyền bằng CSS var token (`--color-bg-support-*-solid`); màu sản phẩm thật (không có trong token) mới dùng hex động qua `color`."
      },
      {
        "guidance": true,
        "description": "luôn có `name` (\"Titan tự nhiên\") — tooltip native + screen reader."
      },
      {
        "guidance": true,
        "description": "swatch nền sáng → `light` để check đổi màu tối."
      },
      {
        "guidance": false,
        "description": "> 8 màu 1 hàng trên mobile — cho xuống dòng."
      }
    ],
    "animation": [
      "Vòng 40px **nở** `scale 0.75 → 1` `300ms ease-smooth` khi hover / đã chọn.",
      "Check **pop**. Halo focus nở khi Tab. Nhấn co `0.95`."
    ],
    "a11y": "`role=\"radiogroup\"` + mỗi swatch `role=\"radio\" aria-checked`."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Swatch | 32×32 tròn, fill = màu cần chọn | `size-8 rounded-full` + `style={{ background: 'var(--color-bg-support-blue-solid)' }}` |\n| Viền swatch | `Color/Border/Neutral/Subtle/Hover` 1px INSIDE | `border-border-neutral-subtle-hover` |\n| Vòng chọn / hover | `Color/Focus/Neutral/Solid` 2px, khung 40 | `border-2 border-focus-neutral-solid` |\n| Halo focus | `Color/Background/Neutral/Flat/Hover`, khung 48 | `bg-bg-neutral-flat-hover` |\n| Check | `icon-check-line` 16, `Color/Content/On-Colors` | `IconCheckLine` |",
  "extra": {
    "State (Figma)": "Select Yes/No × Default · Hover · Focused."
  }
};
