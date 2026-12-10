interface LogoProps {
  /** Chiều cao — Tailwind class; chiều rộng tự theo tỉ lệ 532:92 */
  className?: string;
}

/**
 * Logo Điện máy XANH bản lockup (dấu + chữ vàng) của Design System — trùng logo header staging trên nền xanh
 * (clone 100%, QC 2026-10-07; trước đó dùng bản badge trên header trắng). File gốc DS đã bỏ metadata C2PA.
 * `<img>` thay `next/image`: SVG tĩnh, không cần tối ưu ảnh. width/height giữ chỗ chống nhảy layout.
 */
export function Logo({ className = 'h-10' }: LogoProps) {
  return <img src="/brands/logo-dmx-lockup.svg" alt="Điện máy XANH" width={532} height={92} className={`w-auto ${className}`} />;
}
