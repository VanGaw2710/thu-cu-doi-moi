'use client';

import type { IconComponent } from '@/components/dmx-ds/atoms/Icon/Icon';
import { IconBell01Line, IconBell01Solid, IconGrid01Line, IconHome02Line, IconHome02Solid, IconUserCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { CORE_DEMO_USER, CORE_NAV_ITEMS, type CoreNavId } from '@/data/dmx-ds/coreflow';

interface CoreBottomNavProps {
  /** Mục đang chọn — null = không mục nào (nền xanh ẩn) */
  current: CoreNavId | null;
  onSelect?: (id: CoreNavId) => void;
  /** Số thông báo chưa đọc — badge đỏ, 0 = ẩn */
  notiCount?: number;
  /** Tên hiện ở mục Tài khoản — mặc định đã đăng nhập "A. Khang" (QC 2026-11-10, như prototype). `null` = chưa đăng nhập → "Tài khoản" */
  userName?: string | null;
  /** Ẩn khi cuộn xuống — trượt xuống dưới mép màn hình */
  hidden?: boolean;
  /** `fixed` = nổi đáy màn hình (mặc định) · `static` = nằm trong luồng (demo, ảnh chụp) */
  position?: 'fixed' | 'static';
}

// Mục đang chọn = icon SOLID (QC 2026-10-21). DS thiếu glyph solid lưới / user-circle → vẽ tay (SolidGrid, SolidUser)
const LINE: Record<Exclude<CoreNavId, 'ai'>, IconComponent> = {
  home: IconHome02Line,
  catalog: IconGrid01Line,
  noti: IconBell01Line,
  profile: IconUserCircleLine,
};

function SolidGrid() {
  return (
    <svg viewBox="0 0 24 24" className="size-6.5" aria-hidden>
      <path
        fill="currentColor"
        d="M4 3h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm10 0h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM4 13h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Zm10 0h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z"
      />
    </svg>
  );
}
function SolidUser() {
  return (
    <svg viewBox="0 0 24 24" className="size-6.5" aria-hidden>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Zm0 4.5a3.75 3.75 0 1 1 0 7.5 3.75 3.75 0 0 1 0-7.5Zm-6.4 12.2A8 8 0 0 1 12 15.2a8 8 0 0 1 6.4 3A8.47 8.47 0 0 1 12 21a8.47 8.47 0 0 1-6.4-2.8Z"
      />
    </svg>
  );
}

function NavIcon({ id, active }: { id: Exclude<CoreNavId, 'ai'>; active: boolean }) {
  if (active && id === 'catalog') return <SolidGrid />;
  if (active && id === 'profile') return <SolidUser />;
  const Glyph = active && id === 'home' ? IconHome02Solid : active && id === 'noti' ? IconBell01Solid : LINE[id];
  return <Glyph className="size-6.5" />;
}

/**
 * Thanh điều hướng mobile Core Flow — viết lại TSX từ `navbar` trong `DMX Core Flow v-pre-AI.dc.html` (DMX-AI-UI, 2026-10-27).
 * Thẻ pill nổi cách trái / phải 12px, đáy 16px, nền trắng đặc + viền mảnh, không đổ bóng (QC 2026-10-21).
 * 5 mục chia đều; mục đang chọn = nền xanh pill trượt giữa các mục + icon solid + chữ trắng đậm. Trợ lý chỉ có mascot 40px, không chữ.
 */
export function CoreBottomNav({ current, onSelect, notiCount = 0, userName = CORE_DEMO_USER.navName, hidden = false, position = 'fixed' }: CoreBottomNavProps) {
  const idx = CORE_NAV_ITEMS.findIndex((n) => n.id === current);
  return (
    <nav
      data-id="navbar"
      aria-label="Điều hướng chính"
      className={`${position === 'fixed' ? 'fixed inset-x-3 bottom-lg z-40' : 'relative'} flex items-center justify-between rounded-full bg-bg-surface p-xs shadow-cf-navbar transition-transform duration-200 ease-zen ${
        hidden ? 'translate-y-[calc(100%_+_var(--spacing)*6)]' : ''
      }`}
    >
      {/* Nền xanh mục đang chọn — 1 lớp riêng trượt giữa các mục (QC 2026-10-21 đợt 8). Vị trí tính theo chỉ số mục */}
      <span
        data-id="navbar-indicator"
        aria-hidden
        className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%_-_var(--spacing)*2)/5)] rounded-full bg-action transition-[transform,opacity] duration-360 ease-cf-spring"
        style={{ transform: `translateX(${Math.max(0, idx) * 100}%)`, opacity: idx < 0 ? 0 : 1 }}
      />
      {CORE_NAV_ITEMS.map((n) => {
        const active = n.id === current;
        const label = n.id === 'profile' && userName ? userName : n.label;
        return (
          <button
            key={n.id}
            type="button"
            data-id={`navbar-item-${n.id}`}
            aria-label={label}
            aria-current={active ? 'page' : undefined}
            onClick={() => onSelect?.(n.id)}
            className={`relative z-1 flex h-14 min-w-14 flex-1 basis-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-full transition-colors duration-240 ease-zen ${
              active ? 'text-text-inverse' : 'text-cf-ink-2'
            }`}
          >
            {n.id === 'ai' ? (
              <img src="/brands/avt-mascot.svg" alt="" aria-hidden width={40} height={40} className="size-10 flex-none" />
            ) : (
              <>
                <span className="relative inline-flex">
                  <NavIcon id={n.id} active={active} />
                  {n.id === 'noti' && notiCount > 0 && (
                    <span
                      data-id="navbar-item-noti-badge"
                      className="absolute -top-1 -right-2 h-4.5 min-w-4.5 rounded-full bg-error px-1 text-center text-xs leading-4.5 font-semibold text-text-inverse"
                    >
                      {notiCount}
                    </span>
                  )}
                </span>
                {/* Chữ 10px theo prototype — nhãn tab bar dưới sàn 12px, câu hỏi mở cho PO */}
                <span className={`max-w-full truncate px-0.5 text-2xs leading-3 ${active ? 'font-bold' : 'font-medium'}`}>{label}</span>
              </>
            )}
          </button>
        );
      })}
    </nav>
  );
}
