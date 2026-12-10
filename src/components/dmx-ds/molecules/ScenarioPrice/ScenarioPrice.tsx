'use client';

import { useState, type ReactNode } from 'react';
import { HomeFolderTabs } from '@/components/dmx-ds/molecules/HomeFolderTabs/HomeFolderTabs';
import { ScenarioInstallmentPrice } from '@/components/dmx-ds/molecules/ScenarioInstallmentPrice/ScenarioInstallmentPrice';
import { BuyboxPrice, type BuyboxFeeRow } from '@/components/dmx-ds/molecules/BuyboxPrice/BuyboxPrice';
import { ScenarioDeliveryInfo, type ScenarioShipState } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { ScenarioInstallment } from '@/data/dmx-ds/coreflow/scenario';

interface ScenarioPriceProps {
  /** Buybox PDP: đệm đáy vùng giá 4px — dòng chip phiếu ngay sát dưới (prototype `priceZoneStyle` padding-bottom 4, QC UI 2026-11-17 #1). Mặc định 12 */
  tight?: boolean;
  /** Giá bán = "Tổng dự kiến" của `BuyboxPrice` — đã trừ KM giảm tiền đích danh */
  price: number;
  /** Giá niêm yết gạch ngang. Bỏ trống = không có giá gạch */
  originalPrice?: number;
  /** % giảm; > 20 thì giá đỏ 26/32 (biến thể Core Flow của `BuyboxPrice`, QC 2026-10-16) */
  discount?: number;
  /** Bảng phí mở bằng chevron cạnh giá (`BuyboxPrice`) */
  fees: BuyboxFeeRow[];
  /** Số voucher đã tự áp — trạng thái voucher của dòng "Đã áp dụng …" (`BuyboxPrice`) */
  vouchers?: number;
  /** Đang áp khuyến mãi giảm tiền — trạng thái khuyến mãi của dòng "Đã áp dụng …" (`BuyboxPrice`, QC 2026-11-05) */
  promo?: boolean;
  /** Mở sẵn bảng chi tiết giá (biến thể tĩnh ở docs) */
  defaultOpen?: boolean;
  /** Mốc giờ tính giờ giao dự kiến (docs truyền cố định) */
  now?: number;
  /** Lưu ý kịch bản — nằm trong overlay chi tiết giá của `BuyboxPrice` (QC 2026-11-03), không hiện ở thân thẻ */
  notes?: string[];
  /** Nhãn "Giá dự kiến" — hàng sắp về có báo giá CMS */
  expected?: boolean;
  /** Nhãn "Mua giá thường" — kịch bản đã cháy suất */
  regularLabel?: boolean;
  /** Dòng trả góp dưới giá — bỏ trống = SP không có gói trả góp, ẩn dòng */
  installment?: ScenarioInstallment;
  /** KM giảm tiền trừ THẲNG vào giá chính (không còn dải "Giảm X còn Y" — QC 2026-11-03): `price` đã là giá sau giảm, phần giảm hiện ở bảng chi tiết giá */
  afterPromo?: { off: number; final: number };
  /** Chữ trạng thái bán ("CHỈ BÁN ONLINE", "TẠM HẾT HÀNG"…) — truyền sẵn chữ hoa như Figma. Có trạng thái không giao được thì ẩn dòng giao 6h */
  status?: string;
  /** Trạng thái vẫn giao được (vd "CHỈ BÁN ONLINE") → giữ dòng giao 6h */
  deliverable?: boolean;
  /** Nền khối: `hot` = có Flash sale / Ưu đãi online (`error-bg`) · `saving` = OLTK (`warning-bg`) */
  tone?: 'plain' | 'hot' | 'saving';
  /** Đặt trước — dòng giao của `BuyboxPrice` đổi thành badge "Đặt trước" + "Giao từ …" (QC 2026-11-03: dùng mẫu DS, thay dải xanh tự dựng) */
  preorder?: string;
  /** Có dòng giao hàng — tắt cho SP không giao hàng (phần mềm, dịch vụ — QC 2026-11-03). Mặc định bật */
  eta?: boolean;
  /** Hình thức giao đang chọn + đổi — chọn giao của `ScenarioDeliveryInfo` lồng trong khối giá (QC 2026-11-05); 1 dòng (QC 2026-11-11, bỏ 2 thẻ). Bỏ trống = dòng giao 6h gốc của BuyboxPrice */
  ship?: ScenarioShipState;
  /** Tuỳ chọn tab folder "Mua ngay | Trả chậm 0%" trên khối giá (QC 2026-11-04 · nhãn tab trái đổi 2026-11-05 · QC 2026-11-10 bỏ nhãn trên giá) — cần `installment`. Tab Trả chậm: giá góp / tháng + chevron mở overlay chi tiết trả chậm */
  priceTabs?: boolean;
  /** Tab mở sẵn + mở sẵn overlay trả chậm (biến thể tĩnh ở docs) */
  defaultTab?: 'total' | 'installment';
  defaultInstallOpen?: boolean;
  /** Giá ĐỎ (QC 2026-11-16 đợt 4 #2): CHỈ khi kịch bản bán hàng còn hiệu lực — campaign chưa cháy suất / còn hạn, hoặc xả kho (`both` / `clearance-only`); không kịch bản → SP Flash sale.
   *  Bỏ trống = suy từ `tone` (hot / saving = có campaign) và chưa `regularLabel` (cháy suất) — xả kho nền trắng phải truyền `red` */
  red?: boolean;
  /** Dải kịch bản (`ScenarioCampaignBar`) — dưới hàng giá */
  children?: ReactNode;
}

const TONE: Record<NonNullable<ScenarioPriceProps['tone']>, string> = {
  plain: 'bg-bg-surface',
  hot: 'bg-error-bg',
  saving: 'bg-warning-bg',
};
/** Nền tab folder đang chọn = nền khối giá bên dưới (rule FOLDER_ACTIVE) */
const TAB_FILL: Record<NonNullable<ScenarioPriceProps['tone']>, string> = {
  plain: 'text-bg-surface',
  hot: 'text-error-bg',
  saving: 'text-warning-bg',
};

/**
 * Khối giá đầu buybox theo kịch bản bán hàng. Tuỳ chọn `priceTabs`: tab folder "Mua ngay | Trả chậm 0%" (QC 2026-11-04, nhãn 2026-11-05) — tab Mua ngay KHÔNG nhãn trên giá (QC 2026-11-10, trước: "Tạm tính") — bật thì bỏ khung trả góp, tab Trả chậm = `ScenarioInstallmentPrice`.
 * Chọn giao = `ScenarioDeliveryInfo kind="shipping" bare` (mặc định 2 thẻ Giao tiết kiệm | Giao siêu nhanh) khi có `ship`; khung trả góp nền xanh nhạt badge đè viền (QC 2026-11-03).
 * Lõi là `BuyboxPrice` của Core Flow (QC 2026-11-03: "biến thể giá Core Flow là key") — nhãn · giá 20/26
 * (giảm > 20% → 26/32; đỏ CHỈ khi kịch bản còn hiệu lực — `red`, QC 2026-11-16) · giá gạch + % · chevron bảng phí · "Đã áp dụng ưu đãi" (cả tab Trả chậm) · dòng giao 6h. Kịch bản thêm quanh lõi: dòng trả góp
 * (chip "Trả chậm 0% · trả trước 0đ" khi gói 0%) · dải kịch bản · chữ trạng thái bán. Đặt trước = dòng giao badge "Đặt trước". Nền theo kịch bản.
 * KHÔNG còn cụm "Giá tại {tỉnh}" (QC 2026-11-03). Bố cục theo Figma New Core 2026 › "Giá - Kịch bản" (node 1962:171250) — chưa ghép Core Flow.
 */
export function ScenarioPrice({
  price,
  tight = false,
  originalPrice,
  discount = 0,
  fees,
  vouchers = 0,
  promo = false,
  defaultOpen = false,
  now,
  notes,
  expected = false,
  regularLabel = false,
  installment,
  status,
  deliverable = false,
  tone = 'plain',
  preorder,
  eta = true,
  ship,
  priceTabs = false,
  defaultTab = 'total',
  defaultInstallOpen = false,
  red,
  children,
}: ScenarioPriceProps) {
  const isRed = red ?? (tone !== 'plain' && !regularLabel);
  const showShip = eta && (!status || deliverable || !!preorder);
  const tabsOn = priceTabs && !!installment && price > 0;
  const [tab, setTab] = useState<'total' | 'installment'>(defaultTab);
  const onInstall = tabsOn && tab === 'installment';
  // Gói 0%: góp / tháng = giá ÷ kỳ hạn làm tròn lên nghìn (cùng công thức prototype `installmentText`) — số Figma 1.590.000đ chỉ là mẫu, nhân ra lệch giá
  const monthly = installment ? (installment.zeroLabel ? Math.ceil(price / installment.months / 1000) * 1000 : installment.monthly) : 0;
  const TABS = [
    { id: 'total', label: 'Mua ngay' }, // QC 2026-11-05 (prototype pdp-price-folder): tab trái "Mua ngay" · QC 2026-11-10 bỏ nhãn trên giá
    { id: 'installment', label: installment?.zeroLabel ? 'Trả chậm 0%' : 'Trả chậm' },
  ];
  return (
    // QC UI 2026-11-24: góc trên thừa hưởng bo của thẻ cha (PDPBuybox `pdp-price-block` bo 20) — bỏ tab giá thì nền vùng giá góc vuông lộ ra 2 góc trên
    <div data-id="pdp-scn-price" className={`rounded-t-[inherit] ${tabsOn ? 'bg-bg-subtle' : TONE[tone]}`}>
      {/* Tab folder DS (HomeFolderTabs sm) — tab đang chọn cùng nền khối giá bên dưới (trắng · hồng Flash sale · vàng OLTK — rule FOLDER_ACTIVE) */}
      {/* Tab chạy hết bề ngang thẻ (QC 2026-11-04: không thụt lề) — chỉ dải tab cắt theo góc bo thẻ, KHÔNG cắt overlay giá bên dưới */}
      {tabsOn && (
        // QC 2026-11-16 (#7, prototype priceTabs shapeStyle / bodyStyle): tab sạch — (1) clip-path cắt bóng drop-shadow tràn xuống dưới đáy tab (hết vệt xám chỗ tab giáp nền khối giá)
        // (2) thân tab chồng 1px vào đường curl (hết khe khử răng cưa lộ vạch dọc). Áp qua selector con vì HomeFolderTabs dùng chung trang chủ
        <div className="overflow-hidden rounded-t-cf-section [&_button>span]:[clip-path:inset(-12px_-40px_0_-40px)] [&_button_.bg-current]:-mx-px">
          <HomeFolderTabs
            tabs={TABS}
            value={tab}
            onChange={(v) => setTab(v as 'total' | 'installment')}
            dataId="pdp-scn-price-tab"
            listDataId="pdp-scn-price-folder"
            ariaLabel="Xem giá"
            size="sm"
            equal
            activeFill={TAB_FILL[tone]}
          />
        </div>
      )}
      <div className={`flex flex-col gap-sm px-lg ${tight ? 'pb-xs' : 'pb-md'} ${tabsOn ? `${TONE[tone]} pt-md` : 'pt-lg'}`}>
        {onInstall && installment && (
          <ScenarioInstallmentPrice total={price} monthly={monthly} months={installment.months} zeroLabel={installment.zeroLabel} defaultOpen={defaultInstallOpen} applied={promo || vouchers > 0} />
        )}
        {price > 0 && !onInstall && (
          <BuyboxPrice
            total={price}
            originalPrice={originalPrice ?? price}
            discount={discount}
            fees={fees}
            vouchers={vouchers}
            promo={promo}
            defaultOpen={defaultOpen}
            now={now}
            label={expected ? 'Giá dự kiến' : regularLabel ? 'Mua giá thường' : null} /* QC 2026-11-16 (đợt 4 #1): chỉ nhãn kịch bản — bỏ "Tổng dự kiến bạn trả" (có tab hay không) */
            red={isRed}
            eta={showShip && (!!preorder || !ship)}
            etaOverride={preorder ? { badge: 'Đặt trước', text: preorder } : undefined}
            notes={notes}
          />
        )}
        {price > 0 && showShip && !preorder && ship && <ScenarioDeliveryInfo kind="shipping" bare ship={ship} />}
        {installment && !tabsOn && (
          // Khung trả góp (QC 2026-11-03): nền xanh nhạt viền xanh · badge "Trả chậm 0% · Trả trước 0đ" xanh đậm chữ trắng ĐÈ lên viền trên
          <div data-id="pdp-scn-price-installment" className={`relative rounded-lg bg-brand-tint px-md pb-sm text-cf-promo text-cf-ink-2 ring-1 ring-action ring-inset ${installment.zeroLabel ? 'mt-sm pt-3.5' : 'pt-sm'}`}>
            {installment.zeroLabel && (
              <span data-id="pdp-scn-price-installment-badge" className="absolute top-0 left-md -translate-y-1/2 rounded-sm bg-cf-promo-tab px-sm py-0.5 text-xs font-semibold text-text-inverse">
                Trả chậm 0% · Trả trước 0đ
              </span>
            )}
            Chỉ từ <b className="font-semibold text-text-primary">{fmtPrice(monthly)}</b>/tháng · {installment.months} tháng
          </div>
        )}
        {children}
        {status && (
          <div data-id="pdp-scn-price-status" className="text-lg font-bold text-sale-status">
            {status}
          </div>
        )}
      </div>
    </div>
  );
}
