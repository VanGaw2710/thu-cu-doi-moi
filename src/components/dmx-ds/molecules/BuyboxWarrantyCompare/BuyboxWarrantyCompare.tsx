import { IconCheckLine, IconMinusLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { SWAP_BENEFITS, SWAP_PLAN } from '@/data/dmx-ds/coreflow/pdp';

export type WarrantyPlan = 'maker' | 'plan';

interface BuyboxWarrantyCompareProps {
  /** Mã SP — tra chênh giá gói 1 đổi 1 (`SWAP_PLAN`). SP không có số → không render (BR-E-022) */
  productId: string;
  value: WarrantyPlan;
  onChange: (v: WarrantyPlan) => void;
}

function Mark({ on }: { on: boolean }) {
  return (
    <span className={`flex w-13 flex-none justify-center ${on ? 'text-cf-positive' : 'text-text-muted'}`}>
      {on ? <IconCheckLine className="size-4" /> : <IconMinusLine className="size-4" />}
      <span className="sr-only">{on ? 'Có' : 'Không'}</span>
    </span>
  );
}

/**
 * "Trả thêm x thì được gì?" — so 2 gói Bảo hành hãng (+0đ) ↔ Gói 1 đổi 1 (+chênh giá) kèm bảng quyền lợi (F17, AC-F17.03).
 * Phải nêu số tiền chênh cụ thể, SP chưa có số thì ẩn cả khối (BR-E-022). Nằm trong danh sách cam kết của buybox.
 * Viết lại từ khối `trust.hasPlan` trong `dmx/DMXPDPBuybox.dc.html` + `trust-data.js` (DMX-AI-UI, 2026-10-28).
 */
export function BuyboxWarrantyCompare({ productId, value, onChange }: BuyboxWarrantyCompareProps) {
  const plan = SWAP_PLAN[productId];
  if (!plan) return null;
  const card = (on: boolean) =>
    `flex min-h-13 cursor-pointer flex-col items-start justify-center gap-0.5 rounded-lg bg-bg-surface px-2.5 text-left ring-inset ${on ? 'ring-2 ring-action' : 'ring-1 ring-border-light'}`;
  return (
    <div data-id="pdp-warranty-compare" className="rounded-xl bg-bg-subtle p-2.5">
      <div className="text-xs font-semibold">Trả thêm {fmtPrice(plan.delta)} thì được gì?</div>
      <div className="mt-sm grid grid-cols-2 gap-sm">
        <button type="button" data-id="pdp-warranty-compare-maker" aria-pressed={value === 'maker'} onClick={() => onChange('maker')} className={card(value === 'maker')}>
          <span className="text-xs font-semibold">Gói bảo hành hãng</span>
          <span className="text-xs text-cf-ink-2">+0đ</span>
        </button>
        <button type="button" data-id="pdp-warranty-compare-plan" aria-pressed={value === 'plan'} onClick={() => onChange('plan')} className={card(value === 'plan')}>
          <span className="text-xs font-semibold">Gói 1 đổi 1 · {plan.years} năm</span>
          <span className="text-xs text-cf-ink-2">+{fmtPrice(plan.delta)}</span>
        </button>
      </div>
      <table data-id="pdp-warranty-compare-table" className="mt-sm w-full text-xs">
        <thead>
          <tr className="text-text-secondary">
            <th className="text-left font-normal">
              <span className="sr-only">Quyền lợi</span>
            </th>
            <th className="w-13 font-normal">Hãng</th>
            <th className="w-13 font-normal">1 đổi 1</th>
          </tr>
        </thead>
        <tbody>
          {SWAP_BENEFITS.map((b) => (
            <tr key={b.label} className="border-b border-border-light">
              <td className="py-1.5 pr-sm">{b.label}</td>
              <td>
                <Mark on={b.maker} />
              </td>
              <td>
                <Mark on={b.plan} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-sm text-xs text-text-secondary">Nguồn chênh giá: {plan.src}</div>
    </div>
  );
}
