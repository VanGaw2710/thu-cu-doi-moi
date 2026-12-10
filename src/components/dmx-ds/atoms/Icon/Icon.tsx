import type { ComponentType } from 'react';

export interface IconProps {
  /** Kích thước / màu — Tailwind class, mặc định `size-4`. Màu theo `currentColor`. */
  className?: string;
}

/**
 * Kiểu chung của icon Design System ĐMX. Từ 2026-10-28 mỗi icon là 1 component trong `./icons` (sinh bởi `scripts/gen-icons.mjs`):
 * `<IconChevronDownLine className="size-4" />`. Atom `<Icon glyph>` cũ đã gỡ — file này chỉ giữ kiểu cho map / prop nhận icon
 * (vd `Record<Id, IconComponent>`, prop `icon` của component).
 */
export type IconComponent = ComponentType<IconProps>;
