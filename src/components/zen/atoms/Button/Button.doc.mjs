// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Button",
  "level": "Atom",
  "slug": "button",
  "description": "Nút có chữ cho hành động của màn (thêm vào giỏ, lưu, tiếp tục) — 10 level, 5 size, có loading. Hover / nhấn / focus do CSS tự đổi, không phải prop.",
  "keywords": [
    "nút",
    "nút bấm",
    "nút chính",
    "nút mua",
    "nút thêm vào giỏ",
    "nút lưu",
    "nút tiếp tục",
    "nút xoá",
    "nút đang tải",
    "cta",
    "button",
    "primary button",
    "loading button"
  ],
  "figma": "Button › Button/Main · Button/Flat · Button/Icon-Main · Button/Icon-Flat",
  "import": "import { Button } from '@/components/atoms/Button';",
  "source": [
    "src/components/atoms/Button/Button.tsx"
  ],
  "docsPage": "/docs/button",
  "rule": "content/components/button.md",
  "examples": "src/examples/button.tsx",
  "components": [
    {
      "name": "Button",
      "file": "Button.tsx",
      "props": [
        {
          "name": "level",
          "type": "ButtonLevel",
          "values": "'accent' | 'primary' | 'secondary' | 'tertiary' | 'danger' | 'danger-subtle' | 'positive' | 'positive-subtle' | 'flat' | 'flat-accent'",
          "default": "'primary'"
        },
        {
          "name": "size",
          "type": "ButtonSize",
          "values": "'xs' | 'sm' | 'md' | 'lg' | 'xl'",
          "default": "'md'"
        },
        {
          "name": "leadingIcon",
          "type": "IconGlyph"
        },
        {
          "name": "trailingIcon",
          "type": "IconGlyph"
        },
        {
          "name": "loading",
          "type": "boolean",
          "description": "Trạng thái đang xử lý: hiện spinner, khoá click",
          "default": "false"
        },
        {
          "name": "block",
          "type": "boolean",
          "description": "Kéo full chiều ngang khung chứa",
          "default": "false"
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
      "name": "ButtonLevel",
      "kind": "type",
      "from": "@/components/atoms/Button/Button"
    },
    {
      "name": "ButtonSize",
      "kind": "type",
      "from": "@/components/atoms/Button/Button"
    },
    {
      "name": "ButtonProps",
      "kind": "type",
      "from": "@/components/atoms/Button/Button"
    }
  ],
  "variants": [
    {
      "id": "Levels",
      "title": "Biến thể · Level",
      "description": "10 level theo Figma `Level=`: **Primary · Accent · Secondary · Tertiary · Danger · Danger Subtle · Positive · Positive Subtle** (Button/Main) + **Flat · Flat Accent** (Button/Flat).\n\n| Level | Khi nào dùng |\n|---|---|\n| primary | CTA chính duy nhất trong view |\n| accent | CTA nhấn mạnh thương hiệu (đối xứng với primary theo emphasis) |\n| secondary | Hành động phụ có màu nhấn |\n| tertiary | Hành động phụ trung tính (viền + shadow nhẹ) |\n| danger / danger-subtle | Xoá, huỷ, rời khỏi |\n| positive / positive-subtle | Xác nhận, duyệt |\n| flat / flat-accent | Hành động nhẹ, inline, trong toolbar |"
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "5 size `xl · lg · md · sm · xs`. Mặc định `md` (Medium Base). Mọi size lấy từ token Component Size → đổi Density là cả hệ đổi theo."
    },
    {
      "id": "States",
      "title": "Biến thể · State",
      "description": "State Figma: **Default · Hover · Pressed · Focused · Disabled** (+ Loading bổ sung). Hover/Pressed/Focused là state tương tác thật — rê chuột, nhấn giữ, hoặc Tab để thấy."
    },
    {
      "id": "WithIcon",
      "title": "Biến thể · Icon",
      "description": "`leadingIcon` / `trailingIcon` nhận glyph từ `@/components/atoms/Icon/icons`. Icon tự co theo size (24/20/16)."
    },
    {
      "id": "IconOnly",
      "title": "Biến thể · Icon Button",
      "description": "`IconButton` = Button/Icon-Main + Icon-Flat. Hình vuông bằng chiều cao size, bo `rounded-action-*`. **`label` bắt buộc** (aria-label + tooltip native)."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "1 màn hình chỉ 1 nút `primary`; phụ dùng `tertiary`/`flat`."
      },
      {
        "guidance": true,
        "description": "Hành động xoá/huỷ không hoàn tác → `danger` (hoặc `danger-subtle` nếu không phải CTA chính)."
      },
      {
        "guidance": false,
        "description": "tự truyền class màu/bo/cao qua `className` — `className` chỉ cho bố cục (margin, w-full…)."
      },
      {
        "guidance": false,
        "description": "dùng `<div onClick>` thay Button. Nút chỉ có icon → `IconButton` (bắt buộc `label`)."
      },
      {
        "guidance": true,
        "description": "Tap target mobile ≥ 40px → dùng `md` trở lên cho CTA mobile, `lg` cho sticky CTA đáy màn hình."
      }
    ],
    "anatomy": "`Container` (auto-layout ngang, căn giữa) → `Leading-Icon` (tuỳ chọn) → `Label-Wrapper` (padding ngang = Text-Wrapper-Padding) → `Trailing-Icon` (tuỳ chọn)."
  },
  "tokens": "| Phần | Token Figma | CSS var / class |\n|---|---|---|\n| Nền Primary | `Button-Primary/Background/{Default,Hover,Pressed}` | `--c-button-primary-bg[-hover/-pressed]` |\n| Chữ Primary | `Button-Primary/Content/Default` | `--c-button-primary-fg` |\n| Nền Accent | `Button-Accent/Background/*` | `--c-button-accent-bg*` |\n| Tertiary | `Button-Tertiary/{Background,Border,Content,Shadow}` | `--c-button-tertiary-*` + `shadow-action` |\n| Secondary | `Color/Background/Accent/Subtle/*` + `Color/Content/Accent/Base` | `bg-bg-accent-subtle` · `text-content-accent-base` |\n| Danger | `Color/Background/Negative/Solid/*` + `Color/Content/On-Colors` | `bg-bg-negative-solid` |\n| Disabled | `Color/Background/Solid-Disabled` · `Subtle-Disabled` · `Color/Content/Disabled` | `bg-bg-solid-disabled` … |\n| Kích thước | `Button/Size/{XLarge…XSmall}` | `--button-{xl,lg,md,sm,xs}-h` |\n| Padding / gap | `Button/Spacing/{Size}/{Horizontal-Padding,Gap,Text-Wrapper-Padding}` | `--button-md-px` · `--button-md-gap` · `--button-md-text-px` |\n| Bo góc | `Corner-Radius/Action/{Size}` | `rounded-action-md` (Rounded = pill 1000 · Standard = 8) |\n| Chữ | Text style `Button-Label/{XL,L,M,S,XS}` | `text-button-m` + `font-semibold` |\n\n> **Emphasis:** `Primary` ↔ `Accent` đảo nhau theo mode `Component Colors (Theme)`. Neutral Emphasis (mặc định): Primary = đen, Accent = hồng. Brand Emphasis: Primary = hồng, Accent = đen.",
  "extra": {
    "Kích thước (Compact mặc định / Comfortable)": "| Size | Cao | Pad ngang | Gap | Chữ | Icon |\n|---|---|---|---|---|---|\n| xl | 56 / 64 | 16 | 4 | Button-Label/XL 16/24 | 24 |\n| lg | 48 / 56 | 16 | 2 / 0 | Button-Label/L 14/20 | 20 |\n| md (Base) | 40 / 48 | 12 | 2 / 0 | Button-Label/M 14/20 | 20 |\n| sm | 32 / 40 | 8 / 10 | 2 | Button-Label/S 14/20 | 16 |\n| xs | 24 / 32 | 4 / 6 | 0 / 2 | Button-Label/XS 12/12 | 16 |",
    "Animation (bắt buộc giữ)": "- Đổi nền/chữ: `200ms` `ease-standard` (utility `pressable`).\n- Nhấn: `scale(0.95)` khi `:active`.\n- Focus bàn phím: ring 3px `--focus-ring`, cách 3px, offset nở `ease-smooth`.\n- Loading: spinner `animate-spin` thay leading icon, nút khoá + `aria-busy`.\n- Icon Button: icon `scale(1.1)` khi hover, `0.95` khi nhấn."
  }
};
