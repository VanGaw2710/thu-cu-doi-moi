'use client';

import { useEffect, useState } from 'react';
import { IconCheckLine, IconChevronDownLine, IconChevronRightLineMedium, IconInfoCircleLine, IconNavigationPointer01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { STORE_REGIONS, storeRows, type StoreRow } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxStoresProps {
  /** Mã SP — tồn kho / khoảng cách DỰNG băm theo mã SP + phiên bản */
  productId?: string;
  /** Phiên bản của SP — popup có hàng chip "Chọn sản phẩm cần kiểm tra" khi > 1 */
  variants?: { label: string }[];
  /** Vị trí phiên bản đang chọn (dùng chung với buybox) */
  variant?: number;
  onVariantChange?: (index: number) => void;
  /** Khu vực khách đang chọn (`STORE_REGIONS`) — mặc định TP. Hồ Chí Minh */
  region?: string;
  /** Ghi đè danh sách siêu thị khu vực — `[]` = trạng thái tạm hết hàng (docs) */
  stores?: StoreRow[];
  /** Mở sẵn popup — biến thể tĩnh ở docs */
  defaultPopup?: boolean;
  /** Mở sẵn dropdown trong popup — biến thể tĩnh ở docs */
  defaultDropdown?: 'province' | 'ward';
  /** `contained` = popup trong khung docs */
  position?: 'fixed' | 'contained';
}

const km = (d?: number) => (d === undefined ? '' : `${d.toFixed(1).replace('.', ',')} km`);

/** 1 thẻ siêu thị: tên 13/600 + nhãn "Có máy trưng bày" · địa chỉ 1 dòng "…" + quãng đường cùng hàng (QC 2026-11-09 #23) · địa chỉ cũ (popup) · "Xem bản đồ" + "Đặt giữ hàng" */
function StoreCard({ s, old, held, onHold, className = '' }: { s: StoreRow; old?: boolean; held: boolean; onHold: () => void; className?: string }) {
  return (
    <div data-id={s.id} className={`rounded-lg bg-cf-hover px-md py-2.5 ${s.stock ? '' : 'opacity-80'} ${className}`}>
      <div className="flex min-w-0 flex-wrap items-center gap-1.5">
        <span className="text-cf-promo font-semibold">{s.name}</span>
        {/* QC 2026-11-06: bỏ nhãn tồn kho (Còn hàng / Còn ít / Hết hàng) */}
        {s.display && <span className="rounded-xs bg-cf-promo-bg px-1.5 text-xs leading-4.5 font-medium text-cf-promo-tab">Có máy trưng bày</span>}
      </div>
      <div className="mt-px flex min-w-0 items-baseline gap-xs text-xs leading-4.5 text-cf-ink-2">
        <span title={s.addr} className="min-w-0 shrink truncate">
          {s.addr}
        </span>
        {s.dist !== undefined && <span className="flex-none whitespace-nowrap">· {km(s.dist)}</span>}
      </div>
      {old && s.oldAddr && <div className="text-xs text-text-secondary">Cũ: {s.oldAddr}</div>}
      <div className="mt-sm flex items-center gap-sm">
        {/* Link — không thuộc rule nút không pill */}
        <a
          href={s.mapUrl}
          target="_blank"
          rel="noopener"
          aria-label={`Xem bản đồ tới ${s.name}`}
          className="flex min-h-7 items-center gap-xs rounded-full px-2.5 text-xs font-semibold whitespace-nowrap ring-1 ring-cf-chip-border ring-inset"
        >
          <IconNavigationPointer01Line className="size-3 flex-none" />
          Xem bản đồ
        </a>
        {s.stock > 0 && (
          <button
            type="button"
            data-id={`${s.id}-hold`}
            aria-disabled={held}
            onClick={() => !held && onHold()}
            className={`flex min-h-7 items-center rounded-md px-md text-xs font-semibold whitespace-nowrap ${held ? 'cursor-default bg-bg-surface text-text-secondary ring-1 ring-cf-chip-border ring-inset' : 'cursor-pointer bg-action text-text-inverse'}`}
          >
            {held ? 'Đã giữ hàng' : 'Đặt giữ hàng'}
          </button>
        )}
      </div>
    </div>
  );
}

/** Dropdown tự dựng (QC 2026-11-12: KHÔNG dùng `<select>` của thiết bị) — nút + danh sách overlay, tick mục đang chọn, chevron cách lề phải 12, Esc đóng */
function Dropdown({ id, label, value, options, open, onToggle, onPick }: { id: string; label: string; value: string; options: [string, string][]; open: boolean; onToggle: () => void; onPick: (v: string) => void }) {
  const cur = options.find((o) => o[0] === value) ?? options[0];
  return (
    <label data-id={`${id}-field`} className="flex min-w-0 flex-col gap-xs text-xs text-cf-ink-2">
      {label}
      <span className="relative block">
        <button
          type="button"
          data-id={id}
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={onToggle}
          className="flex min-h-10 w-full cursor-pointer items-center gap-sm rounded-md bg-bg-surface px-md text-cf-promo text-text-primary ring-1 ring-cf-chip-border ring-inset"
        >
          <span className="min-w-0 flex-1 truncate text-left">{cur?.[1]}</span>
          <IconChevronDownLine className={`size-4 flex-none text-text-secondary transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
        </button>
        {open && (
          <>
            <span data-id={`${id}-backdrop`} aria-hidden onClick={onToggle} className="fixed inset-0 z-20" />
            <span data-id={`${id}-list`} role="listbox" className="absolute top-full right-0 left-0 z-21 mt-xs flex max-h-60 flex-col overflow-y-auto rounded-lg bg-bg-surface p-xs shadow-cf-promo-list">
              {options.map(([v, t]) => (
                <button
                  key={v || 'all'}
                  type="button"
                  role="option"
                  aria-selected={v === value}
                  data-id={`${id}-opt-${v || 'all'}`}
                  onClick={() => onPick(v)}
                  className={`flex min-h-10 w-full cursor-pointer items-center gap-sm rounded-md px-2.5 text-left text-cf-promo text-text-primary ${v === value ? 'bg-brand-subtle font-semibold' : ''}`}
                >
                  <span className="min-w-0 flex-1">{t}</span>
                  {v === value && <IconCheckLine className="size-4 flex-none text-link" />}
                </button>
              ))}
            </span>
          </>
        )}
      </span>
    </label>
  );
}

/**
 * Khối "Siêu thị có hàng trưng bày" dưới buybox (QC 2026-11-05 theo mẫu TGDĐ "Xem siêu thị có hàng" — trước: chỉ siêu thị trưng bày).
 * QC 2026-11-12: tiêu đề 14/20 KHÔNG in hoa (trước 12/16 in hoa) + nhãn khu vực bên phải · tối đa 3 siêu thị CÒN HÀNG gần nhất · mobile 1 hàng cuộn 1,1 thẻ, desktop xếp dọc (QC 2026-11-10).
 * Nút dưới mở popup "Xem siêu thị có hàng" (`BottomSheet desktopPopup`): chọn phiên bản cần kiểm tra · Tỉnh / Thành + Phường / Xã bằng dropdown TỰ DỰNG (QC 2026-11-12) ·
 * đếm "x / y siêu thị còn hàng" · danh sách (còn hàng trước, gần trước) kèm địa chỉ cũ. "Đặt giữ hàng" giữ 1 máy 24 giờ (state cục bộ).
 * Danh bạ + tồn kho DỰNG (`storeRows`, chưa có API). Viết lại từ `pdp-store-availability` · `pdp-store-pop` trong `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI run-b05da5).
 */
export function BuyboxStores({ productId = 'demo', variants = [], variant = 0, onVariantChange, region = 'hcm', stores, defaultPopup = false, defaultDropdown, position = 'fixed' }: BuyboxStoresProps) {
  const [pop, setPop] = useState(defaultPopup);
  const [dd, setDd] = useState<'province' | 'ward' | null>(defaultDropdown ?? null);
  const [prov, setProv] = useState(region);
  const [ward, setWard] = useState('');
  const [held, setHeld] = useState<Record<string, boolean>>({});
  const [vi, setVi] = useState(variant);
  useEffect(() => setVi(variant), [variant]);
  useEffect(() => {
    if (!dd) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setDd(null);
    };
    document.addEventListener('keydown', onKey, true);
    return () => document.removeEventListener('keydown', onKey, true);
  }, [dd]);

  const key = `${productId}:${vi}`;
  const local = (stores ?? storeRows(region, key, true)).slice().sort((a, b) => (a.dist ?? 0) - (b.dist ?? 0));
  const localIn = local.filter((s) => s.stock > 0);
  const hereLabel = STORE_REGIONS.find((r) => r.id === region)?.label ?? '';
  const popAll = storeRows(prov, key, prov === region);
  const wards = [...new Set(popAll.map((s) => s.ward))];
  const popList = popAll.filter((s) => !ward || s.ward === ward).sort((a, b) => Number(b.stock > 0) - Number(a.stock > 0) || (a.dist ?? 0) - (b.dist ?? 0));
  const provLabel = STORE_REGIONS.find((r) => r.id === prov)?.label ?? '';
  const hold = (s: StoreRow) => setHeld({ ...held, [`${key}|${s.name}`]: true });
  const pickVariant = (i: number) => {
    setVi(i);
    onVariantChange?.(i);
  };

  return (
    <section data-id="pdp-store-availability" className="rounded-cf-section bg-bg-surface p-lg">
      <div className="mb-sm flex items-baseline justify-between gap-sm">
        <div data-id="pdp-store-title" className="text-sm font-semibold">
          Siêu thị có hàng trưng bày
        </div>
        <span className="text-xs whitespace-nowrap text-text-secondary">{hereLabel}</span>
      </div>
      <div data-id="pdp-store-list" className="no-scrollbar flex snap-x snap-mandatory gap-sm overflow-x-auto lg:flex-col lg:gap-1.5 lg:overflow-visible">
        {localIn.slice(0, 3).map((s) => (
          <StoreCard
            key={s.id}
            s={s}
            held={!!held[`${key}|${s.name}`]}
            onHold={() => hold(s)}
            className={`flex-none snap-start lg:w-auto ${localIn.length > 1 ? 'w-[calc((100%_-_8px)/1.1)]' : 'w-full'}`}
          />
        ))}
        {localIn.length === 0 && (
          <div className="flex w-full gap-sm rounded-cf-btn-40 bg-cf-hover px-md py-2.5 text-xs text-cf-ink-2">
            <IconInfoCircleLine className="mt-px size-3.5 flex-none" />
            <span>Siêu thị tại khu vực này tạm hết hàng. Bạn vẫn đặt online được, giao từ kho gần nhất.</span>
          </div>
        )}
      </div>
      <button type="button" data-id="pdp-store-more" aria-haspopup="dialog" onClick={() => setPop(true)} className="mt-sm flex min-h-9 w-full cursor-pointer items-center justify-center gap-xs text-cf-promo font-semibold text-link">
        {localIn.length > 3 ? `Xem tất cả ${localIn.length} siêu thị có hàng` : 'Xem siêu thị có hàng khu vực khác'}
        <IconChevronRightLineMedium className="size-4" />
      </button>

      {pop && (
        <BottomSheet title="Xem siêu thị có hàng" onClose={() => setPop(false)} position={position} dataId="pdp-store-pop" desktopPopup>
          {variants.length > 1 && (
            <>
              <div className="mt-xs text-cf-promo font-semibold">Chọn sản phẩm cần kiểm tra:</div>
              <div data-id="pdp-store-pop-variants" role="radiogroup" aria-label="Phiên bản" className="mt-sm flex flex-wrap gap-sm">
                {variants.map((o, i) => (
                  <button
                    key={o.label}
                    type="button"
                    role="radio"
                    aria-checked={i === vi}
                    onClick={() => pickVariant(i)}
                    className={`min-h-9 cursor-pointer rounded-full bg-bg-surface px-3.5 text-cf-promo ring-inset ${i === vi ? 'font-semibold ring-2 ring-action' : 'font-medium ring-1 ring-cf-chip-border'}`}
                  >
                    {o.label}
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="mt-md grid grid-cols-2 gap-sm">
            <Dropdown
              id="pdp-store-pop-province"
              label="Tỉnh / Thành phố"
              value={prov}
              options={STORE_REGIONS.map((r) => [r.id, r.label])}
              open={dd === 'province'}
              onToggle={() => setDd(dd === 'province' ? null : 'province')}
              onPick={(v) => {
                setProv(v);
                setWard('');
                setDd(null);
              }}
            />
            <Dropdown
              id="pdp-store-pop-ward"
              label="Phường / Xã"
              value={ward}
              options={[['', 'Tất cả phường / xã'] as [string, string]].concat(wards.map((w) => [w, `Phường ${w}`] as [string, string]))}
              open={dd === 'ward'}
              onToggle={() => setDd(dd === 'ward' ? null : 'ward')}
              onPick={(v) => {
                setWard(v);
                setDd(null);
              }}
            />
          </div>
          <div className="mt-md text-xs text-text-secondary">
            {popList.filter((s) => s.stock > 0).length} / {popList.length} siêu thị còn hàng · {provLabel}
          </div>
          <div data-id="pdp-store-pop-list" className="mt-sm flex flex-col gap-sm">
            {popList.map((s) => (
              <StoreCard key={s.id} s={s} old held={!!held[`${key}|${s.name}`]} onHold={() => hold(s)} />
            ))}
          </div>
        </BottomSheet>
      )}
    </section>
  );
}
