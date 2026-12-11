// Loại 4 có giá thu 0đ (DỰNG: hệ số 0)
import { TIERS as T } from '/proto/dmx/trade-in-data.js?real=1';
export * from '/proto/dmx/trade-in-data.js?real=1';
export const TIERS = T.map((t) => (t.id === 't4' ? { ...t, k: 0 } : t));
