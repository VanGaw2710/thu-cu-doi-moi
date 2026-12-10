import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconShoppingCartLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { ScenarioBuyMode } from '@/data/dmx-ds/coreflow/scenario';

interface ScenarioBuyBarProps {
  /** Nhóm nút theo kịch bản — bảng `MODE` (Core "Rule show nút Mua") */
  mode: ScenarioBuyMode;
  /** Tổng dự kiến — giá sau KM đã chọn (KM chọn không khai báo gạch giá thì KHÔNG trừ) */
  total?: number;
  /** Giảm > 20% → giá đỏ như buybox (QC 2026-10-20) */
  discount?: number;
  /** Giá ĐỎ khi kịch bản bán hàng còn hiệu lực (QC 2026-11-16 đợt 4 #2, prototype `stickyPriceStyle`) — bỏ trống = rule cũ giảm > 20% */
  red?: boolean;
  /** Hàng sắp về có giá dự kiến → nhãn "Giá dự kiến:" (prototype `stickyLabel`) */
  expected?: boolean;
  /** `id` form đăng ký hàng về — nút `notify` gửi form đó */
  formId?: string;
  onCart?: () => void;
  onBuy?: () => void;
  onInstallment?: () => void;
}

/**
 * Thanh mua cuối buybox theo kịch bản — CÙNG thanh mua PDP của prototype (`pdp-buybar` trong `DMXPDP.dc.html`, đối chiếu lại QC UI 2026-11-17 #11–12):
 * dòng "Tổng dự kiến:" (hàng sắp về có giá dự kiến → "Giá dự kiến:") ··· giá · hàng nút [giỏ] [Mua ngay nền cam] [Trả chậm 0% nền XANH ĐẶC] (2 nút chữ chia đều).
 * Nhóm nút theo `mode` (prototype `scBuy`): `full` giỏ + Mua ngay + Trả chậm · `buy` / `service` / `combo` giỏ + Mua ngay (prototype không còn nhãn riêng) ·
 * `notify` giữ dòng giá + 1 nút "Đăng kí nhận thông tin" (QC 2026-11-11 #4) · `none` không render (hết hàng, ngưng KD…).
 * Trước 2026-11-17: nhãn "Tạm tính", Trả chậm viền xanh + chevron, nhãn "Đặt dịch vụ" / "Mua ngay combo" — đã bỏ theo prototype.
 */
export function ScenarioBuyBar({ mode, total, discount = 0, red, expected = false, formId, onCart, onBuy, onInstallment }: ScenarioBuyBarProps) {
  if (mode === 'none') return null;

  return (
    <div data-id="pdp-scn-buybar" className="flex flex-col gap-sm border-t border-border-light bg-bg-surface p-lg">
      {total !== undefined && (
        <div data-id="pdp-scn-buybar-total" className="flex items-center justify-between gap-sm">
          <span className="text-sm font-medium">{expected ? 'Giá dự kiến:' : 'Tổng dự kiến:'}</span>
          <b aria-live="polite" className={`text-xl leading-6 font-semibold ${(red ?? discount > 20) ? 'text-price' : 'text-text-primary'}`}>
            {fmtPrice(total)}
          </b>
        </div>
      )}
      {mode === 'notify' ? (
        <Button dataId="pdp-scn-buybar-notify" variant="buy" type="submit" form={formId} size="lg" shape="scaled" className="w-full">
          Đăng kí nhận thông tin
        </Button>
      ) : (
        <div className="flex gap-sm">
          <button
            type="button"
            aria-label="Thêm vào giỏ hàng"
            data-id="pdp-scn-buybar-cart"
            onClick={onCart}
            className="flex size-12 flex-none cursor-pointer items-center justify-center rounded-full bg-brand-subtle text-link"
          >
            <IconShoppingCartLine className="size-5.5" />
          </button>
          <div className={`grid min-w-0 flex-1 gap-sm ${mode === 'full' ? 'grid-cols-2' : 'grid-cols-1'}`}>
            <Button dataId="pdp-scn-buybar-buy" variant="buy" onClick={onBuy} size="lg" shape="scaled" className="min-w-0">
              Mua ngay
            </Button>
            {mode === 'full' && (
              <Button dataId="pdp-scn-buybar-installment" variant="primary" onClick={onInstallment} size="lg" shape="scaled" aria-haspopup="dialog" className="min-w-0">
                Trả chậm 0%
              </Button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
