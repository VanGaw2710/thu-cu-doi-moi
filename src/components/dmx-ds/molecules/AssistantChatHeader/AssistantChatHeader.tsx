import { AiAvatar } from '@/components/dmx-ds/atoms/AiAvatar/AiAvatar';
import { IconClockRewindLine, IconMaximize01Line, IconXLargeLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface AssistantChatHeaderProps {
  /** Nút đồng hồ — mở lịch sử trò chuyện */
  onHistory?: () => void;
  /** "Mở rộng" sang AI Mode toàn màn hình */
  onExpand?: () => void;
  onClose?: () => void;
}

/**
 * Thanh đầu khung chat Trợ lý ĐMX: mascot nhìn phải + tên · lịch sử · "Mở rộng" (pill xám) · đóng (X nét thường 22, chữ đậm — QC 2026-11-10 bỏ X trong vòng tròn).
 * Tách từ `CoreAssistant` (2026-10-28), viết lại từ đầu `ai-chat` trong `dmx/DMXAssistant.dc.html`.
 */
export function AssistantChatHeader({ onHistory, onExpand, onClose }: AssistantChatHeaderProps) {
  return (
    <div data-id="ai-chat-header" className="relative z-2 flex items-center gap-xs bg-bg-surface p-sm shadow-card">
      <div className="flex items-center gap-sm pl-xs text-base font-semibold">
        <AiAvatar facing="right" className="size-10" />
        Trợ lý ĐMX
      </div>
      <button
        type="button"
        data-id="ai-chat-history"
        onClick={onHistory}
        aria-label="Lịch sử trò chuyện"
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-cf-ink-2 hover:bg-bg-subtle"
      >
        <IconClockRewindLine className="size-5" />
      </button>
      <div className="flex-1" />
      <button
        type="button"
        data-id="ai-chat-expand"
        onClick={onExpand}
        aria-label="Mở rộng sang AI Mode"
        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-bg-subtle px-md text-sm font-medium"
      >
        <IconMaximize01Line className="size-4" />
        Mở rộng
      </button>
      <button
        type="button"
        data-id="ai-chat-close"
        onClick={onClose}
        aria-label="Đóng"
        className="flex size-11 cursor-pointer items-center justify-center rounded-full text-text-primary hover:bg-bg-subtle"
      >
        <IconXLargeLine className="size-5.5" />
      </button>
    </div>
  );
}
