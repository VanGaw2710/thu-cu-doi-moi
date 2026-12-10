interface CloseIconProps {
  /** Kích thước / màu — truyền Tailwind class. Màu theo `currentColor`. */
  className?: string;
}

/** Dấu × — nút đóng popup. */
export function CloseIcon({ className = 'size-4' }: CloseIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
