// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "EmptyState",
  "level": "Organism",
  "slug": "empty-state",
  "description": "Màn hình/khối trống có illustration, tiêu đề, mô tả và hành động gợi ý bước tiếp theo.",
  "keywords": [
    "trạng thái trống",
    "không có dữ liệu",
    "giỏ hàng trống",
    "không có kết quả",
    "chưa có đơn hàng",
    "empty state",
    "no data",
    "no results"
  ],
  "figma": "Empty State › Empty-State · Empty-State/Illustration/Placeholder · .Empty-State/CTAs",
  "import": "import { EmptyState } from '@/components/organisms/EmptyState';",
  "source": [
    "src/components/organisms/EmptyState/EmptyState.tsx"
  ],
  "docsPage": "/docs/empty-state",
  "rule": "content/components/empty-state.md",
  "examples": "src/examples/empty-state.tsx",
  "components": [
    {
      "name": "EmptyState",
      "file": "EmptyState.tsx",
      "props": [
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
          "type": "IconGlyph",
          "description": "Icon giữa illustration (Figma mặc định icon-user-circle-line 44px)",
          "default": "IconUserCircleLine"
        },
        {
          "name": "actions",
          "type": "ReactNode",
          "description": "Nút hành động — thường 1 Button primary + 1 tertiary, block"
        },
        {
          "name": "size",
          "type": "'md' | 'sm'",
          "values": "'sm' | 'md'",
          "default": "'md'"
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
      "name": "EmptyStateProps",
      "kind": "type",
      "from": "@/components/organisms/EmptyState/EmptyState"
    }
  ],
  "variants": [
    {
      "id": "Cart",
      "title": "Biến thể · 2 CTA",
      "description": "Giỏ hàng trống với Primary + Tertiary."
    },
    {
      "id": "Small",
      "title": "Biến thể · Small",
      "description": "Size `sm` (illustration 160) cho khối nhỏ như kết quả tìm kiếm trống."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "nói rõ vì sao trống + 1 hành động chính (tối đa 2 nút)."
      },
      {
        "guidance": true,
        "description": "icon đúng ngữ cảnh (giỏ hàng, lịch, tìm kiếm)."
      },
      {
        "guidance": false,
        "description": "chỉ ghi \"Không có dữ liệu\" mà không có hướng đi tiếp."
      }
    ],
    "anatomy": "`Illustration` 240×240 (lưới 4×4 mờ dần + 2 vòng 100px, vòng trái nét đứt + lõi 80px chứa icon 44) → `Content` (Title + Caption, gap 4) → `CTAs` (cách 32).",
    "animation": [
      "Vòng chứa icon `animate-float` (lên xuống 6px, 3,2s).",
      "Nội dung `animate-slide-up` khi xuất hiện."
    ]
  },
  "tokens": "| Phần | Token Figma | Class |\n|---|---|---|\n| Lưới illustration | `Color/Border/Neutral/Pale/Default` 1px | `border-border-neutral-pale` |\n| Vòng tròn | `Color/Background/Surface/Default` + viền `Color/Border/Neutral/Subtle` 2px | `bg-bg-surface border-2 border-border-neutral-subtle` |\n| Lõi icon | `Color/Background/Neutral/Pale/Default` | `bg-bg-neutral-pale` |\n| Title | `Content/Neutral/Strongest` Semi Bold 20/28 | `text-heading-4 font-semibold` |\n| Caption | `Content/Neutral/Light` | `text-body-base text-content-neutral-light` |\n| CTA | Button Medium Primary + Tertiary, rộng 240, gap 12 | `<Button block>` |"
};
