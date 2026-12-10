import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';

export type CardTheme = 'default' | 'pale' | 'border' | 'shadow' | 'semi-pale';
export type CardSpacing = 'md' | 'sm';

/* Nguồn: Card — Default: Surface · Pale: Support/Neutral/Pale · Border: Surface + viền Border/Neutral/Pale 1px ·
   Shadow: Surface + Shadow/Bottom/Level-1 · Semi-Pale: gradient Neutral-Alpha 2 → 3 (Fill style "Semi-Pale") */
const THEME: Record<CardTheme, string> = {
  default: 'bg-bg-surface',
  pale: 'bg-bg-support-neutral-pale',
  border: 'bg-bg-surface ring-1 ring-inset ring-border-neutral-pale',
  shadow: 'bg-bg-surface shadow-bottom-1',
  'semi-pale': 'bg-linear-to-b from-bg-neutral-pale to-bg-neutral-subtle',
};
/* Spacing Medium: pad 24 · bo 24 (Corner-Radius/2XLarge) — Small: pad 16 · bo 16 (Corner-Radius/Large) */
const SPACING: Record<CardSpacing, string> = {
  md: 'p-(--zen-pad-xl) rounded-2xl',
  sm: 'p-(--zen-pad-md) rounded-lg',
};

export type CardProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** Kiểu khung: nền, viền, bóng */
  appearance?: CardTheme;
  /** @deprecated Dùng `appearance` — sẽ gỡ ở bản sau */
  theme?: CardTheme;
  spacing?: CardSpacing;
  /** Card đang được chọn trong nhóm (gói, phương thức) — viền 2px Border/Active/Neutral/Solid */
  selected?: boolean;
  /** @deprecated Dùng `selected` (`active` dành cho vị trí điều hướng) — sẽ gỡ ở bản sau */
  active?: boolean;
  /** Card bấm được: hover nâng + shadow, nhấn co. Render <button> nếu có onClick */
  interactive?: boolean;
  children?: ReactNode;
  dataId?: string;
};

/**
 * Card — khung nhóm nội dung. Animation: (interactive) hover nâng -4px + shadow Level-2 (450ms ease-smooth),
 * nhấn co 0.98; đổi selected → viền 2px chuyển mượt.
 */
export function Card({ appearance = 'default', theme: legacyTheme, spacing = 'md', selected, active: legacyActive, interactive, className, children, dataId, onClick, ...rest }: CardProps) {
  const theme = legacyTheme ?? appearance;
  const active = selected ?? legacyActive;
  const cls = cn(
    'relative flex flex-col gap-2.5 text-left transition-[transform,box-shadow] duration-(--motion-slow) ease-smooth',
    THEME[theme],
    SPACING[spacing],
    active && 'ring-(length:--border-active) ring-inset ring-border-active-neutral-solid',
    (interactive || onClick) && 'cursor-pointer hover:-translate-y-1 hover:shadow-bottom-2 active:scale-[0.98]',
    className,
  );
  if (onClick)
    return (
      <button type="button" data-id={dataId} aria-pressed={active} onClick={onClick as never} className={cn(cls, 'w-full')}>
        {children}
      </button>
    );
  return (
    <div data-id={dataId} className={cls} {...rest}>
      {children}
    </div>
  );
}
