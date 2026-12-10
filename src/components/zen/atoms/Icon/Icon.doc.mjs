// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "Icon",
  "level": "Atom",
  "slug": "iconography",
  "description": "1.585 icon gốc ZEN Kaiz (923 line · 653 solid), khung 20×20, stroke 2 đã outline — có ô tìm và copy code.",
  "keywords": [
    "icon",
    "bieu",
    "tuong",
    "svg",
    "glyph",
    "line",
    "solid"
  ],
  "figma": "Iconography",
  "import": "import { Icon } from '@/components/atoms/Icon';",
  "source": [
    "src/components/atoms/Icon/Icon.tsx",
    "src/components/atoms/Icon/icons.ts",
    "src/components/atoms/Icon/types.ts"
  ],
  "docsPage": "/docs/iconography",
  "rule": "content/foundations/iconography.md",
  "examples": "src/examples/iconography.tsx",
  "components": [
    {
      "name": "Icon",
      "file": "Icon.tsx",
      "props": [
        {
          "name": "glyph",
          "type": "IconGlyph",
          "required": true,
          "description": "Glyph import từ '@/components/atoms/Icon/icons' — vd IconCheckLine"
        },
        {
          "name": "size",
          "type": "number",
          "description": "Kích thước px — ZEN: tối thiểu 12, tối đa 56. Mặc định 20 (khung gốc 20×20)",
          "default": "20"
        },
        {
          "name": "label",
          "type": "string",
          "description": "Nhãn cho screen reader. Không truyền = icon trang trí (aria-hidden)"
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
      "name": "IconProps",
      "kind": "type",
      "from": "@/components/atoms/Icon/Icon"
    },
    {
      "name": "Icon*",
      "kind": "const",
      "from": "@/components/atoms/Icon/icons"
    },
    {
      "name": "IconGlyph",
      "kind": "type",
      "from": "@/components/atoms/Icon/types"
    }
  ],
  "variants": [
    {
      "id": "Gallery",
      "title": "Thư viện icon",
      "description": "Tìm theo tên tiếng Anh (cart, heart, user, arrow…). Bấm để copy code."
    },
    {
      "id": "Sizes",
      "title": "Kích thước",
      "description": "Thang khuyến nghị 12 → 56."
    },
    {
      "id": "Usage",
      "title": "Dùng kèm chữ",
      "description": "Màu icon = `currentColor`."
    }
  ],
  "usage": {
    "bestPractices": [],
    "animation": [
      "Icon trong component phản hồi theo cha: Icon Button `scale 1.1` hover · chevron xoay 180° khi mở · check `pop` khi chọn. Gallery: hover phóng to `ease-smooth`, copy → đổi sang dấu check có pop."
    ]
  },
  "extra": {
    "Naming": "Figma `icon-{tên}-{line|solid}` → export `Icon{TênPascal}{Line|Solid}`. Ví dụ `icon-chevron-down-line` → `IconChevronDownLine`.\nBiến thể kích thước riêng: `icon-chevron-left-line-small` → `IconChevronLeftLineSmall`.",
    "Guideline (từ trang Iconography Figma)": "- Dùng đúng tỉ lệ gốc, không méo: Height : Width = 1 : 1, Rotation = 0.\n- Kích thước **tối thiểu 12px, tối đa 56px**.\n- Độ dày nét và weight khớp với chữ đi kèm: 16 cho chữ 12–14 · 20 cho chữ 14–16 · 24 cho chữ ≥ 16.\n- Vẽ icon mới: keyline 24×24, stroke 2, outline stroke, merge 1 vector tên \"Vector\", đặt tên `icon-iconname`.\n- `line` cho trạng thái thường · `solid` cho trạng thái chọn/active (tab bar, yêu thích).\n- KHÔNG dùng emoji / ký tự Unicode làm icon."
  }
};
