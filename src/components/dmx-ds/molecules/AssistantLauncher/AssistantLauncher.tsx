import { IconXLargeLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface AssistantLauncherProps {
  /** Câu trên bong bóng nhắc (`NUDGE_TEXT[…]`) — null = không nhắc */
  nudge?: string | null;
  /** Trợ lý đang trả lời — đổi nhãn đọc màn hình của nút */
  busy?: boolean;
  /** `fixed` = nổi góc phải dưới màn hình (mặc định) · `contained` = nằm trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  /** Chừa chỗ thanh điều hướng mobile — đẩy nút + bong bóng lên trên navbar */
  aboveNavbar?: boolean;
  /** Bấm nút nổi hoặc chữ trong bong bóng → mở khung chat */
  onOpen?: () => void;
  /** Nút X trên bong bóng */
  onDismissNudge?: () => void;
}

/**
 * Nút nổi Trợ lý ĐMX — mascot 48px góc phải dưới + bong bóng gợi ý (bấm chữ mở chat, X để tắt).
 * QC 2026-11-10: bong bóng nằm CÙNG HÀNG với nút, bên trái, canh đáy (trước: nổi phía trên nút) — cách nút 8px; rộng tối đa 300 desktop ·
 * mobile 270 và chừa 16px lề trái màn hình (QC 2026-11-11). Nút đóng gợi ý = X nét thường 18, không vòng tròn (QC 2026-11-10).
 * Tách từ `CoreAssistant` (2026-10-28), viết lại từ `ai-launcher` · `nudge-bubble` trong `dmx/DMXAssistant.dc.html`.
 */
export function AssistantLauncher({ nudge, busy = false, position = 'fixed', aboveNavbar = false, onOpen, onDismissNudge }: AssistantLauncherProps) {
  const fixed = position === 'fixed' ? 'fixed' : 'absolute';
  return (
    <>
      {nudge && (
        <div
          data-id="nudge-bubble"
          className={`${fixed} right-18 md:right-20 ${aboveNavbar ? 'bottom-28' : 'bottom-6'} z-41 flex w-max max-w-[min(270px,calc(100%_-_88px))] animate-v2-fade items-start gap-xs rounded-2xl bg-bg-surface py-md pr-sm pl-3.5 shadow-overlay transition-[bottom] duration-200 md:max-w-75`}
        >
          <button type="button" data-id="nudge-bubble-go" onClick={onOpen} className="cursor-pointer text-left text-sm text-pretty">
            {nudge}
          </button>
          <button
            type="button"
            data-id="nudge-bubble-close"
            onClick={onDismissNudge}
            aria-label="Đóng gợi ý"
            className="flex size-7 flex-none cursor-pointer items-center justify-center rounded-full text-text-secondary hover:bg-bg-subtle"
          >
            <IconXLargeLine className="size-4.5" />
          </button>
        </div>
      )}
      <button
        type="button"
        data-id="ai-launcher"
        onClick={onOpen}
        aria-label={busy ? 'Trợ lý ĐMX đang trả lời' : 'Mở Trợ lý ĐMX'}
        title="Trợ lý ĐMX"
        className={`${fixed} right-lg md:right-xl ${aboveNavbar ? 'bottom-28' : 'bottom-6'} z-40 size-12 cursor-pointer rounded-full shadow-overlay transition-[bottom] duration-200`}
      >
        <img src="/brands/avt-mascot.svg" alt="Trợ lý ĐMX" className="size-12" />
      </button>
    </>
  );
}
