// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Toggle",
  "level": "Atom",
  "slug": "toggle",
  "description": "Công tắc bật/tắt một cài đặt, có hiệu lực ngay không cần bấm Lưu.",
  "keywords": [
    "công tắc",
    "bật tắt",
    "bật tắt cài đặt",
    "bật thông báo",
    "toggle",
    "switch",
    "on off"
  ],
  "figma": "Toggle › Toggle-Button · Toggle · .Primitives/Toggle/Content",
  "import": "import { Toggle } from '@/components/atoms/Toggle';",
  "source": [
    "src/components/atoms/Toggle/Toggle.tsx"
  ],
  "docsPage": "/docs/toggle",
  "rule": "content/components/toggle.md",
  "examples": "src/examples/toggle.tsx",
  "components": [
    {
      "name": "Toggle",
      "file": "Toggle.tsx",
      "props": [
        {
          "name": "size",
          "type": "ToggleSize",
          "values": "'sm' | 'md' | 'lg'",
          "default": "'md'"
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
          "description": "Vị trí nhãn so với công tắc: start = chữ trước, công tắc bên phải (Figma Text-First, cài đặt) · end = công tắc trước (Toggle-First). Cùng prop với Checkbox, Radio",
          "default": "'start'"
        },
        {
          "name": "theme",
          "type": "'text-first' | 'toggle-first'",
          "deprecated": "Dùng `labelPosition` (`text-first` → `start`, `toggle-first` → `end`) — sẽ gỡ ở bản sau"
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
      "name": "ToggleSize",
      "kind": "type",
      "from": "@/components/atoms/Toggle/Toggle"
    },
    {
      "name": "ToggleProps",
      "kind": "type",
      "from": "@/components/atoms/Toggle/Toggle"
    }
  ],
  "variants": [
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "sm / md / lg × tắt / bật."
    },
    {
      "id": "Themes",
      "title": "Biến thể · Vị trí nhãn & State",
      "description": "`labelPosition=\"start\"` (Figma Text-First: chữ trước, công tắc phải — danh sách cài đặt) vs `labelPosition=\"end\"` (Toggle-First: công tắc trước — form ngắn). Disabled bật/tắt."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "cài đặt có hiệu lực tức thì (thông báo, dark mode, lưu đăng nhập)."
      },
      {
        "guidance": false,
        "description": "dùng trong form phải bấm \"Gửi\" — dùng Checkbox."
      },
      {
        "guidance": true,
        "description": "Nhãn mô tả trạng thái BẬT (\"Nhận thông báo khuyến mãi\"), không viết \"Bật/Tắt …\"."
      }
    ],
    "animation": [
      "Knob **trượt** `translate-x` `450ms ease-smooth` (mượt, không nảy).",
      "Nhấn giữ: knob giãn ngang `scale-x 1.1` (cảm giác \"kéo\").",
      "Track đổi màu `300ms ease-standard`. Focus: ring 3px."
    ],
    "a11y": "`<input type=\"checkbox\" role=\"switch\">` → Space bật/tắt; screen reader đọc \"switch, on/off\"."
  },
  "tokens": "| Phần | Token Figma | CSS var |\n|---|---|---|\n| Track tắt | `Toggle/Bar/Background/Unselected/{Default,Hover,Disabled}` | `--c-toggle-bar-bg-unselected[-hover/-disabled]` |\n| Track bật | `Toggle/Bar/Background/Seclected/{Default,Disabled}` | `--c-toggle-bar-bg-selected[-disabled]` |\n| Knob | `Toggle/Dot/Background/{Unselected,Seclected}-{Default,Disabled}` | `--c-toggle-dot-bg-*` |\n| Knob size | `Toggle/Item/Size/{Small,Medium,Large}` (12/16/20 Compact · 16/20/24 Comfortable) | `--toggle-item-size-{sm,md,lg}` |\n| Knob shadow | `Shadow/Action/Basic` + viền 0.5 `Border/Neutral/Pale` | `shadow-action ring-[0.5px]` |",
  "extra": {
    "Kích thước": "Track = 2 × knob + pad 2 mỗi bên: **sm 28×16 · md 36×20 · lg 44×24** (Compact). Bo `full`."
  }
};
