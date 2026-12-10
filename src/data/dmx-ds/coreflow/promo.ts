/**
 * Rule khung Khuyến mãi buybox PDP — chép logic `promoUnits` + dòng hiển thị + `condItems` của `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI commit `0d8cd02`,
 * BRD khung khuyến mãi 10/11 — PO Phúc duyệt 2026-11-10). Nội dung chương trình là DỰNG như prototype (giống nhau mọi SP).
 * Thay rule 7 mức QC 2026-11-02 (spec v1.0-demo 02/11): thứ tự khung = Chọn 1 (giảm tiền / chọn quà, luôn dòng 1) → Quà đi kèm → PMH (gom) → May rủi (gom) → Khác.
 * Ra khỏi khung: tiền có điều kiện (thu cũ · mua kèm · mua nhiều) → khối `BuyboxCondPromo` · dịch vụ tặng kèm (lắp đặt, vật tư, vệ sinh máy…) → chờ gộp vào
 * Gói an tâm (TODO BRD C2, chưa thiết kế) · ưu đãi thanh toán → `BuyboxPaymentPromos`.
 */
import { fmtPrice } from './index';

/** Loại chương trình — quyết định khung / khối hiển thị + mức ưu tiên + cách gom */
export type PromoType = 'THU_CU' | 'MUA_KEM' | 'MUA_NHIEU' | 'DICH_VU' | 'QUA' | 'PMH' | 'TRUNG_THUONG' | 'PAY' | 'KHAC';

export interface PromoProgram {
  type: PromoType;
  label: string;
  /** Nhãn ngắn (dịch vụ) — giữ cho data cũ, khung không còn dùng */
  short?: string;
  /** Giá trị danh nghĩa — xếp trong cùng mức ưu tiên (lớn trước) · khối Ưu đãi có điều kiện xếp giảm dần */
  face?: number;
  note?: string;
  /** PMH liên quan sản phẩm — popup tách "Liên quan sản phẩm" trước, "Ngành khác" sau (rule 4.4) */
  rel?: boolean;
}

/** 1 dòng dải phiếu trong khung. `group` = dòng gom / "Xem thêm" → nút mở popup tất cả khuyến mãi */
export interface PromoRow {
  n: number;
  label: string;
  group: boolean;
  /** @deprecated QC 2026-11-12 (#5): bỏ dòng "Xem thêm M khuyến mãi" — `promoRows` không còn sinh dòng này */
  more?: boolean;
}

/** Tiền có điều kiện → khối `BuyboxCondPromo` dưới khung (QC 2026-11-10, BRD C1) — chỉ hiển thị, không tự trừ vào giá.
 * QC 2026-11-12: khối chỉ còn THU CŨ — mua kèm ẩn (trùng khối Mua kèm tiết kiệm, #6) · mua nhiều thành dòng chữ cuối khung Khuyến mãi (#7) */
export const COND_TYPES: PromoType[] = ['THU_CU'];
/** Ngoài khung + popup: thu cũ · mua kèm (ẩn) · dịch vụ tặng kèm (QC 2026-11-10, BRD A2 · C2) · ưu đãi thanh toán online → khối Ưu đãi thanh toán (QC 2026-11-12 #14) */
const OUT_OF_FRAME: PromoType[] = ['THU_CU', 'MUA_KEM', 'DICH_VU', 'PAY'];

// QC 2026-11-10: P1 = nhóm chọn 1 (luôn dòng 1, không nằm trong bảng) · P4 Quà đi kèm · P5 PMH (gom) · P6 May rủi (gom) · P7 mua nhiều / khác (QC 2026-11-12 #7: mua nhiều = dòng chữ cuối khung)
const PRIORITY: Partial<Record<PromoType, number>> = { QUA: 4, PMH: 5, TRUNG_THUONG: 6, MUA_NHIEU: 7, KHAC: 7 };
/** Tên nhóm trong tóm tắt dòng "Xem thêm M khuyến mãi (…)" — DỰNG theo ví dụ rule-notes "(1 quà · 12 phiếu mua hàng)" */
const SUM: Record<PromoType, string> = {
  THU_CU: 'thu cũ',
  MUA_KEM: 'mua kèm',
  MUA_NHIEU: 'mua nhiều',
  DICH_VU: 'dịch vụ',
  QUA: 'quà',
  PMH: 'phiếu mua hàng',
  TRUNG_THUONG: 'cơ hội trúng thưởng',
  PAY: 'ưu đãi thanh toán',
  KHAC: 'khuyến mãi',
};

/** Khung hiện tối đa 3 dòng (tính cả dải chọn 1) — quá thì CẮT, dòng 3 là KM thứ 3 (QC 2026-11-12 #5: bỏ dòng "Xem thêm", phần còn lại xem qua link "Xem chi tiết") */
export const PROMO_MAX_ROWS = 3;

/** Chương trình nằm trong khung + popup KM (bỏ tiền có điều kiện, dịch vụ tặng kèm) */
export const inFrame = (programs: PromoProgram[]) => programs.filter((x) => !OUT_OF_FRAME.includes(x.type));

/** Khối "Ưu đãi có điều kiện": chỉ thu cũ (QC 2026-11-12) — giá trị giảm dần, bằng nhau giữ thứ tự khai báo (BRD 9.4) */
export const condPromos = (programs: PromoProgram[]) =>
  programs
    .map((x, i) => ({ x, i }))
    .filter(({ x }) => COND_TYPES.includes(x.type))
    .sort((a, b) => (b.x.face || 0) - (a.x.face || 0) || a.i - b.i)
    .map(({ x }) => x);

/** Gom chương trình trong khung thành đơn vị hiển thị rồi xếp P4–P7 (cùng mức: giá trị lớn trước, bằng nhau giữ thứ tự khai báo) */
function promoUnits(programs: PromoProgram[]) {
  const units: { pr: number; face: number; group: boolean; progs: number; sum: string; label: string }[] = [];
  const list = inFrame(programs);
  const pmh = list.filter((x) => x.type === 'PMH');
  const lucky = list.filter((x) => x.type === 'TRUNG_THUONG');
  if (pmh.length) {
    const max = Math.max(...pmh.map((x) => x.face || 0));
    // QC 2026-11-02 (đợt 4), giữ QC 2026-11-10: chỉ ghi số phiếu + mức cao nhất — KHÔNG cộng tổng
    units.push({ pr: 5, face: max, group: true, progs: pmh.length, sum: `${pmh.length} ${SUM.PMH}`, label: pmh.length > 1 ? `Tặng ${pmh.length} phiếu mua hàng · Cao nhất ${fmtPrice(max)}` : pmh[0].label });
  }
  // QC 2026-11-10 (BRD BR-KM-33, PO C5): mọi KM may rủi gộp 1 dòng — 1 KM ghi nguyên văn, nhiều KM "{n} cơ hội trúng thưởng" (bấm mở popup)
  if (lucky.length)
    units.push({
      pr: 6,
      face: 0,
      group: lucky.length > 1,
      progs: lucky.length,
      sum: `${lucky.length} ${SUM.TRUNG_THUONG}`,
      label: lucky.length > 1 ? `${lucky.length} cơ hội trúng thưởng` : lucky[0].label,
    });
  list
    .filter((x) => x.type !== 'PMH' && x.type !== 'TRUNG_THUONG')
    .forEach((x) => units.push({ pr: PRIORITY[x.type] ?? 7, face: x.face || 0, group: false, progs: 1, sum: `1 ${SUM[x.type]}`, label: x.label }));
  return units.map((u, i) => ({ ...u, i })).sort((a, b) => a.pr - b.pr || b.face - a.face || a.i - b.i);
}

/**
 * Dòng dưới dải chọn 1: hiện tối đa (3 − dải chọn 1) đơn vị đầu theo thứ tự ưu tiên, phần thừa CẮT — QC 2026-11-12 (#5): dòng 3 = KM thứ 3,
 * bỏ dòng "Xem thêm M khuyến mãi (tóm tắt)" (khách xem đủ qua link "Xem chi tiết" luôn hiện ở đầu khung — QC 2026-11-16 #8). `hasPick` = có nhóm chọn 1 (chiếm dòng 1).
 */
export function promoRows(programs: PromoProgram[], hasPick: boolean): PromoRow[] {
  const pickN = hasPick ? 1 : 0;
  const room = PROMO_MAX_ROWS - pickN;
  return promoUnits(programs)
    .slice(0, room)
    .map((u, i) => ({ n: i + 1 + pickN, label: u.label, group: u.group }));
}

/** ICT — ngành có ưu đãi Học sinh - Sinh viên trong khối Ưu đãi có điều kiện (prototype `eduOn`, QC 2026-11-12: KHÔNG cho CE / gia dụng) */
export const EDU_CATES = ['dien-thoai', 'may-tinh-bang', 'laptop', 'dong-ho-thong-minh', 'smartwatch', 'phu-kien', 'tai-nghe', 'camera', 'thiet-bi-van-phong', 'may-in', 'man-hinh'];
/** DỰNG (QC 2026-11-12, PO "bịa description") — ưu đãi HSSV, chờ chương trình thật. QC 2026-11-16 (#6): chỉ HSSV, bỏ giáo viên / giảng viên */
/** QC 2026-12-01 (đợt 22): + `amount` — thẻ HSSV hiện "Giảm thêm 500.000đ cho Học sinh - Sinh viên" */
export const EDU_PROMO = { label: 'Ưu đãi cho Học sinh - Sinh viên', amount: 500000, note: 'Giảm thêm 5% tối đa 500.000đ khi xuất trình thẻ học sinh, sinh viên', href: 'https://www.dienmayxanh.com/khuyen-mai' };
/** Link trang chương trình của dòng ưu đãi có điều kiện (QC 2026-11-16 #5) — DỰNG, chờ ONLINE cấp link từng chương trình */
export const condHref = (x: PromoProgram) => (x.type === 'THU_CU' ? 'https://www.dienmayxanh.com/thu-cu-doi-moi' : 'https://www.dienmayxanh.com/khuyen-mai');
/** "Thu cũ đổi mới: Giảm đến 2.000.000đ (Không kèm …)" → tiêu đề "Thu cũ đổi mới - Giảm đến 2 triệu" + mô tả = ghi chú hoặc phần trong ngoặc (QC 2026-11-12) */
export function condText(x: PromoProgram) {
  const m = x.label.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
  const head = (m ? m[1] : x.label).replace(/:\s*/, ' - ').replace(/(\d{1,3})\.000\.000đ/g, '$1 triệu');
  const paren = m ? m[2].charAt(0).toUpperCase() + m[2].slice(1) : '';
  return { head, note: x.note || paren };
}

// ── DỰNG (prototype QC 2026-11-02 / 11-10): 1 dịch vụ + 1 thu cũ + 12 phiếu mua hàng, khớp 2 quà cố định mang sang giỏ
/** PMH tivi: 2 phiếu liên quan SP (loa thanh, giá treo) đứng đầu, rồi ngành khác theo mệnh giá */
const PMH_TIVI: [string, number][] = [
  ['loa thanh', 500000],
  ['giá treo tivi', 200000],
  ['máy lọc không khí', 1000000],
  ['máy lọc nước', 500000],
  ['camera', 300000],
  ['quạt', 200000],
  ['xe đạp', 100000],
  ['gia dụng', 50000],
  ['đèn bàn', 50000],
  ['nồi chiên không dầu', 50000],
  ['bàn ủi', 30000],
  ['pin tiểu', 20000],
];
const pmh = (list: [string, number][]): PromoProgram[] =>
  list.map(([t, v], i) => ({ type: 'PMH', label: `Phiếu mua ${t} ${fmtPrice(v)}`, face: v, note: `dùng trong 60 ngày · đơn từ ${fmtPrice(v * 2)}`, rel: i < 2 }));

const SVC_CLEAN: PromoProgram = { type: 'DICH_VU', label: 'Tặng gói vệ sinh máy 1 lần trong 12 tháng', short: 'Tặng vệ sinh máy 1 lần trong 12 tháng', note: 'đăng ký qua tổng đài 1900 232 461' };
/** DỰNG (QC 2026-11-10, BRD KM C1): 1 dòng thu cũ để khối "Ưu đãi có điều kiện" có nội dung — prototype lấy từ PROMO_POOL */
const TRADE_IN: PromoProgram = { type: 'THU_CU', label: 'Thu cũ đổi mới trợ giá đến 1.000.000đ', face: 1000000, note: 'định giá máy cũ khi thợ tới giao' };

/** Chương trình mặc định trên buybox (dưới nhóm chọn 1) — prototype `PROMO_PROGS`. Dịch vụ vệ sinh máy GIỮ trong data (giỏ vẫn mang quà) nhưng không lên khung / popup */
export const CORE_PROMO_PROGS: PromoProgram[] = [SVC_CLEAN, TRADE_IN, ...pmh(PMH_TIVI)];

/** Bộ dữ liệu DỰNG cho từng case rule ở trang docs (biến thể BuyboxPromoList / BuyboxCondPromo) — QC 2026-11-10 */
export const PROMO_DEMO = {
  /** Chọn 1 + 12 PMH = 2 dòng (dịch vụ + thu cũ ra khỏi khung) — case mặc định prototype */
  base: CORE_PROMO_PROGS,
  /** Thêm 1 quà + 1 may rủi → 3 đơn vị cho 2 chỗ: dòng 2 Quà đi kèm, dòng 3 PMH gom — may rủi bị cắt, xem qua "Xem chi tiết" (QC 2026-11-12 #5) */
  overflow: [
    ...CORE_PROMO_PROGS,
    { type: 'QUA', label: 'Tặng nồi chiên không dầu Kangaroo 4L', face: 890000, note: 'giao cùng máy' },
    { type: 'TRUNG_THUONG', label: 'Cơ hội trúng xe máy Honda Vision', note: 'quay số cuối tháng' },
  ] as PromoProgram[],
  /** Không có nhóm chọn 1: 3 chỗ cho quà · PMH · may rủi (2 KM may rủi gộp "2 cơ hội trúng thưởng"); dịch vụ + thu cũ không lên khung */
  noPick: [
    { type: 'DICH_VU', label: 'Tặng gói lắp đặt tận nhà', short: 'Lắp đặt miễn phí' },
    { type: 'TRUNG_THUONG', label: 'Cơ hội trúng xe máy Honda Vision', note: 'quay số cuối tháng' },
    { type: 'PMH', label: 'Phiếu mua loa thanh 500.000đ', face: 500000, rel: true, note: 'dùng trong 60 ngày' },
    { type: 'TRUNG_THUONG', label: 'Bốc thăm trúng tivi 55 inch', note: 'bốc thăm tại siêu thị' },
    { type: 'QUA', label: 'Tặng bộ nồi inox 3 món', face: 450000, note: 'giao cùng máy' },
    { type: 'THU_CU', label: 'Thu cũ đổi mới trợ giá đến 1.000.000đ', face: 1000000, note: 'định giá máy cũ khi thợ tới giao' },
  ] as PromoProgram[],
  /** Xếp ưu tiên: khai báo lộn xộn → Quà (lớn trước) → PMH → May rủi → Mua nhiều / Khác, phần thừa cắt; thu cũ sang khối riêng, mua kèm ẩn */
  priority: [
    { type: 'KHAC', label: 'Tặng 1 tháng FPT Play' },
    { type: 'TRUNG_THUONG', label: 'Quay số trúng xe máy Honda Vision' },
    { type: 'MUA_KEM', label: 'Mua kèm loa thanh giảm 300.000đ', face: 300000, note: 'áp khi mua cùng đơn' },
    { type: 'QUA', label: 'Tặng bộ nồi inox 3 món', face: 450000 },
    { type: 'QUA', label: 'Tặng nồi chiên không dầu Kangaroo 4L', face: 890000 },
    { type: 'THU_CU', label: 'Thu cũ đổi mới trợ giá đến 1.000.000đ', face: 1000000, note: 'định giá máy cũ khi thợ tới giao' },
    { type: 'MUA_NHIEU', label: 'Mua 2 giảm thêm 5%', face: 500000, note: 'áp cho sản phẩm thứ 2 cùng loại' },
  ] as PromoProgram[],
};
