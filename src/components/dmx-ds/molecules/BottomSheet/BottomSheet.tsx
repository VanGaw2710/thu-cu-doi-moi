'use client';

import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react';

interface BottomSheetProps {
  /** Tiêu đề 18/600 — cũng là tên hộp thoại cho trình đọc màn hình */
  title: string;
  /** Dòng phụ xám dưới tiêu đề */
  description?: string;
  /** Đóng (X · bấm nền · Esc · kéo thanh nắm xuống) — gọi SAU hiệu ứng đóng 220ms (giảm chuyển động thì gọi ngay) */
  onClose: () => void;
  /** Đáy cố định ngoài vùng cuộn — nhiều nút xếp 1 hàng chia đều, 1 nút full ngang */
  footer?: ReactNode;
  /** Thân cuộn (Card 01, Card 02 …) */
  children?: ReactNode;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (docs, trang mẫu `contained`) */
  position?: 'fixed' | 'contained';
  /** `data-id` gốc (lớp nền) — con tự nối `-dialog` · `-header` · `-handle` · `-title` · `-desc` · `-close` · `-body` · `-footer`. Mặc định `bottom-sheet` */
  dataId?: string;
  /** Thanh nắm + kéo header xuống để đóng. Mặc định bật */
  handle?: boolean;
  /** Từ `lg` (desktop) hiện thành `Popup` giữa màn hình rộng 480 bo 24 — như popup Giỏ hàng / Thanh toán desktop. Mặc định giữ bottom sheet mọi cỡ */
  desktopPopup?: boolean;
}

type FrameMode = 'sheet' | 'popup' | 'responsive';

// Map tĩnh theo dạng hiện (class ghép động không sinh CSS)
const ALIGN: Record<FrameMode, string> = { sheet: 'items-end', popup: 'items-center px-lg', responsive: 'items-end lg:items-center' };
const PANEL: Record<FrameMode, string> = {
  sheet: 'w-full rounded-t-sheet animate-sheet-up',
  popup: 'w-120 max-w-full rounded-dialog animate-popup-in',
  responsive: 'w-full rounded-t-sheet animate-sheet-up lg:w-120 lg:rounded-dialog lg:animate-popup-in',
};
const HEADER: Record<FrameMode, string> = { sheet: 'pt-sm', popup: 'pt-lg', responsive: 'pt-sm lg:pt-lg' };

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
/** Đang hiện dạng popup giữa khung? Đo vị trí thay vì media query — khung Xem thử docs giả lập thiết bị bằng `data-device`, không đổi bề ngang cửa sổ */
const atCenter = (panel: HTMLElement, scrim: HTMLElement) => panel.getBoundingClientRect().bottom < scrim.getBoundingClientRect().bottom - 4;

/**
 * Khung chung của `BottomSheet` + `Popup` (QC 2026-11-05: DS thiếu 2 component popup + bottom sheet). Port `dmx/dmx-sheet.js` (BottomSheet dùng chung của prototype, QC 2026-11-03):
 * header dính (thanh nắm · tiêu đề ··· X · mô tả) · thân cuộn · đáy cố định. Mở: sheet trượt lên 200ms / popup hiện dần · đóng: trượt xuống / mờ dần 220ms rồi mới gọi `onClose`.
 * Sheet: kéo header xuống > 80px hoặc vuốt nhanh thì đóng, chưa đủ thì bật về (bỏ qua khi bấm trúng nút / ô nhập). Esc / bấm nền / X để đóng. Giao diện giữ theo `CartSheet` đã QC (bo 28 · 24, cao tối đa 85%).
 */
export function SheetFrame({
  mode,
  title,
  description,
  onClose,
  footer,
  children,
  position = 'fixed',
  dataId = 'bottom-sheet',
  handle = true,
}: Omit<BottomSheetProps, 'desktopPopup'> & { mode: FrameMode }) {
  const scrim = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const dragEnd = useRef(0);
  const sheetLike = mode !== 'popup';
  const grab = sheetLike && handle;

  const close = useCallback(() => {
    const p = panel.current;
    const s = scrim.current;
    // Vừa thả tay sau khi kéo (bật về) → bỏ cú click lọt xuống nền
    if (closing.current || Date.now() - dragEnd.current < 80) return;
    if (!p || !s || reduceMotion()) return onClose();
    closing.current = true;
    p.style.animation = 'none';
    p.style.transition = 'transform 220ms cubic-bezier(0.4, 0, 1, 1), opacity 220ms ease';
    if (atCenter(p, s)) p.style.opacity = '0';
    else p.style.transform = 'translateY(100%)';
    s.style.transition = 'background-color 220ms ease';
    s.style.backgroundColor = 'transparent';
    setTimeout(() => {
      closing.current = false;
      onClose();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [close]);

  const dragStart = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = panel.current;
    const s = scrim.current;
    if (!grab || !p || !s || e.button > 0 || (e.target as HTMLElement).closest('button, a, input, textarea, select') || atCenter(p, s)) return;
    const y0 = e.clientY;
    const t0 = Date.now();
    let dy = 0;
    p.style.animation = 'none';
    p.style.transition = 'none';
    const move = (ev: PointerEvent) => {
      dy = Math.max(0, ev.clientY - y0);
      p.style.transform = `translateY(${dy}px)`;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (dy > 80 || (dy > 24 && dy / Math.max(1, Date.now() - t0) > 0.5)) return close();
      dragEnd.current = Date.now();
      p.style.transition = 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)';
      p.style.transform = 'none';
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const fixed = position === 'fixed';
  return (
    <div
      ref={scrim}
      data-id={dataId}
      onClick={close}
      className={`${fixed ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade justify-center bg-cf-scrim motion-reduce:animate-none ${ALIGN[mode]}`}
    >
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        data-id={`${dataId}-dialog`}
        onClick={(e) => e.stopPropagation()}
        className={`flex flex-col overflow-hidden bg-bg-surface motion-reduce:animate-none ${fixed ? 'max-h-[85dvh]' : 'max-h-[85%]'} ${PANEL[mode]}`}
      >
        <div
          data-id={`${dataId}-header`}
          onPointerDown={dragStart}
          className={`flex-none px-lg ${HEADER[mode]} ${grab ? `touch-none cursor-grab ${mode === 'responsive' ? 'lg:cursor-auto' : ''}` : ''}`}
        >
          {grab && <span aria-hidden data-id={`${dataId}-handle`} className={`mx-auto mb-sm block h-1 w-10 rounded-full bg-control-border ${mode === 'responsive' ? 'lg:hidden' : ''}`} />}
          <div className="flex items-start justify-between gap-sm">
            <div className="min-w-0">
              <h2 data-id={`${dataId}-title`} className="text-lg font-semibold">
                {title}
              </h2>
              {description && (
                <p data-id={`${dataId}-desc`} className="mt-0.5 text-cf-promo text-text-secondary">
                  {description}
                </p>
              )}
            </div>
            <button type="button" data-id={`${dataId}-close`} aria-label="Đóng" onClick={close} className="-mt-0.5 -mr-1.5 flex size-8 flex-none cursor-pointer items-center justify-center rounded-full text-text-primary">
              <CloseIcon className="size-5" /> {/* X thường như prototype dmx-sheet.js (QC 2026-11-10 "X tròn → X thường") */}
            </button>
          </div>
        </div>
        {children && (
          <div data-id={`${dataId}-body`} data-sheet-body className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-lg pt-sm pb-lg">
            {children}
          </div>
        )}
        {footer && (
          // Lưới cột bằng nhau (flex-basis 0 vẫn lệch 2px vì viền nút outline — như ScenarioBuyBar); 1 nút thì full ngang
          <div data-id={`${dataId}-footer`} className="grid flex-none auto-cols-fr grid-flow-col gap-sm border-t border-border-light px-lg pt-md pb-lg">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Bottom sheet dùng chung ĐMX — mobile-first (Design Principle 5: bottom sheet > modal): lớp nền tối 45% · khung trắng bo 28 hai góc trên, cao tối đa 85% · thanh nắm 40×4.
 * Header dính (tiêu đề + mô tả + X) · thân cuộn · đáy cố định (nút chia đều 1 hàng). Mở trượt lên 200ms · đóng trượt xuống 220ms · kéo thanh nắm xuống > 80px / vuốt nhanh để đóng.
 * `desktopPopup` → từ `lg` thành `Popup` giữa màn hình (Giỏ hàng / Thanh toán desktop). Nội dung tự do — mẫu: `SheetRows` · `SheetRadioList` · form.
 * QC 2026-11-05 (DS thiếu popup + bottom sheet) — port `dmx/dmx-sheet.js` (prototype QC 2026-11-03, thay BottomSheet ZEN Kaiz). Generative UI trong khung chat Trợ lý KHÔNG mở sheet (§12).
 */
export function BottomSheet({ desktopPopup = false, ...rest }: BottomSheetProps) {
  return <SheetFrame {...rest} mode={desktopPopup ? 'responsive' : 'sheet'} />;
}
