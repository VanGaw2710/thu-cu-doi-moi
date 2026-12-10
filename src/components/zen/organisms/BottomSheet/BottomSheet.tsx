'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { IconCheckLine, IconXSmallLine } from '@/components/zen/atoms/Icon/icons';
import { motionEase, motionMs } from '@/components/zen/lib/motion';

/* Nguồn: Bottom Sheet › Bottom-Sheet (Type Modal/Action) — radius top 28, nền Container, viền Container/Subtle */

export type BottomSheetPanelProps = {
  title?: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  onClose?: () => void;
  /** Thanh kéo trên cùng (System/Top-Indicator) */
  handleProps?: React.HTMLAttributes<HTMLDivElement>;
  className?: string;
  dataId?: string;
};

/** Khối sheet (không overlay) — dùng tĩnh hoặc bên trong <BottomSheet>. */
export function BottomSheetPanel({ title, description, children, footer, onClose, handleProps, className, dataId = 'bottom-sheet' }: BottomSheetPanelProps) {
  return (
    <div data-id={dataId} className={cn('flex max-h-[85%] w-full flex-col overflow-hidden rounded-t-3xl border border-b-0 border-border-container-subtle bg-bg-container [box-shadow:var(--shadow-top-3),0_40px_0_0_var(--color-bg-container)]', className)}>
      <div {...handleProps} className={cn('flex shrink-0 cursor-grab touch-none justify-center px-5 py-2 active:cursor-grabbing', handleProps?.className)} data-id={`${dataId}-handle`}>
        <span className="h-1 w-9 rounded-full bg-bg-neutral-subtle-pressed" />
      </div>
      {(title || onClose) && (
        <div className="flex shrink-0 flex-col gap-1 px-5 pt-3 pb-4">
          <div className="flex items-start gap-4">
            <h2 className="min-w-0 flex-1 text-heading-4 font-semibold" data-id={`${dataId}-title`}>{title}</h2>
            {onClose && <IconButton icon={IconXSmallLine} label="Đóng" level="flat" size="sm" onClick={onClose} dataId={`${dataId}-close`} />}
          </div>
          {description && <p className="text-body-base text-content-neutral-base">{description}</p>}
        </div>
      )}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 pb-5" data-id={`${dataId}-body`}>{children}</div>
      {footer && <div className="shrink-0 border-t border-border-neutral-pale p-4" data-id={`${dataId}-footer`}>{footer}</div>}
    </div>
  );
}

export type BottomSheetProps = Omit<BottomSheetPanelProps, 'handleProps'> & {
  open: boolean;
  onClose: () => void;
  /** Định vị absolute trong khung cha (demo khung mobile) thay vì fixed toàn màn hình */
  contained?: boolean;
};

/** Chiều cao tối đa của sheet so với khung chứa (khớp `max-h-[85%]` của panel) */
const MAX_RATIO = 0.85;

/**
 * Bottom Sheet — Animation: nền fade-in · sheet trượt lên (sheet-up 600ms ease-smooth) ·
 * kéo thanh trên: mép trên sheet bám đúng con trỏ — lên thì cao dần (tối đa 85% khung), thả ở đâu giữ chiều cao ở đó;
 * xuống thì thấp dần về cỡ gốc rồi trượt xuống (> 120px hoặc vuốt nhanh = đóng, chưa đủ = trượt về) ·
 * đóng = trượt xuống 200ms ease-exit — kể cả khi cha tự set `open={false}` (vd nút Xác nhận ở footer).
 */
export function BottomSheet({ open, onClose, contained = false, ...panel }: BottomSheetProps) {
  const [mounted, setMounted] = useState(open);
  const sheet = useRef<HTMLDivElement>(null);
  const backdrop = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; dy: number; t: number; h: number; max: number } | null>(null);
  /** Promise của lượt trượt xuống đang chạy — gọi đóng nhiều lần (×, Esc, cha set open=false) vẫn chỉ chạy 1 lần */
  const leaving = useRef<Promise<void> | null>(null);

  const panelEl = () => (sheet.current?.firstElementChild as HTMLElement | null) ?? null;
  /** Chiều cao tự nhiên theo nội dung — mốc dưới của chế độ đổi chiều cao */
  const natural = useRef<number | null>(null);

  const animateOut = useCallback((): Promise<void> => {
    if (leaving.current) return leaving.current;
    const el = sheet.current;
    if (!el) return Promise.resolve();
    const ease = { duration: motionMs('fast'), easing: motionEase('exit'), fill: 'forwards' as const };
    backdrop.current?.animate([{ opacity: 1 }, { opacity: 0 }], ease);
    leaving.current = el
      .animate([{ transform: el.style.transform || 'translateY(0)' }, { transform: 'translateY(100%)' }], ease)
      .finished.then(() => undefined, () => undefined);
    return leaving.current;
  }, []);

  /** Đóng do người dùng (×, bấm nền, Esc, kéo xuống): trượt xuống xong mới báo cha */
  const close = useCallback(() => {
    animateOut().then(onClose);
  }, [animateOut, onClose]);

  /** Thả tay: chiều cao giữ nguyên chỗ đã kéo tới; nếu đang trượt xuống > 120px (hoặc vuốt nhanh) thì đóng, chưa đủ thì trượt mượt về */
  const release = () => {
    const d = drag.current;
    drag.current = null;
    const el = sheet.current;
    if (!d || !el) return;
    const m = /translateY\((-?[\d.]+)px\)/.exec(el.style.transform);
    const down = m ? parseFloat(m[1]) : 0;
    const fast = d.dy / Math.max(Date.now() - d.t, 1) > 0.6;
    if (down > 120 || (fast && down > 30)) return close();
    if (down > 0) {
      el.animate([{ transform: `translateY(${down}px)` }, { transform: 'translateY(0)' }], { duration: motionMs('slow'), easing: motionEase('smooth') });
      el.style.transform = '';
    }
  };

  // open=true → gắn vào DOM; open=false → trượt xuống rồi mới gỡ (đóng từ cha cũng có animation)
  useEffect(() => {
    if (open) {
      leaving.current = null;
      setMounted(true);
      return;
    }
    if (!sheet.current) return setMounted(false);
    let alive = true;
    animateOut().then(() => alive && setMounted(false));
    return () => {
      alive = false;
    };
  }, [open, animateOut]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  if (!mounted) return null;
  return (
    <div className={cn('z-50', contained ? 'absolute inset-0' : 'fixed inset-0')} role="dialog" aria-modal="true">
      <div ref={backdrop} className="absolute inset-0 animate-fade-in bg-bg-overlay" onClick={close} />
      <div
        ref={sheet}
        className="absolute inset-x-0 bottom-0 flex max-h-full animate-sheet-up justify-center"
        // animate-sheet-up có fill `both` → giữ transform của keyframe cuối và ĐÈ inline transform lúc kéo
        // (sheet không bám ngón tay). Chạy xong thì gỡ animation để style.transform có hiệu lực.
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.style.animation = 'none';
        }}
      >
        <BottomSheetPanel
          {...panel}
          onClose={close}
          handleProps={{
            onPointerDown: (e) => {
              const p = panelEl();
              const box = sheet.current?.parentElement;
              if (!p || !box) return;
              if (natural.current == null) natural.current = p.offsetHeight; // chiều cao theo nội dung, đo 1 lần
              drag.current = { y: e.clientY, dy: 0, t: Date.now(), h: p.offsetHeight, max: box.clientHeight * MAX_RATIO };
              e.currentTarget.setPointerCapture(e.pointerId);
            },
            onPointerMove: (e) => {
              const d = drag.current;
              const p = panelEl();
              if (!d || !sheet.current || !p || natural.current == null) return;
              d.dy = e.clientY - d.y;
              // Mép trên sheet bám đúng con trỏ: chiều cao mong muốn = cao lúc bắt đầu − quãng kéo
              const want = d.h - d.dy;
              if (want >= natural.current) {
                // Cao hơn cỡ gốc → đổi chiều cao, chạm 85% khung thì đứng yên
                p.style.height = Math.min(want, d.max) + 'px';
                sheet.current.style.transform = '';
              } else {
                // Thấp hơn cỡ gốc → giữ cỡ gốc, phần còn lại thành trượt xuống (chuẩn bị đóng)
                p.style.height = natural.current + 'px';
                sheet.current.style.transform = `translateY(${natural.current - want}px)`;
              }
            },
            onPointerUp: () => release(),
            onPointerCancel: () => release(),
            onLostPointerCapture: () => release(),
          }}
        />
      </div>
    </div>
  );
}

export type SheetActionItemProps = {
  label: ReactNode;
  icon?: IconGlyph;
  selected?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  dataId?: string;
};

/** Primitives/Sheet-Actions/Item — State Default / Pressed / Single-Selected (nền Active/Accent/Subtle + check). */
export function SheetActionItem({ label, icon, selected, destructive, onClick, dataId }: SheetActionItemProps) {
  return (
    <button
      type="button"
      role="menuitemradio"
      aria-checked={!!selected}
      onClick={onClick}
      data-id={dataId}
      className={cn(
        'pressable flex min-h-11 w-full items-center gap-2 rounded-base px-4 py-3 text-left text-body-base',
        selected ? 'bg-bg-active-accent-subtle font-medium' : 'hover:bg-bg-neutral-flat-hover active:bg-bg-neutral-subtle-pressed',
        destructive ? 'text-content-negative-light' : 'text-content-neutral-strongest',
      )}
    >
      {icon && <Icon glyph={icon} />}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {selected && <Icon glyph={IconCheckLine} size={16} className="animate-pop" />}
    </button>
  );
}
