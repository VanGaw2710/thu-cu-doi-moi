'use client';

import { useState } from 'react';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { VoucherTicket } from '@/components/dmx-ds/molecules/VoucherTicket/VoucherTicket';
import { autoApplied, blockingVoucher, type WalletVoucher } from '@/data/dmx-ds/coreflow/wallet';

interface PDPVoucherSheetProps {
  vouchers: WalletVoucher[];
  onClose: () => void;
  /** Danh sách id phiếu đang áp đổi — tổng tiền ngoài buybox tự tính lại */
  onChange?: (applied: string[]) => void;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (docs) */
  position?: 'fixed' | 'contained';
}

/**
 * Popup "Phiếu mua hàng của bạn" của PDP — khác popup mã giảm ở Giỏ hàng / Thanh toán (`CartVoucherSheet`, thiết kế Figma Giỏ):
 * ở đây mỗi phiếu là 1 `VoucherTicket` cao 80px, chia 2 nhóm "Phiếu đang có" / "Chưa nhận hoặc chưa đủ điều kiện".
 *
 * Luật (QC 2026-11-06):
 * — hệ thống tự áp tổ hợp giảm nhiều nhất, mỗi nhóm phiếu 1 mã cao nhất;
 * — phiếu CÙNG NHÓM với phiếu đang áp bị khoá, lý do ghi rõ phải bỏ phiếu kia trước (không cộng gộp);
 * — phiếu chưa nhận hiện nút "Nhận"; nhận xong mà đủ điều kiện thì nhảy sang nhóm "Phiếu đang có" và tự áp.
 *
 * Khung dùng `BottomSheet desktopPopup` (rule DS: popup / sheet mới KHÔNG dựng khung riêng).
 * Viết lại từ `pdp-wallet-sheet` trong `dmx/DMXPDPBuybox.dc.html` (QC 2026-11-06).
 */
export function PDPVoucherSheet({ vouchers, onClose, onChange, position = 'fixed' }: PDPVoucherSheetProps) {
  const [claimed, setClaimed] = useState<string[]>([]);
  const list = vouchers.map((v) => (claimed.includes(v.id) ? { ...v, claimed: true } : v));
  const [open, setOpen] = useState<Record<string, boolean>>({});
  // QC UI 2026-11-17 #13–14: mặc định chọn sẵn phiếu giảm giá SP đang xem xuống THẤP NHẤT (mỗi nhóm lấy mã cao nhất — `autoApplied`).
  // Sau đó khách bấm tự do: chọn 1 phiếu thì bỏ phiếu cùng nhóm (không cộng gộp) · bỏ chọn thì nhóm để trống — KHÔNG tự nhảy sang mã khác (trước: nhóm tự lấy mã kế tiếp → "nhảy nhót")
  const [applied, setApplied] = useState<string[]>(() => autoApplied(vouchers));
  // Thứ tự cố định từ lúc mở: phiếu đang áp lên đầu (giảm nhiều trước), rồi phiếu còn lại giảm nhiều trước — bấm không đổi chỗ
  const [order] = useState<string[]>(() => {
    const first = autoApplied(vouchers);
    const byAmount = [...vouchers].sort((a, b) => b.amount - a.amount);
    return [...byAmount.filter((v) => first.includes(v.id)), ...byAmount.filter((v) => !first.includes(v.id))].map((v) => v.id);
  });
  const sorted = [...list].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  // "Phiếu đang có" = đã nhận + đủ điều kiện (kể cả phiếu đang bị phiếu cùng nhóm khoá) · còn lại sang nhóm dưới
  const have = sorted.filter((v) => v.claimed && v.eligible);
  const other = sorted.filter((v) => !(v.claimed && v.eligible));

  const toggle = (id: string) => {
    const me = list.find((v) => v.id === id);
    const next = applied.includes(id) ? applied.filter((x) => x !== id) : [...applied.filter((x) => list.find((v) => v.id === x)?.group !== me?.group), id];
    setApplied(next);
    onChange?.(next);
  };

  const ticket = (v: WalletVoucher) => {
    const block = blockingVoucher(list, applied, v.id);
    return (
      <VoucherTicket
        key={v.id}
        voucher={v}
        applied={applied.includes(v.id)}
        blockedBy={block?.title}
        open={!!open[v.id]}
        onToggleDetail={() => setOpen({ ...open, [v.id]: !open[v.id] })}
        onToggle={() => toggle(v.id)}
        onClaim={() => setClaimed([...claimed, v.id])}
        dataId={`pdp-wallet-ticket-${v.id}`}
      />
    );
  };

  return (
    <BottomSheet
      title="Phiếu mua hàng của bạn"
      description="Phiếu mua hàng đã được tự động áp dụng với mức giảm cao nhất." // QC 2026-11-12 (prototype pdp-wallet-sheet)
      onClose={onClose}
      position={position}
      dataId="pdp-wallet-sheet"
      desktopPopup
    >
      {have.length > 0 && (
        <div data-id="pdp-wallet-have" className="flex flex-col gap-sm">
          <div className="text-xs font-semibold">
            Phiếu đang có <span className="font-medium text-text-secondary">({have.length})</span>
          </div>
          {have.map(ticket)}
        </div>
      )}
      {other.length > 0 && (
        <div data-id="pdp-wallet-other" className="mt-md flex flex-col gap-sm">
          <div className="text-xs font-semibold">
            Chưa nhận hoặc chưa đủ điều kiện <span className="font-medium text-text-secondary">({other.length})</span>
          </div>
          {other.map(ticket)}
        </div>
      )}
    </BottomSheet>
  );
}
