import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'outline' | 'neutral' | 'text' | 'buy' | 'v2-tab' | 'v2-tab-active';
type Size = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  /** primary = CTA nền action · outline = viền action chữ link · neutral = viền xám · text = chỉ chữ link · buy = nền cam "Mua ngay" (sticky bar mobile PDP) */
  variant?: Variant;
  /** Cao 32 / 40 / 48 — bỏ qua với `text` và `shape="block"` */
  size?: Size;
  /** pill = control 1 dòng (PO chốt 2026-10-07) · block = nút nhiều dòng, bo 8px · rounded = 1 dòng cao theo `size`, bo 8px (sticky bar mobile PDP, QC 2026-10-07) ·
   * scaled = bo theo cao như Core Flow (không còn pill, QC 2026-10-19): sm 32 → 8 · md 40 → 10 · lg 48 → 12 */
  shape?: 'pill' | 'block' | 'rounded' | 'scaled';
  /** `span` cho phần tử CHỈ để trình bày (vd "Mua ngay" trên card, sticky bar) — không thành nút thật */
  as?: 'button' | 'span';
  /** Gắn nguyên văn vào `data-id` */
  dataId: string;
  /** Chỉ class bố cục (self-center, shrink-0, hidden md:inline-flex…) — KHÔNG đè màu / bo / cao */
  className?: string;
  children: ReactNode;
}

const VARIANT: Record<Variant, string> = {
  // QC 2026-10-14: bỏ khối navy đặc khi chọn → nền trắng + viền xanh 2px + chữ xanh. Cùng viền 2px ở 2 trạng thái để không nhảy cỡ
  'v2-tab': 'border-2 border-transparent bg-bg-surface/70 font-semibold text-v2-night shadow-card hover:bg-bg-surface',
  'v2-tab-active': 'border-2 border-v2-ink-blue bg-bg-surface font-semibold text-v2-ink-blue shadow-v2-card',
  primary: 'bg-action font-semibold text-text-inverse hover:bg-action-hover',
  outline: 'border border-action bg-bg-surface font-semibold text-link hover:bg-brand-subtle',
  neutral: 'border border-border-light bg-bg-surface text-text-primary hover:bg-bg-subtle',
  text: 'text-link hover:underline',
  buy: 'bg-cta-orange font-semibold text-text-inverse',
};

const SIZE: Record<Size, string> = {
  sm: 'h-8 px-md text-xs',
  md: 'h-control-sm px-md text-sm', // px-md: sticky bar PDP 375px đủ chỗ cho giá tạm tính + 2 nút
  lg: 'h-control-md px-xl text-sm',
};

// shape="scaled" — bo theo cao nút (dmx-theme.css của prototype Core Flow)
const SCALED: Record<Size, string> = { sm: 'rounded-md', md: 'rounded-cf-btn-40', lg: 'rounded-lg' };

const DISABLED =
  'disabled:cursor-default disabled:border disabled:border-border-light disabled:bg-bg-surface disabled:font-normal disabled:text-text-secondary';

/** Nút Design System ĐMX — focus dùng rule global `:focus-visible`, không tự vẽ ring. */
export function Button({
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  as = 'button',
  dataId,
  className = '',
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const box =
    variant === 'text' ? 'text-sm' : shape === 'block' ? 'rounded-md px-md py-sm' : `whitespace-nowrap ${shape === 'rounded' ? 'rounded-md' : shape === 'scaled' ? SCALED[size] : 'rounded-full'} ${SIZE[size]}`;
  const cls = `inline-flex items-center justify-center gap-xs text-center transition-colors duration-150 ease-zen ${box} ${VARIANT[variant]} ${className}`;

  if (as === 'span') {
    return (
      <span data-id={dataId} className={cls}>
        {children}
      </span>
    );
  }
  return (
    <button type={type} data-id={dataId} className={`cursor-pointer ${cls} ${DISABLED}`} {...rest}>
      {children}
    </button>
  );
}
