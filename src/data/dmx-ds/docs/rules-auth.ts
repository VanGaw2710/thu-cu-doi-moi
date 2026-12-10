/**
 * Tab Rule — component Đăng nhập (2026-11-30). Nguồn: BRD Đăng nhập v0.1 (DMX-AI-UI `product/brd/BRD-Account-DangNhap-HienTrang-v0.1.md`), mã BR-LGN-* chép nguyên.
 * Ghép vào `RULES` (rules.ts).
 */
import type { ComponentRule } from './rules';

const R = (purpose: string, usedOn: string[], items: string[]): ComponentRule => ({ purpose, usedOn, groups: [{ title: 'Hiển thị', items }] });
const LOGIN = 'Đăng nhập #/dang-nhap (ĐMX + TGDĐ `?brand=tgdd`)';

export const AUTH_RULES: Record<string, ComponentRule> = {
  LoginForm: R('Đăng nhập bằng SĐT + mã xác thực cho cả TGDĐ và ĐMX — 1 luồng, khác nhau chỉ ở lớp thương hiệu (BRD mục 3).', [LOGIN, 'Popup đăng nhập trong Giỏ (E3, E4) — CHƯA ghép'], [
    'Chỉ 1 cách đăng nhập: SĐT + mã 6 số (BR-LGN-01, BR-LGN-10). PO chốt Q1 30/11: theo web thật, thay OTP 4 số / 49 giây của BRD04.',
    'KHÔNG có bước tạo tài khoản / đăng ký (PO chốt 30/11) — mã đúng là đăng nhập xong, SĐT mới hay cũ như nhau.',
    'Bước 1 nói trước kênh nhận mã dưới ô, dòng đồng ý chính sách dưới nút (đề xuất 2). Copy chính sách chờ Legal (Q7).',
    'Mã cũ còn hạn ở phiên khác → mở thẳng bước nhập mã kèm giờ đã gửi, KHÔNG chặn ở bước 1 (đề xuất 8, thay BR-LGN-18).',
    'Đủ 6 số → tự xác nhận (khỏi bấm nút); nút "Xác nhận" vẫn có cho khách gõ chậm / trình đọc màn hình.',
    'Mã sai → ô tự xoá, báo "Còn N lần thử". Quá 5 lần (TẠM, chờ PO Q3) → khoá ô, hiện ngay "Gửi lại mã qua SMS".',
    'Ô "Nhớ thiết bị này 7 ngày" tick sẵn — giữ F46 BRD04, chờ PO Q9.',
    'Xong: có callback → về đúng trang đang xem; không có → Trang chủ (BR-LGN-30, đề xuất 1). Trang gọi lo điều hướng, thẻ không có màn thành công.',
    'Nút 48 bo 12 (Button size lg shape scaled). Thẻ trắng bo 12; mascot + nền header do trang tự dựng.',
  ]),
  FormField: R('Ô nhập 1 dòng có icon: SĐT (luồng đăng nhập) · họ tên · email (dùng lại ở form khác).', [`${LOGIN}: bước 1 (SĐT)`], [
    'Cao 48, bo 8, viền 1px; đang gõ viền xanh; lỗi viền đỏ + icon + câu lỗi ngay dưới ô.',
    'Chữ 16px — iOS không tự phóng to khi chạm ô.',
    'SĐT: chỉ nhận số, tối đa 10 (sửa lệch BR-LGN-04 web thật maxLength 12), hiện nhóm 4-3-3 "0912 345 678".',
    'Câu lỗi SĐT nói đúng chỗ sai: trống · không bắt đầu bằng 0 · thiếu số (đếm số đang có) · sai đầu số (regex ^0[2-9]\\d{8}$, BR-LGN-03).',
    'Kiểm lỗi khi bấm Tiếp tục / Enter, không kiểm khi đang gõ (BR-LGN-05). Gõ lại thì lỗi tắt.',
    'Nút xoá X thường 32 khi ô có chữ.',
  ]),
  OtpInput: R('Nhập mã xác thực 6 số, giữ được tự điền mã từ SMS.', [`${LOGIN}: bước 2`], [
    '1 input thật (`autocomplete="one-time-code"`, inputmode numeric) phủ trong suốt lên 6 ô hiển thị — dán cả mã, tự điền SMS, xoá lùi tự nhiên.',
    'Ô 44×52, cách 8: 6 ô = 304px, vừa thẻ 375.',
    'Ô đang gõ viền xanh 2px + con trỏ nhấp nháy · ô đã có số viền xám đậm · lỗi viền đỏ cả 6 ô.',
  ]),
  OtpResend: R('Cho khách biết khi nào được gửi lại mã và gửi qua kênh nào.', [`${LOGIN}: bước 2, dưới nút Xác nhận`], [
    'Đếm ngược 60 giây (BR-LGN-13) dạng "0:45", số không nhảy bề rộng (tabular-nums).',
    'Hết đếm: "Không nhận được mã?" + "Gửi lại mã qua SMS" — nói rõ kênh (đề xuất 3). Kênh app Quà Tặng VIP chờ PO Q2.',
    'Gửi lại → mã mới, xoá lỗi + ô mã, đếm lại 60 giây (BR-LGN-14).',
  ]),
};
