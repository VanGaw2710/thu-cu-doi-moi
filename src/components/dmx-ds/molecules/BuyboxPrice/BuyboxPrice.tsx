'use client';

import { useEffect, useState } from 'react';
import { IconChevronDownLine, IconChevronUpLine, IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { DeliveryBadge } from '@/components/dmx-ds/atoms/DeliveryBadge/DeliveryBadge';
import { PromoKindIcon } from '@/components/dmx-ds/atoms/PromoKindIcon/PromoKindIcon';
import { ScenarioDeliveryInfo, type ScenarioShipState } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { fmtPrice } from '@/data/dmx-ds/coreflow';

/** 1 dòng bảng phí (promo-data.js › feeRows) — mỗi dòng có lời giải thích (F23) */
export interface BuyboxFeeRow {
  id: string;
  label: string;
  value: number;
  why: string;
  /** Miễn phí — hiện "Miễn phí" xanh thay số */
  free?: boolean;
  /** Phí tham chiếu gạch ngang cạnh "Miễn phí" */
  strike?: number;
  /** Khoản trừ (KM, phiếu) — hiện "−x" xanh */
  minus?: boolean;
}

interface BuyboxPriceProps {
  /** "Tổng dự kiến bạn trả" = giá + phí − KM − phiếu */
  total: number;
  /** Giá niêm yết — gạch ngang khi có giảm */
  originalPrice: number;
  /** % giảm; > 20 thì giá đỏ cỡ lớn (QC 2026-10-16) */
  discount: number;
  /** Bảng phí mở bằng nút chevron cạnh giá */
  fees: BuyboxFeeRow[];
  /** Số voucher đã tự áp (đã đăng nhập, có phiếu). > 0 = trạng thái voucher của dòng "Đã áp dụng …" */
  vouchers?: number;
  /** Đang áp khuyến mãi giảm tiền (nhóm chọn 1 đang chọn khoản giảm) — trạng thái khuyến mãi của dòng "Đã áp dụng …" (QC 2026-11-05) */
  promo?: boolean;
  /** Mở sẵn bảng chi tiết giá (biến thể tĩnh ở docs) */
  defaultOpen?: boolean;
  /** Mở sẵn lời giải thích của 1 dòng phí (biến thể tĩnh ở docs) */
  defaultWhy?: string;
  /** Mốc giờ (ms) tính giờ giao dự kiến — bỏ trống = giờ hiện tại */
  now?: number;
  /** Nhãn trên giá — CHỈ nhãn kịch bản ("Giá dự kiến" hàng sắp về · "Mua giá thường" cháy suất). QC 2026-11-16 (đợt 4 #1): bỏ "Tổng dự kiến bạn trả" (có tab hay không) → mặc định không nhãn */
  label?: string | null;
  /** Giá ĐỎ — CHỈ khi kịch bản bán hàng còn hiệu lực (Flash sale / Ưu đãi online / xả kho còn suất, còn hạn; không kịch bản → SP Flash sale). Hết suất / hết hạn / giá thường → ĐEN.
   *  QC 2026-11-16 (đợt 4 #2) — trước: đỏ khi giảm > 20%. Cỡ chữ vẫn theo mức giảm (> 20% → 26/32) */
  red?: boolean;
  /** Dòng giao 6h + giờ dự kiến — tắt khi SP không giao được (tạm hết hàng, hàng sắp về). Mặc định bật */
  eta?: boolean;
  /** Đè dòng giao: badge + chữ riêng — vd đặt trước "Đặt trước" · "Giao từ 7 - 15 ngày" (PDPScenario, QC 2026-11-03). Bỏ trống = badge 6h + giờ dự kiến */
  etaOverride?: { badge: string; text: string };
  /** Chọn hình thức giao (QC 2026-11-05: "Sử dụng component ScenarioDeliveryInfo"): có thì thay dòng giao 6h bằng `ScenarioDeliveryInfo` 1 dòng
   *  (QC 2026-11-11, bỏ 2 thẻ) — cha giữ state + cộng phí siêu nhanh vào `total` / `fees`. Bỏ trống = dòng 6h + giờ dự kiến. `etaOverride` (đặt trước) thắng `ship` */
  ship?: ScenarioShipState;
  /** Lưu ý cuối bảng chi tiết giá (overlay) — vd "KM không áp dụng trả góp lãi suất đặc biệt" của kịch bản (PDPScenario, QC 2026-11-03) */
  notes?: string[];
}

/** Giờ giao dự kiến: +4 giờ; quá 21:00 thì "Nhận trước 12:00 ngày mai" (DMXPDPBuybox etaNote, QC 2026-10-16) */
function etaNote(now: number) {
  const eta = new Date(now + 4 * 3600e3);
  const cut = new Date(now);
  cut.setHours(21, 0, 0, 0);
  if (eta > cut) return 'Nhận trước 12:00 ngày mai';
  return `Dự kiến trước ${String(eta.getHours()).padStart(2, '0')}:${String(eta.getMinutes()).padStart(2, '0')} hôm nay`;
}

/**
 * Khối giá đầu thẻ buybox PDP: nhãn kịch bản (nếu có — QC 2026-11-16 bỏ "TỔNG DỰ KIẾN BẠN TRẢ") · giá (thường 20/26 — giảm > 20% thì 26/32; ĐỎ chỉ khi kịch bản còn hiệu lực `red`, QC 2026-11-16) · giá gạch + % đỏ ·
 * dòng "Đã áp dụng ưu đãi" + icon Voucher sát hàng giá (QC 2026-10-19/21 · QC 2026-11-12: 1 câu chung thay 3 trạng thái khuyến mãi / voucher / cả hai) · nút chevron cạnh giá mở bảng chi tiết giá dạng OVERLAY, không đẩy các dòng dưới
 * (QC 2026-10-20/21) — bấm từng dòng xem giải thích (tooltip nền tối), Esc / bấm ngoài để đóng · chọn giao = `ScenarioDeliveryInfo` 2 thẻ khi có `ship`
 * (QC 2026-11-05), không thì dòng giao 6h + giờ dự kiến.
 * Dòng "Đã gồm giao lắp · …" prototype đang ẩn → không render. Tách từ `PDPBuybox` (2026-10-28), viết lại từ `pdp-price-row` · `pdp-price-detail` ·
 * `pdp-delivery-eta` trong `dmx/DMXPDPBuybox.dc.html` (sửa theo QC 2026-10-28).
 */
export function BuyboxPrice({ total, originalPrice, discount, fees, vouchers = 0, promo = false, defaultOpen = false, defaultWhy, now, label, red = false, eta: showEta = true, etaOverride, ship, notes }: BuyboxPriceProps) {
  const [detail, setDetail] = useState(defaultOpen);
  const [why, setWhy] = useState<string | null>(defaultWhy ?? null);
  // Giờ dự kiến tính sau khi mount — tránh lệch giờ giữa server và trình duyệt
  const [eta, setEta] = useState(() => (now !== undefined ? etaNote(now) : ''));

  useEffect(() => {
    if (now === undefined) setEta(etaNote(Date.now()));
  }, [now]);
  useEffect(() => {
    if (!detail) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDetail(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [detail]);

  const hot = discount > 20;
  // QC 2026-11-12 (prototype pdp-voucher-applied): 1 câu chung "Đã áp dụng ưu đãi" khi có khuyến mãi giảm tiền HOẶC phiếu tự áp —
  // thay 3 trạng thái khuyến mãi / voucher / cả hai của QC 2026-11-05. Chỉ dùng icon Voucher (trước: promotion / voucher / bundle theo khoản đã áp)
  const applied = promo || vouchers > 0 ? 'Đã áp dụng ưu đãi' : '';
  const kind = 'voucher';
  const Chevron = detail ? IconChevronUpLine : IconChevronDownLine;

  return (
    <div data-id="pdp-price">
      {label && <div className="text-xs font-semibold text-text-primary uppercase">{label}</div>}
      <div data-id="pdp-price-row" className="relative mt-xs flex items-center gap-sm">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-sm">
            {/* Giảm > 20% → cỡ lớn 26/32 (QC 2026-10-16) · màu đỏ theo kịch bản còn hiệu lực (QC 2026-11-16 đợt 4 #2) */}
            <span aria-live="polite" className={`font-semibold whitespace-nowrap ${hot ? 'text-cf-price-hot' : 'text-xl leading-6.5'} ${red ? 'text-price' : ''}`}>
              {fmtPrice(total)}
            </span>
            {discount > 0 && (
              <span className="inline-flex items-baseline gap-1.5 text-cf-promo whitespace-nowrap">
                <span className="text-text-secondary line-through">{fmtPrice(originalPrice)}</span>
                <span className="font-semibold text-price">-{discount}%</span>
              </span>
            )}
          </div>
          {applied && (
            <div data-id="pdp-voucher-applied" data-kind={kind} className="mt-0.5 flex items-center gap-1.5 text-cf-promo font-medium text-link">
              <PromoKindIcon kind={kind} className="size-4.5" />
              <span>{applied}</span>
            </div>
          )}
        </div>
        <button
          type="button"
          data-id="pdp-price-detail-toggle"
          aria-expanded={detail}
          aria-label={detail ? 'Thu gọn chi tiết giá' : 'Xem chi tiết giá'}
          title="Chi tiết giá"
          onClick={() => setDetail(!detail)}
          className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full bg-cf-hover hover:bg-border-light"
        >
          <Chevron className="size-4.5" />
        </button>

        {detail && (
          <>
            <div aria-hidden onClick={() => setDetail(false)} className="fixed inset-0 z-20" />
            <div
              data-id="pdp-price-detail"
              role="dialog"
              aria-label="Chi tiết giá"
              className="absolute inset-x-0 top-[calc(100%_+_6px)] z-30 rounded-2xl bg-bg-surface px-md pt-sm pb-md shadow-cf-price-detail ring-1 ring-border-light ring-inset"
            >
              <div className="rounded-lg bg-cf-hover px-md py-0.5 text-cf-promo">
                {fees.map((f) => (
                  <div key={f.id} className="relative border-b border-border-light">
                    <button
                      type="button"
                      aria-expanded={why === f.id}
                      aria-label={`${f.label} — xem giải thích`}
                      onClick={() => setWhy(why === f.id ? null : f.id)}
                      className="flex min-h-10 w-full cursor-pointer items-center justify-between gap-sm py-1.5 text-left"
                    >
                      <span className="flex min-w-0 flex-1 items-center gap-1.5">
                        <span className={`truncate ${f.minus ? 'text-cf-ink-2' : ''}`}>{f.label}</span>
                        <IconInfoCircleLine className={`size-3.75 flex-none ${why === f.id ? 'text-action' : 'text-text-secondary'}`} />
                      </span>
                      <span className="flex flex-none items-baseline gap-1.5">
                        {f.free && f.strike ? <span className="text-xs text-text-secondary line-through">{fmtPrice(f.strike)}</span> : null}
                        <span className={`font-medium ${f.free || f.minus ? 'text-cf-positive' : ''}`}>
                          {f.free ? 'Miễn phí' : f.minus ? `−${fmtPrice(Math.abs(f.value))}` : fmtPrice(f.value)}
                        </span>
                      </span>
                    </button>
                    {why === f.id && (
                      <>
                        <div aria-hidden onClick={() => setWhy(null)} className="fixed inset-0 z-40" />
                        <div role="tooltip" className="absolute inset-x-0 top-[calc(100%_-_2px)] z-50 rounded-lg bg-cf-tooltip px-md py-2.5 text-xs leading-4.25 text-text-inverse shadow-popover">
                          {f.why}
                        </div>
                      </>
                    )}
                  </div>
                ))}
                <div className="flex justify-between gap-sm py-2.5 font-semibold">
                  <span>Tổng dự kiến</span>{/* QC 2026-11-10: "Tạm tính" → "Tổng dự kiến" */}
                  <span>{fmtPrice(total)}</span>
                </div>
              </div>
              <div className="mt-1.5 text-xs leading-4.25 text-text-secondary">
                {/* QC 2026-11-05: chữ chốt lại */}
                Giá tạm tính trong khu vực và gói dịch vụ bạn đang chọn. Vật tư phát sinh ngoài gói sẽ được thợ báo trước khi lắp.
              </div>
              {notes && notes.length > 0 && (
                <ul data-id="pdp-price-detail-notes" className="mt-sm list-disc rounded-md bg-warning-bg py-sm pr-md pl-7 text-xs leading-4.25 text-warning-text">
                  {notes.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}
      </div>
      {/* Có `ship` → chọn giao bằng ScenarioDeliveryInfo 2 thẻ thay dòng 6h (QC 2026-11-05) — cùng đệm dọc 8 của dòng 6h */}
      {showEta && ship && !etaOverride ? (
        <div className="py-sm">
          <ScenarioDeliveryInfo kind="shipping" bare ship={ship} />
        </div>
      ) : /* Badge 6h thay chữ "Giao hàng trước 12:00 ngày mai" (QC 2026-10-14) · "6 giờ" → "6h" đậm (QC 2026-10-21) · padding trên 8 (QC 2026-10-21) */
      showEta && (
        <div data-id="pdp-delivery-eta" className="flex flex-wrap items-center gap-sm py-sm text-cf-promo">
          <DeliveryBadge label={etaOverride?.badge ?? '6h'} dataId="pdp-delivery-eta-badge" />
          <span data-id="pdp-delivery-eta-text" className="text-cf-ink-2">
            {etaOverride?.text ?? eta}
          </span>
        </div>
      )}
    </div>
  );
}
