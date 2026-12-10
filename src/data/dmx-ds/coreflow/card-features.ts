import type { CoreProduct } from './index';

const PRIORITY: Record<string, string[]> = {
  tivi: ['Độ phân giải', 'Tần số quét', 'Hệ điều hành', 'Tấm nền'],
  'may-lanh': ['Phạm vi sử dụng', 'Loại Inverter', 'Điện năng tiêu thụ', 'Độ ồn'],
  'may-giat': ['Khối lượng tải chính', 'Tốc độ quay vắt tối đa', 'Lồng giặt', 'Số người sử dụng'],
  'tu-lanh': ['Công nghệ tiết kiệm điện', 'Công nghệ làm lạnh', 'Công nghệ bảo quản thực phẩm', 'Công nghệ kháng khuẩn, khử mùi'],
};
const SKIP = /^(sản xuất tại|thời gian ra mắt|năm ra mắt|khối lượng máy|khối lượng (có|không)|cao|ngang|sâu|kích thước|chất liệu|loại sản phẩm|bảo hành|hãng|dòng điện|dòng sản phẩm)/i;
const BARE = /^(độ phân giải|tần số quét|hệ điều hành|tấm nền|phạm vi sử dụng|loại inverter|khối lượng tải chính|tốc độ quay vắt tối đa|lồng giặt|dung tích sử dụng|công nghệ tiết kiệm điện|công nghệ làm lạnh|công nghệ bảo quản thực phẩm|công nghệ kháng khuẩn, khử mùi)$/i;
const SHORT: Record<string, string> = { 'Điện năng tiêu thụ': 'Điện năng', 'Công suất tiêu thụ công bố theo TCVN': 'Tiêu thụ điện', 'Tốc độ quay vắt tối đa': 'Vắt' };
const UNIT: Record<string, string> = { 'Điện năng tiêu thụ': ' kW/h' };

/**
 * Giải thích thuật ngữ cho tooltip tính năng nổi bật trên ô SP (họp SEO 2026-11-10) — chép `ATTR_EXPLAIN` + `TERM_EXTRA` của `eval-data.js` (prototype).
 * Câu chữ là DỰNG (2026-11-10 / 11-16) — chờ ONLINE / Ngành hàng duyệt. Thuật ngữ không có dòng ở đây → không tooltip (chỉ `title` nhãn đầy đủ).
 */
const TERMS: Record<string, Record<string, string>> = {
  'may-lanh': {
    Inverter: 'Máy chạy non tải phần lớn thời gian nên tiền điện thấp hơn máy cơ, nhiệt độ cũng ổn định hơn.',
    '2 chiều (có sưởi ấm)': 'Mùa lạnh bật sưởi được — chỉ đáng tiền nếu nhà bạn ở vùng có mùa đông.',
    'R-32': 'Gas thế hệ mới, nạp bù rẻ hơn và ít hại tầng ozone hơn R-22.',
  },
  tivi: {
    OLED: 'Từng điểm ảnh tự tắt nên màu đen sâu — hợp phim tối, phòng ít nắng.',
    'Mini-LED': 'Đèn nền chia nhiều vùng nhỏ, sáng khoẻ khi phòng nhiều nắng.',
    QLED: 'Chấm lượng tử cho màu rực, sáng tốt hơn LED thường.',
    '120Hz': 'Bóng đá và game đỡ nhoè khi khung hình chuyển nhanh.',
    '60Hz': 'Đủ cho phim và truyền hình; cảnh chuyển nhanh sẽ thấy nhoè nhẹ.',
    '4K': 'Nét gấp 4 lần Full HD — ngồi gần màn lớn vẫn không thấy rỗ.',
    'Full HD': '1920×1080 điểm ảnh — đủ nét cho tivi 32–43 inch, xem ở khoảng cách 1,5m trở lên.',
    HD: '1366×768 điểm ảnh — hợp tivi nhỏ 32 inch đặt phòng ngủ, bếp.',
    '8K': 'Nét gấp 4 lần 4K — chỉ thấy khác biệt rõ trên màn từ 75 inch, nội dung 8K còn ít.',
    webOS: 'Hệ điều hành tivi LG — giao diện thẻ, có điều khiển giọng nói tiếng Việt.',
    'Google TV': 'Hệ điều hành của Google — kho ứng dụng Google Play, tìm nội dung bằng giọng nói.',
    Tizen: 'Hệ điều hành tivi Samsung — kho ứng dụng Samsung, kết nối nhanh điện thoại Galaxy.',
  },
};

/** Câu giải thích của thuật ngữ đầu tiên khớp trong chữ tính năng ("Tần số quét: 120 Hz" → "120Hz: …") — prototype `termTip`. Rỗng = không có */
export function termTip(cate: string, text: string): string {
  const t = text.replace(/(\d)\s+(Hz|K)\b/gi, '$1$2');
  for (const [k, v] of Object.entries(TERMS[cate] ?? {})) {
    const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`(^|[^0-9A-Za-z])${esc}([^0-9A-Za-z]|$)`, 'i').test(t)) return `${k}: ${v}`;
  }
  return '';
}

export function cardFeatures(product: CoreProduct) {
  const specs = new Map(product.specList.map(({ label, value }) => [label, value]));
  const valid = (value?: string) => !!value?.trim() && value.length <= 60;
  const preferred = (PRIORITY[product.cate] ?? []).filter((key) => valid(specs.get(key)));
  const fallback = [...specs.keys()].filter((key) => /^[A-ZÀ-Ỹ]/.test(key) && !SKIP.test(key) && valid(specs.get(key)) && !preferred.includes(key));
  return [...preferred, ...fallback].slice(0, 3).map((key) => {
    const raw = specs.get(key)!;
    const suffix = /^[\d.,]+$/.test(raw) ? UNIT[key] ?? '' : '';
    return {
      label: BARE.test(key) ? '' : `${SHORT[key] ?? key}: `,
      value: raw.replace(/\s*\([^)]*\)\s*$/, '') + suffix,
      full: `${key}: ${raw}${suffix}`,
      tip: termTip(product.cate, `${key}: ${raw}${suffix}`),
    };

  });
}
