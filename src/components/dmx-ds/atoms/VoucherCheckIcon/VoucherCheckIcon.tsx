/** Vé có dấu tick — dòng "Đã áp dụng N voucher" dưới giá buybox. Vẽ tay theo prototype (DS chưa có glyph voucher solid). Thân vé `currentColor`, tick màu nền thẻ */
export function VoucherCheckIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={`block flex-none ${className}`}>
      <path fill="currentColor" d="M3 4h14a1 1 0 0 1 1 1v2.6a2.5 2.5 0 0 0 0 4.8V15a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-2.6a2.5 2.5 0 0 0 0-4.8V5a1 1 0 0 1 1-1Z" />
      <path d="m7 10.2 2 2 4-4.2" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-bg-surface" />
    </svg>
  );
}
