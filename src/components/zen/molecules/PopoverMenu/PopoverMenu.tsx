'use client';

import { Fragment, useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';

export type PopoverMenuItem = {
  id: string;
  label: ReactNode;
  description?: ReactNode;
  icon?: IconGlyph;
  /** Gợi ý phím tắt hiển thị bên phải (chỉ hiển thị, không tự bắt phím) */
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  onSelect: () => void;
};

export type PopoverMenuProps = {
  /** Nút mở menu — thường là IconButton "…" hoặc Avatar. KHÔNG bọc thêm <button> */
  trigger: ReactNode;
  /** Mỗi mảng con là 1 nhóm — tự chèn đường kẻ giữa các nhóm */
  groups: PopoverMenuItem[][];
  align?: 'start' | 'end';
  side?: 'bottom' | 'top';
  /** Nhãn cho trình đọc màn hình */
  label?: string;
  className?: string;
  dataId?: string;
};

/**
 * Popover Menu — DỰNG theo token Effect/Popover.
 * Mở: scale-in mượt từ góc neo · Đóng: scale-out ease-exit · item nhấn pressable, icon trượt nhẹ khi hover.
 * Bàn phím: ↑ ↓ Home End di chuyển, Enter chọn, Esc đóng và trả focus về nút mở. Click ngoài để đóng.
 */
export function PopoverMenu({ trigger, groups, align = 'end', side = 'bottom', label = 'Menu', className, dataId = 'popover-menu' }: PopoverMenuProps) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const flat = groups.flat();

  const close = useCallback((restoreFocus = true) => {
    setClosing(true);
    if (restoreFocus) triggerRef.current?.querySelector<HTMLElement>('button, a, [tabindex]')?.focus();
  }, []);

  const focusAt = (i: number) => {
    const enabled = flat.map((it, idx) => (it.disabled ? -1 : idx)).filter((x) => x >= 0);
    if (!enabled.length) return;
    const target = enabled.includes(i) ? i : enabled[0];
    itemRefs.current[target]?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener('pointerdown', onDown);
    requestAnimationFrame(() => focusAt(0));
    return () => document.removeEventListener('pointerdown', onDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, close]);

  const onMenuKey = (e: KeyboardEvent) => {
    const i = itemRefs.current.findIndex((el) => el === document.activeElement);
    const step = (d: number) => {
      for (let k = 1; k <= flat.length; k++) {
        const n = (i + d * k + flat.length) % flat.length;
        if (!flat[n].disabled) return itemRefs.current[n]?.focus();
      }
    };
    if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
    if (e.key === 'Home') { e.preventDefault(); focusAt(0); }
    if (e.key === 'End') {
      e.preventDefault();
      for (let k = flat.length - 1; k >= 0; k--) if (!flat[k].disabled) return itemRefs.current[k]?.focus();
    }
    if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); close(); }
  };

  let n = -1;
  return (
    <div ref={rootRef} className={cn('relative inline-flex', className)} data-id={dataId}>
      <span
        ref={triggerRef}
        className="inline-flex"
        aria-haspopup="menu"
        aria-expanded={open && !closing}
        onClick={() => (open ? close(false) : (setClosing(false), setOpen(true)))}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) { e.preventDefault(); setClosing(false); setOpen(true); }
        }}
      >
        {trigger}
      </span>
      {open && (
        <div
          role="menu"
          aria-label={label}
          onKeyDown={onMenuKey}
          onAnimationEnd={() => closing && (setOpen(false), setClosing(false))}
          data-id={`${dataId}-panel`}
          className={cn(
            'glass absolute z-40 flex w-max min-w-56 max-w-80 flex-col rounded-base border border-border-popover-subtle bg-bg-popover p-1.5 shadow-popover',
            closing ? 'animate-scale-out' : 'animate-scale-in',
            align === 'end' ? 'right-0' : 'left-0',
            side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
            side === 'top' ? (align === 'end' ? 'origin-bottom-right' : 'origin-bottom-left') : align === 'end' ? 'origin-top-right' : 'origin-top-left',
          )}
        >
          {groups.map((g, gi) => (
            <Fragment key={gi}>
              {gi > 0 && <div role="separator" className="mx-2 my-1 h-px bg-border-neutral-pale" />}
              {g.map((item) => {
                n += 1;
                const idx = n;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    disabled={item.disabled}
                    data-id={`${dataId}-item-${item.id}`}
                    onClick={() => {
                      item.onSelect();
                      close();
                    }}
                    className={cn(
                      'pressable group/mi flex w-full items-center gap-3 rounded-sm px-3 py-2 text-left text-body-base outline-offset-0',
                      item.disabled
                        ? 'cursor-not-allowed text-content-disabled'
                        : item.danger
                          ? 'text-content-negative-base hover:bg-bg-negative-flat-hover focus-visible:bg-bg-negative-flat-hover'
                          : 'text-content-neutral-strongest hover:bg-bg-neutral-flat-hover focus-visible:bg-bg-neutral-flat-hover',
                    )}
                  >
                    {item.icon && (
                      <Icon
                        glyph={item.icon}
                        size={20}
                        className={cn('shrink-0 transition-transform duration-(--motion-base) ease-smooth group-hover/mi:translate-x-0.5', !item.danger && !item.disabled && 'text-content-neutral-base')}
                      />
                    )}
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="truncate font-medium">{item.label}</span>
                      {item.description && <span className="truncate text-body-small text-content-neutral-light">{item.description}</span>}
                    </span>
                    {item.shortcut && <kbd className="shrink-0 text-body-small text-content-neutral-light">{item.shortcut}</kbd>}
                  </button>
                );
              })}
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
