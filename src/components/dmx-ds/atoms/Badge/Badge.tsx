import type { ReactNode } from 'react';

type Tone = 'neutral' | 'neutral-strong' | 'price';

interface BadgeProps {
  /** neutral = nền xám nhạt chữ phụ · neutral-strong = chữ chính đậm · price = nền đỏ giá chữ trắng */
  tone?: Tone;
  /** Gắn nguyên văn vào `data-id` */
  dataId?: string;
  /** Chỉ class bố cục (self-start, shrink-0…) */
  className?: string;
  children: ReactNode;
}

const TONE: Record<Tone, string> = {
  neutral: 'bg-bg-subtle text-text-secondary',
  'neutral-strong': 'bg-bg-subtle font-bold text-text-primary',
  price: 'bg-price font-semibold text-text-inverse',
};

/**
 * Nhãn / tag 1 dòng, bo 4px (PO chốt 2026-10-07). Chữ 12px — nhãn `text-[10px]` hiện có là câu hỏi mở, CHƯA đưa vào đây.
 * Ngoại lệ KHÔNG dùng Badge: `pdp-gallery-badge` (BRD khoá, pill + shadow-edge-badge).
 */
export function Badge({ tone = 'neutral', dataId, className = '', children }: BadgeProps) {
  return (
    <span data-id={dataId} className={`inline-flex items-center rounded-sm px-xs py-0.5 text-xs ${TONE[tone]} ${className}`}>
      {children}
    </span>
  );
}
