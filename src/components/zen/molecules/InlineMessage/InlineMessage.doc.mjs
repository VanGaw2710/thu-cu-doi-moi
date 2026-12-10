// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "InlineMessage",
  "level": "Molecule",
  "slug": "inline-message",
  "description": "Thông điệp theo ngữ cảnh nằm trong nội dung — 6 tone màu (`tone`) nền Subtle, có tiêu đề, mô tả, hành động, đóng.",
  "keywords": [
    "thông điệp trong nội dung",
    "cảnh báo trong trang",
    "báo lỗi cần xử lý",
    "thông tin lưu ý",
    "hướng dẫn",
    "inline message",
    "callout",
    "notice",
    "note"
  ],
  "figma": "Inline Message › Inline-Message",
  "import": "import { InlineMessage } from '@/components/molecules/InlineMessage';",
  "source": [
    "src/components/molecules/InlineMessage/InlineMessage.tsx"
  ],
  "docsPage": "/docs/inline-message",
  "rule": "content/components/inline-message.md",
  "examples": "src/examples/inline-message.tsx",
  "components": [
    {
      "name": "InlineMessage",
      "file": "InlineMessage.tsx",
      "props": [
        {
          "name": "tone",
          "type": "InlineMessageTheme",
          "values": "'neutral' | 'positive' | 'info' | 'warning' | 'negative' | 'custom'",
          "description": "Màu theo ý nghĩa thông điệp — cùng tên trục `tone` với AlertBanner, Toast, Modal",
          "default": "'info'"
        },
        {
          "name": "theme",
          "type": "InlineMessageTheme",
          "values": "'neutral' | 'positive' | 'info' | 'warning' | 'negative' | 'custom'",
          "deprecated": "Dùng `tone` — sẽ gỡ ở bản sau"
        },
        {
          "name": "title",
          "type": "ReactNode"
        },
        {
          "name": "children",
          "type": "ReactNode"
        },
        {
          "name": "icon",
          "type": "IconGlyph"
        },
        {
          "name": "actionLabel",
          "type": "string"
        },
        {
          "name": "onAction",
          "type": "() => void"
        },
        {
          "name": "dismissible",
          "type": "boolean",
          "default": "false"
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
          "default": "'inline-message'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "InlineMessageTheme",
      "kind": "type",
      "from": "@/components/molecules/InlineMessage/InlineMessage"
    },
    {
      "name": "InlineMessageProps",
      "kind": "type",
      "from": "@/components/molecules/InlineMessage/InlineMessage"
    }
  ],
  "variants": [
    {
      "id": "Themes",
      "title": "Biến thể · Tone",
      "description": "6 giá trị `tone`: `negative · warning · positive · info · neutral · custom`."
    },
    {
      "id": "Content",
      "title": "Biến thể · Nội dung",
      "description": "Chỉ tiêu đề · chỉ mô tả · đủ tiêu đề + mô tả + hành động."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "đặt ngay trên/dưới khối liên quan (form, bảng giá, giỏ hàng)."
      },
      {
        "guidance": true,
        "description": "`negative` cho lỗi chặn thao tác, `warning` cho rủi ro, `positive` xác nhận, `info` gợi ý."
      },
      {
        "guidance": false,
        "description": "dùng thay Toast cho phản hồi tạm thời; không đặt > 2 message liền nhau."
      }
    ],
    "anatomy": "`Icon-Wrapper` (20) → `Content` (Title + Caption, gap 2) → `Action` (Button Small Tertiary, ẩn mặc định) → `Close`.\nContainer: auto-layout ngang, padding 16, gap 12.",
    "animation": [
      "Vào: `animate-slide-up`; icon `animate-pop`.",
      "Đóng: thu chiều cao + mờ 450ms `ease-smooth`, nút đóng xoay 90° khi hover."
    ],
    "a11y": "`negative` → `role=\"alert\"`, còn lại `role=\"status\"`."
  },
  "tokens": "| Phần | Token Figma | CSS / class |\n|---|---|---|\n| Nền | `Color/Background/{Negative,Warning,Positive,Info,Neutral}/Subtle/Default` | `bg-bg-info-subtle` … |\n| Nền Custom | `Color/Background/Accent/Subtle/Default` | `bg-bg-accent-subtle` |\n| Icon | `Color/Content/{Theme}/Light` | `text-content-info-light` |\n| Tiêu đề | `Color/Content/{Theme}/Strongest` + `Body/Base/Bold` | `text-content-info-strongest font-semibold` |\n| Nội dung | `Color/Content/Neutral/Strongest` + `Body/Base/Regular` | `text-body-base` |\n| Bo góc | `Corner-Radius/Large` (16) | `rounded-lg` |"
};
