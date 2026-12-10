'use client';

import { createElement, useEffect, useRef, useState } from 'react';
import type { IconComponent } from '@/components/dmx-ds/atoms/Icon/Icon';
import {
  IconActivityHeartLine,
  IconChevronDownLine,
  IconCoinsStacked01Line,
  IconLogOut01Line,
  IconHome02Line,
  IconMarkerPin01Line,
  IconMonitor01Line,
  IconReceiptLine,
  IconRefreshCw01Line,
  IconSearchMdLine,
  IconShieldTickLine,
  IconShoppingCartLine,
  IconTicket01Line,
  IconTool01Line,
  IconUserCircleLine,
} from '@/components/dmx-ds/atoms/Icon/icons';
import {
  CORE_ACCOUNT_MENU,
  CORE_DEMO_USER,
  CORE_HEADER_BAR,
  CORE_SEARCH_PHRASES,
  type CoreAccountMenuId,
} from '@/data/dmx-ds/coreflow';

interface CoreHeaderProps {
  /** Đã đăng nhập: nút tài khoản = icon voucher + tên + khu vực, rê mở menu. Chưa: nút trắng "Đăng nhập" */
  loggedIn?: boolean;
  /** Số SP trong giỏ — badge đỏ trên icon giỏ, 0 = ẩn */
  cartCount?: number;
  /** Số phiếu mua hàng vừa nhận — badge đỏ trên icon voucher (QC 2026-10-21) */
  voucherCount?: number;
  /** `position: sticky` dính đỉnh trang khi cuộn */
  sticky?: boolean;
  onSearch?: () => void;
  onCart?: () => void;
  onLogin?: () => void;
  onAccountSelect?: (id: CoreAccountMenuId) => void;
  /** Bấm 1 ngành ở hàng 2 (id trong `CORE_HEADER_V2`) */
  onCategory?: (id: string) => void;
  /** Bấm 1 link / chip kênh trong mega */
  onExplore?: (query: string) => void;
  /** Mở sẵn mega menu của 1 ngành (id `CORE_HEADER_V2`) — biến thể tĩnh ở docs */
  defaultMega?: string;
  /** Mở sẵn menu tài khoản (đã đăng nhập) — biến thể tĩnh ở docs */
  defaultMenu?: boolean;
}

// Glyph DS dùng trong HDR2 — ngành còn lại là path SVG vẽ tay trong data
const V2_GLYPH: Record<string, IconComponent> = { IconMonitor01Line, IconHome02Line, IconActivityHeartLine, IconTool01Line, IconRefreshCw01Line };

const ACCOUNT_ICON: Record<CoreAccountMenuId, IconComponent> = {
  info: IconUserCircleLine,
  address: IconMarkerPin01Line,
  qtv: IconCoinsStacked01Line,
  voucher: IconTicket01Line,
  orders: IconReceiptLine,
  warranty: IconShieldTickLine,
  logout: IconLogOut01Line,
};

/** Badge đỏ đếm số trên icon (giỏ, voucher) */
function CountBadge({ n, dataId }: { n: number; dataId: string }) {
  return (
    <span
      data-id={dataId}
      className="absolute -top-1.5 -right-2.5 h-4.5 min-w-4.5 rounded-full bg-error px-1 text-center text-xs leading-4.5 font-semibold text-text-inverse"
    >
      {n}
    </span>
  );
}

/** Chữ gợi ý gõ rồi xoá liên tục — ghi thẳng vào DOM qua ref (trang trí, không đáng vẽ lại cây React mỗi nhịp). Nhịp 80ms, xoá 2 ký tự/nhịp */
function useTypingPlaceholder() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (ref.current) ref.current.textContent = CORE_SEARCH_PHRASES[0];
      return;
    }
    let pi = 0;
    let ci = 0;
    let dir = 1;
    let hold = 0;
    const t = setInterval(() => {
      const full = CORE_SEARCH_PHRASES[pi % CORE_SEARCH_PHRASES.length];
      if (hold > 0) {
        hold--;
        return;
      }
      ci += dir === 1 ? 1 : -2;
      if (ci >= full.length) {
        ci = full.length;
        dir = -1;
        hold = 18; // dừng ~1,5s cho khách đọc
      } else if (ci <= 0) {
        ci = 0;
        dir = 1;
        pi++;
        hold = 4;
      }
      if (ref.current) ref.current.textContent = full.slice(0, ci);
    }, 80);
    return () => clearInterval(t);
  }, []);
  return ref;
}

/**
 * Header Core Flow — viết lại TSX từ `main-header` (HDR2) trong `DMX Core Flow v-pre-AI.dc.html` (DMX-AI-UI, 2026-10-27), bố cục thegioididong.com 2 hàng.
 * Hàng 1 nền xanh brand: logo đầy đủ (lg+) / dấu tròn (mobile) · ô tìm kiếm pill giãn hết chỗ, chạy chữ gợi ý · nút giỏ có badge, desktop ghi chữ "Giỏ hàng" ·
 * tài khoản (Đăng nhập / icon voucher + tên + khu vực, rê mở menu). Hàng 2 cao 40 (lg+): 9 ngành icon nét 20 + chữ 14 + mũi tên, rê mở mega trắng
 * nhiều cột + chip kênh, canh trái theo ngành đang mở. Mobile ẩn hàng 2 (QC 2026-10-27).
 * Header v1 (5 nhóm ngành + mega ảnh) đã gỡ 2026-10-28 — không còn dùng. CHƯA port: tab "Cấu hình" demo trong menu tài khoản.
 */
export function CoreHeader({
  loggedIn = false,
  cartCount = 0,
  voucherCount = 0,
  sticky = false,
  onSearch,
  onCart,
  onLogin,
  onAccountSelect,
  onCategory,
  onExplore, defaultMega, defaultMenu = false }: CoreHeaderProps) {
  const [acct, setAcct] = useState(defaultMenu);
  const acctOut = useRef<ReturnType<typeof setTimeout>>(undefined);
  const typing = useTypingPlaceholder();
  const [h2, setH2] = useState<string | null>(defaultMega ?? null);
  const h2In = useRef<ReturnType<typeof setTimeout>>(undefined);
  const h2Out = useRef<ReturnType<typeof setTimeout>>(undefined);
  const h2Nav = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!acct && !h2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setAcct(false);
      setH2(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [acct, h2]);
  const enterH2 = (id: string) => {
    clearTimeout(h2Out.current);
    clearTimeout(h2In.current);
    if (h2) setH2(id);
    else h2In.current = setTimeout(() => setH2(id), 120);
  };
  const leaveH2 = () => {
    clearTimeout(h2In.current);
    h2Out.current = setTimeout(() => setH2(null), 150);
  };
  const h2Cate = CORE_HEADER_BAR.find((c) => c[0] === h2);

  // QC 2026-11-09 (#12): desktop — cuộn xuống ẩn dải ngành, cuộn lên hiện lại; dưới 140px luôn hiện, ngưỡng 8px chống rung.
  // Không đổi chiều cao header trong luồng: cả header dịch lên 40px, hàng trên dịch xuống 40px che dải ngành (transform, không tính lại layout).
  // Nghe cuộn cả trang lẫn khung cuộn chứa header (trang mẫu `contained` ở docs)
  const root = useRef<HTMLElement>(null);
  const [catsHidden, setCatsHidden] = useState(false);
  useEffect(() => {
    if (!sticky) return;
    let last: number | null = null;
    const on = (e: Event) => {
      const t = e.target;
      const el = t === document ? document.scrollingElement : (t as Element);
      if (!el || !root.current || (t !== document && !el.contains(root.current))) return;
      const top = el.scrollTop;
      if (last === null) last = top;
      const d = top - last;
      if (Math.abs(d) < 8 && top > 140) return;
      last = top;
      const hide = top > 140 && d > 0;
      setCatsHidden(hide);
      if (hide) setH2(null);
    };
    document.addEventListener('scroll', on, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', on, { capture: true });
  }, [sticky]);

  return (
    <header
      ref={root}
      data-id="main-header"
      className={`${sticky ? 'sticky' : 'relative'} top-0 z-30 bg-header inset-shadow-cf-header transition-transform duration-300 ease-out ${catsHidden ? 'lg:-translate-y-10' : ''}`}
    >
      <div
        data-id="main-header-top-row"
        className={`relative z-2 mx-auto flex min-h-14 max-w-7xl items-center gap-sm bg-header px-lg py-sm transition-transform duration-300 ease-out ${catsHidden ? 'lg:translate-y-10' : ''}`}
      >
        <a href="#" aria-label="Về trang chủ" data-id="main-header-logo" className="flex h-10 flex-none items-center justify-center">
          <img src="/coreflow/logo-dmx-full.svg" alt="Điện Máy Xanh" className="hidden h-full w-auto lg:block" />
          <img src="/coreflow/logo-dmx-mark.svg" alt="Điện Máy Xanh" className="size-10 lg:hidden" />
        </a>

        <button
          type="button"
          data-id="main-header-search-btn"
          onClick={onSearch}
          aria-label="Tìm kiếm"
          className="flex h-11 min-w-0 flex-1 cursor-pointer items-center gap-sm rounded-full bg-bg-surface px-3.5 text-left text-sm text-text-secondary transition-shadow duration-150 ease-zen hover:ring-3 hover:ring-bg-surface/35 lg:mr-sm lg:min-w-55 lg:px-lg"
        >
          <IconSearchMdLine className="size-5 flex-none text-cf-ink-2" />
          <span aria-hidden className="flex min-w-0 flex-1 items-center overflow-hidden whitespace-nowrap">
            <span data-id="main-header-search-typing" ref={typing} className="truncate" />
            <span className="ml-px h-4 w-px flex-none animate-cf-caret bg-action" />
          </span>
        </button>

        <button
          type="button"
          data-id="main-header-cart-btn"
          onClick={onCart}
          aria-label={cartCount ? `Giỏ hàng, ${cartCount} sản phẩm` : 'Giỏ hàng'}
          className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full bg-bg-surface/10 text-text-inverse transition-colors duration-150 ease-zen hover:bg-bg-surface/20 lg:w-auto lg:gap-3.5 lg:pr-lg lg:pl-md"
        >
          <span className="relative inline-flex">
            <IconShoppingCartLine className="size-5.5" />
            {cartCount > 0 && <CountBadge n={cartCount} dataId="main-header-cart-badge" />}
          </span>
          {/* QC 2026-10-22: header v2 desktop ghi rõ chữ "Giỏ hàng" cạnh icon */}
          <span data-id="main-header-cart-label" className="hidden text-sm font-semibold whitespace-nowrap lg:inline">
            Giỏ hàng
          </span>
        </button>

        <div
          className="relative hidden flex-none lg:block"
          onMouseEnter={() => {
            clearTimeout(acctOut.current);
            if (loggedIn) setAcct(true);
          }}
          onMouseLeave={() => {
            acctOut.current = setTimeout(() => setAcct(false), 150);
          }}
        >
          {loggedIn ? (
            <button
              type="button"
              data-id="main-header-profile"
              aria-label={`Tài khoản ${CORE_DEMO_USER.name}`}
              aria-haspopup="menu"
              aria-expanded={acct}
              onClick={() => setAcct((v) => !v)}
              className="flex h-11 cursor-pointer items-center gap-sm rounded-full bg-bg-surface/10 pr-2.5 pl-1 text-left text-text-inverse transition-colors duration-150 ease-zen hover:bg-bg-surface/20"
            >
              {/* Icon vé SOLID trắng (QC 2026-10-21) — DS chưa có glyph vé solid → vẽ tay, đường răng cưa màu nền header */}
              <span data-id="main-header-profile-voucher" className="relative flex size-9 flex-none items-center justify-center">
                <svg viewBox="0 0 24 24" className="size-6.5" aria-hidden>
                  <path fill="currentColor" d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2.3a2.7 2.7 0 0 0 0 5.4V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-2.3a2.7 2.7 0 0 0 0-5.4Z" />
                  <path d="M15.5 6.5v11" fill="none" className="stroke-header" strokeWidth="1.6" strokeDasharray="2 2" />
                </svg>
                {voucherCount > 0 && <CountBadge n={voucherCount} dataId="main-header-profile-voucher-badge" />}
              </span>
              <span className="flex max-w-35 min-w-0 flex-col">
                <span className="truncate text-sm leading-4.5 font-semibold">{CORE_DEMO_USER.name}</span>
                <span className="truncate text-xs">{CORE_DEMO_USER.region}</span>
              </span>
              <IconChevronDownLine className={`size-4.5 flex-none transition-transform duration-150 ${acct ? 'rotate-180' : ''}`} />
            </button>
          ) : (
            <button
              type="button"
              data-id="main-header-profile"
              onClick={onLogin}
              className="flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-bg-surface px-lg text-link transition-colors duration-150 ease-zen hover:bg-brand-subtle"
            >
              <IconUserCircleLine className="size-5.5" />
              <span className="text-sm font-semibold whitespace-nowrap">Đăng nhập</span>
            </button>
          )}

          {loggedIn && acct && (
            <div className="absolute top-11 right-0 z-40 pt-sm">
              <div data-id="header-account-menu" role="menu" className="flex w-80 flex-col rounded-2xl bg-bg-surface p-sm text-text-primary shadow-cf-menu">
                <div className="mb-xs flex flex-col gap-xs border-b border-border-light px-md pt-2.5 pb-md">
                  <div className="flex min-w-0 items-center gap-1.5 text-sm font-semibold">
                    <span className="whitespace-nowrap">{CORE_DEMO_USER.name}</span>
                    <span className="font-normal text-text-secondary">-</span>
                    <span className="font-medium whitespace-nowrap">{CORE_DEMO_USER.phone}</span>
                  </div>
                  <div title={CORE_DEMO_USER.address} className="truncate text-xs text-cf-ink-2">
                    {CORE_DEMO_USER.address}
                  </div>
                </div>
                {CORE_ACCOUNT_MENU.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    role="menuitem"
                    data-id={`header-account-${m.id}`}
                    onClick={() => {
                      setAcct(false);
                      onAccountSelect?.(m.id);
                    }}
                    className="flex min-h-11 cursor-pointer items-center gap-md rounded-xl px-md text-left text-sm font-medium hover:bg-cf-hover"
                  >
                    {createElement(ACCOUNT_ICON[m.id], { className: 'size-5' })}
                    <span className="flex-1">{m.label}</span>
                    {m.id === 'voucher' && voucherCount > 0 && (
                      <span
                        data-id="header-account-voucher-badge"
                        className="h-5 min-w-5 flex-none rounded-full bg-error px-1.5 text-center text-xs leading-5 font-semibold text-text-inverse"
                      >
                        {voucherCount}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <nav data-id="header-v2-categories" aria-label="Danh mục" className="relative mx-auto hidden max-w-7xl px-lg lg:block">
        <div ref={h2Nav} className="-mx-1 flex h-10 items-stretch gap-0.5 overflow-x-auto no-scrollbar">
          {CORE_HEADER_BAR.map(([id, label, icon]) => (
            <button
              key={id}
              type="button"
              data-id={`header-v2-category-${id}`}
              aria-expanded={h2 === id}
              onMouseEnter={() => enterH2(id)}
              onMouseLeave={leaveH2}
              onClick={() => onCategory?.(id)}
              className={`flex flex-none cursor-pointer items-center gap-0.75 px-1 text-sm font-medium whitespace-nowrap text-text-inverse hover:bg-bg-surface/15 ${h2 === id ? 'bg-bg-surface/15' : ''}`}
            >
              {V2_GLYPH[icon] ? (
                createElement(V2_GLYPH[icon], { className: 'size-5 flex-none' })
              ) : (
                <svg viewBox="0 0 24 24" className="size-5 flex-none" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d={icon} />
                </svg>
              )}
              <span>{label}</span>
              <IconChevronDownLine className={`size-3.5 flex-none transition-transform duration-150 ${h2 === id ? 'rotate-180' : ''}`} />
            </button>
          ))}
        </div>
        {h2Cate && (
          <div
            data-id="header-v2-mega-panel"
            onMouseEnter={() => clearTimeout(h2Out.current)}
            onMouseLeave={leaveH2}
            className="absolute inset-x-lg top-full z-40 pt-xs"
          >
            <div className="flex animate-v2-mega-in flex-col gap-5 rounded-xl bg-bg-surface p-5 text-text-primary shadow-cf-menu">
              {/* QC 2026-11-09 (#14): panel rộng đúng safe space header (1248 = 1280 − 2×16), cột chia đều (≥ 200), không tràn */}
              <div data-id="header-v2-mega-cols" className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-x-8 gap-y-lg">
                {h2Cate[3].map(([title, links], i) => (
                  <div key={title} data-id={`header-v2-mega-${h2Cate[0]}-col-${i}`} className="flex min-w-0 flex-col gap-xs">
                    <div className="mb-xs text-sm font-semibold">{title}</div>
                    {links.map((l) => (
                      <button
                        key={l}
                        type="button"
                        onClick={() => {
                          setH2(null);
                          onExplore?.(l);
                        }}
                        className="flex min-h-8 cursor-pointer items-center text-left text-sm text-cf-ink-2 hover:text-link"
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              {h2Cate[4].length > 0 && (
                <div data-id="header-v2-mega-channels" className="flex flex-wrap gap-sm border-t border-border-light pt-lg">
                  {h2Cate[4].map((l, i) => (
                    <button
                      key={l}
                      type="button"
                      data-id={`header-v2-mega-${h2Cate[0]}-channel-${i}`}
                      onClick={() => {
                        setH2(null);
                        onExplore?.(l);
                      }}
                      className="h-8 cursor-pointer rounded-md border border-border-light bg-bg-surface px-md text-xs font-medium hover:border-action hover:text-link"
                    >
                      {l}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
