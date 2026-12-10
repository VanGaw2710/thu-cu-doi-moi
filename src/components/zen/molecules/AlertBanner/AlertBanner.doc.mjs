// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "AlertBanner",
  "level": "Molecule",
  "slug": "alert-banner",
  "description": "Thanh thông báo toàn trang dính mép trên — 5 tone màu (`tone`) nền Solid, 2 size, có nút hành động và đóng.",
  "keywords": [
    "thông báo đầu trang",
    "thanh thông báo",
    "cảnh báo toàn trang",
    "mất kết nối",
    "bảo trì",
    "thông báo hệ thống",
    "banner",
    "alert",
    "notice",
    "top bar"
  ],
  "figma": "Alert Banner › Alert-Banner",
  "import": "import { AlertBanner } from '@/components/molecules/AlertBanner';",
  "source": [
    "src/components/molecules/AlertBanner/AlertBanner.tsx"
  ],
  "docsPage": "/docs/alert-banner",
  "rule": "content/components/alert-banner.md",
  "examples": "src/examples/alert-banner.tsx",
  "components": [
    {
      "name": "AlertBanner",
      "file": "AlertBanner.tsx",
      "props": [
        {
          "name": "tone",
          "type": "AlertBannerTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
          "description": "Màu theo ý nghĩa thông báo — cùng tên trục `tone` với InlineMessage, Toast, Modal",
          "default": "'default'"
        },
        {
          "name": "theme",
          "type": "AlertBannerTheme",
          "values": "'positive' | 'default' | 'info' | 'warning' | 'negative'",
          "deprecated": "Dùng `tone` — sẽ gỡ ở bản sau"
        },
        {
          "name": "size",
          "type": "AlertBannerSize",
          "values": "'sm' | 'md'",
          "default": "'md'"
        },
        {
          "name": "children",
          "type": "ReactNode",
          "required": true
        },
        {
          "name": "icon",
          "type": "IconGlyph"
        },
        {
          "name": "actionLabel",
          "type": "string",
          "description": "Nút hành động (Button/Overlay) — chỉ hiện ở size md"
        },
        {
          "name": "onAction",
          "type": "() => void"
        },
        {
          "name": "dismissible",
          "type": "boolean",
          "description": "Cho phép đóng — tự thu chiều cao rồi gọi onDismiss",
          "default": "true"
        },
        {
          "name": "onDismiss",
          "type": "() => void"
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
          "default": "'alert-banner'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "AlertBannerTheme",
      "kind": "type",
      "from": "@/components/molecules/AlertBanner/AlertBanner"
    },
    {
      "name": "AlertBannerSize",
      "kind": "type",
      "from": "@/components/molecules/AlertBanner/AlertBanner"
    },
    {
      "name": "AlertBannerProps",
      "kind": "type",
      "from": "@/components/molecules/AlertBanner/AlertBanner"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Tone",
      "description": "5 giá trị `tone`: `default · info · positive · warning · negative` — size md có nút Overlay."
    },
    {
      "id": "Sizes",
      "title": "Biến thể · Size",
      "description": "`md` (56) cho desktop/top layout, `sm` (32) cho thanh nhắc mảnh trên mobile."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "dùng cho thông báo cấp hệ thống (bảo trì, mất kết nối, khuyến mãi toàn site), đặt trên cùng layout, full width."
      },
      {
        "guidance": false,
        "description": "dùng cho phản hồi của 1 form → `InlineMessage`. Không xếp chồng > 1 banner."
      },
      {
        "guidance": true,
        "description": "Nội dung 1 dòng, ≤ 80 ký tự."
      }
    ],
    "anatomy": "`Visual` (icon) → `Text` (fill) → `Actions` (Button/Overlay Small, chỉ size md) → `Close` (icon-x-small-line).",
    "animation": [
      "Vào: `animate-slide-down` (450ms ease-smooth).",
      "Đóng: thu chiều cao `grid-template-rows 1fr → 0fr` + `opacity` 450ms, xong mới gọi `onDismiss`.",
      "Nút đóng xoay 90° khi hover; nút hành động `pressable`."
    ],
    "a11y": "`role=\"status\"`; nút đóng có `aria-label=\"Đóng thông báo\"`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền Default | `Color/Background/Neutral/Solid/Default` | `bg-bg-neutral-solid` |\n| Chữ Default | `Color/Content/Inverse/Strongest` | `text-content-inverse-strongest` |\n| Nền Info / Positive / Negative | `Color/Background/{Info,Positive,Negative}/Solid/Default` | `bg-bg-info-solid` … |\n| Chữ trên màu | `Color/Content/On-Colors` | `text-content-on-colors` |\n| Nền Warning + chữ | `Color/Background/Warning/Solid/Default` + `Color/Content/On-Brights` | `bg-bg-warning-solid text-content-on-brights` |\n| Nút Overlay | `Color/Background/White-Overlay/*` | `bg-bg-white-overlay` |\n| Chữ | `Body/Base/Medium` · `Body/Small/Medium` | `text-body-base font-medium` |",
  "extra": {
    "Kích thước": "| Size | Cao | Padding | Gap | Icon | Chữ |\n|---|---|---|---|---|---|\n| md | 56 | 12 / 20 | 12 | 20 | Body/Base/Medium |\n| sm | 32 | 8 / 16 | 8 | 16 | Body/Small/Medium |",
    "Vì sao vuông": "Alert Banner **dính mép trên của trang / app** (full-width, nằm trên cả header) nên Figma để **không bo góc** — bo góc sẽ hở nền ở 2 góc trên khi banner chạm mép màn hình. Bo góc thuộc về khung chứa (cửa sổ app, card), không thuộc banner. Docs xem banner trong khung trang mẫu để thấy đúng ngữ cảnh.\n- Cần thông báo **bo góc, nằm trong nội dung** → dùng `InlineMessage`, không phải Alert Banner."
  }
};
