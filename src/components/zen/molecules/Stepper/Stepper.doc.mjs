// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Stepper",
  "level": "Molecule",
  "slug": "stepper",
  "description": "Hiển thị tiến trình nhiều bước (checkout, đăng ký) — ngang hoặc dọc, item Text/Icon, 4 trạng thái.",
  "keywords": [
    "các bước",
    "tiến trình nhiều bước",
    "bước thanh toán",
    "quy trình đăng ký",
    "đang ở bước mấy",
    "stepper",
    "wizard",
    "progress steps",
    "checkout steps"
  ],
  "figma": "Stepper › Stepper-Bar/Horizontal · Stepper-Bar/Vertical · .Primitives/Stepper/Item",
  "import": "import { StepIndicator, Stepper } from '@/components/molecules/Stepper';",
  "source": [
    "src/components/molecules/Stepper/Stepper.tsx"
  ],
  "docsPage": "/docs/stepper",
  "rule": "content/components/stepper.md",
  "examples": "src/examples/stepper.tsx",
  "components": [
    {
      "name": "StepIndicator",
      "file": "Stepper.tsx",
      "props": [
        {
          "name": "state",
          "type": "StepState",
          "values": "'default' | 'focused' | 'passed' | 'error'",
          "required": true
        },
        {
          "name": "index",
          "type": "number",
          "required": true
        },
        {
          "name": "indicator",
          "type": "'text' | 'icon'",
          "default": "'text'"
        }
      ]
    },
    {
      "name": "Stepper",
      "file": "Stepper.tsx",
      "props": [
        {
          "name": "steps",
          "type": "StepItem[]",
          "required": true
        },
        {
          "name": "current",
          "type": "number",
          "required": true,
          "description": "Bước đang làm (0-based). Bước < current = passed"
        },
        {
          "name": "errorIndex",
          "type": "number",
          "description": "Bước bị lỗi (tuỳ chọn)"
        },
        {
          "name": "orientation",
          "type": "'horizontal' | 'vertical'",
          "default": "'horizontal'"
        },
        {
          "name": "indicator",
          "type": "'text' | 'icon'",
          "description": "Bước đã qua hiện số (text) hay dấu check (icon)",
          "default": "'icon'"
        },
        {
          "name": "style",
          "type": "'text' | 'icon'",
          "deprecated": "Dùng `indicator` — `style` trùng prop `style` của React; sẽ gỡ ở bản sau"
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
          "default": "'stepper'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "StepState",
      "kind": "type",
      "from": "@/components/molecules/Stepper/Stepper"
    },
    {
      "name": "StepItem",
      "kind": "type",
      "from": "@/components/molecules/Stepper/Stepper"
    },
    {
      "name": "StepperProps",
      "kind": "type",
      "from": "@/components/molecules/Stepper/Stepper"
    }
  ],
  "variants": [
    {
      "id": "Horizontal",
      "title": "Biến thể · Horizontal",
      "description": "`indicator` `icon` và `text`, có bước lỗi."
    },
    {
      "id": "Vertical",
      "title": "Biến thể · Vertical",
      "description": "Stepper dọc, bước hiện tại mở nội dung inline."
    },
    {
      "id": "Items",
      "title": "Biến thể · Item state",
      "description": "4 state × 2 style của `.Primitives/Stepper/Item`."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "3–5 bước, tiêu đề ≤ 2 từ (Giỏ hàng · Giao hàng · Thanh toán)."
      },
      {
        "guidance": false,
        "description": "dùng cho điều hướng tự do giữa các trang → Tabs."
      }
    ],
    "anatomy": "Horizontal: `Step-style-container` [line · Item 24 · line] (gap 8) → `Contents` (Title + Caption, pad 0/8, căn giữa).\nVertical: Item cột trái + line dọc, nội dung bên phải; bước hiện tại có thể mở form inline.",
    "animation": [
      "Tiến bước: item cũ thành passed ngay; **item mới chỉ đổi trạng thái khi đường nối chạy tới nơi** (900ms = 2 nửa × `--motion-slow`). Lùi bước đổi ngay.",
      "Đổi bước: đường nối giữa 2 item gồm 2 nửa, tô **nối tiếp** như 1 đường liền: nửa sau item trước chạy trước (450ms `ease-exit`, tăng tốc) → nửa trước item sau chạy tiếp (`delay 450ms`, `ease-standard`, giảm tốc). Lùi bước thì ngược lại. Đầu nối giữa 2 nửa vuông, chỉ bo phía sát item.",
      "Item: đổi màu + ring nở 450ms `ease-smooth`; check / cảnh báo `animate-pop`; số `animate-fade-in`.",
      "Vertical: nội dung bước hiện tại `animate-slide-down`."
    ],
    "a11y": "`<ol>`, bước hiện tại `aria-current=\"step\"`."
  },
  "tokens": "| State | Nền item | Chữ / icon | Ring |\n|---|---|---|---|\n| default | `Date-Picker-Item/Background/Unselected/Hover` → `bg-bg-neutral-flat-hover` | `Color/Content/Neutral/Light` | — |\n| focused | `Color/Background/Neutral/Solid/Default` | `Color/Content/Inverse/Strongest` | `Color/Border/Active/Neutral/Subtle` 3px |\n| passed | `Color/Background/Inverse/Solid/Default` + viền `Color/Border/Active/Neutral/Solid` | check `icon-check-solid` | — |\n| error | `Color/Background/Negative/Subtle/Default` | `icon-info-octagon-solid` `Content/Negative/Light` | `Color/Focus/Negative/Subtle` 3px |\n\nĐường nối: đã qua `Color/Background/Neutral/Solid/Default`, chưa qua `Color/Background/Neutral/Subtle/Default` (2px).\nTiêu đề `Body/Base/Bold`, caption `Body/Small/Regular` + `Content/Neutral/Light`."
};
