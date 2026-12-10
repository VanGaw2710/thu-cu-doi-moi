// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Toast",
  "level": "Molecule",
  "slug": "toast",
  "description": "Phản hồi tạm thời ở mép dưới màn hình — 6 tone màu (`tone`), tự đóng có thanh thời gian, vuốt ngang để đóng.",
  "keywords": [
    "thông báo tạm thời",
    "thông báo ngắn",
    "đã lưu",
    "lưu thành công",
    "thêm vào giỏ thành công",
    "tự biến mất",
    "hoàn tác",
    "toast",
    "snackbar",
    "notification",
    "feedback"
  ],
  "figma": "Toast-Message › Toast-Message",
  "import": "import { Toast, Toaster } from '@/components/molecules/Toast';",
  "source": [
    "src/components/molecules/Toast/Toast.tsx",
    "src/components/molecules/Toast/Toaster.tsx"
  ],
  "docsPage": "/docs/toast",
  "rule": "content/components/toast.md",
  "examples": "src/examples/toast.tsx",
  "components": [
    {
      "name": "Toast",
      "file": "Toast.tsx",
      "props": [
        {
          "name": "tone",
          "type": "ToastType",
          "values": "'neutral' | 'subtle' | 'positive' | 'info' | 'warning' | 'negative'",
          "description": "Màu theo ý nghĩa phản hồi — cùng tên trục `tone` với AlertBanner, InlineMessage, Modal",
          "default": "'neutral'"
        },
        {
          "name": "type",
          "type": "ToastType",
          "values": "'neutral' | 'subtle' | 'positive' | 'info' | 'warning' | 'negative'",
          "deprecated": "Dùng `tone` — sẽ gỡ ở bản sau"
        },
        {
          "name": "title",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "description",
          "type": "ReactNode"
        },
        {
          "name": "icon",
          "type": "IconGlyph"
        },
        {
          "name": "actionLabel",
          "type": "string"
        },
        {
          "name": "onAction",
          "type": "() => void"
        },
        {
          "name": "onClose",
          "type": "() => void"
        },
        {
          "name": "duration",
          "type": "number",
          "description": "Thời gian tự đóng (ms) — hiện thanh tiến trình đáy. 0 = không hiện",
          "default": "0"
        },
        {
          "name": "paused",
          "type": "boolean",
          "description": "Tạm dừng thanh tiến trình (khi hover)"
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
          "default": "'toast'"
        }
      ]
    },
    {
      "name": "Toaster",
      "file": "Toaster.tsx",
      "props": [
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "contained",
          "type": "boolean",
          "default": "false"
        },
        {
          "name": "max",
          "type": "number",
          "default": "3"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "ToastType",
      "kind": "type",
      "from": "@/components/molecules/Toast/Toast"
    },
    {
      "name": "ToastProps",
      "kind": "type",
      "from": "@/components/molecules/Toast/Toast"
    },
    {
      "name": "useToast",
      "kind": "const",
      "from": "@/components/molecules/Toast/Toaster"
    }
  ],
  "variants": [
    {
      "id": "Types",
      "title": "Biến thể · Tone",
      "description": "6 giá trị `tone`: `neutral · info · positive · warning · negative · subtle`."
    },
    {
      "id": "Content",
      "title": "Biến thể · Nội dung",
      "description": "Chỉ tiêu đề · tiêu đề + mô tả · có nút hành động · có thanh thời gian."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "xác nhận hành động vừa làm (\"Đã thêm vào giỏ\"), có nút Hoàn tác nếu đảo ngược được."
      },
      {
        "guidance": false,
        "description": "dùng cho lỗi cần người dùng xử lý → `InlineMessage` / `Modal`. Không quá 1 dòng tiêu đề."
      }
    ],
    "anatomy": "`icon-Container` (20) → `Body` [Content (Title + Description, gap 2) · Button Small] → `Close`. Padding 16/20, gap 16.",
    "animation": [
      "Vào: `animate-slide-up` (450ms ease-smooth), icon `animate-pop`.",
      "Thanh thời gian: scaleX 1 → 0 linear theo `duration` (WAAPI, pause được).",
      "Ra: trượt xuống + scale 0.95 + mờ 200ms `ease-exit`; vuốt → bay theo hướng vuốt. Thả tay chưa đủ ngưỡng → bật về `ease-smooth`."
    ],
    "a11y": "Vùng `aria-live=\"polite\"`; `negative` dùng `role=\"alert\"`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền Neutral | `Color/Background/Neutral/Solid/Default` | `bg-bg-neutral-solid` |\n| Nền Info/Positive/Warning/Negative | `Color/Background/{Type}/Solid/Default` | `bg-bg-positive-solid` … |\n| Chữ trên màu | `Color/Content/On-Colors` · `On-Brights` (warning) · `Inverse/Strongest` (neutral) | `text-content-on-colors` |\n| Nền Subtle | `Color/Background/Popover/Default` + `Color/Border/Popover/Subtle` + `Shadow/Bottom/Level-2` + `Effect/Popover` blur | `bg-bg-popover border-border-popover-subtle shadow-bottom-2 glass` |\n| Nút | Button/Overlay (`White-Overlay`) · Button/Main Tertiary (Subtle) | `bg-bg-white-overlay` |\n| Bo góc | `Corner-Radius/2XLarge` (24) | `rounded-2xl` |\n| Chữ | Title `Body/Base/Bold` · Mô tả `Body/Base/Regular` | `text-body-base font-semibold` |",
  "extra": {
    "Hành vi": "- Tối đa 3 toast cùng lúc (mới nhất ở dưới), mặc định tự đóng sau **4000ms**; `duration: 0` = giữ đến khi đóng.\n- Hover → dừng đếm + dừng thanh thời gian. Vuốt ngang > 80px → đóng."
  }
};
