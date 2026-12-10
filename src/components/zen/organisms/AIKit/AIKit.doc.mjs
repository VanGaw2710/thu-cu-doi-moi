// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "AIKit",
  "level": "Organism",
  "slug": "ai-kit",
  "status": "DỰNG",
  "description": "Bộ khối cho tính năng AI minh bạch — AIInsightCard (gợi ý + lý do + quyền quyết định của người dùng) và AIThinkingSteps (AI đang làm gì, từng bước).",
  "keywords": [
    "gợi ý ai",
    "ai đề xuất",
    "lý do gợi ý",
    "áp dụng hoặc bỏ qua",
    "ai đang xử lý",
    "đang phân tích",
    "các bước ai",
    "trí tuệ nhân tạo",
    "insight",
    "explainable ai",
    "human in the loop",
    "thinking steps"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { AIThinkingSteps, AIInsightCard } from '@/components/organisms/AIKit';",
  "source": [
    "src/components/organisms/AIKit/AIKit.tsx"
  ],
  "docsPage": "/docs/ai-kit",
  "rule": "content/components/ai-kit.md",
  "examples": "src/examples/ai-kit.tsx",
  "components": [
    {
      "name": "AIThinkingSteps",
      "file": "AIKit.tsx",
      "props": [
        {
          "name": "steps",
          "type": "AIThinkingStep[]",
          "required": true
        },
        {
          "name": "activeStepIndex",
          "type": "number",
          "description": "Điều khiển từ ngoài. Bỏ trống + `autoPlay` → tự chạy"
        },
        {
          "name": "autoPlay",
          "type": "boolean"
        },
        {
          "name": "intervalMs",
          "type": "number",
          "description": "ms mỗi bước khi autoPlay",
          "default": "450"
        },
        {
          "name": "onComplete",
          "type": "() => void",
          "description": "Gọi 1 lần khi bước cuối xong (autoPlay)"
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
          "default": "'ai-steps'"
        }
      ]
    },
    {
      "name": "AIInsightCard",
      "file": "AIKit.tsx",
      "props": [
        {
          "name": "badgeLabel",
          "type": "string",
          "description": "Mặc định \"AI gợi ý\"",
          "default": "'AI gợi ý'"
        },
        {
          "name": "impactTag",
          "type": "string",
          "description": "VD \"Tiết kiệm 120.000đ\" · \"Giảm 40% rủi ro\""
        },
        {
          "name": "impactTone",
          "type": "AIImpactTone",
          "values": "'accent' | 'positive' | 'warning' | 'negative'",
          "default": "'positive'"
        },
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
          "name": "reasoning",
          "type": "ReactNode",
          "required": true,
          "description": "BẮT BUỘC — \"Vì sao AI gợi ý điều này?\""
        },
        {
          "name": "primaryAction",
          "type": "{ label: string; onClick: () => void; loading?: boolean }"
        },
        {
          "name": "secondaryAction",
          "type": "{ label: string; onClick: () => void }",
          "description": "Hành động để người dùng tự quyết (Human-in-the-loop): \"Để tôi chỉnh\", \"Không phải lúc này\""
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
          "default": "'ai-insight'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "AIThinkingStep",
      "kind": "type",
      "from": "@/components/organisms/AIKit/AIKit"
    },
    {
      "name": "AIThinkingStepsProps",
      "kind": "type",
      "from": "@/components/organisms/AIKit/AIKit"
    },
    {
      "name": "AIImpactTone",
      "kind": "type",
      "from": "@/components/organisms/AIKit/AIKit"
    },
    {
      "name": "AIInsightCardProps",
      "kind": "type",
      "from": "@/components/organisms/AIKit/AIKit"
    }
  ],
  "variants": [
    {
      "id": "Steps",
      "title": "Biến thể · Thinking steps",
      "description": "AI phân tích ảnh theo từng bước — bấm \"Chạy lại\"."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "luôn có `reasoning` dựa trên dữ liệu người dùng thấy được (\"3 lần tuần trước bạn…\")."
      },
      {
        "guidance": true,
        "description": "luôn có lối ra cho người dùng (`secondaryAction` / `onDismiss`) — AI hỗ trợ, người quyết định."
      },
      {
        "guidance": false,
        "description": "nói quá chắc (\"chắc chắn\", \"100%\") — dùng mức tin cậy hoặc \"có thể\"."
      },
      {
        "guidance": false,
        "description": "dùng thẻ này cho thông báo hệ thống thường → `InlineMessage`."
      }
    ],
    "animation": [
      "Thẻ vào `animate-slide-up` (smooth) · icon AI `animate-float`.",
      "Bước đang chạy spinner `animate-spin` · xong check `animate-pop` · chi tiết bước `animate-fade-in`.",
      "Chạy lại `AIThinkingSteps`: đổi `key`."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Khung thẻ | `bg-bg-surface border border-border-accent-subtle rounded-lg shadow-bottom-1` |\n| Huy hiệu AI | `bg-bg-accent-subtle text-content-accent-base` |\n| Khối lý do | `bg-bg-neutral-pale rounded-sm text-body-small` |\n| Bước xong / đang chạy / chờ | `text-content-positive-base` · `text-content-accent-base` · `bg-bg-neutral-subtle` |",
  "extra": {
    "Props API · AIInsightCard": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `title` | `ReactNode` | — | Gợi ý, 1 câu hành động |\n| `reasoning` | `ReactNode` | — | **Bắt buộc** — khối \"Vì sao AI gợi ý điều này?\" |\n| `description` | `ReactNode` | — | Bối cảnh ngắn |\n| `badgeLabel` | `string` | `'AI gợi ý'` | |\n| `impactTag` · `impactTone` | `string` · `'positive'\\|'accent'\\|'warning'\\|'negative'` | — · `'positive'` | \"Tiết kiệm 120.000đ\" |\n| `primaryAction` | `{ label; onClick; loading? }` | — | Chấp nhận gợi ý |\n| `secondaryAction` | `{ label; onClick }` | — | Người dùng tự quyết: \"Để tôi chỉnh\" |\n| `onDismiss` | `() => void` | — | Hiện nút × |\n| `dataId` | `string` | `'ai-insight'` | `-badge` `-impact` `-title` `-reasoning` `-primary` `-secondary` |",
    "Props API · AIThinkingSteps": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `steps` | `{ id; label; detail? }[]` | — | 3–5 bước |\n| `activeStepIndex` | `number` | — | Điều khiển từ ngoài (bằng `steps.length` = xong hết) |\n| `autoPlay` · `intervalMs` | `boolean` · `number` | — · `450` | Tự chạy |\n| `onComplete` | `() => void` | — | Gọi 1 lần khi xong (autoPlay) |"
  }
};
