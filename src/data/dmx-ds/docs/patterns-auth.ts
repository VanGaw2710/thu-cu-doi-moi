/**
 * Component Đăng nhập TGDĐ + ĐMX (2026-11-30) — BRD `BRD-Account-DangNhap-HienTrang-v0.1.md` (DMX-AI-UI), bản to-be, PO chốt Q1: mã 6 số · 60 giây.
 * Prototype `dmx/DMXAccount.dc.html` (#/dang-nhap) dựng cùng lúc theo đúng các component này. Ghép vào `PATTERNS` (patterns.ts).
 */
import type { PatternDoc } from './patterns';

const ACC = 'DMXAccount.dc.html';

export const AUTH_PATTERNS: PatternDoc[] = [
  {
    name: 'LoginForm',
    level: 'organisms',
    feature: 'auth',
    source: `${ACC} › login`,
    canvas: 450,
    interactive: { canvas: 450, flow: true, minHeight: 0 },
    sections: [
      { id: 'phone', title: 'Bước 1 · Nhập số điện thoại', usage: `<LoginForm step="phone" brandName="Điện Máy Xanh" phone={phone} onPhoneChange={setPhone} onSubmitPhone={send} … />`, note: 'Câu giải thích kênh SMS dưới ô, dòng đồng ý chính sách dưới nút (đề xuất 2).', padded: true },
      { id: 'phone-why', title: 'Bước 1 · Có lời mời theo điểm vào', usage: `<LoginForm step="phone" why={LOGIN_WHY.vip} … />`, note: 'Điểm vào truyền `why` — nói rõ lợi ích (đề xuất 5).', padded: true },
      { id: 'phone-error', title: 'Bước 1 · Lỗi số điện thoại', usage: `<LoginForm step="phone" phoneError={phoneError(phone)} … />`, note: 'Câu lỗi nói đúng chỗ sai: thiếu số, sai số 0 đầu, sai đầu số.', padded: true },
      { id: 'otp', title: 'Bước 2 · Nhập mã — đang đếm ngược', usage: `<LoginForm step="otp" otp={otp} seconds={45} … />`, padded: true },
      { id: 'otp-alive', title: 'Bước 2 · Mã cũ còn hạn (phiên khác)', usage: `<LoginForm step="otp" sentAt="14:02" … />`, note: 'Thay BR-LGN-18 chặn ở bước 1 — mở thẳng ô nhập mã (đề xuất 8).', padded: true },
      { id: 'otp-error', title: 'Bước 2 · Mã sai', usage: `<LoginForm step="otp" otpError={otpWrongMessage(1)} … />`, note: 'Ô tự xoá, báo số lần còn lại.', padded: true },
      { id: 'otp-locked', title: 'Bước 2 · Sai quá số lần', usage: `<LoginForm step="otp" otpLocked otpError={otpWrongMessage(5)} … />`, note: 'Khoá ô mã, hiện ngay nút gửi lại. Số lần 5 là TẠM — chờ PO Q3.', padded: true },
      { id: 'otp-resend', title: 'Bước 2 · Hết đếm ngược', usage: `<LoginForm step="otp" seconds={0} onResend={resend} … />`, padded: true },
    ],
  },
  {
    name: 'FormField',
    level: 'molecules',
    feature: 'auth',
    source: `${ACC} › login-phone-field`,
    canvas: 370,
    sections: [
      { id: 'phone', title: 'Số điện thoại', usage: `<FormField kind="phone" value={v} onChange={setV} hint="…" dataId="login-phone-field" />`, note: 'Chỉ nhận số, tối đa 10, hiện nhóm 4-3-3.', padded: true },
      { id: 'filled', title: 'Đã nhập — có nút xoá', usage: `<FormField kind="phone" value="0912345678" onChange={setV} dataId="login-phone-field" />`, padded: true },
      { id: 'error', title: 'Lỗi', usage: `<FormField kind="phone" value="091234" error="Số điện thoại cần đủ 10 số (đang có 6)" … />`, padded: true },
      { id: 'label', title: 'Có nhãn', usage: `<FormField kind="name" label="Họ và tên" value={v} onChange={setV} dataId="checkout-name" />`, note: 'Kiểu name / email để dùng lại ở form khác — luồng đăng nhập chỉ dùng kiểu phone.', padded: true },
    ],
  },
  {
    name: 'OtpInput',
    level: 'molecules',
    feature: 'auth',
    source: `${ACC} › login-otp-input`,
    canvas: 370,
    sections: [
      { id: 'empty', title: 'Trống', usage: `<OtpInput value="" onChange={setV} onComplete={verify} dataId="login-otp-input" />`, padded: true },
      { id: 'typing', title: 'Đang nhập', usage: `<OtpInput value="123" onChange={setV} dataId="login-otp-input" />`, padded: true },
      { id: 'error', title: 'Mã sai', usage: `<OtpInput value="" error="Mã xác thực không chính xác. Còn 4 lần thử." … />`, padded: true },
      { id: 'disabled', title: 'Khoá', usage: `<OtpInput value="" disabled … />`, padded: true },
    ],
  },
  {
    name: 'OtpResend',
    level: 'molecules',
    feature: 'auth',
    source: `${ACC} › login-otp-resend`,
    canvas: 370,
    sections: [
      { id: 'counting', title: 'Đang đếm ngược', usage: `<OtpResend seconds={45} onResend={resend} dataId="login-otp-resend" />`, padded: true },
      { id: 'ready', title: 'Được gửi lại', usage: `<OtpResend seconds={0} onResend={resend} dataId="login-otp-resend" />`, padded: true },
    ],
  },
];
