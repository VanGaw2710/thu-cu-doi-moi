'use client';

import { IconChevronDownLine, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { voucherDetail, type WalletVoucher } from '@/data/dmx-ds/coreflow/wallet';

interface VoucherTicketProps {
  voucher: WalletVoucher;
  /** Phiếu đang được áp vào đơn — ô chọn tích xanh, thân vé nền xanh nhạt */
  applied?: boolean;
  /** Phiếu đang bị phiếu khác CÙNG NHÓM chặn — khoá ô chọn, lý do thay chỗ mô tả */
  blockedBy?: string;
  /** Mở panel chi tiết */
  open?: boolean;
  onToggleDetail?: () => void;
  /** Bấm ô chọn — chỉ gọi khi vé bấm được (đã nhận · đủ điều kiện · không bị chặn) */
  onToggle?: () => void;
  /** Bấm "Nhận" — chỉ có ở vé chưa nhận */
  onClaim?: () => void;
  /** Tiền tố `data-id`, con nối `-title` · `-desc` · `-check` · `-detail-btn` · `-detail`. Mặc định `voucher-ticket-{id}` */
  dataId?: string;
}

/**
 * Vé phiếu mua hàng — dải 3 cột cao 80px như dải Khuyến mãi nhưng to hơn (QC 2026-11-06):
 * (1) cuống icon phiếu · (2) đường xé SVG (mép trên / dưới khoét nửa tròn + 8 lỗ tròn) · (3) tiêu đề + mô tả + ô chọn, nút chi tiết nằm DƯỚI ô chọn.
 *
 * 4 trạng thái theo ma trận Đã / Chưa nhận × Đủ / Chưa đủ điều kiện:
 * đã nhận + đủ → ô chọn bấm được (áp / bỏ) · đã nhận + chưa đủ → ô chọn khoá, lý do cam thay mô tả ·
 * chưa nhận → nút "Nhận" thay ô chọn. Cuống + đường xé đổi sang xám khi chưa đủ điều kiện.
 * Phiếu bị phiếu cùng nhóm chặn (`blockedBy`) hiện như chưa đủ điều kiện.
 *
 * Viết lại từ `pdp-wallet-ticket-*` trong `dmx/DMXPDPBuybox.dc.html` (QC 2026-11-06).
 */
export function VoucherTicket({ voucher: v, applied = false, blockedBy, open = false, onToggleDetail, onToggle, onClaim, dataId }: VoucherTicketProps) {
  const base = dataId ?? `voucher-ticket-${v.id}`;
  // QC 2026-11-12: bỏ cụm "Bỏ phiếu đó để dùng phiếu này." (vé + chi tiết)
  const reason = blockedBy ? `Không cộng gộp với ${blockedBy}.` : v.reason;
  const ok = v.eligible && !blockedBy;
  const live = v.claimed && ok;
  const vd = open ? voucherDetail(v) : null;
  // Màu cuống + đường xé: dùng currentColor để đổi theo 1 class duy nhất
  const tone = ok ? 'text-action' : 'text-text-muted';

  return (
    <div data-id={base} className="rounded-xl">
      <div className="flex h-20 items-stretch">
        <span aria-hidden className={`flex w-11 flex-none items-center justify-center rounded-l-xl bg-current lg:w-14 ${tone}`}>
          <IconTicket01Line className="size-6 text-text-inverse" />
        </span>
        {/* Đường xé: 7×80, mép trên / dưới khoét nửa tròn r3,5, 8 lỗ tròn r1,6 cách 8px — đè 0,5px sang 2 bên cho liền mép */}
        <svg viewBox="0 0 7 80" width={7} height={80} aria-hidden className={`-mx-px block flex-none ${tone}`}>
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M0 0A3.5 3.5 0 0 0 7 0V80A3.5 3.5 0 0 0 0 80Z M3.5 10.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 18.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 26.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 34.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 42.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 50.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 58.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 66.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z"
          />
        </svg>
        <div className={`flex min-w-0 flex-1 items-center gap-1.5 rounded-r-xl pr-1.5 pl-2.5 lg:gap-2.5 lg:pr-2.5 lg:pl-md ${applied ? 'bg-brand-subtle ring-1 ring-action ring-inset' : 'bg-bg-surface ring-1 ring-border-light ring-inset'}`}>
          <div className="min-w-0 flex-1">
            <span data-id={`${base}-title`} className={`block truncate text-sm font-semibold ${ok ? '' : 'text-cf-ink-2'}`}>
              {v.title}
            </span>
            <span data-id={`${base}-desc`} className={`mt-0.5 line-clamp-2 block text-xs ${ok ? 'text-text-secondary' : 'text-warning-text'}`}>
              {ok ? v.desc : (reason ?? v.desc)}
            </span>
          </div>
          <div className="flex flex-none flex-col items-center justify-center gap-1.5">
            {!v.claimed ? (
              <button type="button" data-id={`${base}-claim`} onClick={onClaim} className="h-8 flex-none cursor-pointer rounded-md bg-action px-2.5 text-xs font-semibold whitespace-nowrap text-text-inverse hover:bg-action-hover lg:px-md">
                Nhận
              </button>
            ) : (
              <button
                type="button"
                data-id={`${base}-check`}
                role="checkbox"
                aria-checked={applied}
                aria-disabled={!live}
                aria-label={`${applied ? 'Bỏ áp dụng' : 'Áp dụng'} ${v.title}`}
                onClick={() => live && onToggle?.()}
                className={`flex size-4 flex-none items-center justify-center rounded-full ${applied ? 'bg-action' : live ? 'cursor-pointer border border-control-border bg-bg-surface' : 'border border-border-light bg-bg-subtle'}`}
              >
                {applied && (
                  <svg viewBox="0 0 10 10" width={10} height={10} aria-hidden className="block">
                    <path d="M2 5.2 4 7.2 8 2.9" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="text-text-inverse" />
                  </svg>
                )}
              </button>
            )}
            <button type="button" data-id={`${base}-detail-btn`} aria-expanded={open} aria-label={`${open ? 'Thu gọn chi tiết' : 'Xem chi tiết'} ${v.title}`} onClick={onToggleDetail} className="flex size-5 flex-none cursor-pointer items-center justify-center rounded-full text-text-secondary">
              <IconChevronDownLine className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {vd && (
        // QC 2026-11-12: panel rộng hết vé (trước: thụt bằng cuống + đường xé) · bỏ hàng mã phiếu + số tiền · "Ưu đãi" + "Áp dụng cho sản phẩm" cùng 1 hàng —
        // cột Ưu đãi rộng vừa nội dung (mỗi vế tách theo ", " không xuống dòng), cột Áp dụng chiếm phần còn lại
        <div data-id={`${base}-detail`} className="flex flex-col gap-1 border-t border-border-light px-md py-2.5">
          {reason && <div className="text-xs font-semibold text-warning-text">{reason}</div>}
          <div className="text-xs leading-4.5 text-cf-ink-2">Hạn sử dụng: {vd.expiry}</div>
          <div data-id={`${base}-detail-benefit`} className="mt-xs grid grid-cols-[max-content_minmax(0,1fr)] gap-x-lg">
            <div className="text-xs leading-4.5 font-semibold">Ưu đãi</div>
            <div className="text-xs leading-4.5 font-semibold">Áp dụng cho sản phẩm</div>
            <div className="flex flex-col">
              {vd.benefit.split(', ').map((b) => (
                <span key={b} className="text-xs leading-4.5 whitespace-nowrap text-cf-ink-2">
                  {b}
                </span>
              ))}
            </div>
            <div className="text-xs leading-4.5 text-cf-ink-2">{vd.applyTo}</div>
          </div>
          <div className="mt-xs text-xs leading-4.5 font-semibold">Điều kiện sử dụng</div>
          {vd.terms.map((t) => (
            <div key={t.text} className={`text-xs leading-4.5 text-cf-ink-2 ${t.sub ? 'pl-md' : ''}`}>
              {t.text}
            </div>
          ))}
          <div className="mt-xs text-xs leading-4.5 text-text-secondary">{v.detail}</div>
        </div>
      )}
    </div>
  );
}
