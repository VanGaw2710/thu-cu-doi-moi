'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { IconCameraLine, IconChevronLeftLineMedium, IconChevronRightLineMedium, IconPlaySolid, IconRefreshCw01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import { maskName, reviewsFor } from '@/data/dmx-ds/coreflow/trust';

interface PDPGalleryProps {
  product: CoreProduct;
  /** Nhãn xếp hạng góc trái trên ảnh — đúng nhãn của SP ngoài listing (BRD BR-06, vd "Top 5 bán chạy trong tháng") + icon SVG trong public/. Không nhãn thì ẩn hẳn */
  edge?: { text: string; icon: string };
  /** Video ô đầu gallery (prototype: chỉ ngành tivi có video demo — QC 2026-10-16). Bỏ trống = không có ô video */
  video?: string;
  /** Bấm dải bình luận chạy trên ảnh → cuộn tới khối Đánh giá */
  onReviews?: () => void;
  /** Tự chuyển ảnh mỗi 5s (dừng khi rê chuột · khi khách đã tự chuyển ảnh — QC 2026-11-09 · tắt khi prefers-reduced-motion). Mặc định bật */
  autoplay?: boolean;
  /** Trạng thái mở sẵn (biến thể tĩnh ở docs): ảnh · xoay 360° · khung "Ảnh tại siêu thị" */
  defaultView?: 'photo' | '360' | 'real';
}

const REAL_COUNT = 5;

/**
 * Gallery PDP: khung 3:2 (QC 2026-10-18) · 2 nút chevron đi vòng trong nhóm đang xem · bộ đếm · nhãn góc · 6 bình luận 4–5★ chạy lên ở góc dưới phải
 * (bấm → khối Đánh giá) · dải thumb cuộn ngang + ô "360°" (kéo ngang / phím ←→ xoay — DỰNG: khung xoay là ảnh gallery) + ô "Ảnh tại siêu thị"
 * (bấm mở 5 ô ảnh khách chụp — DỰNG, khung giữ chỗ, QC 2026-10-20). Ảnh gallery THẬT (staging): ảnh thumb 600×600 của SP lên đầu rồi tới ảnh chi tiết.
 * Có `video` → ô 0 là video tự chạy (tắt tiếng), hết video sang ảnh 1. Mobile không bo (trang đặt tràn sát mép — prototype galM −8px); desktop bo 20 + viền mảnh.
 * Viết lại từ `pdp-gallery` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI, 2026-10-28; đối chiếu lại QC 2026-10-29).
 */
export function PDPGallery({ product: p, edge, video, onReviews, autoplay = true, defaultView = 'photo' }: PDPGalleryProps) {
  // Ảnh thumb 600×600 của SP luôn sống trên CDN → đặt lên đầu, bỏ ảnh trùng (prototype `gal`)
  const imgs = [p.image, ...p.gallery].filter((u, k, a) => u && a.indexOf(u) === k);
  // Ô 0 = video (nếu có) → tổng ô = ảnh + 1, ảnh dời +1
  const vOff = video ? 1 : 0;
  const total = imgs.length + vOff;
  const [i, setI] = useState(0); // ô đang xem trong [video?, ...imgs]
  const onVideo = !!video && i === 0;
  const img = imgs[Math.max(0, i - vOff)];
  const [real, setReal] = useState<number | null>(null);
  const [realOpen, setRealOpen] = useState(defaultView === 'real');
  const [v360, setV360] = useState(defaultView === '360');
  const [hold, setHold] = useState(false);
  // QC 2026-11-09: khách tự chuyển media (thumb / chevron / chạm khung) → dừng tự chạy tới khi đổi SP (component remount)
  const [userStop, setUserStop] = useState(false);
  // QC 2026-11-09: nút X góc trên-trái khung bình luận — ẩn tới khi tải lại trang, không lưu
  const [cmtOff, setCmtOff] = useState(false);
  const [f, setF] = useState(0); // khung đang xem khi xoay 360°
  const drag = useRef<{ x: number; f: number } | null>(null);

  const reviews = reviewsFor(p);
  const reviewCount = reviews.length;
  // QC 2026-11-16 (#10): dải bình luận chỉ hiện khi SP có > 3 đánh giá tốt (4–5★ có nội dung)
  const good = reviews.filter((r) => r.stars >= 4 && r.text);
  const cmts = (good.length > 3 ? good : [])
    .slice(0, 6)
    .map((r) => ({ initial: r.name[0], name: maskName(r.name), text: r.text }));

  useEffect(() => {
    // Đang chiếu video → chờ video hết (onEnded) mới sang ảnh
    if (!autoplay || hold || userStop || v360 || onVideo || real != null || total < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % total), 5000);
    return () => clearInterval(t);
  }, [autoplay, hold, userStop, v360, onVideo, real, total]);

  const step = (d: number) => {
    setUserStop(true);
    if (real != null) setReal((real + d + REAL_COUNT) % REAL_COUNT);
    else setI((i + d + total) % total);
  };
  const onDown = (e: PointerEvent) => {
    drag.current = { x: e.clientX, f };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent) => {
    if (!drag.current) return;
    const n = Math.round((e.clientX - drag.current.x) / 24);
    setF((((drag.current.f - n) % imgs.length) + imgs.length) % imgs.length);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') setF((f - 1 + imgs.length) % imgs.length);
    if (e.key === 'ArrowRight') setF((f + 1) % imgs.length);
  };
  // Đang chọn = viền xanh 1px (QC 2026-10-18 của prototype — trước đen 2px), không đổi nền
  const ring = (on: boolean) => (on ? 'ring-action' : 'ring-border-light');
  const tile = (on: boolean) =>
    `flex size-16 flex-none cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg bg-bg-surface p-1 text-xs font-medium ring-1 ring-inset ${ring(on)} ${on ? 'text-link' : 'text-text-primary'}`;
  // Khung giữ chỗ "Ảnh tại siêu thị" — sọc chéo xám như prototype
  const stripe = 'bg-[repeating-linear-gradient(135deg,var(--color-bg-subtle)_0_8px,var(--color-border-light)_8px_16px)]';

  return (
    <section data-id="pdp-gallery" className="flex flex-col gap-sm">
      <div
        data-id="pdp-gallery-main"
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onTouchStart={() => setUserStop(true)}
        // Mobile không bo (trang tự cho ảnh tràn sát mép); desktop bo 20 + viền mảnh (prototype galR / galShadow)
        className="relative flex aspect-3/2 items-center justify-center overflow-hidden bg-bg-surface lg:rounded-cf-section lg:ring-1 lg:ring-border-light lg:ring-inset"
      >
        {real == null && !onVideo && <img src={img} alt={p.name} className="relative size-full object-contain" />}
        {real == null && onVideo && (
          <video
            data-id="pdp-gallery-video"
            src={video}
            autoPlay
            muted
            playsInline
            controls
            onEnded={() => total > 1 && !userStop && setI(1)}
            aria-label={`Video ${p.name}`}
            className="relative size-full bg-bg-inverse object-contain"
          />
        )}
        {real != null && (
          <div data-id="pdp-gallery-real-view" role="img" aria-label={`Ảnh tại siêu thị ${real + 1} — chưa có ảnh`} className={`absolute inset-0 flex items-center justify-center ${stripe}`}>
            <span className="rounded-lg bg-bg-surface px-2.5 py-xs font-mono text-xs text-cf-ink-2">Ảnh tại siêu thị {real + 1} · chưa có ảnh</span>
          </div>
        )}
        {v360 && (
          <div
            data-id="pdp-gallery-360-view"
            role="slider"
            tabIndex={0}
            aria-label="Xoay ảnh 360 độ — kéo ngang hoặc dùng phím mũi tên"
            aria-valuemin={1}
            aria-valuemax={imgs.length}
            aria-valuenow={f + 1}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onKeyDown={onKey}
            className="absolute inset-0 z-4 flex cursor-grab touch-pan-y items-center justify-center bg-bg-surface select-none"
          >
            <img src={imgs[f]} alt={p.name} draggable={false} className="pointer-events-none size-full object-contain" />
            <span aria-hidden className="pointer-events-none absolute bottom-md left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-bg-inverse/55 px-md py-1.5 text-xs font-medium whitespace-nowrap text-text-inverse">
              <IconRefreshCw01Line className="size-3.5" />
              Kéo để xoay 360°
            </span>
          </div>
        )}
        {edge && (
          <span data-id="pdp-gallery-badge" className="pointer-events-none absolute top-sm left-sm flex items-center gap-xs rounded-full bg-bg-surface px-sm py-xs text-xs font-bold text-edge-label shadow-edge-badge">
            <img src={edge.icon} alt="" aria-hidden width={16} height={16} className="size-4 flex-none" />
            {edge.text}
          </span>
        )}
        {!v360 && (
          <span data-id="pdp-gallery-counter" className="absolute right-md bottom-md rounded-full bg-bg-inverse/55 px-2.5 py-xs text-xs text-text-inverse backdrop-blur-lg">
            {real != null ? `Ảnh tại siêu thị ${real + 1}/${REAL_COUNT}` : `${i + 1}/${total}`}
          </span>
        )}
        {!v360 && (real != null || total > 1) && (
          <>
            <button
              type="button"
              data-id="pdp-gallery-prev"
              aria-label="Ảnh trước"
              onClick={() => step(-1)}
              className="absolute top-1/2 left-md z-3 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-surface/90 text-text-primary shadow-popover ring-1 ring-rating-empty ring-inset hover:text-link"
            >
              <IconChevronLeftLineMedium className="size-5" />
            </button>
            <button
              type="button"
              data-id="pdp-gallery-next"
              aria-label="Ảnh tiếp"
              onClick={() => step(1)}
              className="absolute top-1/2 right-md z-3 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-surface/90 text-text-primary shadow-popover ring-1 ring-rating-empty ring-inset hover:text-link"
            >
              <IconChevronRightLineMedium className="size-5" />
            </button>
          </>
        )}
        {!v360 && real == null && cmts.length > 0 && !cmtOff && (
          <>
          <button
            type="button"
            data-id="pdp-gallery-comments"
            onClick={onReviews}
            aria-label={`Xem ${reviewCount} đánh giá sản phẩm`}
            className="absolute right-md bottom-12 z-2 h-[min(9.5rem,calc(50%_-_4.5rem))] w-[min(16.5rem,58%)] cursor-pointer overflow-hidden text-left mask-t-from-68%"
          >
            <span aria-hidden className="flex animate-cf-ticker flex-col gap-1.5 motion-reduce:animate-none">
              {[...cmts, ...cmts].map((c, k) => (
                <span key={k} data-id="pdp-gallery-comment" className="flex items-start gap-1.5 rounded-xl bg-bg-inverse/55 py-1.5 pr-2.5 pl-1.5 text-text-inverse backdrop-blur-md">
                  <span className="flex size-5 flex-none items-center justify-center rounded-full bg-action text-xs font-semibold">{c.initial}</span>
                  <span className="line-clamp-2 min-w-0 text-xs">
                    <b className="font-semibold">{c.name}</b> {c.text}
                  </span>
                </span>
              ))}
            </span>
          </button>
          {/* QC 2026-11-09: X 28px góc trên-TRÁI khung bình luận (góc phải trùng chevron Ảnh tiếp ở mobile) — X thường, không vòng tròn */}
          <button
            type="button"
            data-id="pdp-gallery-comments-close"
            aria-label="Ẩn bình luận"
            onClick={(e) => {
              e.stopPropagation();
              setCmtOff(true);
            }}
            className="absolute right-[calc(var(--spacing-md)_+_min(16.5rem,58%)_-_1.75rem)] bottom-[calc(3rem_+_min(9.5rem,calc(50%_-_4.5rem))_+_0.25rem)] z-3 flex size-7 cursor-pointer items-center justify-center rounded-full bg-bg-inverse/55 text-text-inverse backdrop-blur-md hover:bg-bg-inverse/75"
          >
            <CloseIcon className="size-3" />
          </button>
          </>
        )}
      </div>

      <div data-id="pdp-gallery-thumbs" className="flex items-center gap-sm">
        <div data-id="pdp-gallery-thumbs-product" className="no-scrollbar flex min-w-0 flex-1 gap-sm overflow-x-auto">
          {[...(video ? [{ src: imgs[0], isVideo: true }] : []), ...imgs.map((src) => ({ src, isVideo: false }))].map((t, k) => {
            const on = real == null && !v360 && k === i;
            return (
              <button
                key={k}
                type="button"
                // Ô video không đánh số — ảnh giữ id `-thumb-{n}` đếm từ ảnh đầu
                data-id={t.isVideo ? 'pdp-gallery-thumb-video-btn' : `pdp-gallery-thumb-${k + 1 - vOff}`}
                aria-label={t.isVideo ? 'Video' : `Ảnh ${k + 1 - vOff}`}
                aria-pressed={on}
                onClick={() => {
                  setUserStop(true);
                  setReal(null);
                  setV360(false);
                  setI(k);
                }}
                className={`relative size-16 flex-none cursor-pointer rounded-lg bg-bg-surface p-1 ring-1 ring-inset ${ring(on)}`}
              >
                <img src={t.src} alt="" className="size-full object-contain" />
                {t.isVideo && (
                  <span data-id="pdp-gallery-thumb-video" aria-hidden className="absolute inset-0 flex items-center justify-center rounded-[inherit] bg-bg-inverse/35">
                    <span className="flex size-6 items-center justify-center rounded-full bg-bg-surface/90 text-text-primary">
                      <IconPlaySolid className="ml-0.5 size-3.5" />
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          data-id="pdp-gallery-360"
          aria-pressed={v360}
          onClick={() => {
            setReal(null);
            setV360(!v360);
          }}
          className={tile(v360)}
        >
          <IconRefreshCw01Line className="size-5" />
          360°
        </button>
        <button type="button" data-id="pdp-gallery-real" aria-expanded={realOpen} onClick={() => setRealOpen(!realOpen)} className={tile(realOpen)}>
          <IconCameraLine className="size-5" />
          {/* QC 2026-11-10: ngắt đúng 2 dòng "Ảnh tại / siêu thị" */}
          <span className="text-center leading-3.5">
            <span className="whitespace-nowrap">Ảnh tại</span> <span className="whitespace-nowrap">siêu thị</span>
          </span>
        </button>
        {realOpen && (
          <div data-id="pdp-gallery-thumbs-real" className="no-scrollbar flex flex-none gap-sm overflow-x-auto">
            {Array.from({ length: REAL_COUNT }, (_, k) => (
              <button
                key={k}
                type="button"
                data-id={`pdp-gallery-real-${k + 1}`}
                aria-label={`Ảnh tại siêu thị ${k + 1}`}
                aria-pressed={real === k}
                onClick={() => {
                  setV360(false);
                  setReal(k);
                }}
                className={`flex size-16 flex-none cursor-pointer items-center justify-center rounded-lg ring-1 ring-inset ${stripe} ${ring(real === k)}`}
              >
                <span aria-hidden className="rounded-sm bg-bg-surface px-xs text-xs text-cf-ink-2">
                  {k + 1}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
