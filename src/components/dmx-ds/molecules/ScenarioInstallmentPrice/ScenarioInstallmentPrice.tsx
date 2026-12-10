'use client';

import { useEffect, useState } from 'react';
import { IconChevronDownLine, IconChevronUpLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { PromoKindIcon } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { SCENARIO_INSTALLMENT_PARTNERS } from '@/data/dmx-ds/coreflow/scenario';

interface ScenarioInstallmentPriceProps {
  /** Giá trả chậm tính trên (Tổng dự kiến) */
  total: number;
  monthly: number;
  months: number;
  /** Gói 0% — nhãn "Trả chậm 0% · Trả trước 0đ", lãi 0 */
  zeroLabel?: boolean;
  /** Mở sẵn overlay chi tiết (biến thể tĩnh ở docs) */
  defaultOpen?: boolean;
  /** Có khuyến mãi giảm tiền / phiếu tự áp → dòng "Đã áp dụng ưu đãi" dưới giá góp (QC 2026-11-16 đợt 4 #4 — cùng điều kiện + UI dòng tab Mua ngay của `BuyboxPrice`) */
  applied?: boolean;
}

/**
 * Khối giá tab "Trả chậm 0%" (QC 2026-11-04): cùng bố cục `BuyboxPrice` — nhãn "Trả chậm 0% · Trả trước 0đ" (chỉ gói 0%) + logo MWG Paylater canh phải (QC 2026-11-16) ·
 * dòng "Đã áp dụng ưu đãi" dưới giá góp khi `applied` (QC 2026-11-16) · giá góp / tháng 20/26 + "× N tháng" · chevron tròn mở OVERLAY
 * "Chi tiết dự kiến trả chậm" (giá trả chậm · trả trước · lãi suất · kỳ hạn · góp mỗi tháng · tổng trả) — overlay nổi, không đẩy khối dưới; Esc / bấm ngoài để đóng.
 * Số liệu là DỰNG (chưa có API trả chậm); đối tác lấy theo dòng trả chậm của prototype (`SCENARIO_INSTALLMENT_PARTNERS`).
 */
export function ScenarioInstallmentPrice({ total, monthly, months, zeroLabel = true, defaultOpen = false, applied = false }: ScenarioInstallmentPriceProps) {
  const [open, setOpen] = useState(defaultOpen);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const Chevron = open ? IconChevronUpLine : IconChevronDownLine;
  const rows: [string, string, boolean?][] = [
    ['Giá trả chậm', fmtPrice(total)],
    ['Trả trước', zeroLabel ? '0đ' : fmtPrice(total - monthly * months), zeroLabel],
    ['Lãi suất', zeroLabel ? '0%' : 'Theo đối tác', zeroLabel],
    ['Kỳ hạn', `${months} tháng`],
  ];

  return (
    <div data-id="pdp-scn-installment-price">
      {/* QC 2026-11-12 (#12): bỏ nhãn "TRẢ CHẬM" trùng tab — gói 0% vẫn ghi "Trả chậm 0% · Trả trước 0đ".
          QC 2026-11-16 (đợt 4 #3): logo MWG Paylater (ảnh THẬT PO gửi 16/11, 81×24) cùng hàng nhãn, canh phải */}
      {zeroLabel && (
        <div data-id="pdp-installment-label-row" className="flex items-center justify-between gap-sm">
          <div data-id="pdp-installment-label" className="text-xs font-semibold text-text-primary uppercase">
            Trả chậm 0% · Trả trước 0đ
          </div>
          <img data-id="pdp-installment-paylater-logo" src="/coreflow/logo-mwg-paylater.png" alt="MWG Paylater" width={81} height={24} className="block h-6 w-20.25 flex-none object-contain" />
        </div>
      )}
      <div data-id="pdp-scn-installment-row" className="relative mt-xs flex items-center gap-sm">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-sm">
            <span aria-live="polite" className="text-xl leading-6.5 font-semibold whitespace-nowrap">
              {fmtPrice(monthly)}
              <span className="text-cf-promo font-normal text-cf-ink-2">/tháng</span>
            </span>
            <span className="text-cf-promo whitespace-nowrap text-cf-ink-2">× {months} tháng</span>
          </div>
          {applied && (
            <div data-id="pdp-installment-voucher-applied" className="mt-0.5 flex items-center gap-1.5 text-cf-promo font-medium text-link">
              <PromoKindIcon kind="voucher" className="size-4.5" />
              <span>Đã áp dụng ưu đãi</span>
            </div>
          )}
        </div>
        <button
          type="button"
          data-id="pdp-scn-installment-toggle"
          aria-expanded={open}
          aria-label={open ? 'Thu gọn chi tiết trả chậm' : 'Xem chi tiết dự kiến trả chậm'}
          title="Chi tiết dự kiến trả chậm"
          onClick={() => setOpen(!open)}
          className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full bg-cf-hover hover:bg-border-light"
        >
          <Chevron className="size-4.5" />
        </button>
        {open && (
          <>
            <div aria-hidden onClick={() => setOpen(false)} className="fixed inset-0 z-20" />
            {/* Cùng khung overlay "Chi tiết giá" của BuyboxPrice */}
            <div
              data-id="pdp-scn-installment-detail"
              role="dialog"
              aria-label="Chi tiết dự kiến trả chậm"
              className="absolute inset-x-0 top-[calc(100%_+_6px)] z-30 rounded-2xl bg-bg-surface px-md pt-sm pb-md shadow-cf-price-detail ring-1 ring-border-light ring-inset"
            >
              <div className="pb-sm text-cf-promo font-semibold">Chi tiết dự kiến trả chậm</div>
              <div className="rounded-lg bg-cf-hover px-md py-0.5 text-cf-promo">
                {rows.map(([k, v, good]) => (
                  <div key={k} className="flex min-h-10 items-center justify-between gap-sm border-b border-border-light py-1.5">
                    <span>{k}</span>
                    <span className={`font-medium ${good ? 'text-cf-positive' : ''}`}>{v}</span>
                  </div>
                ))}
                <div className="flex justify-between gap-sm border-b border-border-light py-2.5 font-semibold">
                  <span>Góp mỗi tháng</span>
                  <span>{fmtPrice(monthly)}</span>
                </div>
                <div className="flex justify-between gap-sm py-2.5 font-semibold">
                  <span>Tổng trả sau {months} tháng</span>
                  <span>{fmtPrice(monthly * months)}</span>
                </div>
              </div>
              <div className="mt-1.5 text-xs leading-4.25 text-text-secondary">
                Số dự kiến, duyệt hồ sơ khi thanh toán. Trả chậm qua {SCENARIO_INSTALLMENT_PARTNERS.join(', ')}.
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
