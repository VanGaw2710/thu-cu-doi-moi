'use client';

import { useEffect, useState } from 'react';
import { IconCheckLine, IconPlusLine, IconXCircleLine, IconXCircleSolid } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { CartVoucher } from '@/data/dmx-ds/coreflow/cart';

interface CartVoucherSheetProps {
  vouchers: CartVoucher[];
  /** Khách chưa đăng nhập → dòng "Hoặc Đăng nhập để dùng mã giảm của bạn" + trạng thái "Mã giảm giá trống" */
  loggedIn?: boolean;
  /** Xác nhận → danh sách id mã đang áp + tổng giảm */
  onConfirm?: (applied: string[], discount: number) => void;
  onClose: () => void;
  onLogin?: () => void;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (docs) */
  position?: 'fixed' | 'contained';
  /** CHỈ cho docs: mã đang nhập sẵn (thử báo lỗi) */
  defaultCode?: string;
}

/**
 * Popup "Sử dụng mã giảm giá" — mobile bottom sheet (thanh kéo, bo 28), desktop hộp giữa rộng 480 bo 24 (QC 2026-10-29 đợt 3 #6).
 * Ô nhập "Mã giảm/Phiếu mua hàng" + nút "Áp dụng" liền khối (xám khi trống) · nhập sai → viền + chữ đỏ dưới ô · khách → "Hoặc Đăng nhập…" ·
 * "Mã giảm của bạn": thẻ mã cột logo ĐMX nền xanh nhạt · tiêu đề · 2 dòng điều kiện · "Điều kiện" xổ chi tiết + HSD · nút tròn (đang áp: nền xanh tick · chưa: viền xanh +) ·
 * không đủ điều kiện: mờ, không có nút, lý do cam khi mở "Điều kiện". Không có mã → mascot + "Mã giảm giá trống".
 * Đáy cố định ngoài vùng cuộn: "Đã giảm" xanh + "Xác nhận". Esc / nền / X để đóng.
 * Từ `cart-voucher` (DMXCart.dc.html — QC 2026-10-30 #10 #11 #12, Figma Giỏ 426:201645 · 426:202041 · 426:201772).
 */
export function CartVoucherSheet({ vouchers, loggedIn = true, onConfirm, onClose, onLogin, position = 'fixed', defaultCode = '' }: CartVoucherSheetProps) {
  const [applied, setApplied] = useState(() => vouchers.filter((v) => v.state === 'applied').map((v) => v.id));
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const [code, setCode] = useState(defaultCode);
  const [err, setErr] = useState(defaultCode ? 'Mã giảm không tồn tại hoặc đã hết hạn' : '');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const list = loggedIn ? vouchers : [];
  const discount = list.filter((v) => applied.includes(v.id)).reduce((a, v) => a + v.amount, 0);
  const toggle = (id: string) => setApplied((a) => (a.includes(id) ? a.filter((x) => x !== id) : [...a, id]));
  const apply = () => {
    const v = list.find((x) => x.code === code.trim().toUpperCase() && x.state !== 'disabled');
    if (!v) return setErr('Mã giảm không tồn tại hoặc đã hết hạn');
    setErr('');
    setCode('');
    if (!applied.includes(v.id)) toggle(v.id);
  };
  const fixed = position === 'fixed';

  return (
    <div data-id="cart-sheet" onClick={onClose} className={`${fixed ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-end justify-center bg-bg-inverse/45 lg:items-center`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sử dụng mã giảm giá"
        onClick={(e) => e.stopPropagation()}
        className={`flex w-full flex-col overflow-hidden rounded-t-sheet bg-bg-surface lg:w-120 lg:rounded-dialog ${fixed ? 'max-h-[85dvh]' : 'max-h-[85%]'}`}
      >
        <div className="flex-none px-lg pt-sm lg:pt-lg">
          <span aria-hidden className="mx-auto mb-sm block h-1 w-10 rounded-full bg-control-border lg:hidden" />
          <div className="flex items-center justify-between gap-sm">
            <h2 className="text-lg font-semibold">Sử dụng mã giảm giá</h2>
            <button type="button" aria-label="Đóng" onClick={onClose} className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full">
              <IconXCircleLine className="size-5.5" />
            </button>
          </div>
        </div>

        <div data-id="cart-voucher" className="flex min-h-0 flex-1 flex-col gap-md overflow-y-auto px-lg pb-lg">
          <div data-id="cart-voucher-search" className="flex items-stretch">
            <div className="relative min-w-0 flex-1">
              <input
                data-id="cart-voucher-input"
                value={code}
                onChange={(e) => (setCode(e.target.value), setErr(''))}
                onKeyDown={(e) => e.key === 'Enter' && code && apply()}
                placeholder="Nhập Mã giảm/Phiếu mua hàng"
                aria-label="Nhập mã giảm hoặc phiếu mua hàng"
                aria-invalid={!!err}
                autoComplete="off"
                spellCheck={false}
                className={`h-11 w-full rounded-l-md border border-r-0 bg-bg-surface pr-9 pl-md text-sm placeholder:text-text-secondary ${err ? 'border-error' : 'border-control-border'}`}
              />
              {code && (
                <button type="button" data-id="cart-voucher-clear" onClick={() => (setCode(''), setErr(''))} aria-label="Xoá mã vừa nhập" className="absolute top-1/2 right-1.5 flex size-7 -translate-y-1/2 cursor-pointer items-center justify-center text-text-muted">
                  <IconXCircleSolid className="size-4.5" />
                </button>
              )}
            </div>
            <button type="button" data-id="cart-voucher-apply" onClick={apply} disabled={!code} className="h-11 min-w-22 flex-none cursor-pointer rounded-r-md bg-action px-md text-sm font-medium text-text-inverse disabled:cursor-not-allowed disabled:bg-border-light disabled:text-text-secondary">
              Áp dụng
            </button>
          </div>
          {err && (
            <div data-id="cart-voucher-error" role="alert" className="-mt-1.5 text-xs text-error">
              {err}
            </div>
          )}
          {!loggedIn && (
            <div className="text-cf-promo">
              Hoặc{' '}
              <button type="button" onClick={onLogin} className="cursor-pointer text-link">
                Đăng nhập
              </button>{' '}
              để dùng mã giảm của bạn
            </div>
          )}

          {list.length > 0 ? (
            <>
              <div className="text-sm font-semibold">Mã giảm của bạn</div>
              <div role="list" className="flex flex-col gap-sm">
                {list.map((v) => {
                  const on = applied.includes(v.id);
                  const dis = v.state === 'disabled';
                  // QC 2026-11-05: viền thẻ = `border` (trước ring-inset — nền ô logo trái phủ mất viền)
                  return (
                    <div key={v.id} role="listitem" data-id={`cart-voucher-${v.id}`} className={`flex items-stretch overflow-hidden rounded-md border bg-bg-surface shadow-card ${on ? 'border-action' : 'border-border-light'} ${dis ? 'opacity-60' : ''}`}>
                      <span aria-hidden className="flex w-14 flex-none items-center justify-center bg-cf-sub-head">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/brands/logo-dmx-icon.svg" alt="" width={32} height={32} className={`size-8 ${dis ? 'grayscale' : ''}`} />
                      </span>
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 py-sm pr-xs pl-2.5">
                        <div className={`text-sm font-semibold ${dis ? 'text-text-secondary' : ''}`}>{v.title}</div>
                        {v.desc.split(' · ').map((t) => (
                          <div key={t} className="text-xs text-text-secondary">
                            {t}
                          </div>
                        ))}
                        <div className="mt-0.5 flex items-center justify-between gap-sm text-xs">
                          <button type="button" aria-expanded={!!open[v.id]} onClick={() => setOpen({ ...open, [v.id]: !open[v.id] })} className="cursor-pointer text-link">
                            Điều kiện
                          </button>
                          <span className="text-text-secondary">{v.expiry}</span>
                        </div>
                        {open[v.id] && (
                          <div className="mt-xs flex flex-col gap-0.5 border-t border-border-light pt-1.5 text-xs">
                            {v.reason && <div className="font-semibold text-warning-text">{v.reason}</div>}
                            <div className="text-cf-ink-2">{v.detail}</div>
                          </div>
                        )}
                      </div>
                      <span className="flex w-11 flex-none items-center justify-center">
                        {!dis && (
                          <button
                            type="button"
                            role="checkbox"
                            aria-checked={on}
                            aria-label={`${on ? 'Bỏ' : 'Áp'} mã ${v.code}`}
                            onClick={() => toggle(v.id)}
                            className={`flex size-7 cursor-pointer items-center justify-center rounded-full ${on ? 'bg-action text-text-inverse' : 'border border-action/40 bg-cf-sub-head text-link'}`}
                          >
                            {on ? <IconCheckLine className="size-3.5" /> : <IconPlusLine className="size-3.5" />}
                          </button>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="text-xs text-text-secondary">Mỗi đơn áp tối đa 1 mã giảm + nhiều phiếu mua hàng.</div>
            </>
          ) : (
            <div data-id="cart-voucher-empty" className="flex flex-col items-center gap-xs px-sm pt-xl pb-sm text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/coreflow/cart/mascot-voucher-empty.png" alt="" width={200} height={165} className="mb-md h-41 w-50" />
              <div className="text-lg font-semibold">Mã giảm giá trống</div>
              <div className="max-w-75 text-cf-promo text-text-secondary">Vui lòng nhập mã giảm vào thanh bên trên hoặc tham gia chương trình tặng mã.</div>
            </div>
          )}
        </div>

        <div data-id="cart-voucher-footer" className="flex flex-none flex-col gap-sm border-t border-border-light px-lg pt-md pb-lg">
          <div className="flex justify-between text-sm">
            <span>Đã giảm</span>
            <span className="font-semibold text-cf-positive">{discount > 0 ? '-' + fmtPrice(discount) : '0đ'}</span>
          </div>
          <button type="button" onClick={() => (onConfirm?.(applied, discount), onClose())} className="h-11 cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
            Xác nhận
          </button>
        </div>
      </div>
    </div>
  );
}
