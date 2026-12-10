'use client';

import { useEffect, useMemo, useState } from 'react';
import { BuyboxVariantPicker, type BuyboxColor, type BuyboxVariant } from '@/components/dmx-ds/molecules/BuyboxVariantPicker/BuyboxVariantPicker';
import type { BuyboxFeeRow } from '@/components/dmx-ds/molecules/BuyboxPrice/BuyboxPrice';
import { ScenarioPrice } from '@/components/dmx-ds/molecules/ScenarioPrice/ScenarioPrice';
import { ScenarioCampaignBar } from '@/components/dmx-ds/molecules/ScenarioCampaignBar/ScenarioCampaignBar';
import type { ScenarioShipMode } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { BuyboxPromoList } from '@/components/dmx-ds/molecules/BuyboxPromoList/BuyboxPromoList';
import { BuyboxCondPromo } from '@/components/dmx-ds/molecules/BuyboxCondPromo/BuyboxCondPromo';
import { BuyboxVoucherChips } from '@/components/dmx-ds/molecules/BuyboxVoucherChips/BuyboxVoucherChips';
import { PDPVoucherSheet } from '@/components/dmx-ds/molecules/PDPVoucherSheet/PDPVoucherSheet';
import { ScenarioDeliveryInfo } from '@/components/dmx-ds/molecules/ScenarioDeliveryInfo/ScenarioDeliveryInfo';
import { BuyboxGuarantee } from '@/components/dmx-ds/molecules/BuyboxGuarantee/BuyboxGuarantee';
import { BuyboxPaymentPromos } from '@/components/dmx-ds/molecules/BuyboxPaymentPromos/BuyboxPaymentPromos';
import { BuyboxServicePackages } from '@/components/dmx-ds/molecules/BuyboxServicePackages/BuyboxServicePackages';
import { BuyboxServiceSheet } from '@/components/dmx-ds/molecules/BuyboxServiceSheet/BuyboxServiceSheet';
import { BuyboxPromoSheet } from '@/components/dmx-ds/molecules/BuyboxPromoSheet/BuyboxPromoSheet';
import type { WarrantyPlan } from '@/components/dmx-ds/molecules/BuyboxWarrantyCompare/BuyboxWarrantyCompare';
import { BuyboxBanner } from '@/components/dmx-ds/molecules/BuyboxBanner/BuyboxBanner';
import { BuyboxAddons } from '@/components/dmx-ds/molecules/BuyboxAddons/BuyboxAddons';
import { BuyboxStores } from '@/components/dmx-ds/molecules/BuyboxStores/BuyboxStores';
import { CORE_INSTALL_REF, CORE_PROMO_PICKS, CORE_SHIP_REF, fmtPrice, type CoreProduct } from '@/data/dmx-ds/coreflow';
import { svcPkgsFor, SWAP_PLAN, addonGroups, svcDefault, svcPrice, type AddonGroup, type AddonItem } from '@/data/dmx-ds/coreflow/pdp';
import { EDU_CATES } from '@/data/dmx-ds/coreflow/promo';
import { PDP_WALLET } from '@/data/dmx-ds/coreflow/wallet';
import { SCENARIO_FAST_FEE } from '@/data/dmx-ds/coreflow/scenario';

/** Kỳ hạn trả chậm mặc định — dòng "Trả chậm 0% lãi suất 12 tháng" của prototype · ngưỡng hiện trả chậm = buybox prototype (`installment: total >= 3000000`) */
const INSTALL_MONTHS = 12;
const INSTALL_MIN = 3000000;

/** Đồng hồ Flash Sale tới 0h (ưu đãi reset mỗi ngày — cùng rule HomeFlashSale / ProductCard) — chuỗi HH:MM:SS */
function untilMidnight(now: number) {
  const end = new Date(now);
  end.setHours(24, 0, 0, 0);
  const sec = Math.max(0, Math.floor((end.getTime() - now) / 1000));
  return [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map((n) => String(n).padStart(2, '0')).join(':');
}

export type { BuyboxVariant };

interface PDPBuyboxProps {
  product: CoreProduct;
  /** Phiên bản (cỡ màn / công suất / dung tích). 1 phiên bản = ẩn khối chọn */
  variants?: BuyboxVariant[];
  /** Tên trục phiên bản — "Kích thước", "Công suất"… */
  variantLabel?: string;
  /** Màu SP (> 1 màu → dải "Màu sắc" dưới phiên bản — ngành ICT, THẬT staging; chọn màu không đổi giá) */
  colors?: BuyboxColor[];
  /** Đã đăng nhập: phiếu trong ví tự áp vào tổng (dòng `pdp-voucher-applied`) */
  loggedIn?: boolean;
  /** Số phiếu tự áp + số tiền giảm (đã đăng nhập) */
  wallet?: { count: number; discount: number };
  /** Phí giao theo khu vực — 0 = nội thành (miễn phí, gạch phí tham chiếu) */
  shipFee?: number;
  /** @deprecated QC 2026-11-10 (BRD KM C6): nút "Đăng nhập để nhận phiếu mua hàng" (`BuyboxVoucherRow`) ẩn khỏi buybox — prop giữ để nơi gọi cũ không vỡ */
  onLogin?: () => void;
  /** Hiện banner + "Siêu thị trưng bày gần bạn" dưới buybox — prototype `part="addon"`. Khối "Mua kèm cho máy này" đã gỡ (QC 2026-11-24 #3) */
  withAddons?: boolean;
  /** Mobile: KHÔNG render `BuyboxStores` trong buybox — trang tự đặt khối siêu thị dưới hàng "Đã qua SD | Lưu ý" ngoài buybox (prototype PDP mobile).
   *  Desktop vẫn render trong buybox (cần `withAddons`). Mặc định false */
  storesOutside?: boolean;
  /** Báo tổng dự kiến mỗi khi đổi — trang truyền xuống thanh mua dính để 2 nơi cùng 1 con số (prototype `totalText` dùng chung, đối chiếu 2026-11-17) */
  onTotalChange?: (total: number) => void;
}

/**
 * Buybox PDP Core Flow — viết lại TSX từ `dmx/DMXPDPBuybox.dc.html` + phần tính tiền trong `DMXPDP.dc.html` / `promo-data.js` (DMX-AI-UI, 2026-10-27).
 * Chọn phiên bản · giá tab "Mua ngay" = giá + phí giao + gói dịch vụ − KM chọn − phiếu (chevron mở bảng phí, mỗi dòng có giải thích) ·
 * dải phiếu mua hàng · khối Khuyến mãi dải phiếu xanh đánh số, dải 1 = nhóm chọn 1 · "Ưu đãi có điều kiện" · giao hàng 1 dòng · dải Cam kết tự cuộn theo cam kết SP (QC 2026-11-05, `BuyboxGuarantee` = `PolicyStrip sm`) ·
 * Ưu đãi thanh toán · Gói dịch vụ. Nội dung KM / cam kết / gói là DỰNG của prototype.
 * Ghép 8 molecule (tách 2026-10-28): `BuyboxVariantPicker` · `BuyboxPrice` · `BuyboxPromoList` · `BuyboxVoucherRow` · `BuyboxGuarantee` ·
 * `BuyboxPaymentPromos` · `BuyboxServicePackages` · `BuyboxPromoSheet` — file này giữ state phiên bản / KM / gói + tính bảng phí.
 * Đợt 3 (2026-10-28): `BuyboxWarrantyCompare` (từng nằm trong popup cam kết — gỡ khỏi thẻ 2026-11-05 cùng popup, như prototype) · `BuyboxAddons` (khung treo dưới Gói dịch vụ +
 * khối Mua kèm) · `BuyboxStores`. Sheet "Xem tất cả" đủ 4 nhóm. Đổi phiên bản bỏ khung treo đã chọn (khung không còn chắc hợp cỡ mới).
 * KHÔNG port dòng "Giao tới … · Đổi địa chỉ" — prototype ẩn từ QC 2026-10-20.
 * QC 2026-11-04 (cập nhật từ DS PDP Scenario): khối giá = `ScenarioPrice` — tab Mua ngay | Trả chậm 0% (SP có trả chậm, tổng ≥ 3 triệu, kỳ hạn 12 tháng; nhãn đổi 2026-11-05) ·
 * dải Flash sale + đồng hồ tới 0h khi SP thuộc Flash Sale. QC 2026-11-05: giao hàng (siêu nhanh 6h 90.000đ | tiết kiệm theo phí khu vực, cộng vào tổng) = `ScenarioDeliveryInfo` 1 dòng
 * dưới Khuyến mãi (trước: 2 thẻ trong khối giá) · dòng chip phiếu `BuyboxVoucherChips` trên Khuyến mãi mở `PDPVoucherSheet` (QC 2026-11-06: popup phiếu riêng của PDP, không dùng chung với Giỏ hàng) · bấm dải cam kết mở popup · gói dịch vụ có tiêu đề "Dịch vụ vượt trội", bỏ gói tiêu chuẩn.
 * QC 2026-11-10 (BRD khung KM 10/11, PO duyệt — prototype commit `0d8cd02`): khung KM Chọn 1 → Quà đi kèm → PMH → May rủi, popup 4 nhóm · khối `BuyboxCondPromo` (thu cũ / mua kèm /
 * mua nhiều) ngay dưới khung · ẩn nút "Đăng nhập để nhận phiếu mua hàng" (`BuyboxVoucherRow` giữ trong DS, không ghép) · dải phiếu sát khối giá (bỏ mt 8), mệnh giá theo ví như prototype.
 */
export function PDPBuybox({
  product: p,
  variants,
  variantLabel = 'Phiên bản',
  colors,
  loggedIn = false,
  wallet = { count: 0, discount: 0 },
  shipFee = 0,
  withAddons = false,
  storesOutside = false,
  onTotalChange,
}: PDPBuyboxProps) {
  const vs = variants?.length ? variants : [{ label: p.specs.size ?? p.specs.hp ?? '', price: p.price, originalPrice: p.originalPrice, inStock: true }];
  const [vi, setVi] = useState(0);
  const [pick, setPick] = useState(0); // QC 2026-10-27 (đợt 6): mặc định chọn GIẢM TIỀN (đứng đầu) → tổng dự kiến trừ 200.000đ
  const [pkgId, setPkgId] = useState('standard');
  const [svcItems, setSvcItems] = useState<string[]>([]); // dịch vụ con của gói đang chọn (chọn gói → tick sẵn `svcDefault`)
  const [svcSheet, setSvcSheet] = useState(false);
  const [color, setColor] = useState(0);
  const [sheet, setSheet] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false); // popup phiếu mở từ dòng chip `pdp-voucher-row`
  // Gói 1 đổi 1: ô chọn `BuyboxWarrantyCompare` nằm trong popup cam kết cũ — prototype ẩn popup (QC 2026-11-03, dải cam kết mới) → giữ bảo hành hãng, không cộng phí
  const [plan] = useState<WarrantyPlan>('maker');
  const [addons, setAddons] = useState<string[]>([]);
  // Giao hàng chọn 1 trong 2 (QC 2026-11-04, đồng bộ PDP Scenario): tiết kiệm = phí khu vực (`shipFee`, 0 = miễn phí) · siêu nhanh 6h = SCENARIO_FAST_FEE
  const [ship, setShip] = useState<ScenarioShipMode>('standard');
  // Đồng hồ dải Flash sale — chỉ chạy khi SP thuộc Flash Sale; tính sau khi mount để không lệch giờ server / trình duyệt
  const [cd, setCd] = useState('');
  useEffect(() => {
    if (!p.flash) return;
    const tick = () => setCd(untilMidnight(Date.now()));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [p.flash]);

  const v = vs[Math.min(vi, vs.length - 1)];
  const pkgs = useMemo(() => svcPkgsFor(p), [p]);
  const pkg = pkgs.find((k) => k.id === pkgId) ?? pkgs[0];
  const pkgCost = svcPrice(pkg, svcItems);
  const pickPkg = (id: string) => {
    const k = pkgs.find((x) => x.id === id);
    setPkgId(id);
    setSvcItems(k ? svcDefault(k) : []);
  };
  const toggleSvc = (id: string) => setSvcItems((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  const off = CORE_PROMO_PICKS[pick].off;
  const disc = v.originalPrice > v.price ? Math.round((1 - v.price / v.originalPrice) * 100) : 0;
  // Prototype `demoOrig` (PM 05/10, đối chiếu 2026-11-17): hàng giá LUÔN có giá gạch — giá niêm yết nếu có, SP chưa giảm thì DỰNG +18% làm tròn 100.000đ; % theo giá gạch đó
  const demoOrig = v.originalPrice > v.price ? v.originalPrice : Math.ceil((v.price * 1.18) / 100000) * 100000;
  const demoPct = Math.round((1 - v.price / demoOrig) * 100);
  const walletOff = loggedIn ? wallet.discount : 0;
  const groups = addonGroups(p, v.label);
  const picked = groups.flatMap((g) => g.items).filter((i) => addons.includes(i.id));
  const addonSum = picked.reduce((a, i) => a + i.price, 0);
  const swap = plan === 'plan' ? SWAP_PLAN[p.id] : undefined;
  const shipCost = ship === 'fast' ? SCENARIO_FAST_FEE : shipFee;
  const total = Math.max(0, v.price + shipCost + pkgCost + (swap?.delta ?? 0) + addonSum - off - walletOff);
  // Mệnh giá dải phiếu (prototype vchChips): phiếu trong ví còn dùng được (đã nhận + đủ điều kiện) + mọi phiếu chưa nhận · phiếu % tính trên giá phiên bản, chặn trần
  const voucherAmounts = PDP_WALLET.filter((x) => !x.claimed || x.eligible).map((x) => (x.pct ? Math.min(x.cap ?? Infinity, Math.round((x.pct * v.price) / 1000) * 1000) : x.amount));
  useEffect(() => onTotalChange?.(total), [total, onTotalChange]);
  const inst = p.installment && total >= INSTALL_MIN ? { monthly: Math.ceil(total / INSTALL_MONTHS / 1000) * 1000, months: INSTALL_MONTHS, zeroLabel: /0%/.test(p.installment.label) } : undefined;

  const toggleAddon = (g: AddonGroup, it: AddonItem) =>
    setAddons((cur) => (cur.includes(it.id) ? cur.filter((x) => x !== it.id) : [...cur.filter((x) => !g.single || !g.items.some((i) => i.id === x)), it.id]));
  const changeVariant = (i: number) => {
    const mount = groups.find((g) => g.id === 'treo');
    if (mount && addons.some((x) => mount.items.some((m) => m.id === x))) {
      setAddons(addons.filter((x) => !mount.items.some((m) => m.id === x)));
    }
    setVi(i);
  };

  // Bảng phí (promo-data.js › feeRows) — mỗi dòng có lời giải thích (F23)
  const fees: BuyboxFeeRow[] = [
    {
      id: 'goods',
      label: 'Giá sản phẩm',
      value: v.price,
      why: disc > 0 ? `Giá niêm yết ${fmtPrice(v.originalPrice)}, đã trừ ${disc}% khuyến mãi đang chạy. Đây là giá bán cuối của máy, không phải giá trước giảm.` : `Giá bán hiện hành của ${p.brand} ${v.label} tại khu vực bạn chọn.`,
    },
    ship === 'fast'
      ? { id: 'ship', label: 'Phí giao siêu nhanh 6h', value: shipCost, why: 'Nhận trong 6 giờ. Chọn Giao tiết kiệm để theo phí khu vực (nội thành miễn phí).' }
      : { id: 'ship', label: 'Phí giao', value: shipFee, free: shipFee === 0, strike: shipFee === 0 ? CORE_SHIP_REF : 0, why: 'Bảng phí giao toàn quốc: nội thành 0đ, ngoại thành 50.000đ, tỉnh 150.000đ.' },
    pkgCost > 0
      ? { id: 'install', label: 'Gói dịch vụ', value: pkgCost, why: `${pkg.name}: ${pkg.desc}.` }
      : { id: 'install', label: 'Phí lắp cơ bản', value: 0, free: true, strike: CORE_INSTALL_REF[p.cate] ?? 200000, why: 'Gói bạn đang chọn đã gồm công lắp cơ bản, không tính thêm.' },
    ...(off > 0
      ? [{ id: 'promo-pick', label: `Khuyến mãi · ${CORE_PROMO_PICKS[pick].label}`, value: -off, minus: true, why: 'Ưu đãi bạn chọn trong nhóm "Chọn 1 trong 3 ưu đãi" — trừ thẳng vào giá. Đổi sang quà tặng thì phần giảm này bỏ.' }]
      : []),
    ...(swap ? [{ id: 'swap-plan', label: `Gói 1 đổi 1 · ${swap.years} năm`, value: swap.delta, why: 'Chênh giá so với bảo hành hãng — hỏng là đổi máy mới, gồm cả hư do điện áp.' }] : []),
    ...picked.map((i) => ({ id: `addon-${i.id}`, label: i.name, value: i.price, why: 'Giá mua kèm — chỉ áp khi mua cùng máy trong một đơn.' })),
    ...(walletOff > 0 ? [{ id: 'wallet', label: `Phiếu mua hàng (${wallet.count})`, value: -walletOff, minus: true, why: 'Phiếu trong ví tự áp khi đủ điều kiện.' }] : []),
  ];

  return (
    <div data-id="pdp-buybox" className="flex flex-col gap-md text-text-primary">
      <BuyboxVariantPicker label={variantLabel} variants={vs} value={Math.min(vi, vs.length - 1)} onChange={changeVariant} colors={colors} color={color} onColorChange={setColor} />

      {/* 1 thẻ duy nhất như prototype: giá · chip phiếu · Khuyến mãi · giao 1 dòng · đăng nhập nhận phiếu · Cam kết · Ưu đãi thanh toán · Dịch vụ vượt trội (2 khối cuối ngăn bằng đường kẻ) */}
      <section data-id="pdp-price-block" className="rounded-cf-section bg-bg-surface">
        {/* Khối giá lấy từ DS PDP Scenario (QC 2026-11-04 "cập nhật PDPBuybox từ DS"): tab folder Mua ngay | Trả chậm 0% (nhãn tab trái đổi 2026-11-05) ·
            dải Flash sale khi SP thuộc Flash Sale. Tab chạm mép thẻ nên khối giá nằm NGOÀI lề p-lg của phần dưới */}
        <ScenarioPrice
          price={total}
          originalPrice={demoOrig + shipCost + pkgCost} /* prototype originalText = demoOrig + ship + svcTotal */
          discount={demoPct}
          fees={fees}
          vouchers={loggedIn ? wallet.count : 0}
          promo={off > 0}
          installment={inst}
          priceTabs={!!inst}
          tone={p.flash ? 'hot' : 'plain'}
          eta={false}
          tight
        >
          {p.flash && cd && <ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: cd }} />}
        </ScenarioPrice>
        {/* QC 2026-11-11 #4 (prototype pdp-price-below): SP Flash sale (vùng giá nền màu) → phần dưới thành frame trắng bo 20 + bóng nhẹ đè lên vùng giá */}
        <div data-id="pdp-price-below" className={p.flash ? 'relative -mt-sm rounded-cf-section bg-bg-surface px-lg pt-xs pb-lg shadow-cf-price-below' : 'px-lg pb-lg'}>
        {/* Thứ tự (prototype pdp-price-block, QC 2026-11-10): giá → dòng chip phiếu → Khuyến mãi → Ưu đãi có điều kiện → giao hàng 1 dòng → Cam kết → Ưu đãi thanh toán → Dịch vụ vượt trội.
            Nút "Đăng nhập để nhận phiếu mua hàng" ẩn (QC 2026-11-10, BRD KM C6) */}
        <BuyboxVoucherChips amounts={voucherAmounts} onOpen={() => setWalletOpen(true)} />
        <BuyboxPromoList pick={pick} onPick={setPick} onViewAll={() => setSheet(true)} direct={disc > 0} productId={p.id} />
        <BuyboxCondPromo edu={EDU_CATES.includes(p.cate)} />
        {/* Giao hàng biến thể "1 dòng" dưới Khuyến mãi (prototype pdp-ship-line, mặc định Cấu hình › Chọn giao hàng) — trước: 2 thẻ trong khối giá */}
        <div className="mt-sm">
          <ScenarioDeliveryInfo kind="shipping" bare ship={{ value: ship, onChange: setShip, fastFee: SCENARIO_FAST_FEE }} />
        </div>
        <BuyboxGuarantee items={p.commitments} />
        <BuyboxPaymentPromos product={p} />
        <BuyboxServicePackages pkgs={pkgs} value={pkgId} onChange={pickPkg} items={svcItems} onToggleItem={toggleSvc} onOpenSheet={() => setSvcSheet(true)}>
          <BuyboxAddons part="wall" groups={groups} selected={addons} onToggle={toggleAddon} />
        </BuyboxServicePackages>
        </div>
      </section>
      {/* Prototype `part="addon"` (QC 2026-11-09): banner slider 3:1 ngay trên khối Mua kèm — mobile + desktop */}
      {withAddons && <BuyboxBanner />}
      {/* QC 2026-11-24 (#3, PO "Loại bỏ cái này"): gỡ khối "Mua kèm cho máy này" (`BuyboxAddons part="context"`, prototype pdp-addon-context) khỏi buybox — molecule giữ trong DS */}
      {withAddons && (
        <div className={storesOutside ? 'hidden lg:block' : 'contents'}>
          <BuyboxStores productId={p.id} variants={vs} variant={Math.min(vi, vs.length - 1)} onVariantChange={changeVariant} />
        </div>
      )}

      {svcSheet && <BuyboxServiceSheet pkg={pkg} items={svcItems} onToggleItem={toggleSvc} onClose={() => setSvcSheet(false)} />}

      {walletOpen && <PDPVoucherSheet vouchers={PDP_WALLET} onClose={() => setWalletOpen(false)} />}
      {sheet && <BuyboxPromoSheet discount={disc} listPrice={v.originalPrice} pick={pick} onPick={setPick} onClose={() => setSheet(false)} />}
    </div>
  );
}
