// Bậc tình trạng thiếu mô tả (DỰNG)
import { TIERS as T } from '/proto/dmx/trade-in-data.js?real=1';
export * from '/proto/dmx/trade-in-data.js?real=1';
export const TIERS = T.map((t) => ({ ...t, desc: '' }));
