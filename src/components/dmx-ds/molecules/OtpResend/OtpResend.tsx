import { IconClockLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface OtpResendProps {
  /** Giây còn lại trước khi được gửi lại — 0 = hiện nút gửi lại. Web thật 60 giây (BR-LGN-13) */
  seconds: number;
  onResend: () => void;
  /** Kênh nhận mã — BR-LGN-11: SĐT test nhận SMS (kênh app Quà Tặng VIP chờ PO Q2) */
  channel?: string;
  dataId: string;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/**
 * Dòng gửi lại mã (2026-11-30, BRD Đăng nhập v0.1). Đang đếm: "Gửi lại mã sau 0:45" xám + icon đồng hồ.
 * Hết đếm: "Không nhận được mã?" + nút chữ "Gửi lại mã qua SMS" (nói rõ kênh — đề xuất 3).
 */
export function OtpResend({ seconds, onResend, channel = 'SMS', dataId }: OtpResendProps) {
  if (seconds > 0)
    return (
      <p data-id={dataId} aria-live="polite" className="flex items-center justify-center gap-xs text-sm text-text-secondary">
        <IconClockLine className="size-4 shrink-0" />
        Gửi lại mã sau <span className="font-semibold tabular-nums text-text-primary">{mmss(seconds)}</span>
      </p>
    );
  return (
    <p data-id={dataId} className="flex flex-wrap items-center justify-center gap-x-xs text-sm text-text-secondary">
      Không nhận được mã?
      <button type="button" data-id={`${dataId}-btn`} onClick={onResend} className="min-h-11 cursor-pointer font-semibold text-link hover:underline">
        Gửi lại mã qua {channel}
      </button>
    </p>
  );
}
