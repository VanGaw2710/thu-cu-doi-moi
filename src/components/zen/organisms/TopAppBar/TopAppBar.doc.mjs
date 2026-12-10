// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "TopAppBar",
  "level": "Organism",
  "slug": "top-app-bar",
  "status": "DỰNG",
  "description": "Thanh đầu màn mobile — tiêu đề, nút Back/Logo bên trái, tối đa 2 hành động bên phải, 3 nền Solid/Glass/Transparent, vạch tiến độ cho onboarding.",
  "keywords": [
    "thanh tiêu đề",
    "đầu màn hình",
    "nút quay lại",
    "thanh trên cùng",
    "tiến độ onboarding",
    "top app bar",
    "header",
    "navigation bar",
    "app bar"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { TopAppBar } from '@/components/organisms/TopAppBar';",
  "source": [
    "src/components/organisms/TopAppBar/TopAppBar.tsx"
  ],
  "docsPage": "/docs/top-app-bar",
  "rule": "content/components/top-app-bar.md",
  "examples": "src/examples/top-app-bar.tsx",
  "components": [
    {
      "name": "TopAppBar",
      "file": "TopAppBar.tsx",
      "props": [
        {
          "name": "title",
          "type": "ReactNode"
        },
        {
          "name": "subtitle",
          "type": "ReactNode"
        },
        {
          "name": "leadingAction",
          "type": "ReactNode",
          "description": "Trái: IconButton Back (màn con) · ZenLogo / Avatar (màn chính)"
        },
        {
          "name": "trailingActions",
          "type": "ReactNode",
          "description": "Phải: tối đa 2 IconButton"
        },
        {
          "name": "variant",
          "type": "TopAppBarVariant",
          "values": "'solid' | 'glass' | 'transparent'",
          "default": "'solid'"
        },
        {
          "name": "sticky",
          "type": "boolean",
          "description": "Dính đỉnh khung cuộn (sticky top-0)"
        },
        {
          "name": "progress",
          "type": "number",
          "description": "0..100 — vạch tiến độ 2px sát mép dưới (Onboarding, form nhiều bước)"
        },
        {
          "name": "children",
          "type": "ReactNode",
          "description": "Slot dưới tiêu đề: SearchBar, Segmented, Tabs"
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
          "default": "'top-app-bar'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "TopAppBarVariant",
      "kind": "type",
      "from": "@/components/organisms/TopAppBar/TopAppBar"
    },
    {
      "name": "TopAppBarProps",
      "kind": "type",
      "from": "@/components/organisms/TopAppBar/TopAppBar"
    }
  ],
  "variants": [
    {
      "id": "Variants",
      "title": "Biến thể · Variant",
      "description": "Solid · Glass · Transparent; màn chính (Logo) và màn con (Back)."
    },
    {
      "id": "Progress",
      "title": "Biến thể · Tiến độ onboarding",
      "description": "Bấm Tiếp tục / Quay lại để xem vạch tiến độ chạy mượt."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "màn con luôn có Back bên trái; màn chính dùng Logo/Avatar."
      },
      {
        "guidance": true,
        "description": "nội dung cuộn dưới thanh → `variant=\"glass\"` + `sticky`."
      },
      {
        "guidance": false,
        "description": "quá 2 nút bên phải — gom phần còn lại vào `PopoverMenu` \"…\"."
      },
      {
        "guidance": false,
        "description": "dùng cho desktop dashboard có sidebar."
      }
    ],
    "animation": [
      "Tiêu đề `animate-fade-in` mỗi khi đổi (key = title).",
      "Vạch tiến độ chạy `--motion-slow` `ease-smooth` (mượt khi sang bước).",
      "Nền / viền đổi `--motion-base` `ease-standard` khi đổi variant."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Nền Solid | `bg-bg-surface border-b border-border-neutral-pale` |\n| Nền Glass | `glass bg-bg-surface-glass` (blur `--blur-popover`) |\n| Tiêu đề | `text-body-extra font-bold text-content-neutral-strongest` |\n| Phụ đề | `text-body-small text-content-neutral-light` |\n| Vạch tiến độ | nền `bg-bg-neutral-subtle` · đầy `bg-bg-accent-solid` |\n| Cao tối thiểu | `min-h-14` (56) |",
  "extra": {
    "Props API": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `title` | `ReactNode` | — | 1 dòng, tự `truncate` |\n| `subtitle` | `ReactNode` | — | Lời chào, ngữ cảnh, số bước |\n| `leadingAction` | `ReactNode` | — | `IconButton` Back · `ZenLogo` · `Avatar` |\n| `trailingActions` | `ReactNode` | — | Tối đa 2 `IconButton` |\n| `variant` | `'solid' \\| 'glass' \\| 'transparent'` | `'solid'` | Glass khi nội dung cuộn dưới thanh |\n| `sticky` | `boolean` | — | `sticky top-0` trong khung cuộn |\n| `progress` | `number` 0–100 | — | Vạch 2px sát mép dưới |\n| `children` | `ReactNode` | — | Slot dưới tiêu đề: `SearchBar`, `Segmented` |\n| `dataId` | `string` | `'top-app-bar'` | Hậu tố `-title` `-leading` `-trailing` `-progress` |"
  }
};
