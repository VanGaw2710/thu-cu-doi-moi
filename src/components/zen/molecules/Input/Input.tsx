'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { motionEase } from '@/components/zen/lib/motion';
import {
  IconAlertCircleSolid,
  IconCheckLine,
  IconChevronDownLine,
  IconEyeLine,
  IconEyeOffLine,
  IconInfoCircleSolid,
  IconLock01Line,
  IconXCircleSolid,
} from '@/components/zen/atoms/Icon/icons';

export type InputSize = 'sm' | 'md' | 'lg' | 'xl';

/* Nguồn: Input › .Primitives/Input/Field-Only — Input/Size · Input/Spacing · Corner-Radius/Input */
export const FIELD_SIZE: Record<InputSize, { box: string; text: string; icon: number }> = {
  sm: { box: 'h-(--input-sm-h) px-(--input-sm-px) gap-(--input-sm-inner-gap) rounded-input-sm', text: 'text-body-small', icon: 16 },
  md: { box: 'h-(--input-md-h) px-(--input-md-px) gap-(--input-md-inner-gap) rounded-input-md', text: 'text-body-base', icon: 20 },
  lg: { box: 'h-(--input-lg-h) px-(--input-lg-px) gap-(--input-lg-inner-gap) rounded-input-lg', text: 'text-body-base', icon: 20 },
  xl: { box: 'h-(--input-xl-h) px-(--input-xl-px) gap-(--input-xl-inner-gap) rounded-input-xl', text: 'text-body-extra', icon: 24 },
};

/**
 * Lớp vỏ field dùng chung (Field-Only). State lấy từ CSS:
 * Default/Hover = nền Input/Background(-hover) · Focused = viền trong Focus/Neutral/Solid + vòng ngoài 3px Border/Active/Neutral/Subtle
 * Error = viền Border/Negative/Solid · Read-only = bỏ nền, viền Neutral/Subtle · Disabled = chữ Content/Disabled
 */
export function fieldShell({ error, readOnly, disabled }: { error?: boolean; readOnly?: boolean; disabled?: boolean }) {
  return cn(
    'group/field relative flex w-full items-center border shadow-input transition-[background-color,border-color,box-shadow] duration-(--motion-fast) ease-standard',
    readOnly
      ? 'border-border-neutral-subtle bg-transparent shadow-none'
      : 'border-(--c-input-border) bg-(--c-input-bg) hover:bg-(--c-input-bg-hover)',
    !readOnly && !disabled && 'focus-within:border-focus-neutral-solid focus-within:bg-(--c-input-bg-focused) focus-within:shadow-[0_0_0_3px_var(--color-border-active-neutral-subtle)]',
    error && 'border-border-negative-solid hover:border-border-negative-solid focus-within:border-border-negative-solid focus-within:shadow-[0_0_0_3px_var(--color-focus-negative-subtle)]',
    disabled && 'cursor-not-allowed text-content-disabled hover:bg-(--c-input-bg)',
  );
}

/** Rung nhẹ khi chuyển sang lỗi (Web Animations API, đọc motion token từ CSS) */
function useShakeOnError(error: boolean | undefined) {
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef(error);
  useEffect(() => {
    if (error && !prev.current && ref.current) {
      ref.current.animate(
        [{ transform: 'translateX(0)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(0)' }],
        { duration: 480, easing: motionEase('standard') },
      );
    }
    prev.current = error;
  }, [error]);
  return ref;
}

export type FieldProps = {
  label?: ReactNode;
  /** Dấu * bắt buộc */
  required?: boolean;
  /** Help text (Theme=Neutral) */
  helpText?: ReactNode;
  /** Thông báo lỗi — có giá trị = state Error (Help-Text Theme=Negative) */
  error?: ReactNode;
  /** Thông báo thành công (Help-Text Theme=Positive) */
  success?: ReactNode;
  htmlFor?: string;
  counter?: ReactNode;
  className?: string;
  children: ReactNode;
  dataId?: string;
  outerGap?: string;
};

/** Field = Label + control + Help-Text (Input/Text-Field anatomy, outside gap 8) */
export function Field({ label, required, helpText, error, success, htmlFor, counter, className, children, dataId }: FieldProps) {
  const msg = error || success || helpText;
  const tone = error ? 'text-content-negative-light' : success ? 'text-content-positive-light' : 'text-content-neutral-light';
  const icon = error ? IconAlertCircleSolid : success ? IconCheckLine : IconInfoCircleSolid;
  return (
    <div className={cn('flex w-full flex-col gap-(--input-md-outer-gap)', className)} data-id={dataId}>
      {(label || counter) && (
        <div className="flex items-center justify-between gap-2">
          {label && (
            <label htmlFor={htmlFor} className="text-body-small font-medium text-content-neutral-strongest">
              {label}
              {required && <span className="ml-0.5 text-content-negative-light">*</span>}
            </label>
          )}
          {counter && <span className="text-body-small text-content-neutral-light tabular-nums">{counter}</span>}
        </div>
      )}
      {children}
      {msg && (
        <p key={String(error ?? success ?? '')} className={cn('flex animate-slide-down items-start gap-1 text-body-small [animation-duration:var(--motion-base)]', tone)} data-id={dataId ? `${dataId}-help` : undefined}>
          {(error || success) && <Icon glyph={icon} size={16} className="mt-px" />}
          <span>{msg}</span>
        </p>
      )}
    </div>
  );
}

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: ReactNode;
  helpText?: ReactNode;
  error?: ReactNode;
  success?: ReactNode;
  size?: InputSize;
  leadingIcon?: IconGlyph;
  /** Nội dung cố định trước/sau (vd "+84", "đ") */
  prefix?: ReactNode;
  suffix?: ReactNode;
  /** Hiện nút xoá khi có giá trị */
  clearable?: boolean;
  onClear?: () => void;
  dataId?: string;
  fieldClassName?: string;
};

/**
 * TextField — ZEN Kaiz Input › Input/Text-Field. 9 state Figma: Default · Hover · Focused · Typing · Inputted · Read-Only · Disabled · Inputted-Error · Blank-Error.
 * Animation: nền/viền 200ms · vòng focus 3px nở · help text trượt xuống · rung khi lỗi · nút xoá pop · icon mắt đổi pop.
 */
export function TextField({
  label,
  helpText,
  error,
  success,
  size = 'md',
  leadingIcon,
  prefix,
  suffix,
  clearable,
  onClear,
  className,
  fieldClassName,
  dataId,
  id,
  type = 'text',
  disabled,
  readOnly,
  value,
  required,
  ...rest
}: TextFieldProps) {
  const auto = useId();
  const inputId = id ?? auto;
  const s = FIELD_SIZE[size];
  const [show, setShow] = useState(false);
  const shakeRef = useShakeOnError(!!error);
  const isPassword = type === 'password';
  const hasValue = value != null && String(value).length > 0;
  return (
    <Field label={label} required={required} helpText={helpText} error={error} success={success} htmlFor={inputId} className={className} dataId={dataId}>
      <div ref={shakeRef} className={cn(fieldShell({ error: !!error, readOnly, disabled }), s.box, fieldClassName)}>
        {leadingIcon && <Icon glyph={leadingIcon} size={s.icon} className="text-content-neutral-light transition-colors duration-(--motion-fast) group-focus-within/field:text-content-neutral-strongest" />}
        {prefix && <span className={cn('shrink-0 text-content-neutral-light', s.text)}>{prefix}</span>}
        <input
          id={inputId}
          type={isPassword && show ? 'text' : type}
          disabled={disabled}
          readOnly={readOnly}
          value={value}
          required={required}
          aria-invalid={!!error || undefined}
          data-id={dataId ? `${dataId}-input` : undefined}
          className={cn(
            'peer min-w-0 flex-1 bg-transparent text-content-neutral-strongest caret-content-accent-light outline-none placeholder:text-content-placeholder disabled:cursor-not-allowed disabled:text-content-disabled',
            s.text,
          )}
          {...rest}
        />
        {clearable && hasValue && !disabled && !readOnly && (
          <button type="button" aria-label="Xoá nội dung" onClick={onClear} className="pressable inline-flex animate-pop text-content-placeholder hover:text-content-neutral-base">
            <Icon glyph={IconXCircleSolid} size={s.icon} />
          </button>
        )}
        {isPassword && (
          <button type="button" aria-label={show ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} onClick={() => setShow((v) => !v)} className="pressable inline-flex text-content-neutral-light hover:text-content-neutral-strongest">
            <span key={String(show)} className="inline-flex animate-pop">
              <Icon glyph={show ? IconEyeOffLine : IconEyeLine} size={s.icon} />
            </span>
          </button>
        )}
        {readOnly && <Icon glyph={IconLock01Line} size={16} className="text-content-neutral-light" />}
        {suffix && <span className={cn('shrink-0 text-content-neutral-light', s.text)}>{suffix}</span>}
      </div>
    </Field>
  );
}

export type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> & {
  label?: ReactNode;
  helpText?: ReactNode;
  error?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Hiện bộ đếm ký tự (cần maxLength) */
  showCount?: boolean;
  dataId?: string;
};

const AREA_SIZE = {
  sm: 'min-h-(--text-area-sm-h) px-(--text-area-sm-px) py-(--text-area-sm-py) rounded-input-sm text-body-small',
  md: 'min-h-(--text-area-md-h) px-(--text-area-md-px) py-(--text-area-md-py) rounded-input-md text-body-base',
  lg: 'min-h-(--text-area-lg-h) px-(--text-area-lg-px) py-(--text-area-lg-py) rounded-input-lg text-body-base',
};

/* Bo góc đặt ở VỎ (vỏ có viền + nền); trước đây chỉ textarea bên trong có radius nên viền ngoài vuông */
const AREA_RADIUS = { sm: 'rounded-input-sm', md: 'rounded-input-md', lg: 'rounded-input-lg' } as const;

/** TextArea — Input/Text-Area (sm/md/lg). Animation như TextField + bộ đếm đổi màu khi gần giới hạn. */
export function TextArea({ label, helpText, error, size = 'md', showCount, maxLength, className, dataId, id, value, disabled, readOnly, required, ...rest }: TextAreaProps) {
  const auto = useId();
  const tid = id ?? auto;
  const shakeRef = useShakeOnError(!!error);
  const len = value != null ? String(value).length : 0;
  const near = maxLength ? len / maxLength >= 0.9 : false;
  return (
    <Field
      label={label}
      required={required}
      helpText={helpText}
      error={error}
      htmlFor={tid}
      className={className}
      dataId={dataId}
      counter={showCount && maxLength ? <span className={cn('transition-colors duration-(--motion-base)', near && 'text-content-warning-base')}>{len}/{maxLength}</span> : undefined}
    >
      <div ref={shakeRef} className={cn(fieldShell({ error: !!error, readOnly, disabled }), 'items-stretch p-0', AREA_RADIUS[size])}>
        <textarea
          id={tid}
          value={value}
          maxLength={maxLength}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          aria-invalid={!!error || undefined}
          data-id={dataId ? `${dataId}-input` : undefined}
          className={cn('w-full resize-y bg-transparent text-content-neutral-strongest outline-none placeholder:text-content-placeholder disabled:cursor-not-allowed disabled:text-content-disabled', AREA_SIZE[size])}
          {...rest}
        />
      </div>
    </Field>
  );
}

export type SelectOption = { value: string; label: string; description?: string; icon?: IconGlyph; disabled?: boolean };

export type SelectFieldProps = {
  label?: ReactNode;
  helpText?: ReactNode;
  error?: ReactNode;
  size?: InputSize;
  options: SelectOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  leadingIcon?: IconGlyph;
  className?: string;
  dataId?: string;
};

/**
 * SelectField — Input/Select-Field. Listbox tự dựng (không dùng <select> native để giữ đúng style ZEN).
 * Bàn phím: Enter/Space/↓ mở · ↑↓ di chuyển · Enter chọn · Esc đóng.
 * Animation: chevron xoay 180° · danh sách scale-in từ trên (ease-smooth) · item hover nền trượt · dấu check pop.
 */
export function SelectField({ label, helpText, error, size = 'md', options, value, onChange, placeholder = 'Chọn…', disabled, readOnly, required, leadingIcon, className, dataId }: SelectFieldProps) {
  const auto = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const wrapRef = useRef<HTMLDivElement>(null);
  const shakeRef = useShakeOnError(!!error);
  const s = FIELD_SIZE[size];
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => !wrapRef.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const pick = (o: SelectOption) => {
    if (o.disabled) return;
    onChange?.(o.value);
    setOpen(false);
  };
  const openList = () => {
    if (disabled || readOnly) return;
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };

  return (
    <Field label={label} required={required} helpText={helpText} error={error} htmlFor={auto} className={className} dataId={dataId}>
      <div ref={wrapRef} className="relative">
        <div ref={shakeRef}>
          <button
            id={auto}
            type="button"
            role="combobox"
            aria-expanded={open}
            aria-haspopup="listbox"
            aria-controls={`${auto}-list`}
            aria-invalid={!!error || undefined}
            disabled={disabled}
            data-id={dataId ? `${dataId}-trigger` : undefined}
            onClick={() => (open ? setOpen(false) : openList())}
            onKeyDown={(e) => {
              if (!open && ['ArrowDown', 'Enter', ' '].includes(e.key)) { e.preventDefault(); openList(); return; }
              if (!open) return;
              if (e.key === 'Escape') setOpen(false);
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, options.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(options[active]); }
            }}
            className={cn(fieldShell({ error: !!error, readOnly, disabled }), s.box, 'text-left', open && 'border-focus-neutral-solid shadow-[0_0_0_3px_var(--color-border-active-neutral-subtle)]')}
          >
            {(current?.icon ?? leadingIcon) && <Icon glyph={(current?.icon ?? leadingIcon)!} size={s.icon} className="text-content-neutral-light" />}
            <span className={cn('min-w-0 flex-1 truncate', s.text, current ? 'text-content-neutral-strongest' : 'text-content-placeholder', disabled && 'text-content-disabled')}>
              {current?.label ?? placeholder}
            </span>
            <Icon glyph={IconChevronDownLine} size={s.icon} className={cn('text-content-neutral-light transition-transform duration-(--motion-base) ease-smooth', open && 'rotate-180')} />
          </button>
        </div>
        {open && (
          <ul
            id={`${auto}-list`}
            role="listbox"
            className="glass absolute top-full right-0 left-0 z-30 mt-2 max-h-72 origin-top animate-scale-in overflow-auto rounded-2xl border border-border-popover-subtle bg-bg-popover p-1 shadow-popover"
            data-id={dataId ? `${dataId}-list` : undefined}
          >
            {options.map((o, i) => {
              const sel = o.value === value;
              return (
                <li key={o.value} role="option" aria-selected={sel} aria-disabled={o.disabled || undefined}>
                  <button
                    type="button"
                    tabIndex={-1}
                    disabled={o.disabled}
                    onMouseMove={() => setActive(i)}
                    onClick={() => pick(o)}
                    className={cn(
                      'flex min-h-(--select-item-md-h) w-full items-center gap-2 rounded-xl px-3 py-1.5 text-left text-body-base transition-colors duration-(--motion-fast)',
                      i === active ? 'bg-bg-neutral-flat-hover' : '',
                      sel ? 'font-medium text-content-neutral-strongest' : 'text-content-neutral-base',
                      'disabled:cursor-not-allowed disabled:text-content-disabled',
                    )}
                  >
                    {o.icon && <Icon glyph={o.icon} size={20} />}
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">{o.label}</span>
                      {o.description && <span className="block truncate text-body-small text-content-neutral-light">{o.description}</span>}
                    </span>
                    {sel && <Icon glyph={IconCheckLine} size={16} className="animate-pop" />}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </Field>
  );
}
