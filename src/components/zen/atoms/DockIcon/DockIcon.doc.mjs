// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "DockIcon",
  "level": "Atom",
  "slug": "dock-icon",
  "description": "Icon trong khối tròn để phân loại nội dung (danh mục, tiện ích, loại giao dịch) — 5 size, 20 tone màu (`tone`), nền Solid/Subtle (`variant`).",
  "keywords": [
    "icon tròn",
    "icon danh mục",
    "lối tắt",
    "tiện ích",
    "loại giao dịch",
    "dock icon",
    "category icon",
    "shortcut"
  ],
  "figma": "Dock Icon › Dock-Icon",
  "import": "import { DockIcon } from '@/components/atoms/DockIcon';",
  "source": [
    "src/components/atoms/DockIcon/DockIcon.tsx"
  ],
  "docsPage": "/docs/dock-icon",
  "rule": "content/components/dock-icon.md",
  "examples": "src/examples/dock-icon.tsx",
  "components": [
    {
      "name": "DockIcon",
      "file": "DockIcon.tsx",
      "props": [
        {
          "name": "icon",
          "type": "IconGlyph",
          "required": true
        },
        {
          "name": "tone",
          "type": "Tone",
          "values": "'red' | 'orange' | 'yellow' | 'brown' | 'green' | 'teal' | 'cyan' | 'blue' | 'indigo' | 'violet' | 'purple' | 'plum' | 'pink' | 'crimson' | 'golden' | 'accent' | 'neutral' | 'inverse' | 'on-color' | 'pale'",
          "default": "'accent'"
        },
        {
          "name": "variant",
          "type": "ToneVariant",
          "values": "'solid' | 'subtle'",
          "default": "'subtle'"
        },
        {
          "name": "size",
          "type": "DockIconSize",
          "values": "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
          "default": "'md'"
        },
        {
          "name": "label",
          "type": "string",
          "description": "Nhãn cho screen reader; không truyền = trang trí"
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
      "name": "DockIconSize",
      "kind": "type",
      "from": "@/components/atoms/DockIcon/DockIcon"
    },
    {
      "name": "DockIconProps",
      "kind": "type",
      "from": "@/components/atoms/DockIcon/DockIcon"
    }
  ],
  "variants": [
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "5 size 24 → 80."
    },
    {
      "id": "Themes",
      "title": "Biến thể · Tone × Variant",
      "description": "Accent, Neutral, Pale + 15 hue (có Golden) × Solid/Subtle."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "lưới danh mục / tiện ích (mỗi ô Dock Icon `lg` + nhãn 12px bên dưới)."
      },
      {
        "guidance": true,
        "description": "mỗi danh mục 1 màu cố định xuyên suốt app."
      },
      {
        "guidance": false,
        "description": "dùng như nút chính — `DockIcon` là phần tử trình bày, bọc `button` bên ngoài nếu bấm được."
      }
    ],
    "animation": [
      "Hover: nâng lên `-4px` (`ease-smooth` 300ms) + icon xoay 6° (450ms).",
      "Nhấn: co `0.95`."
    ],
    "a11y": "Truyền `label` khi icon mang nghĩa độc lập; đứng cạnh chữ thì bỏ trống (trang trí)."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền / icon | `Color/Background/Support/{Hue}/{Solid,Subtle}` · `Content/Support/{Hue}/Strongest` · `Content/On-Colors` | `toneClass(tone, variant)` (`src/lib/tones.ts`) |\n| Pale | `Color/Background/Neutral/{Pale,Subtle}` | tone `pale` |\n| Bo góc | `Corner-Radius/Rounded` | `rounded-full` |",
  "extra": {
    "Kích thước": "| Size | Khối | Icon |\n|---|---|---|\n| xs | 24 | 12 |\n| sm | 32 | 16 |\n| md | 40 | 20 |\n| lg | 56 | 28 |\n| xl | 80 | 44 |\nSize cố định (Figma không gắn Component Size) → dùng thang Tailwind 4px = `zen-dm-*`."
  }
};
