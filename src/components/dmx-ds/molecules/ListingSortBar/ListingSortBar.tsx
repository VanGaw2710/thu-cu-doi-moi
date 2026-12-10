'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IconCheckLine, IconChevronDownLine, IconFilterLinesLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { ListingActiveChips, type ListingActiveChip } from '@/components/dmx-ds/molecules/ListingActiveChips/ListingActiveChips';
import { LISTING_SORT_HIDE, LISTING_SORTS, PRICE_SORTS, type ListingSortKey } from '@/data/dmx-ds/coreflow/listing';

export interface ListingTrendChip {
  id: string;
  label: string;
  on: boolean;
  /** Chip hãng → logo hãng THẬT (QC 2026-10-21); logo lỗi thì về chữ */
  logo?: string;
}

interface ListingSortBarProps {
  value: ListingSortKey;
  onChange: (k: ListingSortKey) => void;
  /** Số bộ lọc đang bật — badge trên nút "Lọc" (mobile) + viền nút đậm 2px */
  filterCount?: number;
  onOpenFilter?: () => void;
  /** Chip lọc nhanh theo xu hướng (mobile, cạnh nút Lọc) — CHỈ hiện khi chưa có bộ lọc */
  trends?: ListingTrendChip[];
  onToggleTrend?: (id: string) => void;
  /** Bộ lọc đã chọn (mobile) — có bộ lọc thì thay chỗ chip xu hướng (QC 2026-11-10) */
  active?: ListingActiveChip[];
  onRemoveActive?: (id: string) => void;
  /** Công tắc "Xem điểm nổi bật" — 3 thông số nổi bật dưới mỗi card listing */
  featureOn?: boolean;
  onToggleFeatures?: () => void;
  /** Mở sẵn menu "Giá" — biến thể tĩnh ở docs */
  defaultPriceOpen?: boolean;
}

/**
 * Thanh sắp xếp trang ngành (dính đỉnh khi cuộn ở trang thật).
 * · Mobile — nút "Lọc" cao 32 bo 8: chưa lọc viền xám 1px (QC 2026-10-19) · đã lọc viền đen 2px + badge số bộ lọc. Bên phải: CHƯA lọc → chip "lọc theo xu hướng"
 *   (chip hãng = logo hãng); ĐÃ lọc → các bộ lọc đã chọn (`ListingActiveChips`, bấm = bỏ) thay chip xu hướng (QC 2026-11-10 đợt 2).
 * · Mọi cỡ — Bán chạy · Khuyến mãi HOT · Mới nhất (chữ 13, đang chọn xanh ĐMX đậm 600 — QC 2026-10-16/19) + "Giá ⌄" mở menu thấp → cao / cao → thấp ngay sau (QC 2026-10-18/19).
 *   Tab "Nổi bật" TẠM ẨN (QC 2026-11-09, `LISTING_SORT_HIDE`).
 * · Bên phải — công tắc "Xem điểm nổi bật" (QC 2026-11-06; thay nút "Tư vấn nhanh" — TẠM ẨN từ QC 2026-11-03): mobile 375 chỉ còn công tắc, chữ nằm ở aria-label.
 *   Mặc định TẮT · cha tự bật khi khách chọn bộ lọc đầu tiên, tắt khi bỏ hết · KHÔNG nhớ localStorage (QC 2026-11-16 rule U.2 / U.3). Công tắc tắt nền #D0D5DD (`cf-control-line`).
 * Menu giá đóng khi bấm ngoài / Esc / chọn. Viết lại từ `listing-filter-bar` + `listing-sort-row` trong `dmx/DMXListing.dc.html` (đồng bộ 2026-11-16).
 */
export function ListingSortBar({
  value,
  onChange,
  filterCount = 0,
  onOpenFilter,
  trends = [],
  onToggleTrend,
  active = [],
  onRemoveActive,
  featureOn = false,
  onToggleFeatures,
  defaultPriceOpen = false,
}: ListingSortBarProps) {
  const [open, setOpen] = useState(defaultPriceOpen);
  // QC UI 2026-11-17 #8: menu Giá nằm NGOÀI dải cuộn (tránh bị cắt) → đo vị trí nút "Giá" để menu xổ đúng dưới nút, không dạt sang trái
  const barRef = useRef<HTMLDivElement>(null);
  const priceRef = useRef<HTMLDivElement>(null);
  const [menuLeft, setMenuLeft] = useState(0);
  useLayoutEffect(() => {
    if (!open || !barRef.current || !priceRef.current) return;
    const bar = barRef.current.getBoundingClientRect();
    const btn = priceRef.current.getBoundingClientRect();
    // Khung Xem thử docs thu nhỏ bằng transform → quy về toạ độ chưa thu
    const k = barRef.current.offsetWidth ? bar.width / barRef.current.offsetWidth : 1;
    setMenuLeft(Math.max(0, (btn.left - bar.left) / k));
  }, [open]);
  const [badLogo, setBadLogo] = useState<string[]>([]);
  const priceOn = value === 'priceAsc' || value === 'priceDesc';
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const tx = (on: boolean) => `min-h-9 flex-none cursor-pointer rounded-md px-sm text-cf-promo whitespace-nowrap ${on ? 'font-semibold text-link' : 'text-cf-ink-2'}`;
  const filtered = filterCount > 0;

  return (
    <div ref={barRef} data-id="listing-filter-bar" className="flex flex-col gap-xs text-text-primary">
      <div className="flex items-center gap-sm lg:hidden">
        <button
          type="button"
          data-id="listing-filter-btn"
          onClick={onOpenFilter}
          className={`flex h-8 flex-none cursor-pointer items-center gap-xs rounded-md bg-bg-surface px-2.5 text-cf-promo font-medium ring-inset ${filtered ? 'ring-2 ring-text-primary' : 'ring-1 ring-cf-control-line'}`}
        >
          <IconFilterLinesLine className="size-4" />
          Lọc
          {filtered && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-action px-1.5 text-xs font-semibold text-text-inverse">{filterCount}</span>}
        </button>
        {filtered && active.length > 0 ? (
          <ListingActiveChips chips={active} onRemove={(id) => onRemoveActive?.(id)} />
        ) : (
          !filtered &&
          trends.length > 0 && (
            <div data-id="listing-trend-chips" role="group" aria-label="Gợi ý lọc theo xu hướng" className="no-scrollbar flex min-w-0 flex-1 gap-1.5 overflow-x-auto">
              {trends.map((t, k) => {
                const logo = t.logo && !badLogo.includes(t.id) ? t.logo : '';
                return (
                  <button
                    key={t.id}
                    type="button"
                    data-id={`listing-trend-chip-${k + 1}`}
                    aria-pressed={t.on}
                    aria-label={logo ? t.label : undefined}
                    onClick={() => onToggleTrend?.(t.id)}
                    className={`flex h-8 flex-none cursor-pointer items-center rounded-md px-2.5 text-cf-promo font-medium whitespace-nowrap ring-1 ring-inset ${t.on ? 'bg-brand-subtle text-link ring-action' : 'bg-bg-surface ring-border-light'}`}
                  >
                    {logo ? (
                      <img src={logo} alt="" aria-hidden loading="lazy" onError={() => setBadLogo((b) => [...b, t.id])} className="block h-4.5 w-auto max-w-18 object-contain" />
                    ) : (
                      t.label
                    )}
                  </button>
                );
              })}
            </div>
          )
        )}
      </div>
      <div className="flex items-center gap-sm">
        <div data-id="listing-sort-row" className="no-scrollbar flex min-w-0 items-center gap-xs overflow-x-auto">
          {LISTING_SORTS.filter((s) => !LISTING_SORT_HIDE.has(s.key)).map((s) => (
            <button key={s.key} type="button" data-id={`listing-sort-${s.key}`} aria-pressed={value === s.key} onClick={() => onChange(s.key)} className={tx(value === s.key)}>
              {s.label}
            </button>
          ))}
          <div ref={priceRef} data-id="listing-sort-price" className="relative flex-none">
            <button
              type="button"
              data-id="listing-sort-price-btn"
              aria-haspopup="menu"
              aria-expanded={open}
              aria-label={`Sắp xếp theo giá${value === 'priceAsc' ? ': thấp → cao' : value === 'priceDesc' ? ': cao → thấp' : ''}`}
              onClick={() => setOpen(!open)}
              className={`${tx(priceOn)} inline-flex items-center gap-0.5`}
            >
              Giá
              <IconChevronDownLine className={`size-4 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>
        <span className="flex-1" />
        {onToggleFeatures && (
          <button
            type="button"
            role="switch"
            data-id="listing-feat-toggle"
            aria-checked={featureOn}
            aria-label="Xem điểm nổi bật"
            onClick={onToggleFeatures}
            className="flex h-8 flex-none cursor-pointer items-center gap-sm pr-xs text-cf-promo font-semibold whitespace-nowrap text-text-primary"
          >
            {/* QC 2026-11-06: 375 chỉ còn công tắc */}
            <span aria-hidden className="hidden lg:inline">
              Xem điểm nổi bật
            </span>
            <span data-id="listing-feat-toggle-switch" aria-hidden className={`relative h-5 w-9 rounded-full transition-colors duration-150 ${featureOn ? 'bg-action' : 'bg-cf-control-line'}`}>
              <span className={`absolute top-0.5 left-0.5 size-4 rounded-full bg-bg-surface shadow-cf-knob transition-transform duration-150 ${featureOn ? 'translate-x-4' : ''}`} />
            </span>
          </button>
        )}
      </div>
      {open && (
        <>
          <div data-id="listing-sort-price-backdrop" onClick={() => setOpen(false)} className="fixed inset-0 z-20" />
          <div className="relative">
            <div data-id="listing-sort-price-menu" role="menu" aria-label="Sắp xếp theo giá" style={{ left: menuLeft }} className="absolute top-0 z-30 flex w-44 flex-col rounded-xl bg-bg-surface p-xs shadow-cf-menu">
              {PRICE_SORTS.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  role="menuitemradio"
                  data-id={`listing-sort-${o.key}`}
                  aria-checked={value === o.key}
                  onClick={() => {
                    onChange(o.key);
                    setOpen(false);
                  }}
                  className={`flex min-h-10 cursor-pointer items-center justify-between rounded-lg px-md text-left text-sm hover:bg-bg-subtle ${value === o.key ? 'font-semibold text-link' : ''}`}
                >
                  {o.label}
                  {value === o.key && <IconCheckLine className="size-4" />}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
