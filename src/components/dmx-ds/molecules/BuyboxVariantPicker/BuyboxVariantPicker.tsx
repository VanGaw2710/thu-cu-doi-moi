'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { IconChevronLeftLineMedium, IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';

export interface BuyboxVariant {
  label: string;
  price: number;
  originalPrice: number;
  inStock: boolean;
}

/** Màu SP — tên + mã màu chấm tròn (THẬT staging ở ngành ICT). Chọn màu chỉ là state buybox, không đổi giá / ảnh */
export interface BuyboxColor {
  name: string;
  hex: string;
}

interface BuyboxVariantPickerProps {
  /** Tên trục phiên bản — "Kích thước", "Dung lượng"… */
  label: string;
  /** Phiên bản. ≤ 1 phiên bản → ẩn dải phiên bản (vẫn hiện dải màu nếu có) */
  variants: BuyboxVariant[];
  /** Vị trí phiên bản đang chọn */
  value: number;
  onChange: (index: number) => void;
  /** Màu SP (> 1 màu mới hiện dải "Màu sắc") — điện thoại / tai nghe / camera */
  colors?: BuyboxColor[];
  /** Vị trí màu đang chọn */
  color?: number;
  onColorChange?: (index: number) => void;
}

/**
 * Dải cuộn ngang 1 hàng + chevron 2 bên (QC 2026-11-12) + kéo chuột (QC 2026-11-16 #9) — prototype `railCheck` / `railDrag` / `railMove`.
 * Chevron trái / phải chỉ hiện khi còn chỗ cuộn về phía đó; bấm chevron cuộn 70% bề ngang (tối thiểu 120px). Kéo > 4px thì chặn click để không chọn nhầm.
 */
function Rail({ dataId, prevLabel, nextLabel, children, listProps, listClass = '' }: { dataId: string; prevLabel: string; nextLabel: string; children: ReactNode; listProps: Record<string, string>; listClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const dragged = useRef(false);
  const [edge, setEdge] = useState<[boolean, boolean]>([false, false]);

  const check = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const l = el.scrollLeft > 2;
    const r = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setEdge((e) => (e[0] === l && e[1] === r ? e : [l, r]));
  }, []);

  useEffect(() => {
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, [check]);

  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({ left: dir * Math.max(120, el.clientWidth * 0.7), behavior: reduce ? 'auto' : 'smooth' });
  };

  const onMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    const x0 = e.clientX;
    const s0 = el.scrollLeft;
    dragged.current = false;
    const mv = (ev: MouseEvent) => {
      const dx = ev.clientX - x0;
      if (!dragged.current && Math.abs(dx) <= 4) return;
      if (!dragged.current) {
        dragged.current = true;
        el.style.scrollBehavior = 'auto';
        el.style.cursor = 'grabbing';
      }
      el.scrollLeft = s0 - dx;
      ev.preventDefault();
    };
    const up = () => {
      window.removeEventListener('mousemove', mv);
      window.removeEventListener('mouseup', up);
      el.style.scrollBehavior = '';
      el.style.cursor = '';
    };
    window.addEventListener('mousemove', mv);
    window.addEventListener('mouseup', up);
  };

  const chev = 'absolute top-1/2 z-2 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-bg-surface text-text-primary shadow-cf-chevron';
  return (
    <div data-id={`${dataId}-rail`} className="relative">
      {edge[0] && (
        <button type="button" data-id={`${dataId}-prev`} aria-label={prevLabel} onClick={() => move(-1)} className={`${chev} -left-1.5`}>
          <IconChevronLeftLineMedium className="size-4" />
        </button>
      )}
      {edge[1] && (
        <button type="button" data-id={`${dataId}-next`} aria-label={nextLabel} onClick={() => move(1)} className={`${chev} -right-1.5`}>
          <IconChevronRightLineMedium className="size-4" />
        </button>
      )}
      <div
        ref={ref}
        {...listProps}
        onScroll={check}
        onMouseDown={onMouseDown}
        onClickCapture={(e) => {
          if (!dragged.current) return;
          e.preventDefault();
          e.stopPropagation();
          dragged.current = false;
        }}
        className={`no-scrollbar flex cursor-grab touch-pan-x touch-pan-y flex-nowrap gap-sm overflow-x-auto overscroll-x-contain scroll-smooth ${listClass}`}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Chọn phiên bản + màu ở buybox PDP — thẻ trắng bo 20 riêng trên khối giá.
 * QC 2026-11-12: phiên bản 1 HÀNG cuộn ngang (trước: lưới 3 cột), tràn thì chevron trái / phải · bỏ "· {phiên bản đang chọn}" sau tiêu đề.
 * QC 2026-11-16 (#9): vuốt (cảm ứng) / kéo chuột (desktop) dải trái phải. Ô phiên bản: tên 13/600 + giá 12, cao ≥ 48 bo 12, đang chọn viền xanh 2px, hết hàng mờ + badge "Hết hàng" đỏ đè viền trên (QC 2026-11-17, bấm không đổi).
 * 2026-11-05: dải "Màu sắc" (chip chấm màu + tên, cùng cách cuộn) khi SP > 1 màu — điện thoại / tai nghe / camera, màu THẬT staging; chọn màu không đổi giá / ảnh.
 * Viết lại từ `pdp-variant-selector` · `pdp-color-selector` trong `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI run-b05da5, QC 2026-11-16). Đối chiếu `#/pdp/0131491004723`.
 */
export function BuyboxVariantPicker({ label, variants, value, onChange, colors, color = 0, onColorChange }: BuyboxVariantPickerProps) {
  const hasVariants = variants.length > 1;
  const hasColors = !!colors && colors.length > 1;
  if (!hasVariants && !hasColors) return null;
  return (
    <section data-id="pdp-variant-selector" className="rounded-cf-section bg-bg-surface p-lg">
      {hasVariants && (
        <>
          <div data-id="pdp-variant-title" className="mb-sm text-cf-promo font-semibold">
            {label}
          </div>
          <Rail dataId="pdp-variant" prevLabel="Phiên bản trước" nextLabel="Phiên bản tiếp" listProps={{ 'data-id': 'pdp-variant-list' }} listClass="-mt-2.5 pt-2.5" /* chừa 8px cho badge "Hết hàng" đè viền trên — overflow-x cuộn cắt cả chiều dọc */>
            {variants.map((o, i) => (
              <button
                key={`${o.label}-${i}`}
                type="button"
                data-id={`pdp-variant-${i}`}
                aria-pressed={i === value}
                aria-disabled={!o.inStock}
                onClick={() => o.inStock && onChange(i)}
                className={`relative flex min-h-12 flex-none cursor-pointer flex-col items-start gap-0.5 rounded-lg px-3.5 py-sm whitespace-nowrap ring-inset ${
                  i === value ? 'ring-2 ring-action' : 'ring-1 ring-cf-chip-border'
                } ${o.inStock ? 'bg-bg-surface' : 'cursor-not-allowed bg-cf-hover'}`}
              >
                {/* Hết hàng: mờ phần chữ (thẻ vẫn disable), badge giữ đậm để đọc được */}
                <span className={`text-cf-promo font-semibold ${o.inStock ? '' : 'opacity-45'}`}>{o.label}</span>
                <span className={`text-xs text-cf-ink-2 ${o.inStock ? '' : 'opacity-45'}`}>{fmtPrice(o.price)}</span>
                {/* QC 2026-11-17 (user): "Hết hàng" thành badge đè lên viền trên của thẻ (trước: dòng thứ 3 trong thẻ) — giảm chiều cao thẻ */}
                {!o.inStock && (
                  <span
                    data-id={`pdp-variant-${i}-oos`}
                    className="absolute top-0 left-2.5 -translate-y-1/2 rounded-sm bg-bg-surface px-1 text-xs leading-4 font-medium text-error ring-1 ring-error-border"
                  >
                    Hết hàng
                  </span>
                )}
              </button>
            ))}
          </Rail>
        </>
      )}
      {hasColors && colors && (
        <div data-id="pdp-color-selector" className={hasVariants ? 'mt-md' : ''}>
          <div data-id="pdp-color-selector-title" className="mb-sm text-cf-promo font-semibold">
            Màu sắc
          </div>
          <Rail dataId="pdp-color" prevLabel="Màu trước" nextLabel="Màu tiếp" listProps={{ role: 'radiogroup', 'aria-label': 'Chọn màu' }}>
            {colors.map((c, i) => (
              <button
                key={c.name}
                type="button"
                role="radio"
                aria-checked={i === color}
                data-id="pdp-color-option"
                onClick={() => onColorChange?.(i)}
                // Chip màu bo tròn như prototype (chip chọn giá trị, không phải nút hành động) · cao 32 (QC UI 2026-11-17 #10, trước 40)
                className={`flex h-8 flex-none cursor-pointer items-center gap-1.5 rounded-full bg-bg-surface pr-3 pl-2 text-cf-promo font-medium whitespace-nowrap ring-inset ${
                  i === color ? 'ring-2 ring-action' : 'ring-1 ring-cf-chip-border'
                }`}
              >
                {/* Mã màu là dữ liệu SP → style động */}
                <span aria-hidden className="size-4 flex-none rounded-full shadow-cf-swatch" style={{ backgroundColor: c.hex }} />
                <span>{c.name}</span>
              </button>
            ))}
          </Rail>
        </div>
      )}
    </section>
  );
}
