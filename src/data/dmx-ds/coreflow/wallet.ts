/**
 * Phiếu mua hàng của khách trên PDP — dữ liệu + luật cho `VoucherTicket` / `PDPVoucherSheet`.
 * Port từ `dmx/promo-data.js` + khối `pdp-wallet-*` của `DMXPDPBuybox.dc.html` (QC 2026-11-06).
 * Toàn bộ danh sách phiếu là DỰNG (chưa có API ví phiếu) — chỉ đủ để dựng 4 trạng thái của vé.
 */

/** Nhóm phiếu — mỗi đơn chỉ dùng 1 phiếu trong cùng nhóm, không cộng gộp */
export type WalletGroup = 'order' | 'cate' | 'service' | 'ship';

export interface WalletVoucher {
  id: string;
  code: string;
  title: string;
  /** Dòng mô tả ngắn trên mặt vé — kèm "hạn dd/mm/yyyy" để suy ra hạn sử dụng */
  desc: string;
  amount: number;
  group: WalletGroup;
  /** Đã nhận về ví chưa — `false` = vé hiện nút "Nhận" */
  claimed: boolean;
  /** Đủ điều kiện dùng cho đơn này chưa */
  eligible: boolean;
  /** Lý do chưa đủ điều kiện — thay chỗ mô tả trên mặt vé, chữ cam */
  reason?: string;
  /** Câu giải thích thêm, nằm cuối panel chi tiết */
  detail: string;
  /** Giảm theo % (hiện ở dòng "Ưu đãi") */
  pct?: number;
  cap?: number;
  cates?: string[];
  minOrder?: number;
  needService?: boolean;
  needShip?: boolean;
  newOnly?: boolean;
}

const CATE_NAME: Record<string, string> = { tivi: 'Tivi', 'may-lanh': 'Máy lạnh', 'tu-lanh': 'Tủ lạnh', 'may-giat': 'Máy giặt', 'may-loc-nuoc': 'Máy lọc nước' };
const GROUP_NAME: Record<WalletGroup, string> = {
  order: 'phiếu giảm trên tổng đơn',
  cate: 'phiếu ngành hàng',
  service: 'phiếu tiền công lắp đặt',
  ship: 'phiếu phí giao hàng',
};

const money = (n: number) => n.toLocaleString('vi-VN') + 'đ';

/** 1 dòng trong mục "Điều kiện sử dụng" — `sub` = gạch đầu dòng lùi vào */
export interface WalletTermLine {
  text: string;
  sub: boolean;
}

export interface WalletDetail {
  expiry: string;
  benefit: string;
  applyTo: string;
  terms: WalletTermLine[];
}

/**
 * Nội dung điều kiện phiếu (Hạn sử dụng · Ưu đãi · Áp dụng cho sản phẩm · Điều kiện sử dụng) — sinh từ chính dữ liệu phiếu
 * theo mẫu PMH trên TGDĐ / ĐMX, nên không phải viết tay cho từng mã. Trả danh sách điều kiện dạng PHẲNG để render 1 vòng lặp.
 */
export function voucherDetail(v: WalletVoucher): WalletDetail {
  const cates = v.cates ?? [];
  const expiry = /hạn\s+([\d/]+)/i.exec(v.desc)?.[1] ?? 'Không ghi hạn';
  const benefit = v.pct
    ? `Giảm ${Math.round(v.pct * 100)}% tiền hàng, tối đa ${money(v.cap ?? 0)}`
    : v.needShip
      ? `Giảm ${money(v.amount)} phí giao hàng`
      : v.needService
        ? `Giảm ${money(v.amount)} tiền công lắp đặt`
        : `Giảm ${money(v.amount)}`;
  const applyTo = cates.length
    ? `Sản phẩm ngành ${cates.map((c) => (CATE_NAME[c] ?? c).toLowerCase()).join(', ')} tại Điện Máy Xanh`
    : v.needService
      ? 'Gói lắp đặt trả phí có trong đơn'
      : v.needShip
        ? 'Phí giao hàng của đơn'
        : v.minOrder
          ? `Đơn hàng từ ${money(v.minOrder)} tại Điện Máy Xanh`
          : 'Mọi sản phẩm đang kinh doanh tại Điện Máy Xanh';
  const sub = cates.length
    ? cates.map((c) => `${CATE_NAME[c] ?? c} mọi thương hiệu, mọi mức giá`)
    : v.needService
      ? ['Gói lắp đặt trả phí đặt kèm trong đơn']
      : v.needShip
        ? ['Phần phí giao hàng khách phải trả của đơn']
        : ['Sản phẩm đang kinh doanh, không thuộc nhóm hàng loại trừ'];
  const rules = [
    'Sản phẩm áp dụng:',
    ...(v.minOrder ? [`Tiền hàng trong đơn phải đạt ${money(v.minOrder)} sau khuyến mãi.`] : []),
    ...(v.newOnly ? ['Chỉ dành cho khách mua lần đầu tại Điện Máy Xanh.'] : []),
    'Áp dụng tại website và ứng dụng Điện Máy Xanh.',
    'Chỉ áp dụng cho tài khoản đã nhận được ưu đãi này.',
    'Phiếu không quy đổi thành tiền mặt và không hoàn lại phần chưa dùng hết.',
    `Mỗi đơn dùng 1 ${GROUP_NAME[v.group]}; không cộng gộp phiếu cùng nhóm.`,
  ];
  const terms: WalletTermLine[] = [];
  rules.forEach((t, i) => {
    terms.push({ text: `${i + 1}. ${t}`, sub: false });
    if (i === 0) sub.forEach((s) => terms.push({ text: `- ${s}`, sub: true }));
  });
  return { expiry, benefit, applyTo, terms };
}

/**
 * Luật loại trừ: đã áp 1 phiếu thì phiếu CÙNG NHÓM còn lại khoá lại (QC 2026-11-06).
 * Trả phiếu đang chặn `id`, hoặc `null` khi không bị chặn.
 */
export const blockingVoucher = (list: WalletVoucher[], applied: string[], id: string) => {
  const me = list.find((v) => v.id === id);
  if (!me || applied.includes(id)) return null;
  return list.find((v) => v.group === me.group && v.id !== id && applied.includes(v.id)) ?? null;
};

/**
 * Phiếu tự áp = mỗi nhóm lấy mã giảm nhiều nhất trong số phiếu đã nhận + đủ điều kiện.
 * `off` = phiếu khách tự bỏ — nhóm đó lấy tiếp mã cao nhất còn lại (như prototype).
 */
export const autoApplied = (list: WalletVoucher[], off: string[] = []) => {
  const best: Record<string, WalletVoucher> = {};
  list
    .filter((v) => v.claimed && v.eligible && !off.includes(v.id))
    .forEach((v) => {
      if (!best[v.group] || v.amount > best[v.group].amount) best[v.group] = v;
    });
  return Object.values(best).map((v) => v.id);
};

/** Ví phiếu DỰNG của PDP tivi 12.300.000đ — đủ 4 ô của ma trận Đã/Chưa nhận × Đủ/Chưa đủ điều kiện */
export const PDP_WALLET: WalletVoucher[] = [
  { id: 'giam500k', code: 'GIAM500K', group: 'order', amount: 500000, minOrder: 5000000, claimed: true, eligible: true, title: 'Voucher giảm 500.000đ', desc: 'Đơn từ 5 triệu · hạn 31/12/2026', detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 5 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'giam1tr', code: 'GIAM1TR', group: 'order', amount: 1000000, minOrder: 10000000, claimed: true, eligible: true, title: 'Voucher giảm 1.000.000đ', desc: 'Đơn từ 10 triệu · hạn 31/12/2026', detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 10 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'giam3tr', code: 'GIAM3TR', group: 'order', amount: 3000000, minOrder: 15000000, claimed: true, eligible: false, reason: 'Tiền hàng trong đơn chưa đạt 15.000.000đ.', title: 'Voucher giảm 3.000.000đ', desc: 'Đơn từ 15 triệu · hạn 31/12/2026', detail: 'Trừ thẳng vào tổng đơn khi tiền hàng đạt 15 triệu. Mỗi đơn dùng 1 phiếu nhóm này.' },
  { id: 'vip3', code: 'VIP3', group: 'order', amount: 369000, pct: 0.03, cap: 900000, claimed: true, eligible: true, title: 'Phiếu thành viên VIP giảm 3%', desc: 'Tối đa 900.000đ · hạn 31/12/2026', detail: 'Ưu đãi hạng thành viên Quà Tặng VIP, tính trên tiền hàng sau khuyến mãi.' },
  { id: 'tivi400', code: 'TIVI400', group: 'cate', amount: 400000, cates: ['tivi'], claimed: true, eligible: true, title: 'Phiếu ngành tivi 400.000đ', desc: 'Tivi mọi thương hiệu · hạn 05/10/2026', detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'dienlanh300', code: 'DIENLANH300', group: 'cate', amount: 300000, cates: ['may-lanh', 'tu-lanh', 'may-giat'], claimed: true, eligible: false, reason: 'Không có sản phẩm thuộc ngành hàng của phiếu trong đơn này.', title: 'Phiếu ngành điện lạnh 300.000đ', desc: 'Máy lạnh, tủ lạnh, máy giặt · hạn 10/10/2026', detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'lapdat150', code: 'LAPDAT150', group: 'service', amount: 150000, needService: true, claimed: true, eligible: false, reason: 'Đơn chưa có gói lắp đặt trả phí để trừ.', title: 'Phiếu giảm 150.000đ tiền công lắp', desc: 'Đơn có gói lắp đặt trả phí · hạn 30/09/2026', detail: 'Trừ vào tiền công lắp đặt, không trừ vào giá máy.' },
  { id: 'claim-cate500', code: 'NGANH500', group: 'cate', amount: 500000, minOrder: 20000000, claimed: false, eligible: false, reason: 'Tiền hàng chưa đạt 20.000.000đ.', title: 'Phiếu ngành tivi 500.000đ', desc: 'Đơn từ 20 triệu · hạn 30/11/2026', detail: 'Phiếu ngành hàng, cộng được với phiếu trên đơn.' },
  { id: 'claim-online200', code: 'ONLINE200', group: 'order', amount: 200000, minOrder: 3000000, claimed: false, eligible: true, title: 'Phiếu đặt online 200.000đ', desc: 'Đơn online từ 3 triệu · hạn 30/11/2026', detail: 'Chỉ áp cho đơn đặt trên website / app.' },
];
