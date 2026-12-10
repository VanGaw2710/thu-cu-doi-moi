// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Accordion",
  "level": "Molecule",
  "slug": "accordion",
  "description": "Mở/đóng từng phần nội dung (FAQ, thông số) — 4 size, kiểu khung Divider/Box (`appearance`), mở 1 hoặc nhiều mục (`type`).",
  "keywords": [
    "câu hỏi thường gặp",
    "hỏi đáp",
    "bấm để mở câu trả lời",
    "mở rộng",
    "thu gọn",
    "thông số",
    "chính sách đổi trả",
    "faq",
    "collapse",
    "expand",
    "accordion"
  ],
  "figma": "Accordion › Accordion/Text · .Primitives/Accordion/Content",
  "import": "import { Accordion } from '@/components/molecules/Accordion';",
  "source": [
    "src/components/molecules/Accordion/Accordion.tsx"
  ],
  "docsPage": "/docs/accordion",
  "rule": "content/components/accordion.md",
  "examples": "src/examples/accordion.tsx",
  "components": [
    {
      "name": "Accordion",
      "file": "Accordion.tsx",
      "props": [
        {
          "name": "items",
          "type": "AccordionItem[]",
          "required": true
        },
        {
          "name": "size",
          "type": "AccordionSize",
          "values": "'sm' | 'md' | 'lg' | 'xl'",
          "default": "'md'"
        },
        {
          "name": "appearance",
          "type": "AccordionTheme",
          "values": "'divider' | 'box'",
          "description": "Kiểu khung: divider = đường kẻ giữa các mục · box = mỗi mục 1 hộp",
          "default": "'divider'"
        },
        {
          "name": "theme",
          "type": "AccordionTheme",
          "values": "'divider' | 'box'",
          "deprecated": "Dùng `appearance` — sẽ gỡ ở bản sau"
        },
        {
          "name": "type",
          "type": "'single' | 'multiple'",
          "values": "'multiple' | 'single'",
          "description": "single: mở 1 mục / lần · multiple: mở nhiều",
          "default": "'single'"
        },
        {
          "name": "defaultOpen",
          "type": "string[]",
          "default": "[]"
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
      "name": "AccordionSize",
      "kind": "type",
      "from": "@/components/molecules/Accordion/Accordion"
    },
    {
      "name": "AccordionTheme",
      "kind": "type",
      "from": "@/components/molecules/Accordion/Accordion"
    },
    {
      "name": "AccordionItem",
      "kind": "type",
      "from": "@/components/molecules/Accordion/Accordion"
    },
    {
      "name": "AccordionProps",
      "kind": "type",
      "from": "@/components/molecules/Accordion/Accordion"
    }
  ],
  "variants": [
    {
      "id": "Box",
      "title": "Biến thể · Khung Box",
      "description": "`appearance=\"box\"`, mở nhiều mục (`type=\"multiple\"`)."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "Medium · Large · XLarge."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "FAQ, chính sách, thông số chi tiết PDP. `type=\"single\"` cho FAQ dài, `multiple` cho so sánh."
      },
      {
        "guidance": false,
        "description": "giấu thông tin quyết định mua (giá, khuyến mãi) trong accordion — vi phạm Full-Cost Transparency."
      }
    ],
    "animation": [
      "Chiều cao: `grid-template-rows 0fr → 1fr` 450ms `ease-smooth` (không đo JS, không giật).",
      "Nội dung fade + trượt `-4px → 0`. Chevron xoay 180° `ease-smooth`.",
      "Box chưa mở: hover đổi nền.",
      "Nội dung **luôn trong DOM** (sửa lỗi bản DS cũ gỡ nội dung) — Ctrl+F và SEO vẫn thấy."
    ],
    "a11y": "Nút có `aria-expanded` + `aria-controls`; panel `role=\"region\"` + `aria-hidden` khi đóng."
  },
  "tokens": "| Phần | Token Figma | Class |\n|---|---|---|\n| Box nền | `Color/Background/Support/Neutral/Pale` | `bg-bg-support-neutral-pale` |\n| Divider viền | `Color/Border/Neutral/Subtle/Default` 1px | `border-b border-border-neutral-subtle` |\n| Title | `Content/Neutral/Strongest` | `text-heading-4` (md) · `text-heading-3` (lg) · `text-heading-2` (xl) |\n| Nội dung | `Content/Neutral/Base` | `text-body-base text-content-neutral-base` |\n| Chevron | `icon-chevron-down-line` 20 / 24 / 28 | `IconChevronDownLine` |\n| Bo Box | `Corner-Radius/Large` 16 · XL `Corner-Radius/2XLarge` 24 | `rounded-lg` · `rounded-2xl` |",
  "extra": {
    "Kích thước": "| Size | Pad (Box) | Title | Gap nội dung | Chevron |\n|---|---|---|---|---|\n| sm *(DỰNG — không có trong .fig)* | 16 | 16/24 Medium | 8 | 20 |\n| md | 16 | 20/28 Medium | 8 | 20 |\n| lg | 16 | 24/32 Semi Bold | 12 | 24 |\n| xl | 24 | 28/36 Semi Bold | 16 | 28 |"
  }
};
