'use client';

import { useEffect, useRef, useState } from 'react';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';

interface BuyboxVoucherChipsProps {
  /** Mệnh giá phiếu SP này nhận được (đ) — trùng / ≤ 0 tự bỏ, xếp lớn → nhỏ. Rỗng = không render */
  amounts: number[];
  /** Bấm dòng → mở popup danh sách phiếu (PDP: `PDPVoucherSheet`) */
  onOpen?: () => void;
}

/** "Giảm 1 triệu" · "Giảm 1,45 triệu" · "Giảm 500k" — cắt xuống tối đa 2 số lẻ, KHÔNG làm tròn lên (rule vé giảm rút gọn — CLAUDE.md "Ký hiệu tiền") */
export function voucherShort(n: number) {
  return n >= 1e6 ? `${String(Math.floor(n / 1e4) / 100).replace('.', ',')} triệu` : `${Math.floor(n / 1000)}k`;
}

/**
 * Dòng phiếu mua hàng trên khối Khuyến mãi buybox PDP: [Giảm 1 triệu] [Giảm 500k] [Giảm 300k] › — chip đỏ nhạt viền đỏ (bo 4, cao 24, chữ 12/16 đậm), không icon.
 * Cả dòng là 1 nút mở popup danh sách phiếu. Khung chip cao đúng 1 hàng: chip không vừa rơi xuống hàng 2 (bị ẩn) → lúc đó MỚI hiện mũi tên (đo lại khi đổi cỡ).
 * Viết lại từ `pdp-voucher-row` trong `dmx/DMXPDPBuybox.dc.html` (QC 2026-11-05 — "Update cái này vào DS DMX"; QC 2026-11-10 bỏ margin-top 8px). Mệnh giá là DỰNG của prototype:
 * PDP truyền phiếu trong ví còn dùng được + phiếu chưa nhận (phiếu % tính trên giá) — như `vchChips` của prototype.
 */
export function BuyboxVoucherChips({ amounts, onOpen }: BuyboxVoucherChipsProps) {
  const list = [...new Set(amounts.filter((n) => n > 0))].sort((a, b) => b - a);
  const box = useRef<HTMLSpanElement>(null);
  const [more, setMore] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const check = () => setMore(el.scrollHeight > el.clientHeight + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [list.length]);

  if (!list.length) return null;
  const labels = list.map((n) => `Giảm ${voucherShort(n)}`);
  return (
    <button
      type="button"
      data-id="pdp-voucher-row"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Xem phiếu mua hàng: ${labels.map((l) => l.toLowerCase()).join(', ')}`}
      className="flex min-h-9 w-full cursor-pointer items-center gap-sm text-left" /* QC 2026-11-10: bỏ margin-top 8px — dải sát khối giá */
    >
      <span ref={box} data-id="pdp-voucher-row-chips" className="flex h-6 min-w-0 flex-1 flex-wrap items-center gap-1.5 overflow-hidden">
        {labels.map((l, i) => (
          <span
            key={l}
            data-id={`pdp-voucher-chip-${i + 1}`}
            className="inline-flex h-6 flex-none items-center rounded-sm bg-error-bg px-sm text-xs font-semibold whitespace-nowrap text-price ring-1 ring-error-border ring-inset"
          >
            {l}
          </span>
        ))}
      </span>
      {more && (
        <span data-id="pdp-voucher-row-more" aria-hidden className="flex flex-none text-text-secondary">
          <IconChevronRightLineMedium className="size-4.5" />
        </span>
      )}
    </button>
  );
}
