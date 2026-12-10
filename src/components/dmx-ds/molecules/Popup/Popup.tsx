import type { ReactNode } from 'react';
import { SheetFrame } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';

interface PopupProps {
  /** Tiêu đề 18/600 — cũng là tên hộp thoại cho trình đọc màn hình */
  title: string;
  /** Dòng phụ xám dưới tiêu đề */
  description?: string;
  /** Đóng (X · bấm nền · Esc) — gọi SAU hiệu ứng mờ dần 220ms (giảm chuyển động thì gọi ngay). Cha giữ state → cha là client */
  onClose: () => void;
  /** Đáy cố định ngoài vùng cuộn — nhiều nút xếp 1 hàng chia đều, 1 nút full ngang */
  footer?: ReactNode;
  /** Thân cuộn */
  children?: ReactNode;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (docs, trang mẫu `contained`) */
  position?: 'fixed' | 'contained';
  /** `data-id` gốc (lớp nền) — con tự nối `-dialog` · `-header` · `-title` · `-desc` · `-close` · `-body` · `-footer`. Mặc định `popup` */
  dataId?: string;
}

/**
 * Popup (hộp thoại) giữa màn hình ở MỌI cỡ — rộng 480 (mobile co theo màn, chừa lề 16) · bo 24 · cao tối đa 85% · lớp nền tối 45%.
 * Cùng khung `BottomSheet` (header dính tiêu đề + mô tả + X · thân cuộn · đáy cố định, nút chia đều 1 hàng) nhưng không thanh nắm, không kéo đóng; mở / đóng hiện dần — mờ dần 220ms.
 * Dùng cho nội dung ngắn cần dừng luồng (xác nhận, thông báo, bảng chi tiết trên desktop). Trên mobile ưu tiên `BottomSheet` (Design Principle 5). Muốn sheet mobile ↔ popup desktop: `BottomSheet desktopPopup`.
 * QC 2026-11-05 (DS thiếu popup + bottom sheet) — port nhánh popup giữa màn hình của `dmx/dmx-sheet.js` (prototype QC 2026-11-03).
 */
export function Popup({ dataId = 'popup', ...rest }: PopupProps) {
  return <SheetFrame {...rest} dataId={dataId} mode="popup" handle={false} />;
}
