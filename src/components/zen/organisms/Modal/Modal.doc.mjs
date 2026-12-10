// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Modal",
  "level": "Organism",
  "slug": "modal",
  "description": "Lớp phủ ưu tiên cao cho quyết định quan trọng — 5 tone màu (`tone`), 1–3 nút ngang/dọc, đóng bằng Esc / nền / nút ×.",
  "keywords": [
    "hộp thoại",
    "xác nhận",
    "xác nhận xoá",
    "cảnh báo quan trọng",
    "cửa sổ nổi",
    "popup",
    "modal",
    "dialog",
    "confirm dialog",
    "overlay"
  ],
  "figma": "Modal & Dialog › Modal/Dialog · .Primitives/Modal/Actions · .Primitives/Modal/Header",
  "import": "import { ModalPanel, Modal } from '@/components/organisms/Modal';",
  "source": [
    "src/components/organisms/Modal/Modal.tsx"
  ],
  "docsPage": "/docs/modal",
  "rule": "content/components/modal.md",
  "examples": "src/examples/modal.tsx",
  "components": [
    {
      "name": "ModalPanel",
      "file": "Modal.tsx",
      "props": [
        {
          "name": "tone",
          "type": "ModalTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
          "description": "Màu theo ý nghĩa quyết định — cùng tên trục `tone` với AlertBanner, InlineMessage, Toast",
          "default": "'default'"
        },
        {
          "name": "theme",
          "type": "ModalTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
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
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "actions",
          "type": "ModalAction[]",
          "description": "Thứ tự: [chính, phụ, phụ 2]. 1 = Single · 2 = Dual · 3 = Triple",
          "default": "[]"
        },
        {
          "name": "direction",
          "type": "'horizontal' | 'vertical'",
          "default": "'horizontal'"
        },
        {
          "name": "onClose",
          "type": "() => void"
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
          "default": "'modal'"
        }
      ]
    },
    {
      "name": "Modal",
      "file": "Modal.tsx",
      "props": [
        {
          "name": "tone",
          "type": "ModalTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
          "description": "Màu theo ý nghĩa quyết định — cùng tên trục `tone` với AlertBanner, InlineMessage, Toast"
        },
        {
          "name": "theme",
          "type": "ModalTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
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
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "actions",
          "type": "ModalAction[]",
          "description": "Thứ tự: [chính, phụ, phụ 2]. 1 = Single · 2 = Dual · 3 = Triple"
        },
        {
          "name": "direction",
          "type": "'horizontal' | 'vertical'"
        },
        {
          "name": "onClose",
          "type": "() => void"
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
        },
        {
          "name": "open",
          "type": "boolean",
          "required": true
        },
        {
          "name": "dismissible",
          "type": "boolean",
          "description": "Bấm nền mờ để đóng (mặc định có)",
          "default": "true"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "ModalTheme",
      "kind": "type",
      "from": "@/components/organisms/Modal/Modal"
    },
    {
      "name": "ModalAction",
      "kind": "type",
      "from": "@/components/organisms/Modal/Modal"
    },
    {
      "name": "ModalPanelProps",
      "kind": "type",
      "from": "@/components/organisms/Modal/Modal"
    },
    {
      "name": "ModalProps",
      "kind": "type",
      "from": "@/components/organisms/Modal/Modal"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Tone",
      "description": "5 giá trị `tone`: `default · negative · warning · info · positive` (panel tĩnh)."
    },
    {
      "id": "Actions",
      "title": "Biến thể · Actions",
      "description": "Single / Dual / Triple × Horizontal / Vertical."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "xác nhận hành động không hoàn tác (xoá, huỷ đơn), form ngắn ≤ 3 trường."
      },
      {
        "guidance": false,
        "description": "dùng trên mobile cho lựa chọn danh sách → `BottomSheet`. Không lồng modal trong modal."
      }
    ],
    "anatomy": "`Content-Container` (pad 24, gap 16): [Icon-Wrapper 48 (theo theme) · Heading · Close] + Caption → `Actions` (pad 12/24/24/24, gap 12, căn phải).\nRộng 440 (`max-w-md`), mobile co theo màn hình (pad 16).",
    "animation": [
      "Mở: nền `animate-fade-in`, panel `animate-scale-in` (300ms ease-smooth), icon theme `animate-pop`.",
      "Đóng (Esc · bấm nền · ×): panel scale 0.95 + mờ, nền mờ dần 200ms `ease-exit` → rồi mới `onClose`."
    ],
    "a11y": "`<dialog>` + `showModal()` → focus trap, Esc, `inert` nền native. Nút × có nhãn \"Đóng\"."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền panel | `Color/Background/Container` | `bg-bg-container` |\n| Viền | `Container/Border` → `Color/Border/Container/Subtle` | `border-border-container-subtle` |\n| Bo góc | `Corner-Radius/XGiant` (36 Rounded / 32 Standard) | `rounded-xgiant` |\n| Shadow | DROP_SHADOW 4/24 + blur 120 | `shadow-bottom-3` |\n| Nền mờ | `Color/Background/Overlay` | `bg-bg-overlay` |\n| Tiêu đề | `.Primitives/Modal/Heading-Text` | `text-heading-4 font-semibold` |\n| Mô tả | `Color/Content/Neutral/Base` + Body | `text-body-base text-content-neutral-base` |\n| Icon theme | `Color/Content/{Negative,Warning,Info,Positive}/Light` | `text-content-negative-light` … |",
  "extra": {
    "Actions (.Primitives/Modal/Actions)": "| Button | Horizontal | Vertical |\n|---|---|---|\n| Single | 1 nút chính | full width |\n| Dual | Phụ (Tertiary) · Chính | Chính trên, Phụ dưới |\n| Triple | Phụ 2 · Phụ · Chính | xếp dọc |\n\nNút chính tự đổi level theo `tone`: negative → `danger`, positive → `positive`, còn lại `primary`."
  }
};
