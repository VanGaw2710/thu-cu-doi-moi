// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Badge",
  "level": "Atom",
  "slug": "badge",
  "description": "Nhãn ngắn cho trạng thái, số đếm, phân loại — 3 size, 20 tone màu (`tone`), nền Solid/Subtle (`variant`).",
  "keywords": [
    "nhãn trạng thái",
    "số đếm",
    "số thông báo chưa đọc",
    "chấm đỏ",
    "nhãn mới",
    "nhãn giảm giá",
    "badge",
    "count",
    "status pill",
    "label"
  ],
  "figma": "Badge › Badge",
  "import": "import { Badge } from '@/components/atoms/Badge';",
  "source": [
    "src/components/atoms/Badge/Badge.tsx"
  ],
  "docsPage": "/docs/badge",
  "rule": "content/components/badge.md",
  "examples": "src/examples/badge.tsx",
  "components": [
    {
      "name": "Badge",
      "file": "Badge.tsx",
      "props": [
        {
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "tone",
          "type": "Tone",
          "values": "'red' | 'orange' | 'yellow' | 'brown' | 'green' | 'teal' | 'cyan' | 'blue' | 'indigo' | 'violet' | 'purple' | 'plum' | 'pink' | 'crimson' | 'golden' | 'accent' | 'neutral' | 'inverse' | 'on-color' | 'pale'",
          "default": "'neutral'"
        },
        {
          "name": "variant",
          "type": "ToneVariant",
          "values": "'solid' | 'subtle'",
          "default": "'subtle'"
        },
        {
          "name": "size",
          "type": "BadgeSize",
          "values": "'xs' | 'sm' | 'md'",
          "default": "'sm'"
        },
        {
          "name": "dot",
          "type": "boolean",
          "description": "Chấm tròn đầu (Leading = icon-circle-small-solid)"
        },
        {
          "name": "icon",
          "type": "IconGlyph",
          "description": "Icon đầu thay cho chấm"
        },
        {
          "name": "onRemove",
          "type": "() => void",
          "description": "Có nút xoá (Remove = icon-x-circle-solid). Badge thu nhỏ rồi mới gọi callback"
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
      "name": "BadgeSize",
      "kind": "type",
      "from": "@/components/atoms/Badge/Badge"
    },
    {
      "name": "BadgeProps",
      "kind": "type",
      "from": "@/components/atoms/Badge/Badge"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Tone × Variant",
      "description": "16 tone màu × `variant` Solid/Subtle + 3 tone đặc biệt Inverse / On-Color (dùng trên nền đậm). Hue `green` = ramp Grass, `red` = Tomato trong Figma."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "`xs` (16) cho số đếm đè lên icon · `sm` (20) mặc định trong bảng/list · `md` (28) cho bộ lọc đã chọn, header."
    },
    {
      "id": "WithIcon",
      "title": "Biến thể · Leading / Remove",
      "description": "`dot` = chấm tròn trạng thái · `icon` = glyph tuỳ chọn · `onRemove` = hiện nút xoá."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "tối đa 1–2 từ; số > 99 viết `99+`."
      },
      {
        "guidance": true,
        "description": "trạng thái dùng màu ngữ nghĩa: xanh (thành công), cam/vàng (chờ), đỏ (lỗi/huỷ)."
      },
      {
        "guidance": false,
        "description": "dùng Badge làm nút bấm — cần chọn/lọc dùng Chip, cần gắn nhãn có tương tác dùng Tag."
      },
      {
        "guidance": false,
        "description": "đặt chữ dài có dấu chồng trong size `xs` (10–12px dễ cắt dấu)."
      }
    ],
    "anatomy": "`Container` (bo full) → `Leading` (chấm `icon-circle-small-solid` hoặc icon) → `Text-Wrapper` → `Remove` (`icon-x-circle-solid`, tuỳ chọn).",
    "animation": [
      "Xuất hiện: `animate-pop` (scale 0.6 → 1.08 → 1, ease-smooth).",
      "Đổi nội dung (số đếm): chữ remount theo `key` → `animate-fade-in`.",
      "Xoá: nút Remove phóng 1.25 khi hover; bấm → `animate-scale-out` rồi mới gọi `onRemove`."
    ],
    "a11y": "Badge số đếm trên icon: thêm `aria-label` cho nút cha (vd \"Thông báo, 3 chưa đọc\"). Nút xoá có sẵn `aria-label=\"Xoá nhãn\"`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền Solid màu | `Color/Background/Support/{Hue}/Solid` | `bg-bg-support-{hue}-solid` |\n| Chữ trên Solid | `Color/Content/On-Colors` (Yellow: `On-Brights`) | `text-content-on-colors` |\n| Nền Subtle màu | `Color/Background/Support/{Hue}/Subtle` | `bg-bg-support-{hue}-subtle` |\n| Chữ trên Subtle | `Color/Content/Support/{Hue}/Strongest` | `text-content-support-{hue}-strongest` |\n| Accent | `Color/Background/Accent/{Solid,Subtle}` | `bg-bg-accent-solid` · `bg-bg-accent-subtle` |\n| Inverse / On-Color | `Background/Inverse/Solid` · `Background/White-Solid` | `bg-bg-inverse-solid` · `bg-bg-white-solid` |\n| Kích thước | `Badge/Size/{XSmall,Small,Medium}` | `--badge-{xs,sm,md}-h` |\n| Padding / gap | `Badge/Spacing/{Size}/{Horizontal-Padding,Gap,Text-Wrapper-Padding}` | `--badge-sm-px` … |\n| Chữ | `Typography/Font-Size/Badge-Label-{S,M}` | `text-badge-s` · `text-badge-m` · `font-medium` |\n\nMap màu dùng chung ở `src/lib/tones.ts` (`TONE_SOLID`, `TONE_SUBTLE`) — Badge, Avatar, Dock Icon cùng một bảng.",
  "extra": {
    "Kích thước (Compact)": "| Size | Cao | Pad ngang | Gap | Chữ | Icon |\n|---|---|---|---|---|---|\n| xs | 16 | 2 | 2 | Body/Small 12/16 | 12 |\n| sm | 20 | 6 | 0 | Badge-Label/S | 12 |\n| md | 28 | 8 | 4 | Badge-Label/M | 16 |"
  }
};
