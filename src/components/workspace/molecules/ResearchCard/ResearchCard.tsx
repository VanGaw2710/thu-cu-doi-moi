/**
 * DỰNG — 1 ảnh tham chiếu trong tab Research (port `.card` của kho aid-ideation-workflow).
 * Ảnh là nút `data-lb` = chỉ số ảnh trong trang → ResearchLightbox bắt click mở toàn màn hình. Dưới ảnh: id R… + tên app · badge bước / nguồn · link bản gốc.
 * Server component (không state) — dùng được trong trang server.
 */
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconArrowUpRightLine } from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';
import type { Tone } from '@/components/zen/lib/tones';
import { assetSrcSet, PLATFORM_LABEL, viewLinkLabel, type ResearchItem } from '@/lib/research-view';

/** Màu badge theo nguồn (giữ như kho cũ) */
export const PLATFORM_TONE: Record<string, Tone> = { ios: 'blue', web: 'green', cg: 'teal', tgdd: 'yellow', dmx: 'yellow', tz: 'yellow', cps: 'violet', fpt: 'violet' };

export type ResearchCardProps = {
  item: ResearchItem;
  /** Chỉ số ảnh trong trang (thứ tự section → ảnh) — khoá mở lightbox */
  index: number;
  /** Section `layout: flow` — thẻ rộng cố định trong dải cuộn ngang */
  flow?: boolean;
  dataId?: string;
};

export function ResearchCard({ item, index, flow, dataId = 'research-card' }: ResearchCardProps) {
  return (
    <article data-id={dataId} className={cn('flex flex-col gap-2', flow && 'w-52 shrink-0')}>
      <button
        type="button"
        data-lb={index}
        data-id={`${dataId}-image`}
        title="Bấm để xem toàn màn hình"
        className="pressable relative block overflow-hidden rounded-lg bg-bg-surface shadow-action transition-[translate,box-shadow] duration-(--motion-slow) ease-spring after:pointer-events-none after:absolute after:inset-0 after:rounded-lg after:ring-1 after:ring-border-neutral-pale after:ring-inset after:content-[''] hover:-translate-y-1 hover:shadow-bottom-2"
      >
        <img
          src={item.image}
          srcSet={assetSrcSet(item.image)}
          sizes={flow ? '208px' : '(min-width: 1440px) 320px, 260px'}
          alt={item.alt || item.app}
          loading="lazy"
          className="block h-auto w-full"
        />
      </button>
      <div className="flex flex-col gap-1 px-0.5">
        <div className="flex items-center justify-between gap-2">
          <h5 data-id={`${dataId}-app`} className="min-w-0 truncate text-body-base font-bold text-content-neutral-strongest">
            {item.id && <span className="font-mono text-body-small font-medium text-content-neutral-light">{item.id} </span>}
            {item.app}
          </h5>
          <span className="shrink-0">
            {item.step != null ? (
              <Badge dataId={`${dataId}-step`} tone="orange" size="xs">{`Bước ${item.step}`}</Badge>
            ) : (
              <Badge dataId={`${dataId}-platform`} tone={PLATFORM_TONE[item.platform] ?? 'neutral'} size="xs">
                {PLATFORM_LABEL[item.platform] ?? item.platform}
              </Badge>
            )}
          </span>
        </div>
        <a
          data-id={`${dataId}-link`}
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 self-start text-body-small text-content-hyperlink hover:underline"
        >
          {viewLinkLabel(item.platform)}
          <Icon glyph={IconArrowUpRightLine} size={12} />
        </a>
      </div>
    </article>
  );
}
