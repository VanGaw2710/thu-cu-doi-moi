import { IconChevronRightLineMedium, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';

interface BuyboxVoucherRowProps {
  /** Đã đăng nhập → không render (số phiếu đã áp hiện ở dòng `pdp-voucher-applied` dưới giá — QC 2026-10-19) */
  loggedIn: boolean;
  onLogin?: () => void;
}

/**
 * Nút "Đăng nhập để nhận phiếu mua hàng" ở buybox PDP — CHỈ khi chưa đăng nhập. Nền xanh nhạt + vệt sáng nghiêng chạy ngang (QC 2026-10-27).
 * Hàng "Phiếu mua hàng" khi đã đăng nhập (`pdp-pmh-row`) đã gỡ 2026-10-28: prototype khoá `pmhSignedIn: false` từ QC 2026-10-19.
 * Tách từ `PDPBuybox` (2026-10-28), viết lại từ `pdp-pmh-login` trong `dmx/DMXPDPBuybox.dc.html`.
 * QC 2026-11-10 (BRD khung KM · C6, PO duyệt): ẨN khỏi buybox PDP — prototype giữ code (`pmhGuest: false`), DS giữ component để bật lại; `PDPBuybox` không ghép.
 */
export function BuyboxVoucherRow({ loggedIn, onLogin }: BuyboxVoucherRowProps) {
  if (loggedIn) return null;
  return (
    <button
      type="button"
      data-id="pdp-pmh-login"
      onClick={onLogin}
      className="relative mt-sm flex min-h-11 w-full cursor-pointer items-center gap-sm overflow-hidden rounded-lg bg-brand-subtle px-md py-sm text-left text-cf-promo font-medium text-text-primary"
    >
      <span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/4 -skew-x-12 bg-bg-surface/60 motion-safe:animate-cf-shine" />
      <IconTicket01Line className="relative size-4.5 flex-none text-link" />
      <span className="relative min-w-0 flex-1">Đăng nhập để nhận phiếu mua hàng</span>
      <IconChevronRightLineMedium className="relative size-4.5 flex-none text-text-secondary" />
    </button>
  );
}
