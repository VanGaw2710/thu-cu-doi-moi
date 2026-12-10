/**
 * Đoạn dẫn + tab "Thành phần" — component Đăng nhập (2026-11-30). Ghép vào `STRUCTURE` (structure.ts).
 */
import type { ComponentStructure } from './structure';

export const AUTH_STRUCTURE: Record<string, ComponentStructure> = {
  LoginForm: { intro: 'Thẻ đăng nhập 2 bước dùng chung TGDĐ + ĐMX: số điện thoại → mã xác thực. Không có bước tạo tài khoản.', parts: [
    { zone: 'Header', part: 'Tiêu đề + dòng phụ', desc: '20/600 căn giữa · lời mời theo điểm vào / SĐT đã gửi mã.' },
    { zone: 'Body', part: 'Bước 1', desc: 'FormField SĐT (+ câu kênh SMS) · nút Tiếp tục · dòng đồng ý chính sách.' },
    { zone: 'Body', part: 'Bước 2', desc: 'Hộp "mã còn hiệu lực" (khi có) · OtpInput · Nhớ thiết bị 7 ngày · nút Xác nhận · OtpResend.' },
  ] },
  FormField: { intro: 'Ô nhập 1 dòng có icon, nút xoá, dòng gợi ý / lỗi.', parts: [
    { zone: 'Header', part: 'Nhãn', desc: '14/500 — tuỳ chọn.' },
    { zone: 'Body', part: 'Khung ô', desc: 'Cao 48 bo 8 · icon 20 trái · input 16px · nút xoá 32.' },
    { zone: 'Footer', part: 'Gợi ý / lỗi', desc: 'Gợi ý 12 xám · lỗi 14 đỏ + icon cảnh báo.' },
  ] },
  OtpInput: { intro: '6 ô số hiển thị + 1 input ẩn nhận gõ / dán / tự điền SMS.', parts: [
    { zone: 'Body', part: 'Ô số', desc: '44×52 bo 8, chữ 20/600.' },
    { zone: 'Body', part: 'Input ẩn', desc: 'one-time-code, phủ trong suốt cả hàng ô.' },
    { zone: 'Footer', part: 'Lỗi', desc: '14 đỏ + icon, căn giữa.' },
  ] },
  OtpResend: { intro: 'Dòng đếm ngược / gửi lại mã.', parts: [
    { zone: 'Body', part: 'Đếm ngược', desc: 'Icon đồng hồ + "Gửi lại mã sau 0:45".' },
    { zone: 'Body', part: 'Gửi lại', desc: '"Không nhận được mã?" + nút chữ xanh "Gửi lại mã qua SMS".' },
  ] },
};
