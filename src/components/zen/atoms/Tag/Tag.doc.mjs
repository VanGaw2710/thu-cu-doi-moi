// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Tag",
  "level": "Atom",
  "slug": "tag",
  "description": "Nhãn gắn để phân loại hoặc thể hiện giá trị đã nhập (vd kỹ năng, từ khoá) — có thể xoá.",
  "keywords": [
    "nhãn",
    "nhãn có thể xoá",
    "từ khoá đã nhập",
    "kỹ năng",
    "nhãn phân loại",
    "tag",
    "token",
    "removable tag"
  ],
  "figma": "Tag",
  "import": "import { Tag } from '@/components/atoms/Tag';",
  "source": [
    "src/components/atoms/Tag/Tag.tsx"
  ],
  "docsPage": "/docs/tag",
  "rule": "content/components/tag.md",
  "examples": "src/examples/tag.tsx",
  "components": [
    {
      "name": "Tag",
      "file": "Tag.tsx",
      "props": [
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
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
          "description": "Theme=Leading-Photo"
        },
        {
          "name": "error",
          "type": "boolean",
          "description": "State=Error"
        },
        {
          "name": "disabled",
          "type": "boolean"
        },
        {
          "name": "onRemove",
          "type": "() => void",
          "description": "Remove=Yes — có nút xoá; gọi sau khi animation thu nhỏ kết thúc"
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
      "name": "TagProps",
      "kind": "type",
      "from": "@/components/atoms/Tag/Tag"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Theme",
      "description": "Text-Only · Leading-Icon · Leading-Photo · Remove Yes/No · size md/sm."
    },
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "Default · Hover · Focused (Tab) · Disabled · Error."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "dùng trong ô nhập nhiều giá trị, bộ lọc đã áp dụng, thuộc tính sản phẩm."
      },
      {
        "guidance": false,
        "description": "nhãn > 24 ký tự (sẽ truncate) · không dùng màu tuỳ ý — Error là biến thể màu duy nhất."
      }
    ],
    "animation": [
      "Xuất hiện: **pop**. Hover nền/viền `200ms`.",
      "Nút xoá xoay 90° khi hover.",
      "Xoá: 1 animation duy nhất 300ms — mờ + thu nhỏ 0.6, đồng thời co từ **bề rộng thật** về 0 và nuốt luôn `gap` của hàng (margin âm) → tag bên cạnh trượt vào liền mạch. `onRemove` gọi khi xong."
    ],
    "a11y": "Tag focus được (Tab), nút xoá có `aria-label=\"Xoá {tên}\"`."
  },
  "tokens": "| Phần | Token Figma | CSS var |\n|---|---|---|\n| Nền | `Tag/Background/{Default,Hover}` (Neutral/Ghost) | `--c-tag-bg[-hover]` |\n| Viền | `Tag/Border/{Default,Hover}` | `--c-tag-border[-hover]` |\n| Error | `Color/Background/Negative/Subtle` + `Color/Border/Negative/Solid` | `bg-bg-negative-subtle border-border-negative-solid` |\n| Disabled | `Color/Border/Disabled` + `Color/Content/Disabled` | `border-border-disabled text-content-disabled` |\n| Cao | `Tag/Size/{Medium,Small}` 28/20 (Compact) | `--tag-{md,sm}-h` |\n| Padding | `Tag/Spacing/{Size}/Horizontal-Padding` 6/4 · `Text-Wrapper-Padding` 4 · `Gap` 2 | `--tag-md-px` · `--tag-md-text-px` · `--tag-md-gap` |\n| Chữ | Inter Medium | `text-body-base font-medium` |\n| Remove | glyph `icon-x-circle-solid` 16 | `IconXCircleSolid` |",
  "extra": {
    "Tag vs Chip vs Badge": "- **Tag**: giá trị/nhãn có thể xoá, không chọn được.\n- **Chip**: chọn/bỏ chọn (filter).\n- **Badge**: trạng thái/số đếm chỉ đọc."
  }
};
