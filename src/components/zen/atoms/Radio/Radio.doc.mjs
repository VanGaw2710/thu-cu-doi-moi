// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Radio",
  "level": "Atom",
  "slug": "radio",
  "description": "Chọn đúng 1 lựa chọn trong một nhóm loại trừ nhau. Dùng kèm RadioGroup.",
  "keywords": [
    "chọn một",
    "nút tròn",
    "chọn một trong nhiều",
    "phương thức thanh toán",
    "phương thức giao hàng",
    "radio",
    "radio button",
    "radio group"
  ],
  "figma": "Radio Button › Radio-Button/Radio-Mark · Radio-Button/Radio-Button",
  "import": "import { RadioGroup, Radio } from '@/components/atoms/Radio';",
  "source": [
    "src/components/atoms/Radio/Radio.tsx"
  ],
  "docsPage": "/docs/radio",
  "rule": "content/components/radio.md",
  "examples": "src/examples/radio.tsx",
  "components": [
    {
      "name": "RadioGroup",
      "file": "Radio.tsx",
      "props": [
        {
          "name": "value",
          "type": "string",
          "description": "Giá trị đang chọn (controlled)"
        },
        {
          "name": "onChange",
          "type": "(value: string) => void"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "orientation",
          "type": "'vertical' | 'horizontal'",
          "values": "'horizontal' | 'vertical'",
          "default": "'vertical'"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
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
    },
    {
      "name": "Radio",
      "file": "Radio.tsx",
      "props": [
        {
          "name": "value",
          "type": "string",
          "required": true
        },
        {
          "name": "label",
          "type": "ReactNode"
        },
        {
          "name": "caption",
          "type": "ReactNode"
        },
        {
          "name": "labelPosition",
          "type": "'start' | 'end'",
          "description": "Vị trí nhãn so với nút tròn (Figma Radio-Side): end = nút trước, chữ sau · start = chữ trước, nút cuối hàng. Cùng prop với Checkbox, Toggle",
          "default": "'end'"
        },
        {
          "name": "side",
          "type": "'left' | 'right'",
          "deprecated": "Dùng `labelPosition` (`left` → `end`, `right` → `start`) — sẽ gỡ ở bản sau"
        },
        {
          "name": "bold",
          "type": "boolean"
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
      "name": "RadioGroupProps",
      "kind": "type",
      "from": "@/components/atoms/Radio/Radio"
    },
    {
      "name": "RadioProps",
      "kind": "type",
      "from": "@/components/atoms/Radio/Radio"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "Select No/Yes × Default/Disabled. Hover để xem halo."
    },
    {
      "id": "Layout",
      "title": "Biến thể · Bố cục",
      "description": "Ngang (horizontal) cho 2–3 lựa chọn ngắn; `labelPosition=\"start\"` (Figma Radio-Side Right) cho danh sách cài đặt."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "2–6 lựa chọn, luôn có 1 mặc định hợp lý (vd phương thức giao hàng phổ biến nhất)."
      },
      {
        "guidance": true,
        "description": "> 6 lựa chọn → `SelectField`. Lựa chọn có giá/mô tả → dùng `caption`."
      },
      {
        "guidance": false,
        "description": "radio đơn lẻ (không bỏ chọn được) — dùng Checkbox."
      }
    ],
    "anatomy": "Giống Checkbox nhưng mark tròn (`rounded-full`) và chấm giữa 1/3 đường kính.",
    "animation": [
      "Chấm giữa **pop** `scale 0 → 1` `300ms ease-smooth`; bỏ chọn thu về 0.",
      "Halo hover 32px nở `ease-smooth`. Nền/viền `200ms`."
    ],
    "a11y": "`<input type=\"radio\">` thật cùng `name` (RadioGroup tự sinh) → phím mũi tên đổi lựa chọn. Nhóm có `role=\"radiogroup\"` + `aria-label`."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Nền chưa chọn | `Radio-Button/Background/Unselected/{Default,Hover}` | `--c-radio-button-bg-unselected[-hover]` |\n| Nền đã chọn | `Radio-Button/Background/Seclected/{Default,Hover}` | `--c-radio-button-bg-selected[-hover]` |\n| Viền | `Radio-Button/Border/{Default,Hover,Pressed}` | `--c-radio-button-border[-hover/-pressed]` |\n| Chấm giữa | `Radio-Button/Icon-Radio/Default` (glyph `icon-circle-small-solid`) | `--c-radio-button-icon-radio` |\n| Disabled | `Color/Background/Solid-Disabled` · `Fill/Disabled/Neutral/Solid` | `bg-bg-solid-disabled` · `bg-bg-fill-disabled-neutral-solid` |\n| Kích thước | `Radio-Button/Size/Medium` (16 / 20) | `--radio-button-md-h` |\n| Gap | `Radio-Button/Spacing/Medium/Gap` (8) | `--radio-button-md-gap` |"
};
