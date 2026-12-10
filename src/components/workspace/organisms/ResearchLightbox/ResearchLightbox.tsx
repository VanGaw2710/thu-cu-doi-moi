'use client';

/**
 * DỰNG — xem ảnh toàn màn hình cho trang Research (ZEN FREE không có lightbox; port lightbox của kho aid-ideation-workflow).
 * Bọc nội dung trang (children vẫn render ở server): bắt click mọi phần tử `[data-lb="<chỉ số>"]` (ảnh, chip dẫn chứng, thumbnail đánh giá).
 * Phím: ← → đổi ảnh · Esc đóng · bấm nền đóng. Mở thì focus nút đóng, đóng trả focus về chỗ đã bấm.
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { IconArrowUpRightLine, IconChevronLeftLineSmall, IconChevronRightLineSmall, IconXSmallLine } from '@/components/zen/atoms/Icon/icons';
import { PLATFORM_LABEL, viewLinkLabel, type ResearchItem } from '@/lib/research-view';

export type ResearchLightboxProps = { items: ResearchItem[]; children: ReactNode; dataId?: string };

export function ResearchLightbox({ items, children, dataId = 'research-lightbox' }: ResearchLightboxProps) {
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => {
    setIndex(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i == null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (index == null) return;
    dialogRef.current?.querySelector<HTMLButtonElement>(`[data-id="${dataId}-close"]`)?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowRight') step(1);
      else if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, close, step, dataId]);

  const onClick = (e: React.MouseEvent) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-lb]');
    const i = el ? Number(el.dataset.lb) : NaN;
    if (!el || !Number.isInteger(i) || !items[i]) return;
    e.preventDefault();
    opener.current = el;
    setIndex(i);
  };

  const it = index != null ? items[index] : null;

  return (
    <div data-id={`${dataId}-scope`} onClick={onClick} className="contents">
      {children}
      {it && index != null && (
        <div
          ref={dialogRef}
          data-id={dataId}
          role="dialog"
          aria-modal="true"
          aria-label={`Ảnh ${index + 1} / ${items.length}: ${it.app}`}
          className="fixed inset-0 z-50 flex animate-fade-in flex-col gap-3 bg-bg-overlay p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="flex min-h-0 flex-1 items-center justify-center gap-3" onClick={(e) => e.target === e.currentTarget && close()}>
            <IconButton dataId={`${dataId}-prev`} icon={IconChevronLeftLineSmall} label="Ảnh trước (←)" level="tertiary" size="md" onClick={() => step(-1)} />
            <img
              key={it.image}
              src={it.image}
              alt={it.alt || it.app}
              className="max-h-full max-w-full min-w-0 animate-scale-in rounded-lg object-contain shadow-popover"
            />
            <IconButton dataId={`${dataId}-next`} icon={IconChevronRightLineSmall} label="Ảnh sau (→)" level="tertiary" size="md" onClick={() => step(1)} />
          </div>
          <div data-id={`${dataId}-caption`} className="mx-auto flex max-w-3xl items-center gap-3 rounded-full bg-bg-surface py-2 pr-2 pl-4 shadow-popover">
            <span className="shrink-0 font-mono text-body-small text-content-neutral-light">
              {index + 1}/{items.length}
            </span>
            <span className="min-w-0 truncate text-body-base font-medium text-content-neutral-strongest">
              {it.id ? `${it.id} · ` : ''}
              {it.app}
            </span>
            <span className="shrink-0">
              <Badge size="xs" tone={it.step != null ? 'orange' : 'neutral'}>
                {it.step != null ? `Bước ${it.step}` : (PLATFORM_LABEL[it.platform] ?? it.platform)}
              </Badge>
            </span>
            <a
              data-id={`${dataId}-link`}
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-0.5 text-body-small text-content-hyperlink hover:underline"
            >
              {viewLinkLabel(it.platform)}
              <Icon glyph={IconArrowUpRightLine} size={12} />
            </a>
            <IconButton dataId={`${dataId}-close`} icon={IconXSmallLine} label="Đóng (Esc)" level="flat" size="sm" onClick={close} />
          </div>
        </div>
      )}
    </div>
  );
}
