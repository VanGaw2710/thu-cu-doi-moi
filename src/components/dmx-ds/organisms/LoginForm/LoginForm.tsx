'use client';

import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconCheckLine, IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { FormField, formatPhone } from '@/components/dmx-ds/molecules/FormField/FormField';
import { OtpInput } from '@/components/dmx-ds/molecules/OtpInput/OtpInput';
import { OtpResend } from '@/components/dmx-ds/molecules/OtpResend/OtpResend';
import { OTP_LENGTH, REMEMBER_DAYS } from '@/data/dmx-ds/coreflow/auth';

export type LoginStep = 'phone' | 'otp';

interface LoginFormProps {
  step: LoginStep;
  /** Tên site trong câu chữ — "Điện Máy Xanh" | "Thế Giới Di Động" (lớp thương hiệu, không tách component) */
  brandName: string;
  /** Lời mời gắn lợi ích theo điểm vào (đề xuất 5) — bỏ trống = không hiện */
  why?: string;
  busy?: boolean;
  // ── Bước 1
  phone: string;
  onPhoneChange: (v: string) => void;
  phoneError?: string;
  onSubmitPhone: () => void;
  // ── Bước 2
  otp: string;
  onOtpChange: (v: string) => void;
  otpError?: string;
  /** Khoá ô mã (sai quá số lần) — chỉ còn gửi lại */
  otpLocked?: boolean;
  onSubmitOtp: (v: string) => void;
  seconds: number;
  onResend: () => void;
  onChangePhone: () => void;
  /** Mã cũ còn hạn ở phiên khác → mở thẳng bước nhập mã kèm giờ đã gửi (đề xuất 8, thay BR-LGN-18 chặn ở bước 1) */
  sentAt?: string;
  remember: boolean;
  onRememberChange: (v: boolean) => void;
  dataId?: string;
}

const H1 = 'text-center text-xl font-semibold text-heading';
const SUB = 'text-center text-sm text-text-secondary-strong';

/**
 * Form đăng nhập TGDĐ + ĐMX (2026-11-30, BRD Đăng nhập v0.1 to-be — PO chốt Q1: mã 6 số, 60 giây).
 * 2 bước trong 1 thẻ: SĐT → mã xác thực → trang gọi tự điều hướng (callback). PO 30/11: TGDĐ / ĐMX KHÔNG có bước tạo tài khoản. Component điều khiển từ ngoài (state ở trang),
 * thẻ trắng bo 12; vỏ trang (mascot, nền header) do trang tự dựng. Dùng chung cho trang `#/dang-nhap` và popup đăng nhập.
 */
export function LoginForm(p: LoginFormProps) {
  const id = p.dataId ?? 'login';
  const ph = formatPhone(p.phone);
  return (
    <section data-id={id} className="flex w-full flex-col gap-lg rounded-lg bg-bg-surface p-md md:px-xl md:py-lg">
      {p.step === 'phone' && (
        <div data-id={`${id}-phone`} className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h1 className={H1}>Đăng nhập</h1>
            {p.why && <p data-id={`${id}-why`} className={SUB}>{p.why}</p>}
          </div>
          <FormField
            kind="phone"
            dataId={`${id}-phone-field`}
            value={p.phone}
            onChange={p.onPhoneChange}
            onSubmit={p.onSubmitPhone}
            error={p.phoneError}
            hint={`Mã xác thực ${OTP_LENGTH} số sẽ gửi qua SMS tới số này.`}
            autoFocus
          />
          <Button dataId={`${id}-phone-submit`} size="lg" shape="scaled" className="w-full" onClick={p.onSubmitPhone} disabled={p.busy}>
            {p.busy ? 'Đang gửi mã…' : 'Tiếp tục'}
          </Button>
          <p data-id={`${id}-consent`} className="text-center text-xs text-text-secondary">
            Bằng việc tiếp tục, bạn đồng ý với{' '}
            <a href="#chinh-sach" className="text-link hover:underline">
              Chính sách xử lý dữ liệu cá nhân
            </a>{' '}
            của {p.brandName}.
          </p>
        </div>
      )}

      {p.step === 'otp' && (
        <div data-id={`${id}-otp`} className="flex flex-col gap-md">
          <div className="flex flex-col gap-xs">
            <h1 className={H1}>Nhập mã xác thực</h1>
            <p className={SUB}>
              Mã {OTP_LENGTH} số đã gửi qua <strong className="font-semibold text-text-primary">SMS</strong> tới số{' '}
              <strong className="font-semibold text-text-primary">{ph}</strong>
              <button type="button" data-id={`${id}-otp-change`} onClick={p.onChangePhone} className="ml-xs cursor-pointer font-semibold text-link hover:underline">
                Đổi số
              </button>
            </p>
          </div>
          {p.sentAt && (
            <p data-id={`${id}-otp-alive`} className="flex items-start gap-sm rounded-md bg-brand-subtle p-sm text-sm text-text-primary">
              <IconInfoCircleLine className="mt-[2px] size-4 shrink-0 text-link" />
              <span>
                Mã gửi lúc <strong className="font-semibold">{p.sentAt}</strong> vẫn còn hiệu lực. Nhập mã trong tin nhắn SMS đã nhận, không cần chờ mã mới.
              </span>
            </p>
          )}
          <OtpInput dataId={`${id}-otp-input`} value={p.otp} onChange={p.onOtpChange} onComplete={p.onSubmitOtp} error={p.otpError} disabled={p.otpLocked || p.busy} autoFocus />
          <label data-id={`${id}-otp-remember`} className="flex min-h-11 cursor-pointer items-center gap-sm self-center text-sm text-text-primary">
            <span
              className={`flex size-5 items-center justify-center rounded-sm border ${p.remember ? 'border-action bg-action text-text-inverse' : 'border-control-border bg-bg-surface'}`}
              aria-hidden
            >
              {p.remember && <IconCheckLine className="size-4" />}
            </span>
            <input type="checkbox" className="sr-only" checked={p.remember} onChange={(e) => p.onRememberChange(e.target.checked)} />
            Nhớ thiết bị này {REMEMBER_DAYS} ngày
          </label>
          <Button
            dataId={`${id}-otp-submit`}
            size="lg"
            shape="scaled"
            className="w-full"
            onClick={() => p.onSubmitOtp(p.otp)}
            disabled={p.otp.length < OTP_LENGTH || p.otpLocked || p.busy}
          >
            {p.busy ? 'Đang xác nhận…' : 'Xác nhận'}
          </Button>
          <OtpResend dataId={`${id}-otp-resend`} seconds={p.otpLocked ? 0 : p.seconds} onResend={p.onResend} />
        </div>
      )}

    </section>
  );
}
