// Giá đổi giữa luồng (DỰNG, FT-01 F-AC14) — giả lập Tận Tâm cập nhật bảng giá khi khách đang định giá:
// 15 giây sau khi mở, mọi giá thu giảm 10% (làm tròn 100.000đ). Mọi thứ khác lấy dữ liệu của prototype.
import { range as R } from '/proto/dmx/trade-in-data.js?real=1';
export * from '/proto/dmx/trade-in-data.js?real=1';
const T0 = Date.now();
const r100 = (n) => Math.round(n / 100000) * 100000;
export function range(base, tier) { const [lo, hi] = R(base, tier); return Date.now() - T0 < 15000 ? [lo, hi] : [r100(lo * 0.9), r100(hi * 0.9)]; }
