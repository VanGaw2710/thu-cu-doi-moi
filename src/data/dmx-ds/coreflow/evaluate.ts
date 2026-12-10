/**
 * Công thức Bước 3 "Đánh giá lựa chọn" — chép từ prototype dmx/eval-data.js · nlq-data.js · catalog-data.js (QUIZ, quizResult).
 * Nguyên tắc gốc (BR-E-001, BR-E-005): mọi con số khách sẽ tin đều TRA BẢNG, không để mô hình tự suy. Bảng mang nhãn [Mock] — chờ Ngành hàng / Vận hành ký.
 */
import { CORE_PRODUCTS, fmtPrice, type CoreProduct } from './index';


// ── Quiz tivi (DMXQuiz) ─────────────────────────────────────────────────────
export const QUIZ = [
  { q: 'Bạn mua tivi cho phòng nào?', opts: ['Phòng khách', 'Phòng ngủ', 'Phòng trọ'] },
  { q: 'Khoảng cách ngồi xem?', opts: ['Dưới 2m', '2 - 3m', 'Trên 3m'] },
  { q: 'Xem gì nhiều nhất?', opts: ['Phim', 'Bóng đá', 'Game'] },
  { q: 'Phòng có nhiều nắng không?', opts: ['Nhiều nắng', 'Vừa', 'Rèm kín'] },
  { q: 'Ngân sách?', opts: ['Dưới 10 triệu', '10 - 20 triệu', 'Trên 20 triệu'] },
];

/** 3 tivi hợp nhất với 5 câu trả lời — lọc ngân sách rồi chấm điểm tấm nền / tần số quét / cỡ / đánh giá */
export function quizResult(answers: string[]): CoreProduct[] {
  const [, dist, content, light, budget] = answers;
  const tivi = CORE_PRODUCTS.filter((p) => p.cate === 'tivi');
  let list = tivi.filter((p) => (budget === 'Dưới 10 triệu' ? p.price < 10e6 : budget === '10 - 20 triệu' ? p.price >= 10e6 && p.price <= 20e6 : p.price > 20e6));
  if (list.length < 3) list = tivi;
  const PANEL_SUN: Record<string, number> = { 'Mini-LED': 3, QLED: 2.5, QNED: 2.5, ULED: 2, LED: 1, OLED: 0.5 };
  const inch = (p: CoreProduct) => parseInt(p.specs.size ?? '') || 0;
  const score = (p: CoreProduct) =>
    (content === 'Bóng đá' || content === 'Game' ? (parseInt(p.specs.refresh ?? '') >= 120 ? 3 : 0) : p.specs.panel === 'OLED' ? 3 : 0) +
    // Phòng nhiều nắng → ưu tiên tấm nền sáng; site không công bố độ sáng nit nên chấm theo loại tấm nền
    (light === 'Nhiều nắng' ? (PANEL_SUN[p.specs.panel ?? ''] ?? 1) : 0) +
    (dist === 'Dưới 2m' ? (inch(p) <= 55 ? 2 : 0) : dist === 'Trên 3m' ? (inch(p) >= 65 ? 2 : 0) : 1) +
    p.rating;
  return [...list].sort((a, b) => score(b) - score(a)).slice(0, 3);
}

// ── F09 · Khớp phòng (máy lạnh) ─────────────────────────────────────────────
export interface HpBand {
  lo: number;
  hi: number;
  value: string;
  display: string;
  rangeLabel: string;
}
export const HP_TABLE = {
  min: 9,
  max: 40,
  limitLabel: 'phòng 9 – 40m²',
  bands: [
    { lo: 9, hi: 15, value: '1 HP', display: '1 HP', rangeLabel: 'phòng 9–15m²' },
    { lo: 15, hi: 20, value: '1.5 HP', display: '1,5 HP', rangeLabel: 'phòng 15–20m²' },
    { lo: 20, hi: 30, value: '2 HP', display: '2 HP', rangeLabel: 'phòng 20–30m²' },
    { lo: 30, hi: 40, value: '2.5 HP', display: '2,5 HP', rangeLabel: 'phòng 30–40m²' },
  ] as HpBand[],
};
// Giá trị v thuộc band khi (v > lo hoặc band đầu và v >= lo) và v <= hi
const bandOf = (v: number) => HP_TABLE.bands.find((b, i) => (v > b.lo || (i === 0 && v >= b.lo)) && v <= b.hi) ?? null;

export const CEILING = { def: 2.8, options: [2.6, 2.8, 3.2] };
// Hệ số hướng nắng [Mock] — cùng chủ với bảng m² → HP (E-01)
export const SUN_DIRS = [
  { id: 'unknown', label: 'Chưa rõ', short: 'chưa rõ', f: 1 },
  { id: 'bac', label: 'Bắc', short: 'Bắc', f: 1 },
  { id: 'nam', label: 'Nam', short: 'Nam', f: 1 },
  { id: 'dong', label: 'Đông (nắng sáng)', short: 'Đông', f: 1.05 },
  { id: 'tay', label: 'Tây (nắng chiều)', short: 'Tây', f: 1.15 },
];

export interface RoomInput {
  area: number | null;
  ceil: number;
  sun: string;
}
export type RoomMatchResult =
  | { status: 'empty' }
  | { status: 'out'; eff: number }
  | { status: 'ok'; eff: number; band: HpBand; sun: (typeof SUN_DIRS)[number]; ceil: number; area: number };

/** Cùng input → cùng output, không phụ thuộc mô hình (AC-F09.06). Ngoài dải bảng thì không ngoại suy (AC-F09.05) */
export function roomMatch(input: RoomInput): RoomMatchResult {
  const area = Number(input.area);
  if (!(area > 0)) return { status: 'empty' };
  const sun = SUN_DIRS.find((x) => x.id === input.sun) ?? SUN_DIRS[0];
  const ceil = Number(input.ceil) || CEILING.def;
  const eff = Math.round(area * Math.max(1, ceil / CEILING.def) * sun.f * 10) / 10;
  const band = eff < HP_TABLE.min || eff > HP_TABLE.max ? null : bandOf(eff);
  if (!band) return { status: 'out', eff };
  return { status: 'ok', eff, band, sun, ceil, area };
}

// 2026-10-28: gỡ verdictOf · tiền điện (energyMonth, inverterSaving…) cùng PDPRoomMatch / ListingPowerTool — chỉ còn roomMatch cho Trợ lý
export { fmtPrice };
