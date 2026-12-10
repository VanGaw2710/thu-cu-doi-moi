// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Chip",
  "level": "Atom",
  "slug": "chip",
  "description": "Phần tử nhỏ để lọc, chọn nhanh, phân loại — chọn đơn hoặc nhiều. Có icon, ảnh, số.",
  "keywords": [
    "bộ lọc",
    "lọc nhanh",
    "lọc sản phẩm",
    "chọn nhanh",
    "chọn nhiều danh mục",
    "nhãn chọn được",
    "cuộn ngang",
    "chip",
    "filter chip",
    "choice chip",
    "pill"
  ],
  "figma": "Chip/Pill › Chip/Normal · Chip/Number-Only · Chip/Advanced",
  "import": "import { Chip } from '@/components/atoms/Chip';",
  "source": [
    "src/components/atoms/Chip/Chip.tsx"
  ],
  "docsPage": "/docs/chip",
  "rule": "content/components/chip.md",
  "examples": "src/examples/chip.tsx",
  "components": [
    {
      "name": "Chip",
      "file": "Chip.tsx",
      "props": [
        {
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "selected",
          "type": "boolean",
          "default": "false"
        },
        {
          "name": "level",
          "type": "ChipLevel",
          "values": "'primary' | 'secondary'",
          "default": "'primary'"
        },
        {
          "name": "size",
          "type": "ChipSize",
          "values": "'xs' | 'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "icon",
          "type": "IconGlyph",
          "description": "Theme=Leading-Icon"
        },
        {
          "name": "photo",
          "type": "string",
          "description": "Theme=Leading-Photo — đường dẫn ảnh tròn"
        },
        {
          "name": "showCheck",
          "type": "boolean",
          "description": "Hiện dấu check khi chọn (filter nhiều lựa chọn)"
        },
        {
          "name": "trailing",
          "type": "'dropdown' | 'remove'",
          "description": "Phần đuôi: dropdown (chevron) hoặc remove (nút x)"
        },
        {
          "name": "onRemove",
          "type": "() => void"
        },
        {
          "name": "numberOnly",
          "type": "boolean",
          "description": "Chip/Number-Only — hình vuông tròn, chỉ 1 số"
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
      "name": "ChipSize",
      "kind": "type",
      "from": "@/components/atoms/Chip/Chip"
    },
    {
      "name": "ChipLevel",
      "kind": "type",
      "from": "@/components/atoms/Chip/Chip"
    },
    {
      "name": "ChipProps",
      "kind": "type",
      "from": "@/components/atoms/Chip/Chip"
    }
  ],
  "variants": [
    {
      "id": "Levels",
      "title": "Biến thể · Level & Select",
      "description": "Primary / Secondary × chưa chọn / đã chọn."
    },
    {
      "id": "Themes",
      "title": "Biến thể · Theme",
      "description": "Text-Only · Leading-Icon · Leading-Photo · Number-Only · Trailing dropdown."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "md 40 · sm 32 · xs 28."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "nhóm chip filter cuộn ngang trên mobile (`overflow-x-auto no-scrollbar`)."
      },
      {
        "guidance": true,
        "description": "chip lọc nhiều lựa chọn → `showCheck` để không chỉ dựa vào màu."
      },
      {
        "guidance": false,
        "description": "dùng chip làm CTA — dùng Button. Không trộn Primary và Secondary trong 1 nhóm."
      }
    ],
    "animation": [
      "Nền/viền `200ms`, nhấn co `0.95`.",
      "Vừa chọn: nội dung **pop** (`ease-smooth`), dấu check xuất hiện (`showCheck`).",
      "Nút xoá xoay 90° khi hover; chevron dropdown nhích xuống."
    ],
    "a11y": "`<button aria-pressed>` → screen reader đọc \"đã nhấn/chưa nhấn\". Nút xoá có `aria-label`."
  },
  "tokens": "| Phần | Token Figma | CSS var |\n|---|---|---|\n| Primary chưa chọn | `Chip-Primary/Background/Unselected/{Default,Hover}` · `Chip-Primary/Border/*` | `--c-chip-primary-bg-unselected*` · `--c-chip-primary-border*` |\n| Primary đã chọn | `Chip-Primary/Background/Seclected/*` · `Chip-Primary/Content/Selected` | `--c-chip-primary-bg-selected*` · `--c-chip-primary-fg-selected` |\n| Secondary đã chọn | `Chip-Secondary/Background/Seclected/*` · `Chip-Secondary/Border/Selected` · `Content/Selected` | `--c-chip-secondary-*-selected` |\n| Cao | `Chip/Size/{Medium,Small,XSmall}` 40/32/28 (Compact) | `--chip-{md,sm,xs}-h` |\n| Padding | `Chip/Spacing/{Size}/Horizontal-Padding` 16/12/8 · `Customized-Padding` (cạnh có icon) 10/8/6 · `Minimum-Padding` (cạnh có ảnh) 4 | `--chip-md-px` · `--chip-md-px-custom` · `--chip-md-px-min` |\n| Gap | `Chip/Spacing/{Size}/Gap` 8/4/4 | `--chip-md-gap` |\n| Bo | Action radius (pill) | `rounded-action-{md,sm,xs}` |\n| Chữ | Semi Bold, ls -2% | `text-button-m font-semibold` |",
  "extra": {
    "Level": "- **Primary**: chọn = nền đặc (đen/hồng theo emphasis) — filter chính, ít lựa chọn.\n- **Secondary**: chọn = nền trắng + viền đặc — nhiều chip cạnh nhau, nhẹ thị giác hơn."
  }
};
