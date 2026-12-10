interface AiAvatarProps {
  dataId?: string;
  /** Hướng mascot nhìn: `left` = SVG gốc · `right` = lật ngang — dùng khi avatar đứng TRƯỚC chữ để mascot nhìn vào nội dung (QC 2026-10-28) */
  facing?: 'left' | 'right';
  /** Chỉ class kích thước / bố cục — mặc định 24px */
  className?: string;
}

const FACING: Record<NonNullable<AiAvatarProps['facing']>, string> = {
  left: '',
  right: '-scale-x-100',
};

/**
 * Icon AI chung (QC 2026-10-14): MỌI icon AI / Trợ lý ĐMX dùng avatar mascot (`public/brands/avt-mascot.svg`, SVG từ Core Flow, đã bỏ metadata C2PA)
 * thay glyph sao lấp lánh. Mặc định 24px, nhìn trái; `facing="right"` lật ngang.
 */
export function AiAvatar({ dataId, facing = 'left', className = 'size-6' }: AiAvatarProps) {
  return <img data-id={dataId} src="/brands/avt-mascot.svg" alt="" aria-hidden width={24} height={24} className={`shrink-0 ${FACING[facing]} ${className}`} />;
}
