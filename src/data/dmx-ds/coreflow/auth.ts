/**
 * Luật đăng nhập TGDĐ + ĐMX (2026-11-30) — BRD `BRD-Account-DangNhap-HienTrang-v0.1.md` của DMX-AI-UI, bản to-be.
 * PO chốt Q1 (30/11): theo web thật — mã 6 số, đếm ngược 60 giây. Giá trị đánh dấu TẠM là câu hỏi mở của BRD, chờ PO.
 * Prototype dùng cùng bộ luật: `dmx/DMXAccount.dc.html` (#/dang-nhap).
 */

/** BR-LGN-10 — THẬT (web 30/11) */
export const OTP_LENGTH = 6;
/** BR-LGN-13 — THẬT (server trả 60 giây) */
export const OTP_RESEND_SECONDS = 60;
/** BR-LGN-17 — TẠM, chờ PO Q3 (web thật chưa thử để không khoá SĐT test) */
export const OTP_MAX_WRONG = 5;
/** BR-LGN-16 — THẬT đo được ~5 phút, số chốt chờ PO Q3 */
export const OTP_TTL_MINUTES = 5;
/** Mã demo — DỰNG, không gửi OTP thật */
export const OTP_DEMO_CODE = '123456';
/** F46 (BRD04) — hạn nhớ thiết bị, chờ PO Q9 (BRD03 ghi 30 ngày) */
export const REMEMBER_DAYS = 7;

/** BR-LGN-02/03 — to-be: câu lỗi nói đúng chỗ sai (vấn đề [1] mục 7). Trả '' khi hợp lệ */
export function phoneError(digits: string): string {
  if (!digits) return 'Vui lòng nhập số điện thoại';
  if (digits[0] !== '0') return 'Số điện thoại phải bắt đầu bằng số 0';
  if (digits.length < 10) return `Số điện thoại cần đủ 10 số (đang có ${digits.length})`;
  if (!/^0[2-9]\d{8}$/.test(digits)) return 'Đầu số không đúng, vui lòng kiểm tra lại';
  return '';
}

/** BR-LGN-17 — to-be: báo số lần còn lại (vấn đề [1] mục 7) */
export function otpWrongMessage(wrong: number): string {
  const left = OTP_MAX_WRONG - wrong;
  return left > 0 ? `Mã xác thực không chính xác. Còn ${left} lần thử.` : `Bạn đã nhập sai ${OTP_MAX_WRONG} lần. Vui lòng gửi lại mã mới.`;
}

/** Lời mời gắn lợi ích theo điểm vào (đề xuất 5) — DỰNG, số điểm cùng số menu header prototype */
export const LOGIN_WHY: Record<string, string> = {
  voucher: 'Đăng nhập để dùng Phiếu mua hàng. Xong sẽ quay lại đúng trang bạn đang xem.',
  vip: 'Đăng nhập để dùng 1.250 điểm Quà Tặng VIP cho đơn này.',
  fill: 'Đăng nhập để tự điền tên, địa chỉ đã dùng ở đơn trước.',
  orders: 'Đăng nhập để xem lịch sử mua hàng. Xong sẽ mở thẳng trang đơn hàng.',
  bnpl: 'Đăng nhập để kiểm tra điểm trả chậm của bạn.',
};
