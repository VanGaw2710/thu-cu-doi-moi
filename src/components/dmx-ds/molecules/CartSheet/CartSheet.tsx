import type { ReactNode } from 'react';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';

interface CartSheetProps {
  title: string;
  /** Dòng phụ dưới tiêu đề */
  desc?: string;
  onClose: () => void;
  /** Đáy cố định ngoài vùng cuộn — thường 1 nút (Đóng / Xác nhận / Xong) */
  footer?: ReactNode;
  children: ReactNode;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha (docs, trang mẫu `contained`) */
  position?: 'fixed' | 'contained';
  /** Gắn nguyên văn vào `data-id` (`cart-sheet` · `checkout-sheet`) */
  dataId?: string;
}

/**
 * Khung popup của Giỏ hàng / Thanh toán = `BottomSheet desktopPopup` (QC 2026-11-05: tách khung chung BottomSheet + Popup, CartSheet ghép lại) —
 * mobile bottom sheet (thanh kéo, bo 28, tối đa 85% cao, kéo xuống để đóng) · desktop hộp giữa rộng 480 bo 24, không thanh kéo (QC 2026-10-29 đợt 3 #6).
 * Header dính (tiêu đề 18/600 + mô tả + X) · thân cuộn · đáy cố định ngoài vùng cuộn. Esc / bấm nền / X để đóng.
 * Nội dung: `SheetRows` (đơn giá, chi tiết thanh toán, cọc) · `SheetRadioList` (đổi quà, siêu thị, khung giờ) · `CartServicePicker` · `CartVariantPicker` · `CartShipInfoForm`.
 * Viết lại từ `cart-sheet` (DMXCart.dc.html) · `checkout-sheet` (DMXCheckout.dc.html).
 */
export function CartSheet({ title, desc, onClose, footer, children, position = 'fixed', dataId = 'cart-sheet' }: CartSheetProps) {
  return (
    <BottomSheet desktopPopup title={title} description={desc} onClose={onClose} footer={footer} position={position} dataId={dataId}>
      {children}
    </BottomSheet>
  );
}

/** Nút đáy popup — `primary` (Xác nhận / Xong) · `secondary` (Đóng). Cao 44 bo 12 (rule nút Core Flow, prototype giảm large → medium — QC đợt 3 #7) */
export function SheetButton({ children, onClick, variant = 'primary', disabled }: { children: ReactNode; onClick?: () => void; variant?: 'primary' | 'secondary'; disabled?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`h-11 w-full cursor-pointer rounded-lg text-sm font-semibold disabled:cursor-not-allowed disabled:bg-rating-empty disabled:text-text-inverse ${
        variant === 'primary' ? 'bg-action text-text-inverse hover:bg-action-hover' : 'bg-bg-surface text-link ring-1 ring-action ring-inset hover:bg-brand-subtle'
      }`}
    >
      {children}
    </button>
  );
}
