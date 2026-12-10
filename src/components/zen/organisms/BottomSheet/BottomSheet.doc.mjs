// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "BottomSheet",
  "level": "Organism",
  "slug": "bottom-sheet",
  "description": "Bề mặt trượt lên từ đáy màn hình cho nội dung bổ sung hoặc danh sách lựa chọn — kéo xuống để đóng.",
  "keywords": [
    "bảng trượt từ đáy",
    "trượt lên từ dưới",
    "kéo xuống để đóng",
    "chọn size",
    "chọn biến thể",
    "chọn địa chỉ",
    "chọn phương thức thanh toán",
    "danh sách lựa chọn",
    "bottom sheet",
    "action sheet",
    "drawer"
  ],
  "figma": "Bottom Sheet › Bottom-Sheet · Primitives/Sheet-Actions/Item · .Primitives/Bottom-Sheet/Header",
  "import": "import { BottomSheetPanel, BottomSheet, SheetActionItem } from '@/components/organisms/BottomSheet';",
  "source": [
    "src/components/organisms/BottomSheet/BottomSheet.tsx"
  ],
  "docsPage": "/docs/bottom-sheet",
  "rule": "content/components/bottom-sheet.md",
  "examples": "src/examples/bottom-sheet.tsx",
  "components": [
    {
      "name": "BottomSheetPanel",
      "file": "BottomSheet.tsx",
      "props": [
        {
          "name": "title",
          "type": "ReactNode"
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
          "name": "footer",
          "type": "ReactNode"
        },
        {
          "name": "onClose",
          "type": "() => void"
        },
        {
          "name": "handleProps",
          "type": "React.HTMLAttributes<HTMLDivElement>",
          "description": "Thanh kéo trên cùng (System/Top-Indicator)"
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
          "default": "'bottom-sheet'"
        }
      ]
    },
    {
      "name": "BottomSheet",
      "file": "BottomSheet.tsx",
      "props": [
        {
          "name": "className",
          "type": "string",
          "description": "Chỉ cho bố cục (margin, width, grid) — KHÔNG truyền class màu / bo / cao để đè"
        },
        {
          "name": "title",
          "type": "ReactNode"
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
          "name": "description",
          "type": "ReactNode"
        },
        {
          "name": "footer",
          "type": "ReactNode"
        },
        {
          "name": "onClose",
          "type": "() => void",
          "required": true
        },
        {
          "name": "open",
          "type": "boolean",
          "required": true
        },
        {
          "name": "contained",
          "type": "boolean",
          "description": "Định vị absolute trong khung cha (demo khung mobile) thay vì fixed toàn màn hình",
          "default": "false"
        }
      ]
    },
    {
      "name": "SheetActionItem",
      "file": "BottomSheet.tsx",
      "props": [
        {
          "name": "label",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "icon",
          "type": "IconGlyph"
        },
        {
          "name": "selected",
          "type": "boolean"
        },
        {
          "name": "destructive",
          "type": "boolean"
        },
        {
          "name": "onClick",
          "type": "() => void"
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
      "name": "BottomSheetPanelProps",
      "kind": "type",
      "from": "@/components/organisms/BottomSheet/BottomSheet"
    },
    {
      "name": "BottomSheetProps",
      "kind": "type",
      "from": "@/components/organisms/BottomSheet/BottomSheet"
    },
    {
      "name": "SheetActionItemProps",
      "kind": "type",
      "from": "@/components/organisms/BottomSheet/BottomSheet"
    }
  ],
  "variants": [
    {
      "id": "Modal",
      "title": "Biến thể · Type Modal",
      "description": "Sheet nội dung có tiêu đề, body, footer 2 nút (tĩnh)."
    },
    {
      "id": "Action",
      "title": "Biến thể · Type Action",
      "description": "Action sheet: item Default · Single-Selected · destructive (tĩnh)."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "mobile ưu tiên Bottom Sheet thay Modal (nguyên tắc Mobile-Native): chọn biến thể, địa chỉ, phương thức thanh toán."
      },
      {
        "guidance": false,
        "description": "chồng 2 sheet; cao quá 85% màn hình (giới hạn `max-h-[85%]`)."
      }
    ],
    "anatomy": "`System/Top-Indicator` (thanh kéo, pad 8/20) → `Header` (pad 20, tiêu đề + ×) → `Body` (pad 20) → `Footer` (pad 16/20, nút Dual) → `System/Bottom-Indicator`.\nType **Action**: Body pad 4, danh sách `Sheet-Actions/Item` (cao 44, pad 12/16, gap 8).",
    "animation": [
      "Mở: nền `animate-fade-in`, sheet `animate-sheet-up` (600ms ease-smooth).",
      "Thanh kéo (handle) **tĩnh**, không hover/animation riêng — chỉ là điểm bám.",
      "Kéo thanh trên: **mép trên sheet bám đúng vị trí con trỏ**.",
      "Lên: sheet cao dần, chạm 85% khung thì đứng yên. Thả ở đâu giữ chiều cao ở đó.",
      "Xuống: thấp dần về chiều cao gốc (theo nội dung), kéo tiếp thì cả sheet trượt xuống; thả > 120px hoặc vuốt nhanh → đóng, chưa đủ → trượt về `ease-smooth`.",
      "Sau khi trượt lên xong, `animate-sheet-up` được gỡ (fill `both` của keyframe đè transform lúc kéo).",
      "Đóng (×, nền, Esc **và** cha tự set `open={false}`, vd nút Xác nhận): luôn trượt xuống 200ms `ease-exit` rồi mới gỡ khỏi DOM. Item chọn: check `animate-pop`.",
      "Footer: padding đều 16px 4 phía; cụm 2 nút dùng `grid grid-cols-2 gap-3` để 2 nút bằng nhau."
    ],
    "a11y": "`role=\"dialog\" aria-modal`, Esc đóng, nút × có nhãn. Item lựa chọn `role=\"menuitemradio\"` + `aria-checked`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền | `Color/Background/Container` | `bg-bg-container` |\n| Viền | `Color/Border/Container/Subtle` | `border-border-container-subtle` |\n| Bo góc trên | `Corner-Radius/3XLarge` (28 Rounded) | `rounded-t-3xl` |\n| Shadow | DROP_SHADOW 4/24 (hướng lên) | `shadow-top-3` |\n| Nền mờ | `Color/Background/Overlay` | `bg-bg-overlay` |\n| Item chọn | `Color/Background/Active/Accent/Subtle` | `bg-bg-active-accent-subtle` |\n| Item hover / pressed | `Color/Background/Neutral/Flat/Hover` · `Neutral/Subtle/Pressed` | `hover:bg-bg-neutral-flat-hover` |\n| Bo item | `Corner-Radius/Base` (12) | `rounded-base` |"
};
