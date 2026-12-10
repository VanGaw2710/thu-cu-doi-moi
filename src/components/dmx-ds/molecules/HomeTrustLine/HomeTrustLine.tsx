/** 3 cam kết đầu khối Gian hàng chính hãng / Chuyên trang — icon đặc vẽ tay (DS chưa có bản Solid), nét trắng trong icon */
const ITEMS = [
  {
    label: 'Đổi trả 15 ngày',
    icon: (
      <>
        <circle cx="12" cy="12" r="11" className="fill-current" />
        <path d="M16.4 9.6A5 5 0 0 0 7.5 10.2M7.6 14.4a5 5 0 0 0 8.9-.6" strokeWidth="2" fill="none" strokeLinecap="round" className="stroke-bg-surface" />
        <path d="M16.7 6.6v3.2h-3.2M7.3 17.4v-3.2h3.2" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="stroke-bg-surface" />
      </>
    ),
  },
  {
    label: 'Chính hãng 100%',
    icon: (
      <>
        <path className="fill-current" d="M12 1.5 3.5 4.6v6.2c0 5.3 3.6 10 8.5 11.7 4.9-1.7 8.5-6.4 8.5-11.7V4.6L12 1.5Z" />
        <path d="m8.3 12 2.6 2.6 5-5.1" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="stroke-bg-surface" />
      </>
    ),
  },
  {
    label: 'Miễn phí vận chuyển',
    icon: (
      <>
        <path className="fill-current" d="M12 1.6 2.6 6.3v11.4l9.4 4.7 9.4-4.7V6.3L12 1.6Z" />
        <path d="M2.9 6.5 12 11l9.1-4.5M12 11v11M7.3 4l9.4 4.7" strokeWidth="1.6" fill="none" strokeLinejoin="round" className="stroke-bg-surface" />
      </>
    ),
  },
];

/**
 * Dải 3 cam kết (Đổi trả 15 ngày · Chính hãng 100% · Miễn phí vận chuyển) chữ xanh 13 đậm, đầu khối Fan club hãng / Chuyên trang.
 * QC 2026-11-10: MOBILE ẨN hẳn cụm (prototype `ppHide`) · desktop khung co theo chỗ trống, chữ dài hơn khung thì tự cuộn qua lại 7s (dừng 15% mỗi đầu), vừa khung đứng yên;
 * rê dừng; giảm chuyển động → đứng yên, cuộn tay. Thay chạy liên tục sang trái trên mobile (QC 2026-10-29). Viết lại từ `home-brand-mall-trust` · `home-special-trust` (`.dmx-pp`, DMXHome).
 */
export function HomeTrustLine({ dataId }: { dataId: string }) {
  return (
    <div data-id={dataId} className="@container hidden min-w-0 flex-[1_1_auto] overflow-hidden text-cf-promo font-medium whitespace-nowrap text-link motion-reduce:overflow-x-auto lg:flex lg:justify-end">
      <div className="flex w-max flex-none gap-lg animate-cf-pp hover:[animation-play-state:paused] motion-reduce:animate-none">
        {ITEMS.map((x) => (
          <span key={x.label} className="flex flex-none items-center gap-xs">
            <svg viewBox="0 0 24 24" aria-hidden className="block size-4 flex-none">
              {x.icon}
            </svg>
            {x.label}
          </span>
        ))}
      </div>
    </div>
  );
}
