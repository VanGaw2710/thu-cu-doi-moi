// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Skeleton",
  "level": "Atom",
  "slug": "skeleton",
  "description": "Khối giữ chỗ khi tải dữ liệu — hình (Rectangle/Pill/Round/Square), dòng chữ, tiêu đề; có shimmer.",
  "keywords": [
    "khung giữ chỗ",
    "đang tải",
    "tải dữ liệu",
    "hiệu ứng shimmer",
    "skeleton",
    "placeholder",
    "loading placeholder"
  ],
  "figma": "Skeleton › Skeleton/Shapes · Skeleton/Body-Text · Skeleton/Heading-Text",
  "import": "import { Skeleton, SkeletonText, SkeletonHeading } from '@/components/atoms/Skeleton';",
  "source": [
    "src/components/atoms/Skeleton/Skeleton.tsx"
  ],
  "docsPage": "/docs/skeleton",
  "rule": "content/components/skeleton.md",
  "examples": "src/examples/skeleton.tsx",
  "components": [
    {
      "name": "Skeleton",
      "file": "Skeleton.tsx",
      "props": [
        {
          "name": "shape",
          "type": "SkeletonShape",
          "values": "'square' | 'rectangle' | 'pill' | 'round'",
          "default": "'rectangle'"
        },
        {
          "name": "size",
          "type": "SkeletonSize",
          "values": "'2xs' | 'xs' | 'sm' | 'md' | 'lg'",
          "default": "'md'"
        },
        {
          "name": "className",
          "type": "string",
          "description": "Rộng tuỳ ý cho rectangle/pill (class bố cục, vd w-40)"
        },
        {
          "name": "block",
          "type": "boolean",
          "description": "Khối tuỳ kích thước (skeleton đúng bố cục màn thật): bỏ cao/rộng mặc định — kích thước lấy từ className (h-36, aspect-square w-full)"
        },
        {
          "name": "dataId",
          "type": "string",
          "description": "data-id gốc (\"{page}-{block}-{element}\"); phần con tự nối hậu tố `${dataId}-…`"
        }
      ]
    },
    {
      "name": "SkeletonText",
      "file": "Skeleton.tsx",
      "props": [
        {
          "name": "lines",
          "type": "1 | 2 | 3 | 5",
          "default": "3"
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
    },
    {
      "name": "SkeletonHeading",
      "file": "Skeleton.tsx",
      "props": [
        {
          "name": "size",
          "type": "'lg' | 'md' | 'sm'",
          "values": "'sm' | 'md' | 'lg'",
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
      "name": "SkeletonShape",
      "kind": "type",
      "from": "@/components/atoms/Skeleton/Skeleton"
    },
    {
      "name": "SkeletonSize",
      "kind": "type",
      "from": "@/components/atoms/Skeleton/Skeleton"
    },
    {
      "name": "SkeletonProps",
      "kind": "type",
      "from": "@/components/atoms/Skeleton/Skeleton"
    }
  ],
  "variants": [
    {
      "id": "Shapes",
      "title": "Biến thể · Shapes",
      "description": "4 hình × 5 size."
    },
    {
      "id": "Text",
      "title": "Biến thể · Heading & Body text",
      "description": "Heading L/M/S · Body 1/2/5 dòng."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "skeleton giống bố cục thật (avatar tròn, tiêu đề, 2–3 dòng)."
      },
      {
        "guidance": true,
        "description": "đặt `aria-busy` trên vùng đang tải."
      },
      {
        "guidance": false,
        "description": "dùng skeleton cho thao tác < 300ms — chỉ gây nháy."
      }
    ],
    "animation": [
      "`animate-shimmer`: dải sáng chạy ngang 1,4s lặp.",
      "Khi dữ liệu về: thay skeleton bằng nội dung bọc `animate-fade-in`."
    ],
    "a11y": "Skeleton `aria-hidden`; vùng chứa có `aria-busy={loading}`."
  },
  "tokens": "| Phần | Token Figma | Class |\n|---|---|---|\n| Nền | `Color/Background/Neutral/Subtle/Default` | `bg-bg-neutral-subtle` |\n| Vệt shimmer | `Color/Background/Neutral/Pale` (DỰNG — Figma tĩnh) | gradient trong `SHIMMER` |\n| Bo Rectangle/Square | `Corner-Radius/Base` 12 | `rounded-base` |\n| Bo Pill/Round, Text, Heading | `Corner-Radius/Rounded` | `rounded-full` |",
  "extra": {
    "Kích thước": "Shapes: `lg` 48 · `md` 40 · `sm` 32 · `xs` 24 · `2xs` 16 (cao; Round/Square vuông). Body-Text: dòng cao 8, cách 8, dòng cuối ngắn hơn 40px. Heading: L 32 · M 24 · S 16 cao.\n\n- **Khối tuỳ kích thước:** `<Skeleton block className=\"h-36\" />` — `block` bỏ cao/rộng mặc định để skeleton khớp đúng bố cục màn thật (`cn` không gộp class, truyền `h-*` mà thiếu `block` sẽ xung đột với cao mặc định)."
  }
};
