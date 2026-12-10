/**
 * Trợ lý ĐMX — bộ trả lời RÚT GỌN từ prototype dmx/ai-mode-engine.js (`plan`): nhận ngành + ngân sách trong câu hỏi → nêu tiêu chí
 * đã hiểu + 3 SP hợp nhất. [Mock] — chưa nối Orchestrator thật. Chữ của AI KHÔNG chứa số tiền (BR-GEN-06); giá nằm trong thẻ SP.
 */
import { CORE_PRODUCTS, CORE_CATES, type CoreProduct } from './index';
import { roomMatch } from './evaluate';

export const CATE_WORDS: [string, RegExp][] = [
  ['tivi', /\b(tivi|tv|smart tv|man hinh tivi)\b/],
  ['may-lanh', /(may lanh|dieu hoa|may dieu hoa)/],
  ['tu-lanh', /(tu lanh)/],
  ['may-giat', /(may giat)/],
  ['may-loc-nuoc', /(loc nuoc)/],
];
export const CATE_CHIPS = ['Tìm tivi', 'Tìm máy lạnh', 'Tìm tủ lạnh', 'Tìm máy giặt', 'Tìm máy lọc nước'];
/** Chip chào mừng — ngoài trang SP (Core Flow › welcomeChips) */
export const WELCOME_CHIPS = ['Tivi 55 inch xem bóng đá', 'Máy lạnh cho phòng 15m²', 'Tủ lạnh cho nhà 4 người', 'Máy giặt dưới 10 triệu', 'Gặp tư vấn viên'];
/** Câu gợi ý trên bong bóng nhắc (ai-mode-engine.js › nudgeText) */
export const NUDGE_TEXT = {
  default: 'Cần tư vấn sản phẩm này? Hỏi Trợ lý ĐMX nhé',
  specs: 'Thông số nhiều quá? Em tóm lại 3 điểm đáng quan tâm của mẫu này',
  views: 'Đang cân nhắc vài mẫu cùng loại? Em so nhanh giúp mình nhé',
};

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'd').toLowerCase();

function parseBudget(n: string) {
  let m = n.match(/(\d+)\s*-\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { min: +m[1] * 1e6, max: +m[2] * 1e6, label: `${m[1]} - ${m[2]} triệu` };
  m = n.match(/(duoi|toi da|khong qua)\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { min: 0, max: +m[2] * 1e6, label: `Dưới ${m[2]} triệu` };
  m = n.match(/(tren|tu)\s*(\d+)\s*(trieu|tr)\b/);
  if (m) return { min: +m[2] * 1e6, max: Infinity, label: `Trên ${m[2]} triệu` };
  return null;
}

export interface AssistantReply {
  text: string;
  /** "Em hiểu mình cần: …" */
  labels: string[];
  products: CoreProduct[];
  chips: string[];
  /** Ngành đã hiểu — truyền lại ở câu sau để "Dưới 10 triệu" vẫn hiểu là ngành cũ */
  cate?: string;
}

export function reply(raw: string, lastCate?: string): AssistantReply {
  const n = norm(raw);
  if (/tu van vien|gap nguoi/.test(n))
    return { text: 'Em đã báo tư vấn viên, mình chờ khoảng 2 phút nhé. Trong lúc chờ, mình có thể kể thêm nhu cầu để tư vấn viên nắm trước.', labels: [], products: [], chips: [] };
  const cate = CATE_WORDS.find(([, re]) => re.test(n))?.[0] ?? lastCate;
  if (!cate) return { text: 'Mình đang tìm sản phẩm nào ạ? Chọn nhanh một ngành bên dưới, hoặc kể em nghe nhu cầu của nhà mình.', labels: [], products: [], chips: CATE_CHIPS };
  const budget = parseBudget(n);
  const label = CORE_CATES.find((c) => c.slug === cate)?.label ?? cate;
  // Máy lạnh + diện tích → TRA cùng bảng m² → HP của Khớp phòng (không tự suy công suất)
  const area = cate === 'may-lanh' ? Number((n.match(/(\d+(?:[.,]\d+)?)\s*m(?:2|²)/) ?? [])[1]?.replace(',', '.')) : NaN;
  const fit = area > 0 ? roomMatch({ area, ceil: 2.8, sun: 'unknown' }) : null;
  const hp = fit?.status === 'ok' ? fit.band : null;
  const pool = CORE_PRODUCTS.filter((p) => p.cate === cate && (!budget || (p.price >= budget.min && p.price <= budget.max)) && (!hp || p.specs.hp === hp.value));
  const products = (pool.length ? pool : CORE_PRODUCTS.filter((p) => p.cate === cate)).sort((a, b) => b.rating - a.rating || b.sold - a.sold).slice(0, 3);
  return {
    text: `Em chọn ${products.length} mẫu ${label.toLowerCase()}${hp ? ` công suất ${hp.display} — tra bảng diện tích, hợp ${hp.rangeLabel}` : ''} được khách mua nhiều và đánh giá cao${budget ? ', đúng tầm ngân sách mình đưa' : ''}. Mình bấm vào thẻ để xem chi tiết, hoặc nói thêm diện tích phòng / số người để em lọc kỹ hơn.`,
    labels: [label, ...(hp ? [`Phòng ${area}m² · ${hp.display}`] : []), ...(budget ? [budget.label] : [])],
    products,
    chips: budget ? ['Gặp tư vấn viên'] : ['Dưới 10 triệu', '10 - 20 triệu', 'Trên 20 triệu'],
    cate,
  };
}
