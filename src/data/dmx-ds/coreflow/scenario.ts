/**
 * Kịch bản bán hàng PDP — dữ liệu DỰNG chép từ Figma New Core 2026 › section "Giá - Kịch bản" (node 1962:171250, đọc 2026-11-03).
 * Số tiền / tên SP / khách đăng ký là số mẫu trong Figma, KHÔNG phải data thật. Mỗi mục `SCENARIOS` = 1 frame Figma (ghi node).
 * Đối chiếu nghiệp vụ: "Bản đồ Core mới ĐMX-TGĐD" §3.9–3.12 (tính năng PDP) · §5 (kịch bản, `gtype`) · §6 (mức đáp ứng).
 * Component đọc file này: `organisms/PDPScenario` + demo docs. Dùng thật trên Core Flow thì thay bằng data BUS (giá, CTBH, trạng thái KD).
 */
import type { BuyboxFeeRow } from '@/components/dmx-ds/molecules/BuyboxPrice/BuyboxPrice';

/** Cột trả góp cạnh giá ("Hoặc Từ X/tháng"). Bỏ trống = SP không có gói trả góp → ẩn cả cột */
export interface ScenarioInstallment {
  monthly: number;
  months: number;
  /** Chip "Trả chậm 0% trả trước 0đ" — tắt khi gói không phải 0% (Figma "Trường hợp không có label góp 0%") */
  zeroLabel?: boolean;
}

/** Dải kịch bản dưới giá — Flash sale / Ưu đãi online (OLGR · OLTK · OL on top) */
export interface ScenarioCampaign {
  label: string;
  /** Đếm ngược (`countdown`, chuỗi HH:MM:SS — đồng hồ thật do trang chạy) hoặc mốc kết thúc (`date`) */
  end?: { type: 'countdown' | 'date'; value: string };
  /** Đếm suất — bỏ trống = kịch bản không khai báo suất */
  quota?: { left: number; total: number };
  /** Đã cháy suất → dải xám "Đã cháy suất", giá quay về giá thường */
  burnt?: boolean;
}

/** Nút sticky theo kịch bản (Core §5 "Rule show nút Mua") */
export type ScenarioBuyMode = 'full' | 'buy' | 'service' | 'combo' | 'notify' | 'none';

export interface ScenarioComboItem {
  name: string;
  price: number;
  originalPrice: number;
  gift?: number;
}

export interface ScenarioRestockEntry {
  name: string;
  phone: string;
  /** "Lúc 09:37 - 04/03" */
  at: string;
}

export interface ScenarioDef {
  title: string;
  /** Node Figma của frame mẫu */
  node: string;
  /** Nhóm trên trang docs */
  group: 'price' | 'normal' | 'campaign' | 'clearance' | 'status' | 'special';
  price?: {
    price: number;
    originalPrice?: number;
    discount?: number;
    /** "Giá dự kiến:" trước giá (hàng sắp về có báo giá CMS) */
    expected?: boolean;
    /** Dòng "Mua giá thường" trên giá (kịch bản đã cháy suất) */
    regularLabel?: boolean;
    installment?: ScenarioInstallment;
    /** KM giảm tiền — trừ thẳng vào giá chính, phần giảm hiện ở bảng chi tiết giá */
    afterPromo?: { off: number; final: number };
    /** Chữ cam trạng thái bán — viết sẵn hoa như Figma */
    status?: string;
    /** Nền khối giá */
    tone?: 'plain' | 'hot' | 'saving';
    /** Đặt trước — chữ dòng giao cạnh badge "Đặt trước" */
    preorder?: string;
    /** false = SP không giao hàng (phần mềm, dịch vụ) → ẩn dòng giao 6h */
    eta?: boolean;
    /** Biến thể giá Core Flow (`BuyboxPrice`): số voucher đã tự áp · mở sẵn bảng phí */
    vouchers?: number;
    defaultOpen?: boolean;
    /** Tab folder "Mua ngay | Trả chậm 0%" (QC 2026-11-04, nhãn tab trái đổi 2026-11-05) + tab / overlay mở sẵn. Bỏ trống = bật khi có `installment` (QC 2026-11-04: mọi kịch bản có trả chậm dùng tab folder) */
    priceTabs?: boolean;
    defaultTab?: 'total' | 'installment';
    defaultInstallOpen?: boolean;
  };
  campaign?: ScenarioCampaign;
  /** Tab Giá xả kho | Giá thường */
  clearance?: 'both' | 'regular-only' | 'clearance-only';
  /** Ngưng / Không kinh doanh / Tin đồn / Mới ra mắt — thay cả khối giá */
  notice?: 'stop' | 'none' | 'rumor' | 'new';
  /** Hàng sắp về — form · đã đăng ký */
  restock?: 'form' | 'done';
  combo?: ScenarioComboItem[];
  /** Khối "Thông tin dịch vụ" (dịch vụ) / 2 thẻ chọn Giao tiết kiệm | Giao siêu nhanh (SP có tải giao — thay dòng giao của khối giá, QC 2026-11-04) */
  delivery?: 'service' | 'shipping';
  buy: ScenarioBuyMode;
  /** Lưu ý KM loại trừ trả góp / chính sách như giá thường — hiện trong overlay chi tiết giá (QC 2026-11-03) */
  notes?: boolean;
}

const BASE = { price: 29590000, originalPrice: 34990000, discount: 15 };
const INST: ScenarioInstallment = { monthly: 1590000, months: 24, zeroLabel: true };

export const SCENARIO_HOTLINE = '1900 232 461';
export const SCENARIO_HOTLINE_HOURS = '7:30 - 22:00';
/** 2 dòng note cam dưới khối KM (Figma "Promotion group" › note) */
export const SCENARIO_NOTES = [
  'Giá hoặc khuyến mãi không áp dụng trả góp lãi suất đặc biệt (0%, 0.5%, 1%, 1.5%, 2%)',
  'Chính sách bảo hành, đổi trả áp dụng như mua giá thường.',
];
export const SCENARIO_CLEARANCE_TIP = {
  title: 'Giá xả kho là gì?',
  body: 'Giá xả kho là giá bán thanh lý hàng tồn kho với số suất giới hạn. Chính sách bảo hành, đổi trả áp dụng như mua giá thường.',
};
export const SCENARIO_RESTOCK_PRODUCT = 'Điện thoại iPhone 17e 512GB';
export const SCENARIO_RESTOCK_LIST: ScenarioRestockEntry[] = [
  { name: 'Nguyễn Văn A', phone: '0939123136', at: 'Lúc 09:37 - 04/03' },
  ...Array.from({ length: 9 }, (_, i) => ({ name: 'Nguyễn Văn B', phone: `09${i}8456136`, at: 'Lúc 09:37 - 04/03' })),
];
/** Khối "Thông tin dịch vụ" (`ScenarioDeliveryInfo kind="service"`). Mục "Giao siêu nhanh · Trong 4h" của bản vận chuyển cũ đã gỡ (QC 2026-11-04 — giao hàng dùng 2 thẻ chọn) */
export const SCENARIO_SERVICE = {
  address: '123 Nguyễn Văn Trỗi, Phường 1, Phú Nhuận, TP.HCM',
  options: [
    { id: 'saving', name: 'Giao tiết kiệm', lines: ['Giao từ 12-14h, ngày 09/05 (T5): Miễn phí', 'Thợ ĐMX lắp đặt sau 3 tiếng kể từ lúc giao.'] },
  ],
};
export const SCENARIO_COMBO: ScenarioComboItem[] = [
  { name: 'Loa siêu trầm Paramax SW-1800', price: 5990000, originalPrice: 7490000, gift: 400000 },
  { name: 'Cặp loa karaoke Paramax LX-1800', price: 18490000, originalPrice: 22560000, gift: 400000 },
  { name: 'Vang số Paramax MX-1800', price: 18490000, originalPrice: 22560000, gift: 400000 },
];

/** Bảng phí `BuyboxPrice` — DỰNG theo công thức PDPBuybox (giá + giao 0 + lắp miễn phí − KM giảm tiền − phiếu) */
/** Phí giao siêu nhanh 6h (QC 2026-11-03 — số mẫu) · giao tiêu chuẩn miễn phí */
export const SCENARIO_FAST_FEE = 90000;
/** Tooltip ⓘ thẻ giao của `ScenarioDeliveryInfo kind="service"` (QC 2026-11-04 · bản `shipping` 2 thẻ gỡ 2026-11-11) — DỰNG: giờ giao + lưu ý, chưa có API khung giờ thật */
export interface ScenarioShipTip {
  title: string;
  lines: string[];
}
export const SCENARIO_SHIP_TIPS: Record<'standard' | 'fast', ScenarioShipTip> = {
  standard: {
    title: 'Giao tiết kiệm · 1 – 2 ngày',
    lines: ['Giao theo lịch hẹn, chọn khung giờ khi đặt hàng.', 'Miễn phí giao và lắp đặt cơ bản.', 'Thợ ĐMX lắp đặt sau 3 tiếng kể từ lúc giao.'],
  },
  fast: {
    title: 'Giao siêu nhanh · trong 6 giờ',
    lines: ['Nhận hàng trong 6 giờ kể từ lúc đặt.', 'Đặt sau 16h → giao trước 10h sáng hôm sau.', 'Áp dụng khi siêu thị gần bạn còn hàng.'],
  },
};
/** Đối tác trả chậm — chép dòng "Trả chậm 0% lãi suất 12 tháng" của prototype (DMXPDPBuybox) · DỰNG */
export const SCENARIO_INSTALLMENT_PARTNERS = ['Home Credit', 'FE Credit', 'HD Saison'];

export function scenarioFees(price: number, vouchers = 0, promoOff = 0, shipFee = 0): BuyboxFeeRow[] {
  return [
    { id: 'goods', label: 'Giá sản phẩm', value: price + vouchers * 150000 + promoOff, why: 'Giá bán cuối của máy, đã trừ khuyến mãi đang chạy.' },
    shipFee
      ? { id: 'ship', label: 'Phí giao siêu nhanh 6h', value: shipFee, why: 'Nhận trong 6 giờ. Chọn giao tiêu chuẩn để được miễn phí.' }
      : { id: 'ship', label: 'Phí giao', value: 0, free: true, strike: 50000, why: 'Giao tiêu chuẩn miễn phí. Giao siêu nhanh 6h có phí.' },
    { id: 'install', label: 'Phí lắp cơ bản', value: 0, free: true, strike: 200000, why: 'Gói bạn đang chọn đã gồm công lắp cơ bản.' },
    ...(promoOff ? [{ id: 'promo', label: `Khuyến mãi · Giảm ${promoOff.toLocaleString('vi-VN')}đ`, value: -promoOff, minus: true, why: 'KM giảm tiền trừ thẳng vào giá chính (QC 2026-11-03).' }] : []),
    ...(vouchers ? [{ id: 'wallet', label: `Phiếu mua hàng (${vouchers})`, value: -vouchers * 150000, minus: true, why: 'Phiếu trong ví tự áp khi đủ điều kiện.' }] : []),
  ];
}

/** Thứ tự = thứ tự mục trên trang docs. Key = id section docs */
export const SCENARIOS: Record<string, ScenarioDef> = {
  // Biến thể giá Core Flow (`BuyboxPrice`) — QC 2026-11-03: "biến thể giá tiền trong Core Flow là key"
  'price-default': { title: 'Giảm ≤ 20% · giá 20/26', node: 'Core Flow BuyboxPrice', group: 'price', price: { ...BASE }, buy: 'buy' },
  'price-hot': { title: 'Giảm > 20% · giá đỏ 26/32', node: 'Core Flow BuyboxPrice', group: 'price', price: { price: 27590000, originalPrice: 38290000, discount: 28 }, buy: 'buy' },
  'price-voucher': { title: 'Đã áp voucher', node: 'Core Flow BuyboxPrice', group: 'price', price: { ...BASE, price: 29290000, vouchers: 2 }, buy: 'buy' },
  'price-tabs': { title: 'Tab Mua ngay | Trả chậm 0%', node: 'QC 2026-11-04', group: 'price', price: { ...BASE, installment: INST, priceTabs: true }, buy: 'full' },
  'price-tabs-installment': { title: 'Tab Trả chậm 0% · mở chi tiết trả chậm', node: 'QC 2026-11-04', group: 'price', price: { ...BASE, installment: INST, priceTabs: true, defaultTab: 'installment', defaultInstallOpen: true }, buy: 'full' },
  'price-detail': { title: 'Mở bảng chi tiết giá', node: 'Core Flow BuyboxPrice', group: 'price', price: { ...BASE, defaultOpen: true }, buy: 'buy' },

  normal: { title: 'Kịch bản thường', node: '1962:171252', group: 'normal', price: { ...BASE, installment: INST }, buy: 'full', notes: true },
  'no-installment': { title: 'Không có gói trả góp', node: '1962:171276', group: 'normal', price: { ...BASE, status: 'CHỈ BÁN ONLINE', preorder: 'Giao từ 7 - 15 ngày' }, buy: 'buy' },
  'no-zero-label': { title: 'Trả góp không phải 0%', node: '1962:171277', group: 'normal', price: { ...BASE, installment: { ...INST, zeroLabel: false }, status: 'CHỈ BÁN ONLINE', preorder: 'Giao từ 7 - 15 ngày' }, buy: 'full' },

  'fs-quota': { title: 'Flash sale · còn suất · đếm ngược', node: '4599:167710', group: 'campaign', price: { ...BASE, price: 27590000, installment: INST, tone: 'hot' }, campaign: { label: 'Flash sale', end: { type: 'countdown', value: '00:33:11' }, quota: { left: 100, total: 100 } }, buy: 'full', notes: true },
  'fs-quota-date': { title: 'Flash sale · còn suất · có thời hạn', node: '4975:240881', group: 'campaign', price: { ...BASE, installment: INST, tone: 'hot' }, campaign: { label: 'Flash sale', end: { type: 'date', value: '22:00 | 31/07' }, quota: { left: 100, total: 100 } }, buy: 'full', notes: true },
  'fs-no-quota': { title: 'Flash sale · không khai báo suất', node: '4975:240909', group: 'campaign', price: { ...BASE, installment: INST, tone: 'hot' }, campaign: { label: 'Flash sale', end: { type: 'countdown', value: '00:33:11' } }, buy: 'full', notes: true },
  'online-date': { title: 'Ưu đãi online · có thời hạn', node: '4975:240892', group: 'campaign', price: { ...BASE, installment: INST, tone: 'hot' }, campaign: { label: 'Ưu đãi online', end: { type: 'date', value: '22:00 | 31/07' } }, buy: 'full', notes: true },
  'online-ontop': { title: 'OLGR tự động · không KM (OL on top)', node: '4975:240920', group: 'campaign', price: { ...BASE, installment: INST, tone: 'hot' }, campaign: { label: 'Ưu đãi online' }, buy: 'full', notes: true },
  'fs-no-installment': { title: 'Flash sale · không trả góp', node: '4975:240903', group: 'campaign', price: { ...BASE, tone: 'hot' }, campaign: { label: 'Flash sale', end: { type: 'countdown', value: '00:33:11' } }, buy: 'buy', notes: true },
  'fs-burnt': { title: 'Flash sale · đã cháy suất', node: '8068:192203', group: 'campaign', price: { ...BASE, installment: INST, regularLabel: true, tone: 'hot' }, campaign: { label: 'Flash sale', burnt: true }, buy: 'full', notes: true },
  oltk: { title: 'OLTK (nền cam)', node: '9891:192375', group: 'campaign', price: { ...BASE, tone: 'saving' }, campaign: { label: 'Flash sale', end: { type: 'countdown', value: '00:33:11' } }, buy: 'none' },

  'clear-both': { title: 'Xả kho · còn suất', node: '1962:171327', group: 'clearance', price: { ...BASE, installment: INST }, clearance: 'both', buy: 'full', notes: true },
  'clear-out': { title: 'Xả kho · hết suất', node: '1962:171338', group: 'clearance', price: { ...BASE, installment: INST }, clearance: 'regular-only', buy: 'full' },
  'clear-only': { title: 'Chỉ có giá xả kho', node: '1962:171347', group: 'clearance', price: { ...BASE, installment: INST }, clearance: 'clearance-only', buy: 'full', notes: true },

  'out-of-stock': { title: 'Tạm hết hàng', node: '1962:171356', group: 'status', price: { ...BASE, installment: INST, afterPromo: { off: 300000, final: 29190000 }, status: 'TẠM HẾT HÀNG' }, buy: 'none' },
  stop: { title: 'Ngưng kinh doanh', node: '1962:171387', group: 'status', notice: 'stop', buy: 'none' },
  none: { title: 'Không kinh doanh', node: '11892:294170', group: 'status', notice: 'none', buy: 'none' },
  rumor: { title: 'Tin đồn', node: '11893:294366', group: 'status', notice: 'rumor', buy: 'none' },
  new: { title: 'Mới ra mắt', node: '1962:171407', group: 'status', notice: 'new', buy: 'none' },
  'restock-form': { title: 'Hàng sắp về · có giá dự kiến', node: '1962:171448', group: 'status', price: { price: 29590000, expected: true, afterPromo: { off: 300000, final: 29190000 }, status: 'HÀNG SẮP VỀ, DỰ KIẾN T11/2024' }, restock: 'form', buy: 'notify' },
  'restock-done': { title: 'Hàng sắp về · đã đăng ký', node: '5377:172536', group: 'status', price: { price: 0, status: 'HÀNG SẮP VỀ' }, restock: 'done', buy: 'none' },
  'store-only': { title: 'Chỉ bán tại siêu thị', node: '1962:171590', group: 'status', price: { ...BASE, price: 29490000, afterPromo: { off: 300000, final: 29190000 }, status: 'CHỈ NHẬN TẠI SIÊU THỊ' } /* sửa 2026-11-10: price 190000 lệch afterPromo.final (gõ thiếu số) */, buy: 'buy' },

  service: { title: 'Dịch vụ vệ sinh máy lạnh', node: '1962:171516', group: 'special', price: { ...BASE, eta: false }, delivery: 'service', buy: 'service' },
  combo: { title: 'Combo (loa · đồng hồ cặp)', node: '1962:171558', group: 'special', price: { ...BASE, afterPromo: { off: 300000, final: 29290000 } }, combo: SCENARIO_COMBO, buy: 'combo' },
  bogo: { title: 'Mua 2 tính 1 · có vận chuyển', node: '1962:171469', group: 'special', price: { ...BASE, installment: INST }, delivery: 'shipping', buy: 'full' },
  software: { title: 'Sản phẩm phần mềm', node: '1962:171535', group: 'special', price: { ...BASE, eta: false }, buy: 'buy' },
};

export const SCENARIO_GROUPS: [ScenarioDef['group'], string][] = [
  ['price', 'Biến thể giá Core Flow'],
  ['normal', 'Kịch bản thường · trả góp'],
  ['campaign', 'Kịch bản có đếm suất (OLGR · OLTK · OL)'],
  ['clearance', 'Hàng xả kho'],
  ['status', 'Trạng thái kinh doanh'],
  ['special', 'Loại SP đặc biệt'],
];
