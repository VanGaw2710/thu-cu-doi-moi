'use client';

import { useId, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import type { IconGlyph } from '@/components/zen/atoms/Icon/types';
import { FIELD_SIZE, fieldShell } from '@/components/zen/molecules/Input/Input';
import { IconClockRewindLine, IconLoading02Line, IconSearchMdLine, IconXCircleSolid } from '@/components/zen/atoms/Icon/icons';

export type SearchSuggestion = { id: string; label: string; category?: string; icon?: IconGlyph };

export type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  /** Enter khi không chọn gợi ý nào */
  onSubmit?: (value: string) => void;
  placeholder?: string;
  size?: 'lg' | 'md' | 'sm';
  /** Gợi ý theo từ khoá hiện tại — component cha tự lọc */
  suggestions?: SearchSuggestion[];
  /** Hiện khi ô đang trống */
  recentSearches?: string[];
  onSelectSuggestion?: (item: SearchSuggestion) => void;
  loading?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  /** Nhãn cho trình đọc màn hình */
  label?: string;
  className?: string;
  dataId?: string;
};

/** Tô đậm phần khớp từ khoá (bỏ dấu khi so) */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
function Highlight({ text, query }: { text: string; query: string }): ReactNode {
  const q = fold(query.trim());
  const i = q ? fold(text).indexOf(q) : -1;
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-transparent font-bold text-content-neutral-strongest">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

/**
 * Search Bar — DỰNG, vỏ dùng chung với Input (fieldShell). Combobox ARIA: ↑ ↓ chọn, Enter xác nhận, Esc đóng / xoá.
 * Animation: nút xoá animate-pop · spinner animate-spin · danh sách gợi ý animate-scale-in, item nền đổi ease-standard.
 */
export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Tìm kiếm',
  size = 'md',
  suggestions = [],
  recentSearches = [],
  onSelectSuggestion,
  loading,
  disabled,
  autoFocus,
  label = 'Tìm kiếm',
  className,
  dataId = 'search-bar',
}: SearchBarProps) {
  const [focused, setFocused] = useState(false);
  const [active, setActive] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const s = FIELD_SIZE[size];

  const showRecent = !value && recentSearches.length > 0;
  const items: SearchSuggestion[] = value ? suggestions : recentSearches.map((r) => ({ id: `recent-${r}`, label: r, icon: IconClockRewindLine }));
  const open = focused && !disabled && items.length > 0;

  const pick = (it: SearchSuggestion) => {
    onChange(it.label);
    onSelectSuggestion?.(it);
    setActive(-1);
    setFocused(false);
    inputRef.current?.blur();
  };

  return (
    <div className={cn('relative w-full', className)} data-id={dataId}>
      <div className={cn(fieldShell({ disabled }), s.box)}>
        <Icon glyph={IconSearchMdLine} size={s.icon} className="shrink-0 text-content-neutral-light" />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-label={label}
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
          value={value}
          disabled={disabled}
          autoFocus={autoFocus}
          placeholder={placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => {
            onChange(e.target.value);
            setActive(-1);
            setFocused(true);
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' && items.length) { e.preventDefault(); setFocused(true); setActive((a) => (a + 1) % items.length); }
            if (e.key === 'ArrowUp' && items.length) { e.preventDefault(); setActive((a) => (a <= 0 ? items.length - 1 : a - 1)); }
            if (e.key === 'Enter') {
              e.preventDefault();
              if (open && active >= 0) pick(items[active]);
              else { onSubmit?.(value); setFocused(false); }
            }
            if (e.key === 'Escape') { if (open) setFocused(false); else onChange(''); }
          }}
          className={cn('min-w-0 flex-1 bg-transparent outline-none placeholder:text-content-placeholder [&::-webkit-search-cancel-button]:hidden', s.text)}
          data-id={`${dataId}-input`}
        />
        {loading ? (
          <Icon glyph={IconLoading02Line} size={s.icon} className="shrink-0 animate-spin text-content-neutral-light" />
        ) : (
          value && (
            <button
              type="button"
              aria-label="Xoá từ khoá"
              onClick={() => { onChange(''); inputRef.current?.focus(); }}
              className="pressable flex shrink-0 animate-pop items-center rounded-full text-content-placeholder hover:text-content-neutral-base"
              data-id={`${dataId}-clear`}
            >
              <Icon glyph={IconXCircleSolid} size={s.icon} />
            </button>
          )
        )}
      </div>

      {open && (
        <ul
          id={listId}
          role="listbox"
          aria-label={showRecent ? 'Tìm gần đây' : 'Gợi ý'}
          onMouseDown={(e) => e.preventDefault()}
          className="glass absolute inset-x-0 top-full z-40 mt-2 flex max-h-80 origin-top animate-scale-in flex-col overflow-auto rounded-base border border-border-popover-subtle bg-bg-popover p-1.5 shadow-popover"
          data-id={`${dataId}-list`}
        >
          {showRecent && <li className="px-3 pt-1.5 pb-1 text-caps-s font-medium text-content-neutral-light uppercase">Tìm gần đây</li>}
          {items.map((it, i) => (
            <li
              key={it.id}
              id={`${listId}-${i}`}
              role="option"
              aria-selected={i === active}
              onMouseMove={() => setActive(i)}
              onClick={() => pick(it)}
              data-id={`${dataId}-option-${it.id}`}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-sm px-3 py-2 text-body-base text-content-neutral-base transition-colors duration-(--motion-fast) ease-standard',
                i === active ? 'bg-bg-neutral-flat-hover' : 'bg-bg-neutral-flat',
              )}
            >
              <Icon glyph={it.icon ?? IconSearchMdLine} size={16} className="shrink-0 text-content-neutral-light" />
              <span className="min-w-0 flex-1 truncate">
                <Highlight text={it.label} query={value} />
              </span>
              {it.category && <span className="shrink-0 text-body-small text-content-neutral-light">{it.category}</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
