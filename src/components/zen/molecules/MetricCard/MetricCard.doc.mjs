// FILE SINH TỰ ĐỘNG bởi scripts/gen-agent-docs.mjs — KHÔNG SỬA TAY (sửa .tsx hoặc content/components/*.md rồi chạy lại)

/** @type {import('../../agent-doc').ComponentDoc} */
export const docs = {
  "name": "MetricCard",
  "level": "Molecule",
  "slug": "metric-card",
  "status": "DỰNG",
  "description": "Thẻ chỉ số cho app và dashboard — số lớn, đơn vị, delta tăng/giảm có ý nghĩa tốt/xấu, đường xu hướng hoặc vòng tiến độ.",
  "keywords": [
    "thẻ chỉ số",
    "số liệu",
    "kpi",
    "thống kê",
    "tăng giảm so với kỳ trước",
    "xu hướng",
    "vòng tiến độ",
    "dashboard",
    "metric card",
    "stat card",
    "sparkline"
  ],
  "figma": "Không có trong file FREE — dựng theo token",
  "import": "import { MetricCard } from '@/components/molecules/MetricCard';",
  "source": [
    "src/components/molecules/MetricCard/MetricCard.tsx"
  ],
  "docsPage": "/docs/metric-card",
  "rule": "content/components/metric-card.md",
  "examples": "src/examples/metric-card.tsx",
  "components": [
    {
      "name": "MetricCard",
      "file": "MetricCard.tsx",
      "props": [
        {
          "name": "label",
          "type": "string",
          "required": true
        },
        {
          "name": "value",
          "type": "string | number",
          "required": true
        },
        {
          "name": "unit",
          "type": "string"
        },
        {
          "name": "delta",
          "type": "{ value: string; trend: 'up' | 'down' | 'flat'; positiveIsGood?: boolean }",
          "description": "`positiveIsGood` mặc định true — đặt false cho chỉ số \"càng thấp càng tốt\" (rác thải, rủi ro)"
        },
        {
          "name": "sparkline",
          "type": "number[]",
          "description": "5–12 điểm — vẽ xu hướng"
        },
        {
          "name": "chart",
          "type": "'line' | 'bar'",
          "description": "Kiểu xu hướng: `line` = đường + vùng nhạt bên dưới · `bar` = cột (cột cuối đậm = kỳ hiện tại)",
          "default": "'line'"
        },
        {
          "name": "progress",
          "type": "number",
          "description": "0..100 — vòng tiến độ (ưu tiên thấp hơn sparkline nếu truyền cả 2)"
        },
        {
          "name": "icon",
          "type": "IconGlyph"
        },
        {
          "name": "tone",
          "type": "MetricTone",
          "values": "'accent' | 'neutral' | 'positive' | 'warning' | 'negative'",
          "default": "'neutral'"
        },
        {
          "name": "caption",
          "type": "string",
          "description": "Ghi chú nhỏ dưới số (nguồn, kỳ so sánh)"
        },
        {
          "name": "selected",
          "type": "boolean"
        },
        {
          "name": "onClick",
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
          "default": "'metric-card'"
        }
      ]
    }
  ],
  "exports": [
    {
      "name": "MetricTone",
      "kind": "type",
      "from": "@/components/molecules/MetricCard/MetricCard"
    },
    {
      "name": "MetricCardProps",
      "kind": "type",
      "from": "@/components/molecules/MetricCard/MetricCard"
    }
  ],
  "variants": [
    {
      "id": "Visuals",
      "title": "Biến thể · Line / Bar / Ring",
      "description": "3 kiểu hiển thị phụ và delta tốt / xấu / phẳng."
    }
  ],
  "usage": {
    "bestPractices": [
      {
        "guidance": true,
        "description": "số theo kỳ (tháng, tuần) → `chart=\"bar\"`; xu hướng liên tục → `line`."
      },
      {
        "guidance": true,
        "description": "màu delta theo **ý nghĩa** (giảm rác thải = tốt = xanh), không theo chiều mũi tên."
      },
      {
        "guidance": true,
        "description": "slide/pitch có số liệu → ghi nguồn ở `caption`; số demo ghi **DỰNG**."
      },
      {
        "guidance": false,
        "description": "quá 4 thẻ một hàng trên desktop, quá 2 trên mobile 390."
      }
    ],
    "animation": [
      "Số đổi → `animate-pop` (key = value).",
      "Line lộ dần trái → phải bằng `zen-reveal-x` 600ms (clip-path); vùng dưới đường nhạt 10% `animate-fade-in`.",
      "Bar mọc từ đáy `zen-grow-y` (smooth) lệch nhịp 40ms/cột; cột trước 30%, cột cuối 100%.",
      "Vòng tiến độ chạy `--motion-slower` `ease-smooth`.",
      "Bấm được: Card nâng `-4px` + shadow Level-2, nhấn co."
    ]
  },
  "tokens": "| Phần | Class |\n|---|---|\n| Khung | `Card theme=\"border\" spacing=\"sm\"` |\n| Số | `text-heading-3 font-bold tabular-nums` |\n| Delta tốt / xấu / phẳng | `bg-bg-positive-subtle` · `bg-bg-negative-subtle` · `bg-bg-neutral-subtle` |\n| Đường / vòng | `text-content-{tone}-light` (stroke = currentColor) |",
  "extra": {
    "Props API": "| Prop | Kiểu | Mặc định | Ghi chú |\n|---|---|---|---|\n| `label` | `string` | — | Tên chỉ số, 1 dòng |\n| `value` · `unit` | `string \\| number` · `string` | — | Viết số theo chuẩn VN: `1.250`, `2,6tr` |\n| `delta` | `{ value; trend: 'up'\\|'down'\\|'flat'; positiveIsGood? }` | — | `positiveIsGood=false` cho chỉ số càng thấp càng tốt |\n| `sparkline` | `number[]` | — | 5–12 điểm |\n| `chart` | `'line' \\| 'bar'` | `'line'` | `line` = đường + vùng nhạt · `bar` = cột, cột cuối đậm (kỳ hiện tại) |\n| `progress` | `number` 0–100 | — | Vòng tiến độ (khi không có sparkline) |\n| `icon` | `IconGlyph` | — | Trong chip tròn theo `tone` |\n| `tone` | `'neutral' \\| 'accent' \\| 'positive' \\| 'warning' \\| 'negative'` | `'neutral'` | Màu icon + đường |\n| `caption` | `string` | — | Nguồn / kỳ so sánh |\n| `selected` · `onClick` | | | Có `onClick` → thẻ bấm được (lọc dashboard) |\n| `dataId` | `string` | `'metric-card'` | `-label` `-value` `-delta` |"
  }
};
