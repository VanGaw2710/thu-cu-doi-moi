// Ảnh model lỗi (DỰNG): iPhone 15 = link không tồn tại · iPhone 13 = không có ảnh. Chỉ áp cho danh sách «Model phổ biến»
import { MODELS as M } from '/proto/dmx/trade-in-data.js?real=1';
export * from '/proto/dmx/trade-in-data.js?real=1';
export const MODELS = M.map((m) => (m.name === 'iPhone 15' ? { ...m, img: 'https://cdn.tgdd.vn/Products/Images/42/0/khong-ton-tai.jpg' } : m.name === 'iPhone 13' ? { ...m, img: '' } : m));
