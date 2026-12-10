'use client';

import { useEffect, useState } from 'react';
import { IconShoppingCartLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice, type CoreProduct } from '@/data/dmx-ds/coreflow';

interface PDPBuyBarProps {
  product: CoreProduct;
  /** Tổng dự kiến (cùng số ở buybox) */
  total: number;
  /** @deprecated QC 2026-11-16 (đợt 4 #2): màu giá không còn theo % giảm — dùng `red`. Giữ để nơi gọi cũ không vỡ */
  discount?: number;
  /** Giá ĐỎ — cùng rule khối giá buybox (QC 2026-11-16 đợt 4 #2, prototype `stickyPriceStyle`): CHỈ khi kịch bản bán hàng còn hiệu lực (campaign chưa cháy suất / còn hạn, xả kho còn suất).
   *  Bỏ trống = không kịch bản → đỏ khi SP thuộc Flash Sale (`product.flash`) */
  red?: boolean;
  outOfStock?: boolean;
  /** Đang thêm vào giỏ → khoá nút, đổi chữ */
  adding?: boolean;
  onAddToCart?: () => void;
  onBuy?: () => void;
  /** Nút "Trả chậm" (nền xanh) cạnh "Mua ngay" — mặc định CÓ (QC 2026-11-05: mọi PDP mobile, bấm mở popup chọn hình thức trả chậm). `false` = SP không bán trả chậm */
  installment?: boolean;
  /** Nhãn nút trả chậm — mặc định "Trả chậm 0%" (QC 2026-11-05) */
  installmentLabel?: string;
  onInstallment?: () => void;
  /** `fixed` = dính đáy màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  /** Mobile: ẩn dòng "Tổng dự kiến" lúc mới vào trang, cuộn xuống (ảnh SP lên quá 120px) mới trượt hiện, cuộn về đầu thì thu lại (prototype `totOn`, QC 2026-11-10).
   *  Mặc định false = luôn hiện (demo docs) */
  revealTotal?: boolean;
}

/**
 * Thanh mua dính đáy PDP (viết lại từ `pdp-buybar` · `pdp-buybar-card` trong `dmx/DMXPDP.dc.html`, DMX-AI-UI).
 * QC 2026-11-05 (Mobile 375, áp mọi PDP mobile): 2 dòng — dòng 1 "Tổng dự kiến:" ··· giá (đỏ khi kịch bản còn hiệu lực — `red`, QC 2026-11-16) · dòng 2 [nút giỏ] [Mua ngay nền cam `cta-orange`] [Trả chậm nền xanh `action`],
 * 2 nút chữ chia đều. Desktop 1 hàng: ảnh thumb + tên SP (QC 2026-10-19) · Tổng dự kiến · giỏ · Mua ngay · Trả chậm.
 * Nút cao 48 bo 12 — Core Flow không pill (QC 2026-10-19). Mua ngay cam chữ trắng 2,72:1 dưới AA — theo sticky bar staging (QC 2026-10-07, PO chấp nhận).
 * Trả chậm mở popup chọn hình thức trả chậm (prototype `pdp-bnpl-sheet`, chuyển từ giỏ hàng — trang giữ state qua `onInstallment`).
 * QC 2026-11-10 (mobile, `revealTotal`): dòng Tổng dự kiến ẩn lúc mới vào trang, cuộn xuống mới trượt hiện (cao 0 → 32 + mờ dần), cuộn về đầu thì thu lại.
 * CHƯA port: ô hỏi Trợ lý nổi phía trên (`pdp-ai-chatbar`) và dải cảnh báo công suất (gate) của máy lạnh.
 */
export function PDPBuyBar({
  product: p,
  total,
  red,
  outOfStock = false,
  adding = false,
  onAddToCart,
  onBuy,
  installment = true,
  installmentLabel = 'Trả chậm 0%',
  onInstallment,
  position = 'fixed',
  revealTotal = false,
}: PDPBuyBarProps) {
  const [totOn, setTotOn] = useState(!revealTotal);
  useEffect(() => {
    if (!revealTotal) return;
    // Đo theo ảnh SP (`pdp-gallery`) như prototype — nghe scroll ở pha capture để chạy cả khi trang cuộn trong khung (trang mẫu `contained`)
    const g = document.querySelector('[data-id="pdp-gallery"]');
    if (!g) return setTotOn(true);
    const top0 = g.getBoundingClientRect().top;
    const on = () => setTotOn(g.getBoundingClientRect().top < top0 - 120);
    document.addEventListener('scroll', on, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', on, { capture: true });
  }, [revealTotal]);
  // 2 nút chữ: mobile chia đều hàng dưới · desktop rộng theo chữ (tối thiểu 140)
  const cta = 'min-h-12 min-w-0 flex-1 cursor-pointer rounded-lg px-md text-base font-semibold whitespace-nowrap text-text-inverse disabled:cursor-default disabled:opacity-50 lg:min-w-35 lg:flex-none lg:px-xl';
  return (
    <div data-id="pdp-buybar" className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-x-0 bottom-0 z-40 px-md pb-md`}>
      <div
        data-id="pdp-buybar-card"
        className="mx-auto flex max-w-320 flex-col gap-sm rounded-cf-section bg-bg-surface px-md pt-2.5 pb-md shadow-overlay ring-1 ring-border-light ring-inset lg:flex-row lg:items-center lg:py-2.5 lg:pr-md lg:pl-lg"
      >
        <div data-id="pdp-sticky-product" className="hidden min-w-0 flex-1 items-center gap-md lg:flex">
          <img src={p.image} alt="" aria-hidden className="size-12 flex-none rounded-md bg-bg-surface object-contain p-0.5" />
          <span className="line-clamp-2 min-w-0 text-sm font-semibold">{p.name}</span>
        </div>
        {/* Mobile: 1 hàng "Tổng dự kiến:" ··· giá · desktop: nhãn nhỏ trên giá, canh phải */}
        <div data-id="pdp-sticky-total" className={`flex min-w-0 items-center justify-between gap-sm overflow-hidden transition-[max-height,opacity,margin-bottom] duration-300 ease-zen lg:mr-sm lg:block lg:max-h-none lg:flex-none lg:overflow-visible lg:text-right lg:opacity-100 ${totOn ? 'max-h-8 opacity-100' : '-mb-2 max-h-0 opacity-0 lg:mb-0'}`}>
          <div className="text-sm font-medium lg:text-xs lg:font-normal lg:text-cf-ink-2">
            <span className="lg:hidden">Tổng dự kiến:</span>
            <span className="hidden lg:inline">Tổng dự kiến</span>
          </div>
          <div aria-live="polite" className={`text-xl leading-6 font-semibold ${(red ?? !!p.flash) ? 'text-price' : 'text-text-primary'}`}>
            {fmtPrice(total)}
          </div>
        </div>
        <div data-id="pdp-sticky-actions" className="flex min-w-0 items-center gap-sm lg:flex-none">
          <button
            type="button"
            data-id="pdp-buybar-cart"
            aria-label="Thêm vào giỏ hàng"
            disabled={outOfStock || adding}
            onClick={onAddToCart}
            className="flex size-12 flex-none cursor-pointer items-center justify-center rounded-full bg-brand-subtle text-link disabled:cursor-default disabled:bg-bg-subtle disabled:text-text-muted"
          >
            <IconShoppingCartLine className="size-5.5" />
          </button>
          <button type="button" data-id="pdp-buybar-buy" disabled={outOfStock || adding} onClick={onBuy} className={`${cta} bg-cta-orange`}>
            {outOfStock ? 'Hết hàng' : adding ? 'Đang thêm vào giỏ…' : 'Mua ngay'}
          </button>
          {installment && (
            <button
              type="button"
              data-id="pdp-buybar-installment"
              aria-haspopup="dialog"
              disabled={outOfStock}
              onClick={onInstallment}
              className={`${cta} bg-action hover:bg-action-hover`}
            >
              {installmentLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
