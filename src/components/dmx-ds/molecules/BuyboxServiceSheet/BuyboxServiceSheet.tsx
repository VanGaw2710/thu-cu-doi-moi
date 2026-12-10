'use client';

import { useState } from 'react';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconCheckLine, IconChevronDownLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { svcOriginal, svcPrice, svcTerms, type SvcPkg } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxServiceSheetProps {
  /** Gói đang chọn — tiêu đề = tên gói, dòng phụ = mô tả gói */
  pkg: SvcPkg;
  /** Dịch vụ con đang chọn */
  items: string[];
  /** Bật / tắt 1 dịch vụ con (dòng bắt buộc không gọi) */
  onToggleItem: (id: string) => void;
  /** Đóng (X · nền · Esc · kéo · nút "Xác nhận") */
  onClose: () => void;
  /** Thời hạn mở sẵn theo dịch vụ `{ [itemId]: vị trí chip }` — biến thể tĩnh ở docs. Bỏ trống = thời hạn ghi trong tên / mô tả */
  defaultTerms?: Record<string, number>;
  /** `contained` = trong khung docs */
  position?: 'fixed' | 'contained';
}

/**
 * Popup "Xem quyền lợi và tùy chỉnh gói" của `BuyboxServicePackages` — khung `BottomSheet desktopPopup` (mobile trượt từ đáy · desktop hộp 480, X thường không nền).
 * Thân: "Tùy chỉnh dịch vụ trong gói" — mỗi dịch vụ 1 thẻ (viền xanh 2px khi chọn) gồm ô chọn 16 · tên 14/500 + nhãn "Bắt buộc" · mô tả 12 · cột giá: giá bán ĐỎ trên, giá gạch dưới (QC 2026-11-16 #15) ·
 * QC UI 2026-11-17: chip thời hạn cao 24 nằm giữa tên và mô tả, CHỈ khi dịch vụ đang chọn · text button "Xem quyền lợi ⌄" góc dưới phải mở danh sách quyền lợi (`benefits`).
 * dịch vụ bảo hành có dòng chip thời hạn 4 cột (QC 2026-11-16 #13: tháng 6 | 12 | 18 | 24 hoặc năm 1 | 2 | 3 | 4 — `svcTerms`, giá chưa đổi theo thời hạn, DỰNG).
 * Khối "Quyền lợi của gói" ẨN (QC 2026-11-16 #14, dữ liệu `benefits` giữ). Đáy: "Tiền dịch vụ đã chọn" đỏ 18/600 + nút "Xác nhận" (cao 48 bo 12).
 * Viết lại từ `pdp-service-sheet` trong `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI run-b05da5, QC 2026-11-16).
 */
export function BuyboxServiceSheet({ pkg, items, onToggleItem, onClose, defaultTerms = {}, position = 'fixed' }: BuyboxServiceSheetProps) {
  const [terms, setTerms] = useState<Record<string, number>>(defaultTerms);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const total = svcPrice(pkg, items);
  return (
    <BottomSheet
      title={pkg.name}
      description={pkg.desc}
      onClose={onClose}
      position={position}
      dataId="pdp-service-sheet"
      desktopPopup
      footer={
        <div className="flex items-center gap-md">
          <div className="min-w-0 flex-1">
            <div className="text-xs text-cf-ink-2">Tiền dịch vụ đã chọn</div>
            <div aria-live="polite" className="text-lg font-semibold text-price">
              {total === 0 ? '0đ' : fmtPrice(total)}
            </div>
          </div>
          <Button variant="primary" size="lg" shape="scaled" dataId="pdp-service-sheet-confirm" onClick={onClose}>
            Xác nhận
          </Button>
        </div>
      }
    >
      {pkg.items.length > 0 && (
        <div className="flex flex-col gap-sm">
          <div className="text-cf-promo font-semibold">Tùy chỉnh dịch vụ trong gói</div>
          {pkg.items.map((i) => {
            const on = items.includes(i.id);
            const orig = svcOriginal(i);
            const tl = svcTerms(i);
            const cur = terms[i.id] ?? tl?.def ?? 0;
            const isOpen = !!open[i.id];
            const benefits = i.benefits?.length ? i.benefits : i.desc ? [i.desc] : [];
            return (
              <div
                key={i.id}
                data-id="pdp-service-sheet-item"
                className={`flex flex-col gap-1.5 rounded-xl bg-bg-surface px-md pt-2.5 pb-1.5 ring-inset ${on ? 'ring-2 ring-action' : 'ring-1 ring-cf-chip-border'}`}
              >
                {/* QC UI 2026-11-17 #12: chip thời hạn + mô tả + quyền lợi nằm TRONG cột tên → rộng bằng cột tên, không tràn sang cột giá */}
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    aria-disabled={!!i.required}
                    aria-label={i.name}
                    onClick={() => !i.required && onToggleItem(i.id)}
                    className={`mt-0.5 flex size-4 flex-none items-center justify-center rounded-sm ${on ? 'bg-action text-text-inverse' : 'bg-bg-surface ring-1 ring-cf-chip-border ring-inset'} ${i.required ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
                  >
                    {on && <IconCheckLine className="size-3" />}
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <button
                      type="button"
                      tabIndex={-1}
                      aria-hidden
                      onClick={() => !i.required && onToggleItem(i.id)}
                      className={`flex flex-wrap items-center gap-1.5 text-left ${i.required ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      <span className="text-sm font-medium">{i.name}</span>
                      {i.required && <span className="flex h-5 items-center rounded-full bg-bg-subtle px-sm text-xs font-semibold text-cf-ink-2">Bắt buộc</span>}
                    </button>
                    {/* QC UI 2026-11-17 #5–6: chip thời hạn GIỮA tên và mô tả, cao 24 · CHỈ khi dịch vụ đang chọn */}
                    {on && tl && (
                      <div data-id={`pdp-service-terms-${i.id}`} role="radiogroup" aria-label={`Thời hạn ${i.name}`} className="grid grid-cols-4 gap-1.5">
                        {tl.labels.map((label, k) => (
                          <button
                            key={label}
                            type="button"
                            role="radio"
                            aria-checked={k === cur}
                            data-id={`pdp-service-term-${i.id}-${label.split(' ')[0]}`}
                            onClick={() => setTerms({ ...terms, [i.id]: k })}
                            className={`h-6 min-w-0 cursor-pointer rounded-md px-0.5 text-xs whitespace-nowrap ring-1 ring-inset ${
                              k === cur ? 'bg-brand-subtle font-semibold text-link ring-action' : 'bg-bg-surface font-medium text-cf-ink-2 ring-cf-chip-border'
                            }`}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    )}
                    {i.desc && <p className="text-xs text-cf-ink-2">{i.desc}</p>}
                    {isOpen && (
                      <ul data-id={`pdp-service-benefits-${i.id}`} className="flex list-disc flex-col gap-0.5 pl-md text-xs text-text-primary">
                        {benefits.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  {/* QC 2026-11-16 (#15): giá bán (đỏ) trên, giá gạch dưới */}
                  <span className="flex flex-none flex-col items-end gap-px">
                    <span className={`text-cf-promo font-semibold ${i.price === 0 ? 'text-cf-positive-ink' : 'text-price'}`}>{i.price === 0 ? 'Đã gồm' : fmtPrice(i.price)}</span>
                    {orig > 0 && (
                      <span data-id="pdp-service-sheet-item-original" className="text-xs whitespace-nowrap text-text-secondary line-through">
                        {fmtPrice(orig)}
                      </span>
                    )}
                  </span>
                </div>
                {/* QC UI 2026-11-17 #8: text button "Xem quyền lợi ⌄" góc dưới phải, LUÔN hiện */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    data-id={`pdp-service-benefits-toggle-${i.id}`}
                    aria-expanded={isOpen}
                    onClick={() => setOpen({ ...open, [i.id]: !isOpen })}
                    className="flex h-7 cursor-pointer items-center gap-0.5 text-xs font-semibold text-link"
                  >
                    {isOpen ? 'Thu gọn' : 'Xem quyền lợi'}
                    <IconChevronDownLine className={`size-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </BottomSheet>
  );
}
