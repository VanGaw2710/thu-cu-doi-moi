import { CORE_FOOTER } from '@/data/dmx-ds/coreflow';

interface CoreFooterProps {
  /** Chừa chỗ ở ĐÁY footer cho thanh điều hướng mobile / thanh mua PDP (QC 2026-10-20: không chèn khoảng trống giữa nội dung và footer) */
  bottomInset?: boolean;
}

/**
 * Footer Core Flow — viết lại TSX từ `home-footer` trong `DMX Core Flow v-pre-AI.dc.html` (DMX-AI-UI, 2026-10-27).
 * 3 cột tự xếp (tối thiểu 200px/cột): Tổng đài hỗ trợ (số gọi được) · Về công ty · Thông tin khác + dòng pháp lý.
 * Link chính sách là chữ trình bày như prototype — chưa có trang đích.
 */
export function CoreFooter({ bottomInset = false }: CoreFooterProps) {
  return (
    <footer data-id="home-footer" className={`mt-xl border-t border-border-light bg-bg-surface ${bottomInset ? 'pb-24' : ''}`}>
      <div className="mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(calc(var(--spacing)*50),1fr))] gap-xl px-lg py-xl text-sm text-cf-ink-2">
        <div data-id="home-footer-hotline" className="flex flex-col gap-sm">
          <div className="font-semibold text-text-primary">Tổng đài hỗ trợ</div>
          {CORE_FOOTER.hotlines.map((h) => (
            <div key={h.tel}>
              {h.label}:{' '}
              <a href={`tel:${h.tel}`} data-id={`home-footer-hotline-${h.tel}`} className="text-link hover:underline">
                {h.phone}
              </a>{' '}
              ({h.hours})
            </div>
          ))}
        </div>
        {CORE_FOOTER.columns.map((c) => (
          <div key={c.id} data-id={`home-footer-${c.id}`} className="flex flex-col gap-sm">
            <div className="font-semibold text-text-primary">{c.title}</div>
            {c.links.map((l) => (
              <div key={l}>{l}</div>
            ))}
          </div>
        ))}
      </div>
      <div data-id="home-footer-legal" className="mx-auto max-w-7xl px-lg pb-lg text-xs text-text-secondary">
        {CORE_FOOTER.legal}
      </div>
    </footer>
  );
}
