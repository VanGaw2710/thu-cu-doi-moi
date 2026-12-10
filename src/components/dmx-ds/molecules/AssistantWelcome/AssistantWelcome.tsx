import { AiAvatar } from '@/components/dmx-ds/atoms/AiAvatar/AiAvatar';

interface AssistantWelcomeProps {
  /** Câu gợi ý bấm là gửi (`WELCOME_CHIPS`) */
  chips: readonly string[];
  onPick?: (chip: string) => void;
}

/**
 * Màn chào khi khung chat Trợ lý ĐMX chưa có tin nhắn: mascot 48 nhìn phải · lời chào · chip gợi ý · ghi chú lưu trò chuyện.
 * Tách từ `CoreAssistant` (2026-10-28), viết lại từ `ai-welcome` trong `dmx/DMXAssistant.dc.html`.
 */
export function AssistantWelcome({ chips, onPick }: AssistantWelcomeProps) {
  return (
    <div data-id="ai-welcome" className="flex flex-col gap-lg pt-xl">
      <AiAvatar facing="right" className="size-12" />
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl font-semibold tracking-tight text-pretty">Chào mình, em là Trợ lý ĐMX</h1>
        <p className="text-base text-pretty text-cf-ink-2">Em tư vấn, so sánh và đặt hàng giúp mình ngay trong trò chuyện.</p>
      </div>
      <div className="flex flex-wrap gap-sm">
        {chips.map((c) => (
          <button
            key={c}
            type="button"
            data-id="ai-welcome-chip"
            onClick={() => onPick?.(c)}
            className="min-h-10 cursor-pointer rounded-full bg-bg-surface px-lg py-sm text-sm ring-1 ring-border-light ring-inset hover:ring-action"
          >
            {c}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-bg-surface px-3.5 py-md text-sm text-pretty text-cf-ink-2">
        Điện Máy Xanh lưu nội dung trò chuyện để tư vấn tốt hơn; mình xoá được bất cứ lúc nào.
      </div>
    </div>
  );
}
