import { IconPercent01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CORE_PROMO_PROGS, EDU_PROMO, condHref, condPromos, condText, type PromoProgram } from '@/data/dmx-ds/coreflow/promo';
import { fmtPrice } from '@/data/dmx-ds/coreflow';

interface BuyboxCondPromoProps {
  /** Chương trình KM của SP — cùng mảng với `BuyboxPromoList`. Component tự lấy THU CŨ (`condPromos`, QC 2026-11-12), xếp giá trị giảm dần */
  programs?: PromoProgram[];
  /** Thêm thẻ "Giảm thêm 500.000đ cho Học sinh - Sinh viên" sau thu cũ — CHỈ ngành ICT (`EDU_CATES` ở `data/coreflow/promo.ts`, QC 2026-11-12). Không thu cũ + không HSSV → không render */
  edu?: boolean;
}

const ILLO_TRADE_IN = '/coreflow/promo/illo-thu-cu-doi-moi.webp'; // QC 2026-12-10: ảnh mới dùng chung mọi ngành (AI DỰNG) — bộ đủ ở /foundations/illustration
const ILLO_EDU = '/coreflow/promo/illo-hssv.webp';

/** Số tiền trợ giá thu cũ: ≥ 1 triệu → "1,5 triệu" · nhỏ hơn → "500.000đ" (prototype `tiAmt`, QC 2026-12-01 đợt 11) */
function tradeInAmount(x: PromoProgram) {
  const n = x.face && x.face > 0 ? x.face : Number((x.label.match(/\d{1,3}(?:[.,]\d{3})+/) || ['0'])[0].replace(/[.,]/g, ''));
  if (n >= 1000000) return `${String(Math.round(n / 100000) / 10).replace('.', ',')} triệu`;
  return n > 0 ? fmtPrice(n) : '';
}

/** Chevron 14 xanh — icon trong Figma ICON---Simon 9:1009 / 9:1601 */
function Chevron({ dataId }: { dataId: string }) {
  return (
    <span aria-hidden data-id={dataId} className="flex flex-none text-link">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="block">
        <path d="M9.7461 6.5877C9.9736 6.8159 9.9736 7.1848 9.7461 7.413L6.0746 11.0838L5.25 10.2585L8.5085 7L5.25 3.7415L6.0746 2.9169L9.7461 6.5877Z" fill="currentColor" />
      </svg>
    </span>
  );
}

/** Dòng gọn 1 hàng (QC 2026-12-01 đợt 22, Figma 9:1009 / 9:1601): link cả dòng · đệm 4 · bo 8 · khoảng 4 · minh hoạ 24 · chữ 14/20 đậm 600 · chevron 14 */
const ROW = 'flex items-center gap-xs rounded-md p-xs text-text-primary';

/**
 * Khối "Ưu đãi có điều kiện" ngay dưới khung Khuyến mãi buybox PDP (QC 2026-11-10 — BRD khung KM 10/11 · D-02 / BR-KM-12, PO duyệt C1). CHỈ hiển thị — không tự trừ vào giá.
 * QC 2026-11-12: chỉ còn THU CŨ (mua kèm ẩn; mua nhiều → dòng chữ cuối khung KM; KM thanh toán online → Ưu đãi thanh toán). #5 (11-16) mỗi dòng là link tới trang chương trình (link DỰNG).
 * QC 2026-11-25 (đợt 5): HSSV là THẺ RIÊNG `pdp-edu-promo` dưới khối thu cũ (trước: chung khối) — chỉ ngành ICT.
 * QC 2026-12-01 (đợt 22, Figma ICON---Simon node 9:1009 · 9:1601): 2 thẻ thành DÒNG GỌN 1 hàng —
 *   Thu cũ: nền `cf-tradein-bg` #EDF6FE · minh hoạ hộp xanh 24 · "Thu cũ - Đổi mới trợ giá đến <số tiền đỏ>" · chevron.
 *   HSSV: nền `cf-edu-bg` #FFE6EF · minh hoạ học sinh 24 · "Giảm thêm <500.000đ đỏ> cho Học sinh - Sinh viên" · chevron.
 *   Bỏ nút «Định giá ngay» và Mua ngay | Trả chậm · bỏ thẻ trắng viền / nền gradient. Mỗi thẻ cách khối trên 8px.
 * Viết lại từ `pdp-cond-promo` + `pdp-edu-promo` trong `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI, QC 2026-12-01 đợt 22). Ngành dựng: 1 dòng thu cũ DỰNG.
 */
export function BuyboxCondPromo({ programs = CORE_PROMO_PROGS, edu = false }: BuyboxCondPromoProps) {
  const items = condPromos(programs);
  if (!items.length && !edu) return null;
  return (
    <>
      {items.length > 0 && (
        <div data-id="pdp-cond-promo" className="mt-sm">
          <div role="list" aria-label="Ưu đãi có điều kiện" className="flex flex-col gap-sm">
            {items.map((x, k) => {
              const tradeIn = x.type === 'THU_CU';
              const { head, note } = condText(x);
              const label = tradeIn ? 'Thu cũ - Đổi mới' : head;
              const amt = tradeIn ? tradeInAmount(x) : '';
              return (
                <a key={x.label} role="listitem" data-id={`pdp-cond-promo-item-${k + 1}`} href={condHref(x)} target="_blank" rel="noopener" aria-label={`Xem chương trình ${label}`} className={`${ROW} bg-cf-tradein-bg`}>
                  {tradeIn ? (
                    <img data-id="pdp-cond-promo-icon" src={ILLO_TRADE_IN} alt="" aria-hidden width={24} height={24} className="block size-6 flex-none object-contain" />
                  ) : (
                    <span aria-hidden data-id="pdp-cond-promo-icon" className="flex size-6 flex-none items-center justify-center text-link"><IconPercent01Line className="size-5" /></span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col">
                    <span className="text-sm font-semibold">
                      {label}
                      {amt && <> trợ giá đến <span data-id="pdp-cond-promo-tradein-amount" className="whitespace-nowrap text-price">{amt}</span></>}
                    </span>
                    {!tradeIn && note && <span className="text-xs text-text-secondary">{note}</span>}
                  </span>
                  <Chevron dataId="pdp-cond-promo-chevron" />
                </a>
              );
            })}
          </div>
        </div>
      )}
      {edu && (
        <div data-id="pdp-edu-promo" className="mt-sm">
          <a data-id="pdp-edu-promo-item" href={EDU_PROMO.href} target="_blank" rel="noopener" aria-label={`Xem chương trình ${EDU_PROMO.label}`} className={`${ROW} bg-cf-edu-bg`}>
            <img data-id="pdp-edu-promo-icon" src={ILLO_EDU} alt="" aria-hidden width={24} height={24} className="block size-6 flex-none object-contain" />
            <span className="min-w-0 flex-1 text-sm font-semibold">
              Giảm thêm <span data-id="pdp-edu-promo-amount" className="whitespace-nowrap text-price">{fmtPrice(EDU_PROMO.amount)}</span> cho Học sinh - Sinh viên
            </span>
            <Chevron dataId="pdp-edu-promo-chevron" />
          </a>
        </div>
      )}
    </>
  );
}
