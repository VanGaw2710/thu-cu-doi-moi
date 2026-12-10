'use client';

import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { useEffect, useState, type KeyboardEvent } from 'react';
import { PolicyStrip } from '@/components/dmx-ds/molecules/PolicyStrip/PolicyStrip';
import { commitmentPolicies } from '@/data/dmx-ds/coreflow/policy';

interface BuyboxGuaranteeProps {
  /** Cam kết THẬT của SP (`product.commitments`) — mỗi chuỗi 1 mục dải. Bỏ trống / rỗng = dải quyền lợi chung như trang chủ (tooltip DỰNG) */
  items?: string[];
  /** Mở sẵn popup cam kết (biến thể tĩnh ở docs) */
  defaultOpen?: boolean;
}

/**
 * Dải "Cam kết Điện máy XANH" trong thẻ buybox PDP, dưới hàng đăng nhập nhận phiếu — UI dải chính sách trang chủ / trang ngành (`PolicyStrip size="sm"`):
 * 1 hàng tự cuộn · cao 16 (icon 16 · tiêu đề xanh 12/16 đậm + mô tả xám 12) · rê / focus dừng + tooltip nguyên văn cam kết.
 * Nội dung = cam kết của TỪNG SP (`commitmentPolicies`: tách tiêu đề / mô tả / icon, dòng lưu ý ghép vào tooltip dòng trước); SP chưa có cam kết → 7 quyền lợi chung.
 * QC 2026-11-05 (DS): "DMX-AI-UI đã đổi sang UI mới" — port prototype QC 2026-11-03 (`DMXPDPBuybox.dc.html › pdp-policy`, commit bd5d904 + 7f22693).
 * QC 2026-11-05 (đợt 2, prototype `pdp-policy-toggle` / `pdp-policy-pop`): bấm dải → overlay xổ ngay dưới dải (không đẩy khối dưới) "Cam kết khi mua tại Điện Máy Xanh",
 * liệt kê đủ cam kết (icon 18 · tiêu đề đậm + mô tả xám · nguyên văn 12px); bấm ngoài / Esc / X đóng.
 * Bản cũ (hàng "Cam kết Điện máy XANH •" chữ xoay + popover danh sách, chứa `BuyboxWarrantyCompare`) prototype ẩn → gỡ; bản đầy đủ ở git `3090562`.
 */
export function BuyboxGuarantee({ items, defaultOpen = false }: BuyboxGuaranteeProps) {
  const list = commitmentPolicies(items);
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    setOpen((o) => !o);
  };

  return (
    // Cách hàng trên 16 như prototype (margin-top 4 + padding-top 12)
    <div className="relative mt-xs pt-md">
      <div
        data-id="pdp-policy-toggle"
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-controls="pdp-policy-pop"
        aria-label="Xem cam kết Điện máy XANH"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKey}
        className="cursor-pointer"
      >
        <PolicyStrip dataId="pdp-policy" label="Cam kết Điện máy XANH" items={list} size="sm" />
      </div>
      {open && (
        <>
          <div data-id="pdp-policy-backdrop" aria-hidden onClick={() => setOpen(false)} className="fixed inset-0 z-40" />
          <div
            id="pdp-policy-pop"
            data-id="pdp-policy-pop"
            role="dialog"
            aria-label="Cam kết khi mua tại Điện Máy Xanh"
            className="absolute inset-x-0 top-full z-50 mt-1.5 rounded-2xl bg-bg-surface p-md shadow-popover ring-1 ring-border-light"
          >
            <div className="flex items-center justify-between gap-sm border-b border-border-light pb-sm">
              <span className="text-cf-promo font-semibold text-text-primary">Cam kết khi mua tại Điện Máy Xanh</span>
              <button
                type="button"
                data-id="pdp-policy-pop-close"
                onClick={() => setOpen(false)}
                aria-label="Đóng"
                className="-my-1.5 -mr-1.5 flex size-8 flex-none cursor-pointer items-center justify-center rounded-full text-text-secondary"
              >
                <CloseIcon className="size-4.5" />
              </button>
            </div>
            <ul data-id="pdp-policy-pop-list" className="mt-2.5 flex flex-col gap-2.5">
              {list.map((b) => (
                <li key={b.id} data-id={`pdp-policy-pop-${b.id}`} className="flex items-start gap-2.5">
                  <svg viewBox="0 0 24 24" aria-hidden className="mt-px block size-4.5 flex-none text-link">
                    <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d={b.path} />
                  </svg>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="text-cf-promo font-semibold text-text-primary">
                      {b.title} {b.note && <span className="font-normal text-text-secondary">{b.note}</span>}
                    </span>
                    {b.tip && <span className="text-xs text-cf-ink-2">{b.tip}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
