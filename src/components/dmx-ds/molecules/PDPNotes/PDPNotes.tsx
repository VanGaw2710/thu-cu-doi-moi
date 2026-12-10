import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import { notesFor } from '@/data/dmx-ds/coreflow/pdp';

interface PDPNotesProps {
  product: CoreProduct;
}

/**
 * Khối "Lưu ý" trang chi tiết — khối riêng (prototype `pdp-notes`, tách khỏi tab folder của `PDPUsed` 2026-11-16).
 * Danh sách chấm 13/18 chữ phụ: dòng cam kết THẬT dạng lưu ý của SP (thùng máy có gì, không bảo hành…) + 1 dòng phí vật tư DỰNG khi SP lắp đặt miễn phí (`notesFor`).
 * Không có dòng nào → `null`. Vị trí do `PDPTemplate` quyết: desktop cột phải hàng `pdp-used-notes` (Đã qua SD | Lưu ý, giãn hết hàng khi không có máy cũ);
 * mobile ngay dưới Thông số kỹ thuật (QC 2026-11-10). Viết lại từ `pdp-notes` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI).
 */
export function PDPNotes({ product: p }: PDPNotesProps) {
  const notes = notesFor(p);
  if (!notes.length) return null;
  return (
    <section data-id="pdp-notes" className="flex min-w-0 flex-col gap-sm rounded-cf-section bg-bg-surface p-lg text-text-primary">
      <h2 className="text-base leading-5.5 font-semibold">Lưu ý</h2>
      <ul data-id="pdp-notes-list" className="flex list-disc flex-col gap-xs pl-4.5 text-cf-promo text-cf-ink-2">
        {notes.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  );
}
