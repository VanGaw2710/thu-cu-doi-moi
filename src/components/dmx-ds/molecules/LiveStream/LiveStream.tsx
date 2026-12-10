'use client';

import { useEffect, useRef } from 'react';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';

export interface LiveSession {
  title: string;
  /** "1,2K đang xem" */
  viewers: string;
  /** Video phát tự động không tiếng */
  src: string;
}

interface LiveStreamProps {
  /** Phiên đang phát — ngành khai báo phiên mới có. `null` = chưa có phiên */
  live: LiveSession | null;
  /** `tile` = ô trong khối Danh mục trang chủ · `overlay` = thẻ nổi góc dưới trái mọi trang */
  variant?: 'tile' | 'overlay';
  /** Chỉ overlay — `open` hiện đủ · `peek` cuộn xuống → nép vào mép trái chỉ ló 16px (QC 2026-10-19) · `tucked` trang chủ chưa cuộn qua ô Livestream → giấu hẳn (QC 2026-10-22) */
  state?: 'open' | 'peek' | 'tucked';
  /** Chỉ overlay — khoảng cách đáy (px): cao thanh điều hướng / thanh so sánh / thanh mua PDP + 12 */
  bottom?: number;
  /** Chỉ overlay — `fixed` = neo màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  onOpen?: () => void;
  /** Chỉ overlay — nút X tắt cho cả phiên duyệt */
  onClose?: () => void;
}

/** Nhãn LIVE đỏ */
function LiveBadge({ dataId }: { dataId: string }) {
  return (
    <span data-id={dataId} className="inline-flex h-5 items-center gap-xs rounded-sm bg-error px-1.5 text-xs font-bold text-text-inverse">
      <span aria-hidden className="size-1.5 rounded-full bg-bg-surface" />
      LIVE
    </span>
  );
}

/**
 * Livestream Core Flow — 1 phiên DỰNG (ngành Tivi, video demo), 2 dạng:
 * · `tile` — ô trong khối Danh mục trang chủ (desktop), tỉ lệ 200:306 bo 16: video tự phát không tiếng, LIVE đỏ + số người xem, tên phiên 2 dòng.
 *   Chưa có phiên → ô gạch chéo "Livestream chưa có phiên".
 * · `overlay` — thẻ nổi góc dưới trái MỌI trang (QC 2026-10-15), CHỈ hiện khi có phiên: rộng 140 / 96 (mobile), bo 12 / 8, bóng đổ, nằm trên thanh điều hướng /
 *   thanh so sánh / thanh mua PDP; nút X tắt cho cả phiên duyệt. Trang chủ: giấu khi ô Livestream còn trên màn hình, cuộn qua thì hiện (QC 2026-10-20/22);
 *   cuộn xuống → nép mép trái chỉ ló 16px, cuộn lên trả về (QC 2026-10-19). Ẩn khi mở Trợ lý toàn màn hình.
 * Viết lại từ `home-live` (DMXHome) + `live-mini` (DMX Core Flow v-pre-AI.dc.html) — 2026-10-29.
 */
export function LiveStream({ live, variant = 'tile', state = 'open', bottom = 12, position = 'fixed', onOpen, onClose }: LiveStreamProps) {
  const video = useRef<HTMLVideoElement>(null);
  // React không gắn thuộc tính muted → trình duyệt chặn autoplay; đặt muted rồi play() bằng tay (QC 2026-10-14 đợt 7)
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, [live]);

  if (variant === 'tile') {
    return (
      <div data-id="home-live" className="relative aspect-200/306 min-w-0 overflow-hidden rounded-2xl bg-cf-live-bg">
        {live ? (
          <button type="button" data-id="home-live-player" aria-label={`Xem livestream: ${live.title}`} onClick={onOpen} className="absolute inset-0 block size-full cursor-pointer text-left">
            <video ref={video} src={live.src} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 block size-full object-cover" />
            {/* Phủ tối đầu + chân ảnh cho chữ trắng đọc được */}
            <span aria-hidden className="absolute inset-0 bg-linear-to-b from-bg-inverse/35 to-transparent to-22%" />
            <span aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-45% via-bg-inverse/60 via-70% to-bg-inverse/88" />
            <span className="absolute top-sm left-sm flex items-center gap-1.5">
              <LiveBadge dataId="home-live-badge" />
              <span data-id="home-live-viewers" className="inline-flex h-5 items-center rounded-sm bg-bg-inverse/50 px-1.5 text-xs text-text-inverse">
                {live.viewers}
              </span>
            </span>
            <span data-id="home-live-title" className="absolute inset-x-2.5 bottom-2.5 line-clamp-2 text-sm font-semibold text-text-inverse">
              {live.title}
            </span>
          </button>
        ) : (
          <div
            data-id="home-live-empty"
            className="absolute inset-0 flex flex-col items-center justify-center gap-xs bg-[repeating-linear-gradient(135deg,var(--color-bg-subtle)_0_12px,var(--color-border-light)_12px_24px)] p-md text-center text-xs text-cf-ink-2"
          >
            Livestream
            <br />
            chưa có phiên
          </div>
        )}
      </div>
    );
  }

  // Overlay: không có phiên → không hiện gì
  if (!live) return null;
  const shift = state === 'tucked' ? '-translate-x-[calc(100%_+_44px)] invisible pointer-events-none lg:-translate-x-[calc(100%_+_56px)]' : state === 'peek' ? '-translate-x-[calc(100%_-_4px)] lg:-translate-x-[calc(100%_+_8px)]' : '';
  return (
    <div
      data-id="live-mini"
      // Khoảng cách đáy theo các thanh đang hiện — giá trị động
      style={{ bottom }}
      className={`${position === 'fixed' ? 'fixed' : 'absolute'} left-md z-40 aspect-200/306 w-24 animate-v2-fade overflow-hidden rounded-md bg-cf-live-bg shadow-cf-live transition-[bottom,transform] duration-260 ease-zen lg:left-xl lg:w-35 lg:rounded-lg ${shift}`}
    >
      <button type="button" data-id="live-mini-player" aria-label={`Xem livestream: ${live.title}`} onClick={onOpen} className="absolute inset-0 block size-full cursor-pointer text-left">
        <video ref={video} src={live.src} autoPlay muted loop playsInline aria-hidden className="absolute inset-0 block size-full object-cover" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-b from-bg-inverse/35 to-transparent to-30%" />
        <span aria-hidden className="absolute inset-0 bg-linear-to-b from-transparent from-50% to-bg-inverse/85" />
        <span className="absolute top-sm left-sm">
          <LiveBadge dataId="live-mini-badge" />
        </span>
        <span className="absolute inset-x-sm bottom-sm flex flex-col gap-0.5 text-text-inverse">
          <span data-id="live-mini-viewers" className="truncate text-xs opacity-90">
            {live.viewers}
          </span>
          <span data-id="live-mini-title" className="line-clamp-2 text-xs font-semibold">
            {live.title}
          </span>
        </span>
      </button>
      <button
        type="button"
        data-id="live-mini-close"
        aria-label="Tắt livestream"
        onClick={onClose}
        className="absolute top-xs right-xs z-1 flex size-7 cursor-pointer items-center justify-center rounded-full bg-bg-inverse/50 text-text-inverse hover:bg-bg-inverse/70"
      >
        <CloseIcon className="size-4" />
      </button>
    </div>
  );
}
