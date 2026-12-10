/**
 * Dải cam kết PDP (`BuyboxGuarantee` → `PolicyStrip size="sm"`) — QC 2026-11-03 prototype `DMXPDPBuybox.dc.html › pdp-policy`:
 * cụm "Cam kết Điện máy XANH" (nút + popup) đổi sang UI dải chính sách trang chủ / trang ngành, nội dung theo CAM KẾT CỦA TỪNG SP.
 * Port 2026-11-05 (QC DS: "DMX-AI-UI đã đổi sang UI mới"). Cam kết = `product.commitments` THẬT (crawl staging) · tooltip dải chung DỰNG (chờ ONLINE duyệt).
 */
import { HOME_BENEFITS } from './home';

/** 1 mục dải chính sách — `tip` = mô tả tooltip khi rê / focus (bỏ trống = không tooltip, vd dải trang chủ) */
export interface PolicyItem {
  id: string;
  title: string;
  note: string;
  /** Path SVG icon đặc 24×24 (vẽ tay theo prototype — DS chưa có bản Solid) */
  path: string;
  tip?: string;
}

const PATH = Object.fromEntries(HOME_BENEFITS.map((b) => [b.id, b.path])) as Record<string, string>;
// Icon prototype `PI`: truck = Freeship · shield = Bảo hành · swap = 1 đổi 1 · tag = Thu cũ · verified = Chính hãng (cùng path dải trang chủ)
const ICON = { truck: PATH.freeship, shield: PATH.warranty, swap: PATH.exchange, tag: PATH.tradein, verified: PATH.authentic };

/** Tooltip dải quyền lợi chung (prototype `PTIP`, QC 2026-11-03) — DỰNG, chờ ONLINE duyệt */
const POLICY_TIPS: Record<string, string> = {
  freeship: 'Miễn phí giao hàng trong bán kính 20km từ siêu thị gần nhất. Khu vực hỗ trợ có giao hỏa tốc trong ngày.',
  installment: 'Trả góp lãi suất 0% qua thẻ tín dụng hoặc công ty tài chính, trả trước từ 0đ. Áp dụng tuỳ sản phẩm và kỳ hạn.',
  warranty: 'Bảo hành chính hãng tại trung tâm bảo hành của hãng hoặc nhận tại siêu thị Điện máy XANH trên toàn quốc.',
  wallet: 'Mua trước trả sau bằng Ví MWG, hạn mức đến 60 triệu, đăng ký và duyệt online.',
  exchange: 'Sản phẩm lỗi do nhà sản xuất được đổi mới cùng model trong vòng 30 ngày kể từ ngày nhận hàng.',
  tradein: 'Thu máy cũ, định giá tại nhà hoặc siêu thị, trợ giá thêm khi lên đời sản phẩm mới.',
  authentic: 'Cam kết 100% hàng chính hãng, có hoá đơn. Phát hiện hàng giả được hoàn tiền.',
};

/** Dải quyền lợi chung (7 mục trang chủ) + tooltip — PDP dùng khi SP chưa có cam kết (prototype `policiesBase`) */
export const POLICY_BASE: PolicyItem[] = HOME_BENEFITS.map((b) => ({ ...b, tip: POLICY_TIPS[b.id] }));

/** 1 dòng cam kết THẬT → [khoá id, tiêu đề xanh, mô tả ngắn xám, icon] — chép nguyên `polOf` của prototype */
function polOf(raw: string): [string, string, string, keyof typeof ICON] {
  const t = raw
    .replace(/\s*(\.\s*)?\(?Xem (chi tiết|thêm)[^)]*\)?\.?/gi, '')
    .replace(/\s+,/g, ',')
    .trim();
  let m: RegExpMatchArray | null;
  if (/^giao hàng/i.test(t)) return ['ship', 'Giao hàng tận nhà', t.replace(/^giao hàng tận nhà\s*/i, ''), 'truck'];
  if ((m = t.match(/^(\d+) đổi (\d+) trong (\d+ (?:ngày|tháng))(?: đầu tiên)?\s*\(([^)]*)\)/i))) return ['swap', `${m[1]} đổi ${m[2]} trong ${m[3]}`, m[4].toLowerCase(), 'swap'];
  if ((m = t.match(/^hư gì đổi nấy (\d+ tháng)\s*([^(]*)/i))) return ['swap', `Hư gì đổi nấy ${m[1]}`, m[2].trim(), 'swap'];
  if ((m = t.match(/^bảo hành chính hãng\s*(\d+ (?:năm|tháng))?\s*[,]?\s*([^.(]*)/i)))
    return [
      'warranty',
      'Bảo hành chính hãng' + (m[1] ? ` ${m[1]}` : ''),
      m[2].trim().replace(/^trong quá trình sử dụng máy lỗi có kỹ thuật đến tận nhà hỗ trợ$/i, 'kỹ thuật đến tận nhà'),
      'shield',
    ];
  if ((m = t.match(/^(bảo hành [^,(.]*)/i))) return ['warranty', m[1].trim(), '', 'shield'];
  if (/^lắp đặt miễn phí/i.test(t)) return ['install', 'Lắp đặt miễn phí', t.replace(/^lắp đặt miễn phí\s*/i, ''), 'tag'];
  if (/^hướng dẫn sử dụng/i.test(t)) return ['guide', 'Hướng dẫn sử dụng tận nhà', '', 'verified'];
  if ((m = t.match(/^(?:thùng [^:]*|kèm theo máy|bộ bán hàng chuẩn|bộ sản phẩm gồm|trong hộp có)[^:]*:\s*(.*)$/i))) return ['box', 'Trong thùng có', m[1], 'tag'];
  if ((m = t.match(/^sản phẩm mới, chính hãng\s*\(([^)]*)\)/i))) return ['authentic', 'Sản phẩm mới, chính hãng', m[1], 'verified'];
  const [h, ...rest] = t.split(/,\s*|\s*\(/);
  return ['other', h, rest.join(', ').replace(/\)$/, ''), 'verified'];
}

/**
 * Cam kết của SP → mục dải: tiêu đề + mô tả ngắn + icon, tooltip = nguyên văn. Dòng lưu ý (phí vật tư, dùng cho kinh doanh) ghép vào tooltip dòng trước.
 * id `{khoá}-{thứ tự}` (→ `pdp-policy-swap-0` như prototype). SP chưa có cam kết → `POLICY_BASE`.
 */
export function commitmentPolicies(commitments: string[] = []): PolicyItem[] {
  const out: PolicyItem[] = [];
  for (const raw of commitments) {
    if (/^(phí vật tư|nếu dùng cho|lưu ý)/i.test(raw)) {
      const last = out[out.length - 1];
      if (last) last.tip = `${last.tip ?? ''} ${raw}`.trim();
      continue;
    }
    const [k, title, note, ic] = polOf(raw);
    if (k === 'box') continue; // QC 2026-11-05: "Trong thùng / hộp có …" thuộc mục Lưu ý của PDP (`commitmentNotes`), không nằm ở dải / popup cam kết
    out.push({ id: `${k}-${out.length}`, title, note, tip: raw, path: ICON[ic] });
  }
  return out.length ? out : POLICY_BASE;
}

/**
 * Dòng cam kết dạng LƯU Ý (mục "Lưu ý" PDP — prototype `DMXPDP.dc.html › pdp-used-notes`, QC 2026-11-05): thùng / hộp có gì, không bảo hành, chỉ giao…
 * Nguyên văn THẬT, bỏ đuôi link "Xem chi tiết". Các dòng này KHÔNG vào dải cam kết (`commitmentPolicies` bỏ mục `box`).
 */
export function commitmentNotes(commitments: string[] = []): string[] {
  const NOTE = /^(thùng|trong hộp|kèm theo máy|bộ bán hàng|bộ sản phẩm|không bảo hành|lưu ý|chỉ |không áp dụng|sản phẩm (dùng|không))/i;
  return commitments.map((t) => t.replace(/\s*\(?Xem (chi tiết|thêm)[^)]*\)?\.?/gi, '').trim()).filter((t) => NOTE.test(t));
}
