'use client';

import { useRef, useState } from 'react';
import { IconAlertCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  /** Gọi khi đủ `length` số (gõ tay hoặc tự điền từ SMS) — to-be: tự xác nhận, khỏi bấm nút */
  onComplete?: (value: string) => void;
  /** Số ô — BRD Đăng nhập v0.1 (PO chốt Q1 30/11): 6 */
  length?: number;
  error?: string;
  disabled?: boolean;
  autoFocus?: boolean;
  dataId: string;
}

/**
 * Ô nhập mã xác thực (2026-11-30, BRD Đăng nhập v0.1 to-be). 1 input thật phủ trong suốt lên N ô hiển thị — giữ được tự điền mã SMS
 * (`autocomplete="one-time-code"`), dán cả mã, xoá lùi tự nhiên. Ô 44×52, cách 8. Ô đang gõ viền xanh 2px · lỗi viền đỏ.
 */
export function OtpInput({ value, onChange, onComplete, length = 6, error, disabled, autoFocus, dataId }: OtpInputProps) {
  const ref = useRef<HTMLInputElement>(null);
  const [focus, setFocus] = useState(false);
  const digits = value.replace(/\D/g, '').slice(0, length);
  const cur = Math.min(digits.length, length - 1);
  return (
    <div data-id={dataId} className="flex w-full flex-col items-center gap-sm">
      <div className="relative flex gap-sm" onClick={() => ref.current?.focus()}>
        {Array.from({ length }, (_, i) => {
          const on = focus && !disabled && i === cur;
          return (
            <span
              key={i}
              data-id={`${dataId}-cell-${i + 1}`}
              aria-hidden
              className={`flex h-[52px] w-11 items-center justify-center rounded-md bg-bg-surface text-xl font-semibold text-text-primary ${
                error ? 'border border-error-border' : on ? 'border-2 border-action' : digits[i] ? 'border border-text-secondary' : 'border border-control-border'
              } ${disabled ? 'bg-bg-subtle text-text-muted' : ''}`}
            >
              {digits[i] ?? (on ? <span className="h-6 w-px animate-pulse bg-action" /> : '')}
            </span>
          );
        })}
        <input
          ref={ref}
          data-id={`${dataId}-input`}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={length}
          value={digits}
          disabled={disabled}
          autoFocus={autoFocus}
          aria-label={`Mã xác thực gồm ${length} chữ số`}
          aria-invalid={!!error}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => {
            const v = e.target.value.replace(/\D/g, '').slice(0, length);
            onChange(v);
            if (v.length === length) onComplete?.(v);
          }}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
      {error && (
        <p data-id={`${dataId}-error`} role="alert" className="flex items-start gap-xs text-center text-sm text-error">
          <IconAlertCircleLine className="mt-[2px] size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
