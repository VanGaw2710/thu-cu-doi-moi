/* SF-03 · Khối tạm tính lên đời — ca kiểm §8 (2026-12-11). Máy cũ chung: iPhone 15 128GB · bậc chọn theo ca. Máy mới theo #p (SFTradeInHost). */
const M = (t) => ({ t: 'click', sel: '[data-id="ti-model"]', text: t });
const C = (t) => ({ t: 'click', sel: '[data-id="ti-cap"]', text: t });
const Q = (v) => ({ t: 'type', sel: '[data-id="ti-search"]', v });
const T = (t) => ({ t: 'click', sel: '[data-id="ti-tier"]', text: t });
const NEXT = { t: 'click', sel: '[data-id="ti-next"]' }, IN3 = { t: 'wait', sel: '[data-id="ti-calc"]' };
const TO3 = (tier = 'Loại 1') => [M('iPhone 15'), C('128GB'), NEXT, T(tier), NEXT, IN3];
window.SF = {
  code: 'SF-03', title: 'Khối tạm tính lên đời', spec: 'project/docs/handoff/SF-03-tam-tinh-len-doi.md', track: window.SF_TRACK,
  anatomy: [ // số khớp bảng §3 Cấu tạo
    { n: '1', sel: '[data-id="ti-new-card"]' }, { n: '1a', sel: '[data-id="ti-new-badge"]' }, { n: '1b', sel: '[data-id="ti-new-img"]' }, { n: '1d', sel: '[data-id="ti-new-color-line"]' },
    { n: '1e', sel: '[data-id="ti-new-variants"]' }, { n: '1f', sel: '[data-id="ti-new-colors"]' }, { n: '2', sel: '[data-id="ti-calc"]' }, { n: '2a', sel: '[data-id="ti-calc-new"]' },
    { n: '2b', sel: '[data-id="ti-calc-old"]' }, { n: '2c', sel: '[data-id="ti-calc-subsidy"]' }, { n: '2d', sel: '[data-id="ti-calc-topup"]' }, { n: '3', sel: '[data-id="ti-foot-topup"]' },
  ],
  cases: [
    { id: 'S-AC1', label: 'Mặc định — iPhone 18 Pro 256GB', p: 'default', steps: TO3(), expect: 'Thẻ máy mới: badge «Sản phẩm muốn đổi», «iPhone 18 Pro 256GB», «Màu: Đỏ Burgundy», chip 256 GB chọn, 3 chip màu. Bảng: Giá máy mới 38.990.000đ · Giá máy thu cũ dự kiến −8.600.000đ · Trợ giá lên đời −2.000.000đ · Dự kiến cần trả 28.390.000đ (đỏ); đáy lặp «Dự kiến cần trả 28.390.000đ».' },
    { id: 'S-AC2', label: 'Đổi phiên bản 512 GB', p: 'default', steps: TO3(), expect: 'Khi bấm chip «512 GB»: tên → «iPhone 18 Pro 512GB», Giá máy mới 45.990.000đ, Dự kiến cần trả 35.390.000đ ở cả bảng lẫn đáy. Nhật ký ti-new-variant ×1.' },
    { id: 'S-AC3', label: 'Đổi màu', p: 'default', steps: TO3(), expect: 'Khi bấm chip «Bạc»: dòng «Màu: Bạc», giá không đổi. Nhật ký ti-new-color ×1.' },
    { id: 'S-AC4', label: 'Máy mới 1 màu', p: 'nocolor', steps: TO3(), expect: 'Không có nhóm «Màu sắc», không có dòng «Màu: …»; tên giữ sát lề trên ảnh.' },
    { id: 'S-AC5', label: 'Không có trợ giá', p: 'nosubsidy', steps: TO3(), expect: '[CẦN CHỐT] Hiện tại: dòng «Trợ giá lên đời −0đ» vẫn hiện. Dự kiến cần trả 30.390.000đ.' },
    { id: 'S-AC6', label: 'Giá thu + trợ giá > giá mới', p: 'cheap', steps: TO3('Như mới'), expect: '[CẦN CHỐT] 4.990.000 − 9.100.000 − 500.000 < 0 → Dự kiến cần trả 0đ, phần dư không hiện (PRD Q6). Máy mới không có ảnh → ô ảnh 48×48 trống (hiện tại ảnh vỡ).' },
    { id: 'S-AC7', label: 'Máy mới không có phiên bản', p: 'novariant', steps: [...TO3().slice(0, -1), { t: 'wait', sel: '[data-id="ti-calc-noprice"]' }], expect: 'Không có bảng tạm tính, thay bằng thông báo «Chưa có giá bán máy mới. Nhân viên sẽ báo số tiền cần trả khi gọi lại.»; đáy không hiện «Dự kiến cần trả» (sửa 2026-12-11). PDP thật không mở popup khi máy mới chưa có giá.' },
    { id: 'S-AC8', label: 'Tên + màu rất dài', p: 'longname', steps: TO3(), expect: 'Tên xuống dòng trong cột chữ, ảnh giữ 48×48; chip màu dài xuống hàng, không tràn ngang ở 320px.' },
    { id: 'S-AC9', label: 'Máy cũ đắt — cần trả thấp', p: 'default', steps: [Q('17 pro max'), M('iPhone 17 Pro Max'), C('1TB'), NEXT, T('Như mới'), NEXT, IN3], expect: 'Giá máy thu cũ dự kiến −28.200.000đ · Dự kiến cần trả 8.790.000đ.' },
    { id: 'S-AC10', label: 'Chỉ dùng bàn phím', p: 'default', steps: TO3(), expect: 'Tab tới chip «512 GB» → Enter: ti-new-variant ×1, cần trả 35.390.000đ; Space trên chip «Bạc»: ti-new-color ×1. Focus thấy rõ.' },
    { id: 'S-AC11', label: 'Ngưỡng 1024 — popup', p: 'default', w: 1024, steps: TO3(), expect: 'Popup 480: đủ thẻ + bảng, số giống S-AC1. Bấm «1023 (sheet)» → sheet đáy, số không đổi.' },
    { id: 'S-AC12', label: 'Phiên bản chọn sẵn ngoài khoảng', p: 'badvi', steps: TO3(), expect: 'vi = 9 (không có phiên bản thứ 10) → về phiên bản đầu: chip 256 GB chọn, tên «iPhone 18 Pro 256GB», cần trả 28.390.000đ (sửa 2026-12-11).' },
  ],
};
