'use client';

import { useState } from 'react';
import { ScenarioBuyBar } from '@/components/dmx-ds/molecules/ScenarioBuyBar/ScenarioBuyBar';
import { ScenarioCampaignBar } from '@/components/dmx-ds/molecules/ScenarioCampaignBar/ScenarioCampaignBar';
import { ScenarioComboList } from '@/components/dmx-ds/molecules/ScenarioComboList/ScenarioComboList';
import { ScenarioDeliveryInfo, type ScenarioShipMode } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { ScenarioPrice } from '@/components/dmx-ds/molecules/ScenarioPrice/ScenarioPrice';
import { ScenarioPriceTabs, type ScenarioPriceTab } from '@/components/dmx-ds/molecules/ScenarioPriceTabs/ScenarioPriceTabs';
import { ScenarioRestock } from '@/components/dmx-ds/molecules/ScenarioRestock/ScenarioRestock';
import { ScenarioRestockList } from '@/components/dmx-ds/molecules/ScenarioRestockList/ScenarioRestockList';
import { ScenarioStatusNotice } from '@/components/dmx-ds/molecules/ScenarioStatusNotice/ScenarioStatusNotice';
import {
  SCENARIOS,
  SCENARIO_NOTES,
  SCENARIO_RESTOCK_LIST,
  SCENARIO_RESTOCK_PRODUCT,
  SCENARIO_FAST_FEE,
  SCENARIO_SERVICE,
  scenarioFees,
} from '@/data/dmx-ds/coreflow/scenario';

interface PDPScenarioProps {
  /** Khoá `SCENARIOS` (src/data/coreflow/scenario.ts) */
  scenario: keyof typeof SCENARIOS;
  /** Mở sẵn popup danh sách đăng ký hàng về (biến thể tĩnh ở docs) */
  defaultListOpen?: boolean;
  /** Mốc giờ tính giờ giao dự kiến (docs truyền cố định) */
  now?: number;
  /** `contained` = popup trong khung cha `relative` (docs) */
  position?: 'fixed' | 'contained';
}

/** Giá xả kho DỰNG = giá thường − 10% (Figma chỉ vẽ 1 bộ số) */
const CLEARANCE_OFF = 0.1;

/**
 * Ghép các lớp buybox theo 1 kịch bản bán hàng — dùng để soi ma trận "kịch bản × lớp × nút mua" trước khi đưa vào Core Flow:
 * tab xả kho → khối giá (+ dải kịch bản) / khối trạng thái → banner chuỗi khác → form hàng về → combo → giao / phục vụ → thanh mua.
 * KHÔNG gồm gói dịch vụ / khung KM (đã có `BuyboxServicePackages` · `BuyboxPromoList`). Dữ liệu DỰNG `SCENARIOS`.
 * Thẻ bo 20 như thẻ buybox Core Flow. Bố cục theo Figma New Core 2026 › "Giá - Kịch bản" (node 1962:171250), màu / chữ / nút adapt DS ĐMX (user 2026-11-03) —
 * chưa ghép vào Core Flow (user duyệt DS trước).
 */
export function PDPScenario({ scenario, defaultListOpen = false, now, position = 'fixed' }: PDPScenarioProps) {
  const s = SCENARIOS[scenario];
  const [tab, setTab] = useState<ScenarioPriceTab>('clearance');
  const [listOpen, setListOpen] = useState(defaultListOpen);
  // Gửi form hàng về xong → ẩn thanh mua (như frame "Sau khi đk nhận thông tin")
  const [registered, setRegistered] = useState(false);
  const p = s.price;
  // QC 2026-11-16 (đợt 4 #2, prototype `stickyPriceStyle`): giá ĐỎ chỉ khi kịch bản còn hiệu lực — campaign chưa cháy / còn suất, hoặc xả kho both / clearance-only
  const red = (!!s.campaign && !s.campaign.burnt && !(s.campaign.quota && s.campaign.quota.left <= 0)) || s.clearance === 'both' || s.clearance === 'clearance-only';
  // Hình thức giao: siêu nhanh 6h có phí · tiết kiệm miễn phí — phí cộng vào Tổng dự kiến + bảng phí. MỌI kịch bản chọn giao bằng 2 thẻ, mặc định Giao tiết kiệm (QC 2026-11-04)
  const [ship, setShip] = useState<ScenarioShipMode>('standard');
  const clearanceOn = s.clearance === 'clearance-only' || (s.clearance === 'both' && tab === 'clearance');
  const base = p ? (clearanceOn ? Math.round((p.price * (1 - CLEARANCE_OFF)) / 10000) * 10000 : p.price) : 0;
  // KM giảm tiền trừ thẳng vào giá chính (QC 2026-11-03: bỏ dải "Giảm X còn Y") — phần giảm nằm ở bảng chi tiết giá
  const off = p?.afterPromo?.off ?? 0;
  const price = off && p?.afterPromo ? p.afterPromo.final : base;
  const shipsGoods = !!p && p.eta !== false && !p.preorder && !p.status;
  const shipFee = shipsGoods && ship === 'fast' ? SCENARIO_FAST_FEE : 0;
  const total = price + shipFee;
  // Vùng giá có nền màu (Flash sale · Ưu đãi online · OLTK) — tab Trả chậm vẫn tô nền theo tone
  const colored = !s.notice && !!p && (p.tone === 'hot' || p.tone === 'saving');

  return (
    // KHÔNG overflow-hidden: overlay chi tiết giá (BuyboxPrice) nổi tràn ra ngoài thẻ — bo góc nền khối đầu bằng [&>:first-child]
    <div data-id="pdp-scenario" data-scenario={scenario} className="relative flex flex-col rounded-cf-section bg-bg-surface text-text-primary ring-1 ring-border-light ring-inset [&>:first-child]:rounded-t-cf-section">
      {s.clearance && <ScenarioPriceTabs mode={s.clearance} value={tab} onChange={setTab} />}
      {s.notice ? (
        <ScenarioStatusNotice kind={s.notice} />
      ) : (
        p && (
          <ScenarioPrice {...p} red={red} eta={s.delivery === 'shipping' ? false : p.eta} priceTabs={p.priceTabs ?? !!p.installment} price={total} fees={scenarioFees(price, p.vouchers, off, shipFee)} now={now} notes={s.notes ? SCENARIO_NOTES : undefined} ship={shipsGoods ? { value: ship, onChange: setShip, fastFee: SCENARIO_FAST_FEE } : undefined} /* QC 2026-11-11: chọn giao CHỈ biến thể 1 dòng (line) */>
            {s.campaign && <ScenarioCampaignBar {...s.campaign} />}
          </ScenarioPrice>
        )
      )}
      {/* QC 2026-11-11 #4 (prototype pdp-price-below): khối giá nền đỏ / cam (tone hot · saving) → phần dưới vùng giá thành 1 frame trắng bo 20 + bóng nhẹ đè lên vùng giá.
          Nền trắng → `contents` (giữ bố cục cũ) */}
      <div data-id="pdp-scn-price-below" className={colored ? 'relative -mt-sm flex flex-col rounded-cf-section bg-bg-surface pt-xs shadow-cf-price-below' : 'contents'}>
        {/* QC 2026-11-11 (PO, prototype dda3c34): gỡ banner "ghé TopZone*" (ScenarioAltStore) khỏi Tạm hết hàng — "tính năng này là thừa thãi" */}
        {s.restock && (
          <ScenarioRestock
            product={SCENARIO_RESTOCK_PRODUCT}
            count={2}
            onViewList={() => setListOpen(true)}
            onSubmit={() => setRegistered(true)}
            defaultDone={s.restock === 'done' ? { gender: 'anh', name: 'Trần Nguyên', phone: '0939123456', email: '' } : undefined}
          />
        )}
        {s.combo && <ScenarioComboList items={s.combo} />}
        {s.delivery && (
          // SP có tải giao: dòng giao 1 dòng đứng riêng (QC 2026-11-11 — bỏ 2 thẻ) — dòng giao của khối giá tắt (`eta={false}` ở trên) để không chọn 2 lần
          s.delivery === 'service' ? (
            <ScenarioDeliveryInfo kind="service" address={SCENARIO_SERVICE.address} options={SCENARIO_SERVICE.options} />
          ) : (
            <ScenarioDeliveryInfo kind="shipping" ship={{ value: ship, onChange: setShip, fastFee: SCENARIO_FAST_FEE }} />
          )
        )}
        <ScenarioBuyBar mode={registered ? 'none' : s.buy} discount={p?.discount} red={red} expected={!!p?.expected} total={total} formId="pdp-scn-restock-form" />
      </div>
      {listOpen && <ScenarioRestockList entries={SCENARIO_RESTOCK_LIST} onClose={() => setListOpen(false)} position={position} />}
    </div>
  );
}
