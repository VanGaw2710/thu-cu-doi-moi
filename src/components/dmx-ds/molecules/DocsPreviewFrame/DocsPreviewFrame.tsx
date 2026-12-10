'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconArrowUpRightLine, IconRefreshCw01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { IconButton } from '@/components/dmx-ds/atoms/IconButton/IconButton';

// Sản phẩm chỉ có 2 bố cục desktop · mobile — không có biến thể tablet (QC 2026-10-28)
type Device = 'desktop' | 'mobile';

// Bề ngang khung giả lập — component dựng đúng cỡ này rồi thu nhỏ vừa cột nội dung (chỉ thu khi khung rộng hơn cột).
// Breakpoint sm…2xl đọc `data-device` (globals.css), KHÔNG đọc bề ngang → desktop dựng được đúng bề ngang thật của khối trên trang
// (cột trái PDP 832, buybox 400…) ở tỉ lệ 100% thay vì cả trang 1440 thu còn ~45% (QC 2026-10-28)
const LABEL: Record<Device, string> = { desktop: 'Desktop', mobile: 'Mobile 375' };

interface DocsPreviewFrameProps {
  /** Component cần xem — render THẲNG trong trang docs (không iframe, QC 2026-10-28) */
  children: ReactNode;
  /** Demo riêng khi chọn Mobile (vd bộ lọc: desktop cột trái · mobile bottom sheet). Bỏ trống = dùng `children` */
  mobileChildren?: ReactNode;
  /** Trang trần `/preview/…` cho nút mở tab mới */
  src: string;
  title: string;
  /** Tiền tố `data-id` — sinh `${dataId}-frame`, `${dataId}-device-{desktop|mobile}` */
  dataId: string;
  /** Chiều cao tối thiểu (px, theo cỡ thật trước khi thu nhỏ) cho component nổi / popup */
  minHeight?: number;
  /** Trang dài: khung giữ cao tối đa này rồi cuộn bên trong */
  maxHeight?: number;
  /** Nằm trong DocsTabs — bỏ viền / lề ngoài */
  flush?: boolean;
  /** Bề ngang desktop thật của khối trên trang (px) — mặc định cả trang 1440 */
  desktopWidth?: number;
  /** Thiết bị mục này có thật — 1 thiết bị thì chỉ còn 1 nút (vd cột lọc chỉ desktop, bottom sheet chỉ mobile — QC 2026-10-28) */
  devices?: Device[];
  /** Khung đúng 1 màn hình thật (desktop 900 · mobile 812 cao) — cho popup / sheet phủ màn hình (QC 2026-10-28) */
  viewport?: boolean;
  /** false = biến thể tĩnh: hiển thị để đọc rule / chép code, không bấm được (`inert`). Mặc định tương tác */
  interactive?: boolean;
}

// Cao 1 màn hình thật khi `viewport` — desktop 1440×900 · mobile 375×812
const SCREEN_H: Record<Device, number> = { desktop: 900, mobile: 812 };

/**
 * Khung xem trước kiểu Storybook: chọn thiết bị · khung tự cao theo nội dung · mở tab mới · tải lại (dựng lại component).
 * Component nằm ngay trong DOM trang (soi / ghi chú QC được trên chính component). `transform` của khung làm `position: fixed`
 * bên trong (popup, thanh mua) neo vào khung thay vì màn hình.
 */
export function DocsPreviewFrame({
  children,
  mobileChildren,
  src,
  title,
  dataId,
  minHeight = 160,
  maxHeight = 1600,
  flush = false,
  desktopWidth = 1440,
  devices = ['desktop', 'mobile'],
  viewport = false,
  interactive = true,
}: DocsPreviewFrameProps) {
  const WIDTH: Record<Device, number> = { desktop: desktopWidth, mobile: 375 };
  const [device, setDevice] = useState<Device>(devices[0]);
  const [box, setBox] = useState(0);
  const [height, setHeight] = useState(minHeight);
  const [nonce, setNonce] = useState(0);
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);

  // Đang xem docs trên điện thoại → mặc định khung Mobile (khung 1440 thu còn ~23%, không đọc được)
  useEffect(() => {
    if (window.innerWidth < 768 && devices.includes('mobile')) setDevice('mobile');
  }, []);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setBox(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Khung cao theo nội dung (ảnh / font tải sau, mở rộng khi bấm) — quá maxHeight thì cuộn bên trong
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(viewport ? SCREEN_H[device] : Math.max(minHeight, el.scrollHeight)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [device, nonce, minHeight, viewport]);

  const width = WIDTH[device];
  const scale = box ? Math.min(1, box / width) : 1;

  return (
    <div data-id={dataId} className={flush ? '' : 'my-lg overflow-hidden rounded-2xl border border-docs-line'}>
      {/* Thanh công cụ theo ZEN Kaiz (2026-11-03): nền surface · cụm thiết bị kiểu Segmented nhỏ */}
      <div className="flex flex-wrap items-center gap-sm border-b border-docs-line bg-bg-surface px-md py-sm">
        <div role="group" aria-label="Cỡ màn hình" className="flex gap-0.5 rounded-full bg-docs-subtle p-0.5">
          {devices.map((d) => (
            <button
              key={d}
              type="button"
              data-id={`${dataId}-device-${d}`}
              aria-pressed={device === d}
              onClick={() => setDevice(d)}
              className={`h-7 cursor-pointer rounded-full px-md text-xs font-semibold transition-[color,background-color,scale] duration-200 ease-zen active:scale-95 ${
                device === d ? 'bg-bg-surface text-docs-ink shadow-card ring-1 ring-docs-line' : 'text-docs-ink-3 hover:text-docs-ink-2'
              }`}
            >
              {LABEL[d]}
            </button>
          ))}
        </div>
        <span className="ml-auto text-xs text-docs-ink-3 tabular-nums">
          {width}px · {Math.round(scale * 100)}%
        </span>
        <IconButton label="Tải lại" size="xs" dataId={`${dataId}-reload-btn`} onClick={() => setNonce((n) => n + 1)}>
          <IconRefreshCw01Line className="size-4" />
        </IconButton>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          data-id={`${dataId}-open-link`}
          aria-label="Mở trong tab mới"
          className="flex size-6 items-center justify-center rounded-full text-text-primary hover:bg-bg-surface"
        >
          <IconArrowUpRightLine className="size-4" />
        </a>
      </div>
      {/* Thanh công cụ ở trên theo sáng / tối của docs; vùng dựng component luôn sáng — sản phẩm chỉ có light (QC 2026-10-29) */}
      {/* Chừa 24 trên / dưới để component không dính sát mép khung (QC 2026-11-04) — trừ khung 1 màn hình `viewport` */}
      <div ref={wrap} data-light-scope className={`flex justify-center bg-bg-page ${viewport ? '' : 'py-xl'}`}>
        {/* Kích thước khung tính từ bề ngang thiết bị × tỉ lệ thu — giá trị động */}
        <div className="overflow-x-hidden overflow-y-auto" style={{ width: width * scale, height: Math.min(height, maxHeight) * scale }}>
          <div style={{ width: width * scale, height: height * scale }}>
            <div
              key={nonce}
              ref={frame}
              role="group"
              aria-label={title}
              data-device={device}
              data-id={`${dataId}-frame`}
              inert={!interactive}
              className={`origin-top-left bg-bg-page text-sm leading-normal font-normal text-text-primary ${viewport ? 'relative overflow-hidden' : ''}`}
              style={{ width, minHeight: viewport ? SCREEN_H[device] : minHeight, height: viewport ? SCREEN_H[device] : undefined, transform: `scale(${scale})` }}
            >
              {device === 'mobile' && mobileChildren !== undefined ? mobileChildren : children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
