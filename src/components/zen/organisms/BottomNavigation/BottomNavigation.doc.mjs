// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "BottomNavigation",
  "level": "Organism",
  "slug": "bottom-navigation",
  "description": "Thanh điều hướng gốc của app mobile — 3 kiểu (Default / Floating / Floating-Glass), theme Neutral/Accent, chấm thông báo.",
  "keywords": [
    "thanh điều hướng dưới",
    "menu dưới đáy",
    "thanh tab dưới",
    "chuyển màn chính",
    "trang chủ",
    "bottom navigation",
    "tab bar",
    "nav bar"
  ],
  "figma": "Bottom-Navigations (Mobile) › Bottom-Navigation/Mobile/Default · Floating · Floating-Glass",
  "import": "import { BottomNavigation } from '@/components/organisms/BottomNavigation';",
  "source": [
    "src/components/organisms/BottomNavigation/BottomNavigation.tsx"
  ],
  "docsPage": "/docs/bottom-navigation",
  "rule": "content/components/bottom-navigation.md",
  "examples": "src/examples/bottom-navigation.tsx",
  "components": [
    {
      "name": "BottomNavigation",
      "file": "BottomNavigation.tsx",
      "props": [
        {
          "name": "items",
          "type": "BottomNavItem[]",
          "required": true
        },
        {
          "name": "value",
          "type": "string",
          "required": true
        },
        {
          "name": "onChange",
          "type": "(value: string) => void",
          "required": true
        },
        {
          "name": "variant",
          "type": "'default' | 'floating' | 'floating-glass'",
          "description": "default: thanh full width · floating: viên thuốc nổi · floating-glass: viên thuốc kính mờ",
          "default": "'default'"
        },
        {
          "name": "theme",
          "type": "'neutral' | 'accent'",
          "values": "'accent' | 'neutral'",
          "description": "Màu item chọn: neutral (đen) · accent (thương hiệu)",
          "default": "'neutral'"
        },
        {
          "name": "selectedStyle",
          "type": "'surface' | 'solid'",
          "values": "'solid' | 'surface'",
          "description": "Floating: nền item chọn surface (trắng nổi) hoặc solid (đặc)",
          "default": "'surface'"
        },
        {
          "name": "showLabel",
          "type": "boolean",
          "description": "Hiện nhãn dưới icon",
          "default": "variant === 'default'"
        },
        {
          "name": "cta",
          "type": "{ icon: IconGlyph; label: string; onClick?: () => void }",
          "description": "Nút tròn hành động bên phải (chỉ floating)"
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
          "default": "'bottom-nav'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "BottomNavItem",
      "kind": "type",
      "from": "@/components/organisms/BottomNavigation/BottomNavigation"
    },
    {
      "name": "BottomNavigationProps",
      "kind": "type",
      "from": "@/components/organisms/BottomNavigation/BottomNavigation"
    }
  ],
  "variants": [
    {
      "id": "Default",
      "title": "Biến thể · Default",
      "description": "Thanh full width, theme `neutral` và `accent`, có nhãn."
    },
    {
      "id": "Floating",
      "title": "Biến thể · Floating",
      "description": "Pill nổi: item chọn `surface` / `solid`, theme `neutral` / `accent`."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "3–5 mục cấp gốc, icon line khi chưa chọn → solid khi chọn."
      },
      {
        "guidance": false,
        "description": "dùng trên desktop; không đặt hành động phá huỷ trong thanh."
      },
      {
        "guidance": true,
        "description": "Tap target 56 ≥ 44pt (nguyên tắc Mobile-Native)."
      }
    ],
    "anatomy": "- **Default:** Items (4 × flex-1, cao 56, icon 24) + `System/Bottom-Indicator` (28).\n- **Floating:** pill (cao 64, pad 4, radius full) chứa item 56 + nút CTA tròn 64 bên phải (gap 12, lề 16).",
    "animation": [
      "Item chọn: vạch (Default) / pill (Floating) trượt `transform + width` 450ms `ease-smooth`.",
      "Icon đổi sang bản solid + `animate-pop`; nhấn `pressable`; chấm thông báo `animate-ping`.",
      "CTA xoay 90° khi hover `ease-smooth`."
    ],
    "a11y": "`role=\"tablist\"`, item `role=\"tab\"` + `aria-selected` + `aria-label`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền Default | `Color/Background/Surface/Default` + shadow trên | `bg-bg-surface shadow-top-1` |\n| Nền Floating-Glass | `Color/Background/Surface/Glass` + `Effect/Popover` blur | `bg-bg-surface-glass glass` |\n| Viền pill | `Color/Border/Neutral/Pale/Default` 0.5px | `border-border-neutral-pale` |\n| Shadow pill | `Effect/Container` | `shadow-container` |\n| Item chọn (Surface) | `Color/Background/Surface/Default` | `bg-bg-surface` |\n| Item chọn (Solid) | `Color/Background/Active/{Neutral,Accent}/Solid` | `bg-bg-active-neutral-solid` |\n| Icon chọn | `Color/Content/Neutral/Strongest` · `Accent/Base` | `text-content-neutral-strongest` |\n| Icon chưa chọn | `Color/Content/Neutral/Light` | `text-content-neutral-light` |\n| Chấm noti | `Color/Background/Negative/Solid` + viền `Color/Border/Inverse` 2px | `bg-bg-negative-solid ring-border-inverse` |\n| Nhãn | `Label/Small` → Caption (Base 14) | `text-caption` |"
};
