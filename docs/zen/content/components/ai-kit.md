---
name: AI Kit
group: Components
level: Organism
order: 74
figma: Không có trong file FREE — dựng theo token
status: DỰNG
description: Bộ khối cho tính năng AI minh bạch — AIInsightCard (gợi ý + lý do + quyền quyết định của người dùng) và AIThinkingSteps (AI đang làm gì, từng bước).
keywords: gợi ý ai, ai đề xuất, lý do gợi ý, áp dụng hoặc bỏ qua, ai đang xử lý, đang phân tích, các bước ai, trí tuệ nhân tạo, insight, explainable ai, human in the loop, thinking steps
---
## Import
```tsx
import { AIInsightCard, AIThinkingSteps } from '@/components/organisms/AIKit/AIKit';
```

## Props API · AIInsightCard
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `title` | `ReactNode` | — | Gợi ý, 1 câu hành động |
| `reasoning` | `ReactNode` | — | **Bắt buộc** — khối "Vì sao AI gợi ý điều này?" |
| `description` | `ReactNode` | — | Bối cảnh ngắn |
| `badgeLabel` | `string` | `'AI gợi ý'` | |
| `impactTag` · `impactTone` | `string` · `'positive'\|'accent'\|'warning'\|'negative'` | — · `'positive'` | "Tiết kiệm 120.000đ" |
| `primaryAction` | `{ label; onClick; loading? }` | — | Chấp nhận gợi ý |
| `secondaryAction` | `{ label; onClick }` | — | Người dùng tự quyết: "Để tôi chỉnh" |
| `onDismiss` | `() => void` | — | Hiện nút × |
| `dataId` | `string` | `'ai-insight'` | `-badge` `-impact` `-title` `-reasoning` `-primary` `-secondary` |

## Props API · AIThinkingSteps
| Prop | Kiểu | Mặc định | Ghi chú |
|---|---|---|---|
| `steps` | `{ id; label; detail? }[]` | — | 3–5 bước |
| `activeStepIndex` | `number` | — | Điều khiển từ ngoài (bằng `steps.length` = xong hết) |
| `autoPlay` · `intervalMs` | `boolean` · `number` | — · `450` | Tự chạy |
| `onComplete` | `() => void` | — | Gọi 1 lần khi xong (autoPlay) |

## Token naming
| Phần | Class |
|---|---|
| Khung thẻ | `bg-bg-surface border border-border-accent-subtle rounded-lg shadow-bottom-1` |
| Huy hiệu AI | `bg-bg-accent-subtle text-content-accent-base` |
| Khối lý do | `bg-bg-neutral-pale rounded-sm text-body-small` |
| Bước xong / đang chạy / chờ | `text-content-positive-base` · `text-content-accent-base` · `bg-bg-neutral-subtle` |

## Animation
- Thẻ vào `animate-slide-up` (smooth) · icon AI `animate-float`.
- Bước đang chạy spinner `animate-spin` · xong check `animate-pop` · chi tiết bước `animate-fade-in`.
- Chạy lại `AIThinkingSteps`: đổi `key`.

## Do / Don't
- **Do:** luôn có `reasoning` dựa trên dữ liệu người dùng thấy được ("3 lần tuần trước bạn…").
- **Do:** luôn có lối ra cho người dùng (`secondaryAction` / `onDismiss`) — AI hỗ trợ, người quyết định.
- **Don't:** nói quá chắc ("chắc chắn", "100%") — dùng mức tin cậy hoặc "có thể".
- **Don't:** dùng thẻ này cho thông báo hệ thống thường → `InlineMessage`.

## @Demo UI Demo
Gợi ý tiết kiệm điện kèm lý do; bấm "Áp dụng" để thấy trạng thái tải → xong.

## @Steps Biến thể · Thinking steps
AI phân tích ảnh theo từng bước — bấm "Chạy lại".
