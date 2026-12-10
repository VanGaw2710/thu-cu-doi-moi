'use client';

import { useId, useRef, useState, type FocusEvent, type KeyboardEvent, type MouseEvent } from 'react';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { POLICY_BASE, type PolicyItem } from '@/data/dmx-ds/coreflow/policy';

interface PolicyStripProps {
  /** Tiền tố `data-id` — trang chủ lặp 4 lần `home-benefits` · `-2` · `-3` · `-4`; trang ngành `listing-policy`; PDP `pdp-policy` (BuyboxGuarantee) */
  dataId?: string;
  /** Tên section cho trình đọc màn hình — trang chủ "Quyền lợi khách hàng" · trang ngành "Chính sách mua hàng" · PDP "Cam kết Điện máy XANH" */
  label?: string;
  /** Mục của dải — mặc định 7 quyền lợi trang chủ + tooltip (`POLICY_BASE`, prototype `data-tip`). Mục có `tip` → rê / focus hiện tooltip */
  items?: PolicyItem[];
  /** Bấm dải (Enter / Space) → popup giữa màn hình (desktop) / bottom sheet (mobile) liệt kê đủ chính sách + mô tả (QC 2026-11-10). Mặc định bật ở `md`, tắt ở `sm` (PDP) */
  detail?: boolean;
  /** Popup / sheet: `fixed` phủ màn hình (mặc định) · `contained` trong khung cha `relative` (docs, trang mẫu `contained`) */
  sheetPosition?: 'fixed' | 'contained';
  /** `md` trang chủ (icon 20 · tiêu đề 14) · `sm` PDP (icon 16 · chữ 12/16 — QC 2026-11-03 "cao 16px") · `auto` trang ngành: mobile như sm, desktop như md (QC 2026-11-02) */
  size?: 'md' | 'sm' | 'auto';
}

const SIZE = {
  md: { li: 'gap-1.5', icon: 'size-5', title: 'text-sm' },
  sm: { li: 'gap-xs', icon: 'size-4', title: 'text-xs' },
  // Trang ngành (prototype `listing-policy`, QC 2026-11-02): mobile dải cao 16 (icon 16 · chữ 12/16), desktop giữ 20 như `md`
  auto: { li: 'gap-1.5', icon: 'size-4 lg:size-5', title: 'text-xs lg:text-sm' },
} as const;
/** Bề ngang tooltip (`w-60`) — để canh giữa theo mục mà không tràn mép dải */
const TIP_W = 240;

/**
 * Dải quyền lợi / chính sách mua hàng — DÙNG CHUNG trang chủ (lặp 4 vị trí), trang ngành (ngay dưới banner — QC 2026-10-21: "cùng nội dung + UI hàng Quyền lợi trang chủ")
 * và PDP (cam kết của SP, `BuyboxGuarantee` — QC 2026-11-03: cụm "Cam kết Điện máy XANH" dùng UI dải này).
 * [icon đặc xanh] Tiêu đề xanh đậm + mô tả xám 12, 1 hàng chạy ngang liên tục 40s mọi cỡ màn hình (QC 2026-10-14 đợt 5), rê / focus dừng, tắt khi giảm chuyển động.
 * Danh sách nhân đôi (bản sau ẩn với trình đọc màn hình) để vòng liền. Không khung nền. Icon vẽ tay đúng path prototype (DS chưa có bản Solid).
 * Mục có `tip`: rê chuột / focus bàn phím → tooltip nền tối rộng 240 phía trên dải, canh giữa mục (prototype `benefit-tip.js`); Esc / rời chuột đóng. Màn cảm ứng không có hover → không hiện (như prototype).
 * `detail` (QC 2026-11-10): bấm dải mở `BottomSheet desktopPopup` "{label}" — icon · tiêu đề + mô tả xám · đoạn giải thích (`tip`); cùng mẫu popup chính sách trang ngành.
 * Gộp 2026-10-29 từ `HomeBenefits` + `ListingPolicyStrip` — viết lại từ `home-benefits` (DMXHome) · `listing-policy` (DMXListing) · `pdp-policy` (DMXPDPBuybox).
 */
export function PolicyStrip({ dataId = 'home-benefits', label = 'Quyền lợi khách hàng', items = POLICY_BASE, size = 'md', detail = size !== 'sm', sheetPosition = 'fixed' }: PolicyStripProps) {
  const s = SIZE[size];
  const [open, setOpen] = useState(false);
  const sec = useRef<HTMLElement>(null);
  const tipId = useId();
  const [tip, setTip] = useState<{ text: string; left: number } | null>(null);

  // Toạ độ tính theo khung dải (tooltip nằm ngoài vùng overflow-x để không bị cắt). Chia hệ số thu nhỏ — khung Xem thử docs scale bằng transform
  const show = (e: MouseEvent<HTMLLIElement> | FocusEvent<HTMLLIElement>, text?: string) => {
    const el = sec.current;
    if (!text || !el) return;
    const box = el.getBoundingClientRect();
    const r = e.currentTarget.getBoundingClientRect();
    const k = box.width / el.offsetWidth || 1;
    const center = (r.left - box.left + r.width / 2) / k;
    setTip({ text, left: Math.max(0, Math.min(center - TIP_W / 2, el.offsetWidth - TIP_W)) });
  };
  const hide = () => setTip(null);

  const row = (copy: boolean) =>
    items.map((b) => (
      <li
        key={b.id + copy}
        data-id={copy ? undefined : `${dataId}-${b.id}`}
        aria-hidden={copy || undefined}
        tabIndex={b.tip && !copy ? 0 : undefined}
        aria-describedby={b.tip && !copy && tip?.text === b.tip ? tipId : undefined}
        onMouseEnter={(e) => show(e, b.tip)}
        onMouseLeave={hide}
        onFocus={(e) => show(e, b.tip)}
        onBlur={hide}
        onKeyDown={(e) => e.key === 'Escape' && hide()}
        className={`mr-xl flex flex-none items-center whitespace-nowrap ${s.li} ${b.tip ? 'cursor-default' : ''}`}
      >
        <svg viewBox="0 0 24 24" aria-hidden className={`block flex-none text-link ${s.icon}`}>
          <path fill="currentColor" fillRule="evenodd" clipRule="evenodd" d={b.path} />
        </svg>
        <span data-id={copy ? undefined : `${dataId}-${b.id}-title`} className={`font-semibold text-link ${s.title}`}>
          {b.title}
        </span>
        {b.note && (
          <span data-id={copy ? undefined : `${dataId}-${b.id}-note`} className="text-xs text-text-secondary">
            {b.note}
          </span>
        )}
      </li>
    ));
  return (
    <section ref={sec} data-id={dataId} aria-label={label} className="relative">
      <div className="no-scrollbar overflow-x-auto">
        <ul
          data-id={`${dataId}-list`}
          {...(detail && {
            role: 'button',
            tabIndex: 0,
            'aria-haspopup': 'dialog' as const,
            'aria-label': `Xem chi tiết ${label.toLowerCase()}`,
            onClick: () => setOpen(true),
            onKeyDown: (e: KeyboardEvent<HTMLUListElement>) => {
              if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                setOpen(true);
              }
            },
          })}
          className={`flex w-max animate-cf-marquee items-center hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none ${detail ? 'cursor-pointer' : ''}`}
        >
          {row(false)}
          {row(true)}
        </ul>
      </div>
      {tip && (
        <div
          id={tipId}
          role="tooltip"
          data-id={`${dataId}-tooltip`}
          style={{ left: tip.left }}
          className="pointer-events-none absolute bottom-[calc(100%_+_8px)] z-30 w-60 max-w-full rounded-lg bg-cf-tooltip px-md py-sm text-xs text-text-inverse shadow-popover"
        >
          {tip.text}
        </div>
      )}
      {open && (
        <BottomSheet title={label} dataId={`${dataId}-pop`} desktopPopup position={sheetPosition} onClose={() => setOpen(false)}>
          <ul data-id={`${dataId}-pop-list`} className="flex flex-col gap-3.5 pb-lg">
            {items.map((b) => (
              <li key={b.id} data-id={`${dataId}-${b.id}-pop`} className="flex items-start gap-2.5">
                <svg viewBox="0 0 24 24" aria-hidden className="mt-px block size-5 flex-none text-link">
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
        </BottomSheet>
      )}
    </section>
  );
}
