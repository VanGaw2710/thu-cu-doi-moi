import type { ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { toneClass, type Tone, type ToneVariant } from '@/components/zen/lib/tones';

export type AvatarSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl';
export type AvatarStatus = 'active' | 'pending' | 'inactive' | 'disabled';

/* Nguồn: Avatar › Avatar/Single — kích thước = Image-Size/* (20→112 Compact).
   Square radius: 2XS/XS 4 · S 8 · M/L 12 · XL 16 · 2XL 20 · 3XL 28. Status: 8 (≤L, viền 2) · 12 (XL) · 16 (2XL/3XL, viền 3) */
const SIZE: Record<AvatarSize, { box: string; square: string; text: string; status: string }> = {
  '2xs': { box: 'size-(--image-size-2xs)', square: 'rounded-xs', text: 'text-caption font-medium', status: 'size-2 ring-2' },
  xs: { box: 'size-(--image-size-xs)', square: 'rounded-xs', text: 'text-body-small font-medium', status: 'size-2 ring-2' },
  sm: { box: 'size-(--image-size-sm)', square: 'rounded-sm', text: 'text-body-base font-medium', status: 'size-2 ring-2' },
  md: { box: 'size-(--image-size-md)', square: 'rounded-base', text: 'text-subheading font-medium', status: 'size-2 ring-2' },
  lg: { box: 'size-(--image-size-lg)', square: 'rounded-base', text: 'text-heading-4 font-semibold', status: 'size-2 ring-2' },
  xl: { box: 'size-(--image-size-xl)', square: 'rounded-lg', text: 'text-heading-3 font-semibold', status: 'size-3 ring-2' },
  '2xl': { box: 'size-(--image-size-2xl)', square: 'rounded-xl', text: 'text-heading-2 font-semibold', status: 'size-4 ring-3' },
  '3xl': { box: 'size-(--image-size-3xl)', square: 'rounded-3xl', text: 'text-display-3 font-semibold', status: 'size-4 ring-3' },
};

/* Status: Active = Positive · Pending = Warning · Inactive = Negative · Disabled = Neutral solid disabled */
const STATUS: Record<AvatarStatus, string> = {
  active: 'bg-bg-positive-solid',
  pending: 'bg-bg-warning-solid',
  inactive: 'bg-bg-negative-solid',
  disabled: 'bg-bg-fill-disabled-neutral-solid',
};

export type AvatarProps = {
  /** Ảnh (Theme=Photo). Không có → hiện chữ cái đầu của name */
  src?: string;
  name?: string;
  /** Nội dung tuỳ biến (icon) thay chữ cái */
  children?: ReactNode;
  shape?: 'circle' | 'square';
  size?: AvatarSize;
  tone?: Tone;
  variant?: ToneVariant;
  status?: AvatarStatus;
  className?: string;
  dataId?: string;
};

const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

/**
 * Avatar — ảnh / chữ cái / icon đại diện người dùng. Animation: hover nâng 2px + phóng 1.05 (ease-smooth),
 * chấm Active có vòng ping lan toả.
 */
export function Avatar({ src, name, children, shape = 'circle', size = 'md', tone = 'accent', variant = 'subtle', status, className, dataId }: AvatarProps) {
  const s = SIZE[size];
  const radius = shape === 'circle' ? 'rounded-full' : s.square;
  return (
    <span
      data-id={dataId}
      title={name}
      className={cn(
        'relative inline-flex shrink-0 select-none transition-transform duration-(--motion-base) ease-smooth hover:z-10 hover:-translate-y-0.5 hover:scale-105',
        s.box,
        className,
      )}
    >
      <span
        className={cn(
          'flex size-full items-center justify-center overflow-hidden ring-1 ring-border-inverse',
          radius,
          src ? 'bg-bg-surface' : toneClass(tone, variant),
        )}
      >
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt={name ?? ''} className="size-full object-cover" />
        ) : (
          (children ?? <span className={cn('leading-none', s.text)}>{initials(name)}</span>)
        )}
      </span>
      {status && (
        <span
          role="status"
          aria-label={`Trạng thái: ${status}`}
          className={cn('absolute right-0 bottom-0 rounded-full ring-border-inverse', s.status, STATUS[status])}
        >
          {status === 'active' && <span aria-hidden className={cn('absolute inset-0 animate-ping rounded-full', STATUS[status])} />}
        </span>
      )}
    </span>
  );
}

export type AvatarGroupProps = {
  items: Array<Pick<AvatarProps, 'src' | 'name' | 'tone'>>;
  size?: 'sm' | 'md';
  variant?: ToneVariant;
  /** Số avatar hiển thị tối đa — phần còn lại gom "+N" */
  max?: number;
  className?: string;
  dataId?: string;
};

/**
 * Avatar Group — Avatar/Group: chồng -8px. Animation: hover cả nhóm → giãn khoảng cách (gap 0 → 4px),
 * từng avatar vẫn nâng riêng.
 */
export function AvatarGroup({ items, size = 'md', variant = 'subtle', max = 4, className, dataId }: AvatarGroupProps) {
  const shown = items.slice(0, max);
  const rest = items.length - shown.length;
  return (
    <span data-id={dataId} className={cn('group/ag inline-flex items-center', className)}>
      {shown.map((a, i) => (
        <span key={i} className={cn('transition-[margin] duration-(--motion-slow) ease-smooth', i > 0 && '-ml-2 group-hover/ag:ml-1')}>
          <Avatar {...a} size={size} variant={variant} />
        </span>
      ))}
      {rest > 0 && (
        <span className="-ml-2 transition-[margin] duration-(--motion-slow) ease-smooth group-hover/ag:ml-1">
          <Avatar size={size} tone="neutral" variant={variant}>
            <span className="text-body-small font-semibold">+{rest}</span>
          </Avatar>
        </span>
      )}
    </span>
  );
}
