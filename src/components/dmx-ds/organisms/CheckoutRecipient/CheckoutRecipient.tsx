import { IconInfoCircleLine, IconMarkerPin01Solid } from '@/components/dmx-ds/atoms/Icon/icons';
import type { CartMode } from '@/components/dmx-ds/organisms/CartFulfillment/CartFulfillment';

interface CheckoutRecipientProps {
  mode: CartMode;
  name: string;
  phone: string;
  /** Giao: địa chỉ nhận · Nhận tại siêu thị: tên + địa chỉ siêu thị */
  address: string;
  /** Tiền tố `data-id` — mobile `checkout-customer` · desktop `checkout-customer-rail` */
  dataId?: string;
}

/**
 * Khách nhận hàng — thẻ đầu trang Thanh toán (Figma 4252:88827, QC 2026-10-29 #14): tiêu đề "Giao tận nơi | Nhận tại siêu thị" + vạch ngăn ·
 * ghim xanh + "Tên - SĐT" đậm · địa chỉ chữ phụ 1 dòng. KHÔNG chevron / "Đổi" (QC 2026-10-30: sang Thanh toán không đổi địa chỉ — đổi ở Giỏ hàng).
 * Nhận tại siêu thị: thêm ghi chú mang CCCD + mã đơn. CHƯA port: "Người khác đến nhận thay" (ô nhập tên / SĐT).
 * Từ `checkout-customer` (DMXCheckout.dc.html) — desktop nằm đầu cột phải.
 */
export function CheckoutRecipient({ mode, name, phone, address, dataId = 'checkout-customer' }: CheckoutRecipientProps) {
  return (
    <div data-id={dataId} className="flex flex-col rounded-lg bg-bg-surface px-md pb-md">
      <div className="border-b border-border-light py-md text-sm font-semibold">{mode === 'pickup' ? 'Nhận tại siêu thị' : 'Giao tận nơi'}</div>
      <div data-id={`${dataId}-address`} className="mt-md flex items-start gap-xs">
        <IconMarkerPin01Solid className="mt-0.5 size-4 flex-none text-selected" />
        <span className="flex min-w-0 flex-1 flex-col gap-0.5 text-sm">
          <span className="font-semibold">
            {name} - {phone}
          </span>
          <span className="truncate text-cf-ink-2">{address}</span>
        </span>
      </div>
      {mode === 'pickup' && (
        <div className="mt-sm flex items-start gap-1.5 rounded-md bg-cf-hover px-md py-2.5 text-xs text-cf-ink-2">
          <IconInfoCircleLine className="mt-px size-4 flex-none text-warning-text" />
          Mang CCCD của người nhận và mã đơn hàng khi đến siêu thị.
        </div>
      )}
    </div>
  );
}
