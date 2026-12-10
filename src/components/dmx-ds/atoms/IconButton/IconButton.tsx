import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'ghost' | 'ghost-inverse' | 'raised';
type Size = 'xs' | 'sm' | 'md' | 'lg';

interface BaseProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'aria-label'> {
  /** ghost = nút đóng trên nền sáng · ghost-inverse = trên nền tối (lightbox) · raised = mũi tên tròn nổi viền + bóng */
  variant?: Variant;
  /** 24 / 36 / 40 / 44 */
  size?: Size;
  /** Gắn nguyên văn vào `data-id` */
  dataId: string;
  /** Class định vị / ẩn hiện (absolute, left-sm, hidden lg:flex…). `hidden` thắng `flex` gốc vì CSS xếp theo alphabet */
  className?: string;
  /** Icon — component icon (`<IconXCircleLine />`) hoặc icon QC giữ nguyên (`CloseIcon`) */
  children: ReactNode;
}

type IconButtonProps = BaseProps &
  (
    | { as?: 'button'; /** Tên nút cho trình đọc màn hình — bắt buộc vì nút chỉ có icon */ label: string }
    | { /** Mũi tên CHỈ để trình bày: aria-hidden, không bấm được */ as: 'span'; label?: never }
  );

const VARIANT: Record<Variant, string> = {
  ghost: 'text-text-primary hover:bg-bg-subtle',
  'ghost-inverse': 'hover:bg-bg-surface/10',
  raised: 'border border-border-light bg-bg-surface text-text-primary shadow-card hover:bg-bg-subtle',
};

const SIZE: Record<Size, string> = { xs: 'size-6', sm: 'size-9', md: 'size-10', lg: 'size-11' };

/** Nút chỉ có icon, tròn. Focus dùng rule global `:focus-visible`. */
export function IconButton({
  label,
  variant = 'ghost',
  size = 'sm',
  as = 'button',
  dataId,
  className = '',
  children,
  type = 'button',
  ...rest
}: IconButtonProps) {
  const cls = `flex shrink-0 items-center justify-center rounded-full transition-colors duration-150 ease-zen ${SIZE[size]} ${VARIANT[variant]} ${className}`;

  if (as === 'span') {
    return (
      <span aria-hidden data-id={dataId} className={cls}>
        {children}
      </span>
    );
  }
  return (
    <button
      type={type}
      aria-label={label}
      data-id={dataId}
      className={`cursor-pointer disabled:cursor-default disabled:opacity-40 ${cls}`}
      {...rest}
    >
      {children}
    </button>
  );
}
