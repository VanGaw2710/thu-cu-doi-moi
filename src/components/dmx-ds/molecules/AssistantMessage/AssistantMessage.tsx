import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import type { AssistantReply } from '@/data/dmx-ds/coreflow/assistant';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

interface AssistantMessageProps {
  /** `user` = bong bóng xanh bên phải · `ai` = chữ · "Em hiểu mình cần" · thẻ SP · chip hỏi tiếp */
  role: 'user' | 'ai';
  /** Chữ của khách (chỉ `user`) */
  text?: string;
  /** Trợ lý đang trả lời — 3 chấm nhấp nháy (chỉ `ai`) */
  pending?: boolean;
  /** Câu trả lời từ `reply()` (chỉ `ai`) */
  reply?: AssistantReply;
  /** Bấm chip hỏi tiếp → gửi như tin của khách */
  onChip?: (chip: string) => void;
  onOpenProduct?: (p: CoreProduct) => void;
}

/**
 * 1 tin nhắn trong khung chat Trợ lý ĐMX. Card SP sinh ngay trong luồng chat (`ProductCard variant="mini"`) — KHÔNG mở drawer / sheet (CLAUDE.md §12).
 * Tách từ `CoreAssistant` (2026-10-28), viết lại từ `ai-msg-*` trong `dmx/DMXAssistant.dc.html`.
 */
export function AssistantMessage({ role, text, pending = false, reply: r, onChip, onOpenProduct }: AssistantMessageProps) {
  if (role === 'user')
    return (
      <div data-id="ai-msg-user" className="max-w-[82%] animate-v2-fade self-end rounded-cf-bubble rounded-br-sm bg-action px-3.5 py-2.5 text-base text-text-inverse">
        {text}
      </div>
    );

  return (
    <div data-id="ai-msg-ai" className="flex min-w-0 animate-v2-fade flex-col gap-2.5">
      {pending ? (
        <div role="status" aria-label="Trợ lý đang trả lời" className="flex min-h-6 items-center gap-0.75">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-1.5 animate-pulse rounded-full bg-action" style={{ animationDelay: `${i * 200}ms` }} />
          ))}
        </div>
      ) : (
        r && (
          <>
            <div className="text-base text-pretty whitespace-pre-line">{r.text}</div>
            {r.labels.length > 0 && (
              <div data-id="ai-msg-filter" className="flex flex-wrap items-center gap-1.5 text-sm text-cf-ink-2">
                <span>Em hiểu mình cần:</span>
                {r.labels.map((l) => (
                  <span key={l} className="rounded-full bg-brand-subtle px-2.5 py-0.5 font-medium text-link">
                    {l}
                  </span>
                ))}
              </div>
            )}
            {r.products.length > 0 && (
              <div data-id="ai-msg-products" className="rounded-2xl bg-bg-surface px-md ring-1 ring-border-light ring-inset">
                {r.products.map((p) => (
                  <ProductCard key={p.id} product={p} variant="mini" onOpen={() => onOpenProduct?.(p)} />
                ))}
              </div>
            )}
            {r.chips.length > 0 && (
              <div className="flex flex-wrap gap-sm">
                {r.chips.map((c) => (
                  <button
                    key={c}
                    type="button"
                    data-id="ai-msg-chip"
                    onClick={() => onChip?.(c)}
                    className="min-h-10 cursor-pointer rounded-full bg-bg-surface px-lg text-sm ring-1 ring-border-light ring-inset hover:ring-action"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
          </>
        )
      )}
    </div>
  );
}
