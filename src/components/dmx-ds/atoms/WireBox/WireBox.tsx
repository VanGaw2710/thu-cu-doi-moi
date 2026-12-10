interface WireBoxProps {
  /** Nhãn mô tả khối placeholder (vd "Banner", "Icon"). Bỏ trống = khối trơn. */
  label?: string;
  /** Kích thước / tỉ lệ / bo góc — truyền Tailwind class. */
  className?: string;
  /** Định danh vị trí, theo quy ước data-id. */
  dataId?: string;
}

/** Khung xám thay cho mọi ảnh ngoài product card (banner, icon, logo…). */
export function WireBox({ label, className = '', dataId }: WireBoxProps) {
  return (
    <div
      data-id={dataId}
      className={`relative flex items-center justify-center overflow-hidden rounded-md bg-wire-fill text-text-muted ${className}`}
    >
      {/* 2 đường chéo — ký hiệu "ảnh" kinh điển của wireframe */}
      <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <line x1="0" y1="0" x2="100%" y2="100%" className="stroke-wire-stroke" strokeWidth="1" />
        <line x1="100%" y1="0" x2="0" y2="100%" className="stroke-wire-stroke" strokeWidth="1" />
      </svg>
      {label && (
        <span className="relative rounded-sm bg-wire-fill px-xs text-xs font-medium">{label}</span>
      )}
    </div>
  );
}
