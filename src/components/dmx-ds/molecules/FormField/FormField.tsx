'use client';

import { useId } from 'react';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { IconAlertCircleLine, IconMail01Line, IconPhoneLine, IconUserLine } from '@/components/dmx-ds/atoms/Icon/icons';

type Kind = 'phone' | 'name' | 'email';

interface FormFieldProps {
  /** phone = SĐT 10 số (chỉ nhận số, tối đa 10 — BR-LGN-03/04) · name = họ tên · email */
  kind: Kind;
  value: string;
  onChange: (value: string) => void;
  /** Enter trong ô */
  onSubmit?: () => void;
  /** Nhãn trên ô — bỏ trống = không nhãn (ô SĐT bước 1 chỉ có placeholder) */
  label?: string;
  placeholder?: string;
  /** Dòng phụ dưới ô (ẩn khi có lỗi) */
  hint?: string;
  /** Câu lỗi — có thì viền đỏ + dòng lỗi thay `hint` */
  error?: string;
  autoFocus?: boolean;
  disabled?: boolean;
  dataId: string;
}

const ICON = { phone: IconPhoneLine, name: IconUserLine, email: IconMail01Line };
const INPUT = {
  phone: { type: 'tel', inputMode: 'numeric', autoComplete: 'tel', placeholder: 'Nhập số điện thoại' },
  name: { type: 'text', inputMode: 'text', autoComplete: 'name', placeholder: 'Nhập họ và tên' },
  email: { type: 'email', inputMode: 'email', autoComplete: 'email', placeholder: 'Nhập email' },
} as const;

/** SĐT: giữ số, cắt 10 ký tự — ô không cho gõ quá luật 10 số (sửa lệch BR-LGN-04 web thật: maxLength 12) */
export const phoneDigits = (v: string) => v.replace(/\D/g, '').slice(0, 10);
/** Hiển thị SĐT nhóm 4-3-3: 0912 345 678 */
export const formatPhone = (v: string) => phoneDigits(v).replace(/^(\d{4})(\d{1,3})?(\d{1,3})?$/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));

/**
 * Ô nhập 1 dòng của form đăng nhập và các form khác (2026-11-30, BRD Đăng nhập v0.1 to-be). Cao 48, bo 8, icon trái 20, nút xoá X khi có chữ.
 * Chữ 16px để iOS không tự phóng to khi chạm. Lỗi = viền đỏ + icon + câu lỗi ngay dưới ô.
 */
export function FormField({ kind, value, onChange, onSubmit, label, placeholder, hint, error, autoFocus, disabled, dataId }: FormFieldProps) {
  const id = useId();
  const Ico = ICON[kind];
  const cfg = INPUT[kind];
  const msgId = `${id}-msg`;
  return (
    <div data-id={dataId} className="flex w-full flex-col gap-xs">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <div
        className={`flex h-control-md items-center gap-sm rounded-md border bg-bg-surface pl-md pr-xs transition-colors focus-within:border-action ${
          error ? 'border-error-border' : 'border-control-border'
        } ${disabled ? 'opacity-60' : ''}`}
      >
        <Ico className="size-5 shrink-0 text-text-secondary" />
        <input
          id={id}
          data-id={`${dataId}-input`}
          type={cfg.type}
          inputMode={cfg.inputMode}
          autoComplete={cfg.autoComplete}
          value={kind === 'phone' ? formatPhone(value) : value}
          onChange={(e) => onChange(kind === 'phone' ? phoneDigits(e.target.value) : e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSubmit?.()}
          placeholder={placeholder ?? cfg.placeholder}
          aria-label={label ?? placeholder ?? cfg.placeholder}
          aria-invalid={!!error}
          aria-describedby={error || hint ? msgId : undefined}
          autoFocus={autoFocus}
          disabled={disabled}
          className="h-full min-w-0 flex-1 bg-transparent text-base text-text-primary outline-none placeholder:text-text-muted"
        />
        {value && !disabled ? (
          <button
            type="button"
            data-id={`${dataId}-clear`}
            onClick={() => onChange('')}
            aria-label="Xoá"
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-text-secondary hover:bg-bg-subtle"
          >
            <CloseIcon className="size-4" />
          </button>
        ) : (
          <span className="w-xs shrink-0" />
        )}
      </div>
      {error ? (
        <p id={msgId} data-id={`${dataId}-error`} role="alert" className="flex items-start gap-xs text-sm text-error">
          <IconAlertCircleLine className="mt-[2px] size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={msgId} data-id={`${dataId}-hint`} className="text-xs text-text-secondary">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
