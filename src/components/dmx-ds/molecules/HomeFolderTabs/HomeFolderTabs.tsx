'use client';

interface HomeFolderTabsProps {
  tabs: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
  /** Tiền tố `data-id` — tab sinh `${dataId}-{id}` (vd `home-seasonal-tab`) */
  dataId: string;
  /** `data-id` của dải tab (vd `home-seasonal-tabs`) */
  listDataId: string;
  ariaLabel: string;
  /** Tab chia đều bề ngang (chữ dài hơn phần chia thì nở theo chữ, dải cuộn ngang — QC 2026-10-23) */
  equal?: boolean;
  /** `md` = trang chủ (IN HOA 15/24, cao 48) · `sm` = khung tab docs `DocsTabs` (chữ thường 14/20, cao 40 — QC 2026-10-29) */
  size?: 'md' | 'sm';
  /** Có thì tab mang `id="{idPrefix}-{id}"` + `aria-controls="{idPrefix}-panel-{id}"` + tabIndex luân phiên (phím ← → do cha xử lý) */
  idPrefix?: string;
  /** Tab đang chọn giữ màu sáng khi docs tối — để nối liền khung Xem thử luôn sáng bên dưới (`DocsTabs`, QC 2026-10-29) */
  lightActive?: boolean;
  /** Class màu (`text-*`) nền tab đang chọn — phải trùng nền khối bên dưới (rule FOLDER_ACTIVE). Mặc định trắng; vd khối giá Flash sale `text-error-bg` (PDPScenario, QC 2026-11-04) */
  activeFill?: string;
}

const SIZE = {
  md: 'min-h-12 px-xl text-cf-article leading-5 uppercase',
  sm: 'min-h-10 px-lg text-sm',
} as const;

/** Cạnh cong chữ S nghiêng 44px của tab folder (DMXHome) — export cho tab "Giao tận nơi | Nhận tại siêu thị" của CartFulfillment (2026-11-04) */
export function Curl({ side }: { side: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 36 56" preserveAspectRatio="none" aria-hidden className={`absolute top-0 block h-full w-11 ${side === 'left' ? '-left-5.5' : '-right-5.5 -scale-x-100'}`}>
      <path className="fill-current" d="M0 56C10 56 13 51 15 42L21 14C23 5 27 0 36 0V56Z" />
    </svg>
  );
}

/** Bo góc khung nội dung dưới tab: góc trên phía tab đầu / cuối ĐANG CHỌN vuông để tab nối liền khung */
export function folderPanelRadius(tabs: { id: string }[], value: string) {
  const i = tabs.findIndex((t) => t.id === value);
  return `rounded-2xl ${i === 0 ? 'rounded-tl-none' : ''} ${i === tabs.length - 1 ? 'rounded-tr-none' : ''}`;
}

/**
 * Tab folder trắng dùng chung các khối trang chủ (Theo mùa · Gợi ý cho bạn · Máy cũ — QC 2026-10-14): tab chọn = folder trắng nối liền khung bên dưới,
 * 2 cạnh cong chữ S + bóng nhẹ; tab đầu không cạnh trái, tab cuối không cạnh phải. Tab chưa chọn = folder màu đặc xám nhạt (QC 2026-10-22), rê → trắng.
 * Thứ tự đè tính từ tab đang chọn: càng gần càng nằm trên. Chữ IN HOA, không gạch chân. Viết lại từ `folderTabs` + `.dmx-ftab` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeFolderTabs({ tabs, value, onChange, dataId, listDataId, ariaLabel, equal = false, size = 'md', idPrefix, lightActive = false, activeFill = 'text-bg-surface' }: HomeFolderTabsProps) {
  const ci = Math.max(0, tabs.findIndex((t) => t.id === value));
  return (
    <div role="tablist" aria-label={ariaLabel} data-id={listDataId} className="no-scrollbar flex overflow-x-auto pt-1.5">
      {tabs.map((t, i) => {
        const on = t.id === value;
        const curlL = i > 0;
        const curlR = i < tabs.length - 1;
        return (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={on}
            {...(idPrefix && { id: `${idPrefix}-${t.id}`, 'aria-controls': `${idPrefix}-panel-${t.id}`, tabIndex: on ? 0 : -1 })}
            data-id={`${dataId}-${t.id}`}
            data-light-scope={(on && lightActive) || undefined}
            onClick={() => !on && onChange(t.id)}
            // z-index = số tab − khoảng cách tới tab đang chọn — giá trị động
            style={{ zIndex: tabs.length - Math.abs(i - ci) }}
            className={`group relative isolate cursor-pointer whitespace-nowrap hover:text-link ${SIZE[size]} ${equal ? 'min-w-max flex-1 basis-0' : 'flex-[1_0_auto]'} ${
              on ? 'font-semibold text-link' : 'font-medium text-cf-ink-2'
            }`}
          >
            <span aria-hidden className={`pointer-events-none absolute inset-0 -z-1 drop-shadow-cf-folder ${on ? activeFill : 'text-cf-folder-tab group-hover:text-bg-surface'}`}>
              {curlL && <Curl side="left" />}
              <span className={`absolute inset-y-0 bg-current ${curlL ? 'left-5.5' : 'left-0 rounded-tl-lg'} ${curlR ? 'right-5.5' : 'right-0 rounded-tr-lg'}`} />
              {curlR && <Curl side="right" />}
            </span>
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
