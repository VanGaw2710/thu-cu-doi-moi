/* SF-02 · Chọn tình trạng máy kèm giá thu — ca kiểm §8 (2026-12-11). Giá DỰNG = base × hệ số bậc, làm tròn 100.000. */
const M = (t) => ({ t: 'click', sel: '[data-id="ti-model"]', text: t });
const C = (t) => ({ t: 'click', sel: '[data-id="ti-cap"]', text: t });
const Q = (v) => ({ t: 'type', sel: '[data-id="ti-search"]', v });
const T = (t) => ({ t: 'click', sel: '[data-id="ti-tier"]', text: t });
const NEXT = { t: 'click', sel: '[data-id="ti-next"]' }, IN2 = { t: 'wait', sel: '[data-id="ti-tier"]' };
const IP15 = [M('iPhone 15'), C('128GB'), NEXT, IN2];
const IN2T = { t: 'wait', sel: '[data-id="ti-step-title"]', text: 'tình trạng' };
window.SF = {
  code: 'SF-02', title: 'Chọn tình trạng máy kèm giá thu', spec: 'project/docs/handoff/SF-02-tinh-trang-may.md', track: window.SF_TRACK,
  anatomy: [ // số khớp bảng §3 Cấu tạo
    { n: '1', sel: '[data-id="ti-old-card"]' }, { n: '1a', sel: '[data-id="ti-old-change"]' }, { n: '2', sel: '[data-id="ti-tier-list"]' },
    { n: '2a', sel: '[data-id="ti-tier"] > span:first-child' }, { n: '2c', sel: '[data-id="ti-tier"] > span:last-child' }, { n: '3', sel: '[data-id="ti-foot-old"]' },
  ],
  cases: [
    { id: 'S-AC1', label: 'Vào bước — chưa chọn bậc', steps: IP15, expect: 'Thẻ «Máy cũ của bạn: iPhone 15 128GB»; 5 thẻ bậc, giá cao nhất xanh lá: Như mới 9.100.000đ · Loại 1 8.600.000đ · Loại 2 7.500.000đ · Loại 3 6.300.000đ · Loại 4 2.600.000đ. Không chọn sẵn, không có dòng giá ở đáy, «Tiếp tục» khoá.' },
    { id: 'S-AC2', label: 'Chọn Loại 2', steps: [...IP15, T('Loại 2')], expect: 'Thẻ Loại 2 nền xanh nhạt + chấm radio đặc; đáy hiện «Giá thu cũ dự kiến 7.500.000đ» (xanh lá) trên hàng nút; «Tiếp tục» mở.' },
    { id: 'S-AC3', label: 'Đổi bậc — chỉ 1 thẻ chọn', steps: [...IP15, T('Loại 2')], expect: 'Khi bấm «Như mới»: chỉ Như mới chọn, Loại 2 về viền xám; đáy đổi thành 9.100.000đ. Nhật ký ti-tier ×1.' },
    { id: 'S-AC4', label: 'Thay đổi máy cũ', steps: [...IP15, T('Loại 1')], expect: 'Khi bấm icon «Thay đổi máy cũ»: về bước Máy cũ, iPhone 15 + 128GB vẫn đang chọn. Quay lại bước này: Loại 1 vẫn chọn. Nhật ký ti-old-change ×1.' },
    { id: 'S-AC5', label: 'Máy rẻ — giá thấp', steps: [M('iPhone 13'), C('128GB'), NEXT, IN2], expect: 'iPhone 13 128GB: Như mới 5.500.000đ · Loại 1 5.200.000đ · Loại 2 4.600.000đ · Loại 3 3.800.000đ · Loại 4 1.600.000đ.' },
    { id: 'S-AC6', label: 'Máy đắt — số dài', steps: [Q('17 pro max'), M('iPhone 17 Pro Max'), C('1TB'), NEXT, IN2], expect: 'iPhone 17 Pro Max 1TB: Như mới 28.200.000đ · Loại 1 26.700.000đ · Loại 2 23.500.000đ · Loại 3 19.700.000đ · Loại 4 8.000.000đ. Ở 320px giá không xuống dòng, mô tả bậc xuống dòng.' },
    { id: 'S-AC8', label: 'Bậc tình trạng rỗng', data: 'tiers-empty', steps: [M('iPhone 15'), C('128GB'), NEXT, IN2T], expect: 'Tiêu đề «Chọn tình trạng máy», thẻ máy cũ, «Chưa có giá cho máy này» thay danh sách; nút đáy «Để lại thông tin» → form gửi không kèm giá (FT-01 R3, sửa 2026-12-12).' },
    { id: 'S-AC9', label: 'Bậc thiếu mô tả', data: 'tiers-nodesc', steps: IP15, expect: 'Mỗi thẻ chỉ còn tên + giá, cao tối thiểu 52, không dòng trống.' },
    { id: 'S-AC10', label: 'Bậc có giá 0đ', data: 'tiers-zero', steps: IP15, expect: '[CẦN CHỐT] Hiện tại: Loại 4 hiện «0đ» xanh lá và vẫn chọn được; chọn xong đáy «Giá thu cũ dự kiến 0đ».' },
    { id: 'S-AC11', label: 'Ngưỡng 1024 — popup', w: 1024, steps: [...IP15, T('Loại 2')], expect: 'Popup 480: thẻ bậc + giá đáy 7.500.000đ giống bản sheet. Bấm «1023 (sheet)» → sheet đáy, Loại 2 vẫn chọn.' },
    { id: 'S-AC12', label: 'Bảng giá chưa tải', data: 'loading', ready: '[data-id="ti-body"]', readyText: 'Đang tải', steps: [], expect: 'Popup dừng ở «Đang tải bảng giá…» từ bước 1 — khối SF-02 không hiện (không vào được bước 2).' },
    { id: 'S-AC7', label: 'Chỉ dùng bàn phím', steps: IP15, expect: 'Tab qua từng thẻ bậc (mỗi thẻ 1 điểm dừng) → Enter / Space chọn, ti-tier ×1 mỗi lần. Trình đọc màn hình đọc «radio, đã chọn / chưa chọn».' },
  ],
};
