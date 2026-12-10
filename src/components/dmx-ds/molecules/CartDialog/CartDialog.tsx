'use client';

import { useEffect, type ReactNode } from 'react';

interface CartDialogProps {
  title: string;
  description?: string;
  onClose: () => void;
  /** Nút — `confirm` = 2 nút chia đôi (Hủy | Xóa đỏ) · `change` = Xem lại giỏ hàng | Chấp nhận và tiếp tục */
  actions: { label: string; onClick: () => void; tone?: 'primary' | 'danger' | 'secondary' }[];
  children?: ReactNode;
  /** `small` 360 (xác nhận xoá) · `medium` 480 (giỏ vừa thay đổi) */
  size?: 'small' | 'medium';
  position?: 'fixed' | 'contained';
  dataId: string;
}

const TONE = {
  primary: 'bg-action text-text-inverse hover:bg-action-hover',
  danger: 'bg-error text-text-inverse',
  secondary: 'bg-bg-surface text-link ring-1 ring-action ring-inset hover:bg-brand-subtle',
} as const;

/**
 * Hộp thoại giữa màn hình (cả mobile) của Giỏ hàng: "Bạn chắc chắn muốn xóa sản phẩm này?" (Figma 2716:80310 — mô tả = tên SP, Hủy | Xóa đỏ chia đôi) ·
 * "Giỏ hàng vừa thay đổi" khi Đặt mua gặp version conflict (AC-PAY-03.05 — danh sách thay đổi + "Mã đối chiếu", Xem lại giỏ hàng | Chấp nhận và tiếp tục).
 * Bo 24, nền tối 45%, Esc / nền để đóng. Từ `cart-remove-confirm` · `changeOpen` (DMXCart.dc.html).
 */
export function CartDialog({ title, description, onClose, actions, children, size = 'small', position = 'fixed', dataId }: CartDialogProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div data-id={dataId} onClick={onClose} className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-center justify-center bg-bg-inverse/45 p-lg`}>
      <div role="alertdialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className={`flex w-full flex-col gap-md rounded-dialog bg-bg-surface p-xl ${size === 'small' ? 'max-w-90' : 'max-w-120'}`}>
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {description && <p className="mt-xs text-sm text-cf-ink-2">{description}</p>}
        </div>
        {children}
        <div className={actions.length === 2 && size === 'small' ? 'grid grid-cols-2 gap-sm' : 'flex flex-wrap justify-end gap-sm'}>
          {actions.map((a) => (
            <button key={a.label} type="button" onClick={a.onClick} className={`h-11 cursor-pointer rounded-lg px-lg text-sm font-semibold ${TONE[a.tone ?? 'primary']}`}>
              {a.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
