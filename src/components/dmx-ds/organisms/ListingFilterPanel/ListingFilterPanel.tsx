'use client';

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { BRAND_LOGO, filterChipTip, filterGroupTip, type FacetGroup, type ListingFilters } from '@/data/dmx-ds/coreflow/listing';

interface ListingFilterPanelProps {
  /** Nhóm lọc — trang ngành dùng bộ facet THẬT của ngành (`TIVI_FACETS`) */
  groups: FacetGroup[];
  value: ListingFilters;
  onChange: (next: ListingFilters) => void;
  /** sidebar = cột trái desktop (dính, tự cuộn) · sheet = bottom sheet mobile (dải tab nhảy nhóm + nút "Xem N sản phẩm") */
  variant?: 'sidebar' | 'sheet';
  /** sheet: số SP khớp bộ lọc hiện tại */
  resultCount?: number;
  /** sheet: `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  onClose?: () => void;
  /** Lúc mở: cuộn tới nhóm này + nháy nền xanh nhạt 1,6s + focus ô đầu (QC 2026-11-09 — `?focus=brand` từ "Xem tất cả" khối Gia dụng trang chủ) */
  focusGroup?: string;
  /** Logo hãng cho nhóm Thương hiệu — mặc định `BRAND_LOGO` (điện máy ĐMX); điện thoại TGDĐ truyền `PHONE_TGDD_LOGO` (QC 2026-11-29) */
  logos?: Record<string, string>;
}

// catalog-data.js `trieu` — 6 triệu · 3,3 tỷ hiển thị bằng triệu
const trieu = (n: number) => (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' triệu';
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Tooltip nền tối rộng tối đa 280 — gắn vào <body> (`position: fixed`) để không bị khung cuộn cắt (cùng cách `benefit-tip.js`): ưu tiên phía trên, hết chỗ thì xuống dưới */
function useTip() {
  const [tip, setTip] = useState<{ text: string; el: HTMLElement } | null>(null);
  const [pos, setPos] = useState<{ left: number; top: number } | null>(null);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!tip) return setPos(null);
    const b = box.current;
    if (!b) return;
    const r = tip.el.getBoundingClientRect();
    const w = b.offsetWidth;
    const h = b.offsetHeight;
    setPos({ left: Math.min(Math.max(8, r.left + r.width / 2 - w / 2), window.innerWidth - w - 8), top: r.top - h - 8 >= 8 ? r.top - h - 8 : r.bottom + 8 });
  }, [tip]);
  useEffect(() => {
    if (!tip) return;
    const hide = (e: Event) => {
      const t = e.target as Node | null;
      if (e.type === 'scroll' ? t && 'contains' in t && (t as Node).contains(tip.el) : !tip.el.contains(t)) setTip(null);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setTip(null);
    window.addEventListener('scroll', hide, { capture: true, passive: true });
    document.addEventListener('pointerdown', hide, true);
    document.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('scroll', hide, true);
      document.removeEventListener('pointerdown', hide, true);
      document.removeEventListener('keydown', esc);
    };
  }, [tip]);
  /** Gắn vào phần tử có tooltip: rê chuột / focus / chạm (màn cảm ứng không có hover) đều mở */
  const bind = (text: string) =>
    text
      ? {
          'data-tip': text,
          onMouseEnter: (e: React.MouseEvent<HTMLElement>) => setTip({ text, el: e.currentTarget }),
          onMouseLeave: () => setTip(null),
          onFocus: (e: React.FocusEvent<HTMLElement>) => setTip({ text, el: e.currentTarget }),
          onBlur: () => setTip(null),
          onTouchStart: (e: React.TouchEvent<HTMLElement>) => setTip({ text, el: e.currentTarget }),
        }
      : {};
  const node =
    tip && typeof document !== 'undefined'
      ? createPortal(
          <div
            ref={box}
            role="tooltip"
            data-id="listing-filter-tooltip"
            style={pos ?? { left: 0, top: 0, visibility: 'hidden' }}
            className="pointer-events-none fixed z-60 max-w-70 rounded-md bg-cf-tooltip px-md py-sm text-xs whitespace-normal text-text-inverse shadow-popover"
          >
            {tip.text}
          </div>,
          document.body,
        )
      : null;
  return { bind, node };
}

/**
 * Bộ lọc trang ngành — 1 component 2 dạng, viết lại theo `listing-filter-sidebar` + `filter-sheet` trong `dmx/DMXListing.dc.html` (đồng bộ prototype 2026-11-16).
 * Nhóm = facet THẬT của ngành (`CATE_MAP.{ngành}.facets`): Ưu tiên phổ biến · Kích thước · Thương hiệu · Hệ điều hành · Loại màn hình · Độ phân giải · Tần số quét ·
 * Khoảng giá (2 thanh trượt, nhãn min / max) · Khuyến mãi. Mỗi nhóm: tên + số mục đang chọn (chữ xám). "Xoá tất cả (n)" khi đã chọn.
 * · Chip giá trị chọn nhiều, bo 12 (QC 2026-10-18 — prototype ép DS Chip): chọn = nền xanh đặc chữ trắng.
 * · Thương hiệu (QC 2026-11-02) = ô LOGO hãng 72×32 bo 8 (logo THẬT `BRAND_LOGO`, lỗi / thiếu thì chữ): chọn = nền xanh nhạt viền xanh · rê viền xanh.
 * · Họp SEO 2026-11-10: icon "i" xanh cạnh tên nhóm có định nghĩa (Hệ điều hành · Loại màn hình · Độ phân giải · Tần số quét) — rê / chạm hiện giải thích thuật ngữ.
 *   QC 2026-11-16 (đợt 3 #3): rê / chạm CHIP giá trị cũng hiện tooltip (giải thích giá trị · thuật ngữ · không có thì "{giá trị} — {định nghĩa nhóm}"). Nội dung DỰNG (`listing.ts`).
 * · `sidebar` — thẻ trắng bo 20, padding 16, nhóm cách 16, chip cao 32 chữ 12; hàng tiêu đề không đệm (QC 2026-10-18). Cha bọc `sticky` theo cao header.
 * · `sheet` — cao 85% màn hình bo 28, trượt lên 200ms: thanh nắm KÉO ĐƯỢC (QC 2026-11-10 — kéo xuống > 80px / vuốt nhanh thì đóng, chưa đủ bật về; như `BottomSheet`) ·
 *   "Bộ lọc" 20 · nút X thường (không vòng tròn) · dải tab nhảy tới nhóm "{tên} (n)" · nhóm cách 20, chip cao 40 chữ 14 · nút "Xem N sản phẩm" cao 48. Esc / nền / X để đóng.
 * QC 2026-11-29 (soát listing 2 site): bộ lọc theo site thật cả TGDĐ (QC 2026-11-25) — demo `PHONE_TGDD_FACETS` + logo `logos={PHONE_TGDD_LOGO}`.
 * CHƯA port: nhóm "Nhà bạn thế nào" (NLQ diện tích phòng), "Tình trạng hàng" (Lắp trong hôm nay), dòng giải thích "được gì" dưới nhóm, thanh cuộn overlay vẽ tay của cột trái.
 */
export function ListingFilterPanel({ groups, value, onChange, variant = 'sidebar', resultCount, position = 'fixed', onClose, focusGroup, logos = BRAND_LOGO }: ListingFilterPanelProps) {
  const scroll = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const dragEnd = useRef(0);
  const [badLogo, setBadLogo] = useState<string[]>([]);
  const [flash, setFlash] = useState<string | null>(null);
  const { bind, node: tipNode } = useTip();
  const sheet = variant === 'sheet';
  const count = Object.entries(value).reduce((n, [k, v]) => n + (k === 'price' ? (v?.length ? 1 : 0) : (v?.length ?? 0)), 0);

  // Đóng sheet: trượt xuống 220ms rồi mới gọi onClose (như BottomSheet)
  const close = useCallback(() => {
    const p = panel.current;
    const s = scrim.current;
    if (closing.current || Date.now() - dragEnd.current < 80) return;
    if (!p || !s || reduceMotion()) return onClose?.();
    closing.current = true;
    p.style.animation = 'none';
    p.style.transition = 'transform 220ms cubic-bezier(0.4, 0, 1, 1)';
    p.style.transform = 'translateY(100%)';
    s.style.transition = 'background-color 220ms ease';
    s.style.backgroundColor = 'transparent';
    setTimeout(() => {
      closing.current = false;
      onClose?.();
    }, 220);
  }, [onClose]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [sheet, close]);

  // QC 2026-11-09: mở với nhóm cần focus → cuộn tới + nháy nền + focus ô đầu
  useEffect(() => {
    if (!focusGroup) return;
    const box = sheet ? scroll.current : root.current;
    const g = box?.querySelector<HTMLElement>(`#fg-${focusGroup}`);
    if (!box || !g) return;
    box.scrollTo({ top: g.offsetTop - (sheet ? 8 : 16), behavior: reduceMotion() ? 'auto' : 'smooth' });
    g.querySelector<HTMLElement>('button, input')?.focus({ preventScroll: true });
    setFlash(focusGroup);
    const t = setTimeout(() => setFlash(null), 1600);
    return () => clearTimeout(t);
  }, [focusGroup, sheet]);

  // Kéo thanh nắm / header xuống để đóng (cơ chế `BottomSheet` — port dmx-sheet.js data-dmx-grab)
  const dragStart = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = panel.current;
    if (!p || e.button > 0 || (e.target as HTMLElement).closest('button, a, input')) return;
    const y0 = e.clientY;
    const t0 = Date.now();
    let dy = 0;
    p.style.animation = 'none';
    p.style.transition = 'none';
    const move = (ev: PointerEvent) => {
      dy = Math.max(0, ev.clientY - y0);
      p.style.transform = `translateY(${dy}px)`;
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      if (dy > 80 || (dy > 24 && dy / Math.max(1, Date.now() - t0) > 0.5)) return close();
      dragEnd.current = Date.now();
      p.style.transition = 'transform 200ms cubic-bezier(0.2, 0.8, 0.2, 1)';
      p.style.transform = 'none';
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const toggle = (k: string, o: string) => {
    const cur = value[k] ?? [];
    onChange({ ...value, [k]: cur.includes(o) ? cur.filter((x) => x !== o) : [...cur, o] });
  };
  const selCount = (g: FacetGroup) => {
    const sel = value[g.filterKey ?? g.key] ?? [];
    return g.range ? (sel.length ? 1 : 0) : g.filterKey ? g.options.filter((o) => sel.includes(o)).length : sel.length;
  };

  const body = groups.map((g) => {
    const sel = value[g.filterKey ?? g.key] ?? [];
    const n = selCount(g);
    const brand = g.key === 'brand';
    const groupTip = g.range || brand || g.optionLabels ? '' : filterGroupTip(g.key, g.options);
    return (
      <div
        key={g.key}
        id={`fg-${g.key}`}
        data-id={`listing-filter-group-${g.key}`}
        className={`scroll-mt-sm rounded-lg transition-colors duration-600 ${flash === g.key ? 'bg-brand-subtle' : ''}`}
      >
        <div className={`mb-sm flex items-center justify-between font-semibold ${sheet ? 'text-sm' : 'text-cf-promo'}`}>
          <span className="inline-flex items-center gap-0.5">
            <span>{g.label}</span>
            {groupTip && (
              <button
                type="button"
                data-id={`listing-filter-info-${g.key}`}
                aria-label={`Giải thích ${g.label.toLowerCase()}`}
                {...bind(groupTip)}
                className="-my-0.5 flex size-6 flex-none cursor-help items-center justify-center rounded-full text-link"
              >
                <IconInfoCircleLine className="size-4" />
              </button>
            )}
          </span>
          <span className="font-normal text-text-secondary">{n > 0 ? n : ''}</span>
        </div>
        {g.range ? (
          (() => {
            const lo = Number(sel[0] ?? g.range.min);
            const hi = Number(sel[1] ?? g.range.max);
            const set = (a: number, b: number) => onChange({ ...value, price: a <= g.range!.min && b >= g.range!.max ? undefined : [String(a), String(b)] });
            return (
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-cf-promo font-medium">
                  <span>{trieu(lo)}</span>
                  <span>{trieu(hi)}</span>
                </div>
                <input type="range" aria-label="Giá tối thiểu" min={g.range.min} max={g.range.max} step={g.range.step} value={lo} onChange={(e) => set(Math.min(Number(e.target.value), hi - g.range!.step), hi)} className="m-0 h-11 w-full accent-action" />
                <input type="range" aria-label="Giá tối đa" min={g.range.min} max={g.range.max} step={g.range.step} value={hi} onChange={(e) => set(lo, Math.max(Number(e.target.value), lo + g.range!.step))} className="m-0 h-11 w-full accent-action" />
              </div>
            );
          })()
        ) : brand ? (
          <div className={`flex flex-wrap ${sheet ? 'gap-sm' : 'gap-1.5'}`}>
            {g.options.map((o) => {
              const on = sel.includes(o);
              const logo = logos[o] && !badLogo.includes(o) ? logos[o] : '';
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  aria-label={o}
                  onClick={() => toggle(g.key, o)}
                  className={`flex h-8 min-w-18 cursor-pointer items-center justify-center rounded-md px-2.5 text-cf-promo font-medium whitespace-nowrap ring-inset hover:ring-action ${
                    on ? 'bg-brand-subtle text-link ring-1 ring-action' : 'bg-bg-surface text-text-primary ring-1 ring-border-light'
                  }`}
                >
                  {logo ? <img src={logo} alt="" aria-hidden loading="lazy" onError={() => setBadLogo((b) => [...b, o])} className="block h-4.5 w-auto max-w-18 object-contain" /> : o}
                </button>
              );
            })}
          </div>
        ) : (
          <div className={`flex flex-wrap ${sheet ? 'gap-sm' : 'gap-1.5'}`}>
            {g.options.map((o) => {
              const on = sel.includes(o);
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(g.filterKey ?? g.key, o)}
                  {...bind(g.optionLabels ? '' : filterChipTip(g.key, o))}
                  className={`flex cursor-pointer items-center rounded-lg font-medium transition-colors duration-120 ${sheet ? 'h-10 px-lg text-sm' : 'h-8 px-md text-xs'} ${
                    on ? 'bg-action text-text-inverse hover:bg-action-hover' : 'text-text-primary ring-1 ring-border-light ring-inset hover:bg-bg-subtle'
                  }`}
                >
                  {g.key === 'install' && <img src="/coreflow/listing/icon-delivery.svg" alt="" aria-hidden width={16} height={16} className="mr-1.5 size-4 flex-none" /> /* icon giao hàng đỏ (PM 25/09) */}
                  {g.optionLabels?.[o] ?? o}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  });

  const clear = count > 0 && (
    <button type="button" data-id="listing-filter-clear" onClick={() => onChange({})} className={`cursor-pointer text-cf-promo text-link ${sheet ? 'h-11 px-sm' : 'h-6 pl-sm'}`}>
      Xoá tất cả ({count})
    </button>
  );

  if (!sheet)
    return (
      <aside
        ref={root}
        data-id="listing-filter-sidebar"
        className="no-scrollbar relative flex max-h-[calc(100dvh_-_88px)] flex-col gap-lg overflow-y-auto rounded-cf-section bg-bg-surface p-lg text-text-primary"
      >
        {/* QC 2026-10-18: bỏ khoảng đệm 44px của hàng tiêu đề */}
        <div className="flex min-h-6 items-center justify-between">
          <h2 className="text-base font-semibold">Bộ lọc</h2>
          {clear}
        </div>
        {body}
        {tipNode}
      </aside>
    );

  return (
    <div ref={scrim} data-id="filter-sheet" onClick={close} className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-end justify-center bg-bg-inverse/45 motion-reduce:animate-none`}>
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Bộ lọc"
        onClick={(e) => e.stopPropagation()}
        className={`flex ${position === 'fixed' ? 'h-[85dvh]' : 'h-[85%]'} w-full max-w-160 animate-sheet-up flex-col rounded-t-sheet bg-bg-surface text-text-primary motion-reduce:animate-none`}
      >
        <div className="flex-none px-lg pt-sm">
          {/* QC 2026-11-10: thanh nắm kéo được — vùng nắm cao 24 */}
          <div data-id="filter-sheet-handle" aria-hidden onPointerDown={dragStart} className="-mx-lg -mt-sm mb-xs flex h-6 cursor-grab touch-none items-center justify-center">
            <span className="block h-1 w-10 rounded-full bg-cf-control-line" />
          </div>
          <div onPointerDown={dragStart} className="flex touch-none items-center justify-between">
            <h2 className="text-xl font-semibold">Bộ lọc</h2>
            <div className="flex items-center">
              {clear}
              <button type="button" data-id="filter-sheet-close" aria-label="Đóng bộ lọc" onClick={close} className="flex size-11 cursor-pointer items-center justify-center rounded-full">
                <CloseIcon className="size-6" />
              </button>
            </div>
          </div>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto py-sm">
            {groups.map((g) => {
              const n = selCount(g);
              return (
                <button
                  key={g.key}
                  type="button"
                  data-id={`filter-sheet-tab-${g.key}`}
                  onClick={() => {
                    const el = scroll.current?.querySelector<HTMLElement>(`#fg-${g.key}`);
                    if (el && scroll.current) scroll.current.scrollTo({ top: el.offsetTop - 8, behavior: reduceMotion() ? 'auto' : 'smooth' });
                  }}
                  className="inline-flex h-8 flex-none cursor-pointer items-center rounded-md bg-cf-hover px-md text-xs font-medium whitespace-nowrap"
                >
                  {g.label}
                  {n > 0 ? ` (${n})` : ''}
                </button>
              );
            })}
          </div>
        </div>
        <div ref={scroll} id="filter-sheet-scroll" className="relative flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-lg pt-sm pb-lg">
          {body}
        </div>
        <div className="flex-none border-t border-border-light px-lg pt-md pb-lg">
          <button type="button" data-id="filter-sheet-apply" onClick={close} className="h-12 w-full cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
            Xem {resultCount ?? ''} sản phẩm
          </button>
        </div>
      </div>
    </div>
  );
}
