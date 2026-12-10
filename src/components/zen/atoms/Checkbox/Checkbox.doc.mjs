// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Checkbox",
  "level": "Atom",
  "slug": "checkbox",
  "description": "Chọn một hoặc nhiều lựa chọn độc lập. Có trạng thái lưng chừng (indeterminate) cho \"chọn tất cả\".",
  "keywords": [
    "ô tick",
    "ô đánh dấu",
    "chọn nhiều",
    "đồng ý điều khoản",
    "chọn tất cả",
    "checkbox",
    "check box",
    "tick box",
    "indeterminate"
  ],
  "figma": "Checkbox › Checkbox/Mark · Checkbox/Text · .Primitives/Checkbox/Content",
  "import": "import { Checkbox } from '@/components/atoms/Checkbox';",
  "source": [
    "src/components/atoms/Checkbox/Checkbox.tsx"
  ],
  "docsPage": "/docs/checkbox",
  "rule": "content/components/checkbox.md",
  "examples": "src/examples/checkbox.tsx",
  "components": [
    {
      "name": "Checkbox",
      "file": "Checkbox.tsx",
      "props": [
        {
          "name": "label",
          "type": "ReactNode",
          "description": "Nhãn chính (Content/Label)"
        },
        {
          "name": "caption",
          "type": "ReactNode",
          "description": "Mô tả phụ dưới nhãn (Caption)"
        },
        {
          "name": "indeterminate",
          "type": "boolean",
          "description": "Trạng thái lưng chừng (Type=Indeterminate) — vd \"chọn tất cả\" khi mới chọn 1 phần",
          "default": "false"
        },
        {
          "name": "labelPosition",
          "type": "'start' | 'end'",
          "description": "Vị trí nhãn so với ô tick (Figma Check-Side): end = ô tick trước, chữ sau · start = chữ trước, ô tick cuối hàng. Cùng prop với Radio, Toggle",
          "default": "'end'"
        },
        {
          "name": "side",
          "type": "'left' | 'right'",
          "deprecated": "Dùng `labelPosition` (`left` → `end`, `right` → `start`) — sẽ gỡ ở bản sau"
        },
        {
          "name": "bold",
          "type": "boolean",
          "description": "Nhãn đậm (Content Bold=Yes)"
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
      "name": "CheckboxProps",
      "kind": "type",
      "from": "@/components/atoms/Checkbox/Checkbox"
    }
  ],
  "variants": [
    {
      "id": "States",
      "title": "Biến thể · State & Type",
      "description": "Ma trận Select No/Yes/Indeterminate × Default/Disabled. Rê chuột để xem Hover (halo)."
    },
    {
      "id": "Content",
      "title": "Biến thể · Nội dung",
      "description": "Có caption, nhãn đậm (Bold=Yes) và `labelPosition=\"start\"` (Figma Check-Side Right — ô tick bên phải — dùng cho danh sách cài đặt full-width)."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "dùng cho lựa chọn độc lập, có thể chọn 0..n. Chọn 1 trong nhiều → `Radio`. Bật/tắt có hiệu lực ngay → `Toggle`."
      },
      {
        "guidance": true,
        "description": "\"Chọn tất cả\" khi danh sách mới chọn một phần → `indeterminate`."
      },
      {
        "guidance": false,
        "description": "dùng checkbox làm nút hành động; đổi màu mark bằng className."
      },
      {
        "guidance": true,
        "description": "Nhãn bấm được toàn hàng (component đã bọc `<label>`)."
      }
    ],
    "anatomy": "`Container` ngang gap 8 → `Check-Wrapper` (pad dọc 2 để mark căn dòng chữ 20) → `Check-Mark` 16×16 → `Content` (Label + Caption tuỳ chọn).",
    "animation": [
      "Dấu tick **vẽ** bằng `stroke-dashoffset` 14 → 0, `300ms ease-standard`.",
      "Mark **pop** (scale 0.6 → 1.08 → 1, `ease-smooth`) khi vừa chọn.",
      "Halo hover nở `scale 0.5 → 1` + fade `300ms ease-smooth`.",
      "Nền/viền đổi `200ms`. Focus bàn phím: ring 3px `--focus-ring`."
    ],
    "a11y": "`<input type=\"checkbox\">` thật (ẩn opacity 0, phủ lên mark) → Space để tick, Tab di chuyển. `indeterminate` gán qua DOM property."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Nền chưa chọn | `Checkbox/Background/Unselected/{Default,Hover}` | `--c-checkbox-bg-unselected[-hover]` |\n| Nền đã chọn | `Checkbox/Background/Seclected/{Default,Hover}` | `--c-checkbox-bg-selected[-hover]` |\n| Viền | `Checkbox/Border/{Default,Hover}` | `--c-checkbox-border[-hover]` |\n| Dấu tick | `Checkbox/Icon-Check/Default` | `--c-checkbox-icon-check` |\n| Disabled chưa chọn | `Color/Background/Solid-Disabled` + `Color/Border/Disabled` | `bg-bg-solid-disabled` · `border-border-disabled` |\n| Disabled đã chọn | `Color/Background/Fill/Disabled/Neutral/Solid` | `bg-bg-fill-disabled-neutral-solid` |\n| Kích thước | `Checkbox/Size/Medium` (16 Compact · 20 Comfortable) | `--checkbox-md-h` |\n| Khoảng cách mark–chữ | `Checkbox/Spacing/Medium/Gap` (8) | `--checkbox-md-gap` |\n| Bo góc mark | 4px | `rounded-xs` |\n| Nhãn | `Body/Base/Regular` (Bold=Yes → Semi Bold) | `text-body-base` |\n| Caption | `Body/Small` · `Color/Content/Neutral/Light` | `text-body-small text-content-neutral-light` |\n\n> Emphasis: Neutral (mặc định) mark chọn = đen; Brand = hồng `#F263CA`.",
  "extra": {
    "State": "Figma `Checkbox/Mark`: Default · Hover-Mark · Hover-Row · Focus · Disabled × Select No/Yes × Type Default/Indeterminate.\nHover cả hàng (Hover-Row) và hover ô (Hover-Mark) đều hiện halo tròn 32px `Neutral/Flat/Hover`."
  }
};
