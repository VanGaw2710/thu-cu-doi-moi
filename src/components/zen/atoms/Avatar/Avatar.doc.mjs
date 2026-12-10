// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Avatar",
  "level": "Atom",
  "slug": "avatar",
  "description": "Đại diện người dùng bằng ảnh, chữ cái hoặc icon — 8 size, Circle/Square, 16 tone màu (`tone`), trạng thái online, nhóm chồng.",
  "keywords": [
    "ảnh đại diện",
    "người dùng",
    "hồ sơ",
    "chữ cái đầu tên",
    "trạng thái online",
    "nhóm người",
    "avatar",
    "profile picture",
    "user",
    "avatar group"
  ],
  "figma": "Avatar › Avatar/Single · Avatar/Group · .Primitives/Avatar/Status",
  "import": "import { Avatar, AvatarGroup } from '@/components/atoms/Avatar';",
  "source": [
    "src/components/atoms/Avatar/Avatar.tsx"
  ],
  "docsPage": "/docs/avatar",
  "rule": "content/components/avatar.md",
  "examples": "src/examples/avatar.tsx",
  "components": [
    {
      "name": "Avatar",
      "file": "Avatar.tsx",
      "props": [
        {
          "name": "src",
          "type": "string",
          "description": "Ảnh (Theme=Photo). Không có → hiện chữ cái đầu của name"
        },
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "children",
          "type": "ReactNode",
          "description": "Nội dung tuỳ biến (icon) thay chữ cái"
        },
        {
          "name": "shape",
          "type": "'circle' | 'square'",
          "default": "'circle'"
        },
        {
          "name": "size",
          "type": "AvatarSize",
          "values": "'2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl'",
          "default": "'md'"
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
          "name": "status",
          "type": "AvatarStatus",
          "values": "'active' | 'pending' | 'inactive' | 'disabled'"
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
      "name": "AvatarGroup",
      "file": "Avatar.tsx",
      "props": [
        {
          "name": "items",
          "type": "Array<Pick<AvatarProps, 'src' | 'name' | 'tone'>>",
          "required": true
        },
        {
          "name": "size",
          "type": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "variant",
          "type": "ToneVariant",
          "values": "'solid' | 'subtle'",
          "default": "'subtle'"
        },
        {
          "name": "max",
          "type": "number",
          "description": "Số avatar hiển thị tối đa — phần còn lại gom \"+N\"",
          "default": "4"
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
      "name": "AvatarSize",
      "kind": "type",
      "from": "@/components/atoms/Avatar/Avatar"
    },
    {
      "name": "AvatarStatus",
      "kind": "type",
      "from": "@/components/atoms/Avatar/Avatar"
    },
    {
      "name": "AvatarProps",
      "kind": "type",
      "from": "@/components/atoms/Avatar/Avatar"
    },
    {
      "name": "AvatarGroupProps",
      "kind": "type",
      "from": "@/components/atoms/Avatar/Avatar"
    }
  ],
  "variants": [
    {
      "id": "Sizes",
      "title": "Biến thể · Size × Shape",
      "description": "8 size Circle (ảnh) và Square (chữ cái)."
    },
    {
      "id": "Themes",
      "title": "Biến thể · Tone × Variant",
      "description": "16 tone chữ cái (`tone`), nền Solid và Subtle (`variant`)."
    },
    {
      "id": "StatusGroup",
      "title": "Biến thể · Status & Group",
      "description": "Status: Active (ping) · Pending · Inactive · Disabled. Group: size `md`/`sm`, `max` gom phần dư thành \"+N\"."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "luôn truyền `name` — dùng cho `alt`, `title` và chữ cái dự phòng (lấy 2 chữ cuối tên tiếng Việt: \"Nguyễn Hoàng\" → \"NH\")."
      },
      {
        "guidance": true,
        "description": "Circle cho người, Square cho thương hiệu / cửa hàng / sản phẩm."
      },
      {
        "guidance": false,
        "description": "dùng size < `md` cho vùng chạm — Avatar không phải nút, bọc trong `button` nếu cần bấm."
      }
    ],
    "anatomy": "`Container` → `Image` (Theme=Photo) **hoặc** `Text` (chữ cái) → `Status` (chấm góc phải dưới) · `Focus-Ring` (3px Active/Accent — dùng focus global).",
    "animation": [
      "Hover: nâng `-2px` + scale 1.05 (`ease-smooth`, 300ms), nổi lên trên nhóm (`z-10`).",
      "Status Active: vòng `animate-ping` lan toả liên tục.",
      "Avatar Group: hover cả nhóm → khoảng chồng `-8px` giãn thành `+4px` (450ms `ease-smooth`)."
    ],
    "a11y": "Ảnh có `alt={name}`. Status có `role=\"status\"` + `aria-label`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Kích thước | `Image-Size/{2XSmall…3XLarge}` | `size-(--image-size-md)` |\n| Viền tách nền | `Color/Border/Inverse` (1px, 2px ở 3XL) | `ring-1 ring-border-inverse` |\n| Nền chữ Subtle | `Color/Background/Support/{Hue}/Subtle` + chữ `Content/Support/{Hue}/Strongest` | `TONE_SUBTLE` |\n| Nền chữ Solid | `Color/Background/Support/{Hue}/Solid` + `Content/On-Colors` | `TONE_SOLID` |\n| Bo Square | `Corner-Radius/{XSmall,Small,Base,Large,XLarge,3XLarge}` | `rounded-xs … rounded-3xl` |\n| Status | `Background/{Positive,Warning,Negative}/Solid` · `Fill/Disabled/Neutral/Solid` + viền `Border/Inverse` | `bg-bg-positive-solid ring-2 ring-border-inverse` |",
  "extra": {
    "Kích thước (Compact)": "| Size | px | Chữ | Bo Square | Status |\n|---|---|---|---|---|\n| 2xs | 20 | Caption 10 | 4 | 8 |\n| xs | 24 | Body Small | 4 | 8 |\n| sm | 32 | Body Base | 8 | 8 |\n| md | 40 | Subheading Medium | 12 | 8 |\n| lg | 48 | Heading 4 Semi Bold | 12 | 8 |\n| xl | 56 | Heading 3 | 16 | 12 |\n| 2xl | 80 | Heading 2 | 20 | 16 |\n| 3xl | 112 | Display 3 | 28 | 16 |"
  }
};
