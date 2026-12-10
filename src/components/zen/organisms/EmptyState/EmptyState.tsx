import type { ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconUserCircleLine } from '@/components/zen/atoms/Icon/icons';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type EmptyStateProps = {
  title: ReactNode;
  description?: ReactNode;
  /** Icon giữa illustration (Figma mặc định icon-user-circle-line 44px) */
  icon?: IconGlyph;
  /** Nút hành động — thường 1 Button primary + 1 tertiary, block */
  actions?: ReactNode;
  size?: 'md' | 'sm';
  className?: string;
  dataId?: string;
};

/**
 * Illustration placeholder — Empty-State/Illustration/Placeholder 240×240:
 * lưới 4×4 đường Border/Neutral/Pale, 2 vòng 100px (Surface + viền Neutral/Subtle 2px, vòng trái nét đứt như template HR),
 * lõi 80px Neutral/Pale + icon 44px.
 */
function Illustration({ icon, size }: { icon: IconGlyph; size: 'md' | 'sm' }) {
  return (
    <div aria-hidden className={cn('relative shrink-0', size === 'md' ? 'size-60' : 'size-40')}>
      <div className="absolute inset-[10%] grid grid-cols-4 grid-rows-4 [mask-image:radial-gradient(circle,black_45%,transparent_75%)]">
        {Array.from({ length: 16 }, (_, i) => (
          <span key={i} className="border-t border-l border-border-neutral-pale" />
        ))}
      </div>
      <span className="absolute top-1/2 left-[12%] size-[42%] -translate-y-1/2 rounded-full border-2 border-dashed border-border-neutral-subtle bg-bg-surface" />
      <span className="absolute top-1/2 left-1/2 flex size-[42%] -translate-x-1/3 -translate-y-1/2 animate-float items-center justify-center rounded-full border-2 border-border-neutral-subtle bg-bg-surface">
        <span className="flex size-4/5 items-center justify-center rounded-full bg-bg-neutral-pale text-content-neutral-light">
          <Icon glyph={icon} size={size === 'md' ? 44 : 28} />
        </span>
      </span>
    </div>
  );
}

/**
 * Empty State — biến khoảng trống thành gợi ý hành động. Animation: khối illustration float lên xuống (3.2s),
 * nội dung slide-up khi xuất hiện, nút có pressable.
 */
export function EmptyState({ title, description, icon = IconUserCircleLine, actions, size = 'md', className, dataId }: EmptyStateProps) {
  return (
    <div data-id={dataId} className={cn('flex w-full max-w-80 flex-col items-center gap-2 text-center', className)}>
      <Illustration icon={icon} size={size} />
      <div className="flex w-full animate-slide-up flex-col items-center gap-8">
        <div className="flex flex-col gap-1">
          <p data-id={dataId ? `${dataId}-title` : undefined} className={cn('font-semibold text-content-neutral-strongest', size === 'md' ? 'text-heading-4' : 'text-subheading')}>
            {title}
          </p>
          {description && <p className="text-body-base text-content-neutral-light">{description}</p>}
        </div>
        {actions && <div className="flex w-full max-w-60 flex-col gap-3">{actions}</div>}
      </div>
    </div>
  );
}
