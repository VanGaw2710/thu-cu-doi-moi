/**
 * DỰNG — chip dẫn chứng trỏ về 1 ảnh trong trang Research (port `.ref` của kho aid-ideation-workflow): thumbnail tròn + nhãn (R12 · App / Section · b2).
 * Nút `data-lb` → ResearchLightbox mở đúng ảnh. Không tìm thấy ảnh → chip đỏ (ws_check cũng báo).
 */
import { assetThumb, type ResearchItem } from '@/lib/research-view';

export type ResearchRefProps = {
  /** Ảnh được trỏ tới — undefined = id / bước không khớp ảnh nào */
  item?: ResearchItem;
  index?: number;
  label: string;
  dataId?: string;
};

export function ResearchRef({ item, index, label, dataId = 'research-ref' }: ResearchRefProps) {
  if (!item || index == null)
    return (
      <span
        data-id={`${dataId}-missing`}
        title="Không có ảnh khớp — chạy ws_check"
        className="inline-flex h-7 items-center rounded-full bg-bg-negative-subtle px-2.5 align-middle text-body-small text-content-negative-strongest"
      >
        {label}
      </span>
    );
  return (
    <button
      type="button"
      data-lb={index}
      data-id={dataId}
      title={item.alt || item.app}
      className="pressable inline-flex h-7 max-w-full items-center gap-1.5 rounded-full bg-bg-neutral-pale py-0.5 pr-2.5 pl-0.5 align-middle text-body-small text-content-neutral-strongest transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-pale-hover"
    >
      <img src={assetThumb(item.image)} alt="" loading="lazy" className="size-6 shrink-0 rounded-full object-cover object-top" />
      <span className="truncate">{label}</span>
    </button>
  );
}
