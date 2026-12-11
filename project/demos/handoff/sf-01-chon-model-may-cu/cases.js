/* SF-01 · Chọn model máy cũ — bộ dữ liệu mẫu = ca kiểm §8 (2026-12-11). Dữ liệu DỰNG (trade-in-data.js). */
const M = (t) => ({ t: 'click', sel: '[data-id="ti-model"]', text: t });
const C = (t) => ({ t: 'click', sel: '[data-id="ti-cap"]', text: t });
const Q = (v) => ({ t: 'type', sel: '[data-id="ti-search"]', v });
window.SF = {
  code: 'SF-01', title: 'Chọn model máy cũ', spec: 'project/docs/handoff/SF-01-chon-model-may-cu.md', track: window.SF_TRACK,
  anatomy: [ // số khớp bảng §3 Cấu tạo
    { n: '1', sel: '[data-id="ti-search"]' }, { n: '2', sel: 'div:has(> [data-id="ti-model-list"]) > div:first-child' }, { n: '3', sel: '[data-id="ti-model-list"]' },
    { n: '3a', sel: '[data-id="ti-model-img"]' }, { n: '4', sel: '[data-id="ti-cap-list"]' }, { n: '5', sel: '[data-id="ti-next"]' }, { n: '6', sel: '[data-id="ti-not-found"]' },
  ],
  cases: [
    { id: 'S-AC1', label: 'Mặc định — Model phổ biến', steps: [], expect: 'Tiêu đề «Model phổ biến», 6 ô có ảnh, chưa ô nào chọn, «Tiếp tục» khoá.' },
    { id: 'S-AC2', label: 'Chọn model nhiều dung lượng', steps: [M('iPhone 15')], expect: 'Ô iPhone 15 viền xanh, mũi tên xoay 180°, 3 chip 128GB / 256GB / 512GB xổ ngay dưới ô, chưa chip nào chọn, «Tiếp tục» vẫn khoá.' },
    { id: 'S-AC3', label: 'Chọn dung lượng → mở Tiếp tục', steps: [M('iPhone 15'), C('128GB')], expect: 'Chip 128GB chọn (nền xanh nhạt), «Tiếp tục» mở. Bấm chip khác → chỉ 1 chip chọn.' },
    { id: 'S-AC4', label: 'Model 1 dung lượng — tự chọn', steps: [Q('oppo'), M('OPPO Find X8')], expect: 'Kết quả cho “oppo” 1 ô; chọn xong chip 256GB tự chọn, «Tiếp tục» mở ngay.' },
    { id: 'S-AC5', label: 'Bấm lại ô đang mở → đóng', steps: [M('iPhone 15'), C('256GB')], expect: 'Khi bấm lại ô iPhone 15: ô đóng, bỏ chọn model + dung lượng, «Tiếp tục» khoá. Nhật ký ti-model ×1 (wasOpen: true).' },
    { id: 'S-AC6', label: 'Tìm có kết quả', steps: [Q('iphone 16')], expect: 'Tiêu đề «Kết quả cho “iphone 16”», 3 ô (16 Pro Max · 16 Pro · 16), nút × xoá từ khoá hiện trong ô tìm.' },
    { id: 'S-AC7', label: 'Tìm không thấy máy', steps: [Q('nokia 3310')], expect: 'Ẩn danh sách, EmptyState «Chưa có kết quả cho “nokia 3310”» + nút «Tìm lại bằng tên model khác»; nút đáy đổi thành «Để lại thông tin» và bấm được.' },
    { id: 'S-AC8', label: 'Ngành không nhận (laptop)', steps: [Q('macbook air')], expect: 'EmptyState «Chưa nhận thu laptop / máy tính» + mô tả chỉ nhận điện thoại, máy tính bảng; «Tiếp tục» khoá.' },
    { id: 'S-AC9', label: 'Tìm lại từ màn không thấy', steps: [Q('nokia 3310')], expect: 'Khi bấm «Tìm lại bằng tên model khác»: xoá từ khoá, về «Model phổ biến». Nhật ký ti-not-found-retry ×1.' },
    { id: 'S-AC10', label: 'Đã chọn máy rồi gõ ngành không nhận', steps: [M('iPhone 15'), C('128GB'), Q('macbook')], expect: 'EmptyState «Chưa nhận thu laptop», iPhone 15 + 128GB bị bỏ chọn, «Tiếp tục» khoá (sửa 2026-12-11). Gõ từ khoá vẫn còn iPhone 15 trong kết quả (vd «iphone 1») → giữ chọn.' },
    { id: 'S-AC11', label: 'Từ khoá rất dài', steps: [Q('Điện thoại cũ của mẹ tôi mua từ năm 2015 không nhớ tên hãng màn hình đã vỡ một góc')], expect: 'Tiêu đề EmptyState xuống dòng trong khung, không tràn ngang, không cắt chữ.' },
    { id: 'S-AC13', label: 'Ngưỡng 1024 — popup', w: 1024, steps: [M('iPhone 15')], expect: 'Ở 1024: popup giữa màn rộng 480, khối giống hệt bản sheet. Bấm nút «1023 (sheet)»: chuyển sheet đáy, iPhone 15 vẫn đang mở.' },
    { id: 'S-AC14', label: 'Chạm trên mobile (thử tay)', steps: [], expect: 'Trên điện thoại thật hoặc giả lập chạm: chạm 1 lần ô iPhone 15 → ti-model ×1, ô mở. Preview desktop chỉ gửi click — ca này phải chạy trên máy thật.' },
    { id: 'S-AC15', label: 'Danh mục chưa tải', data: 'loading', ready: '[data-id="ti-body"]', readyText: 'Đang tải', steps: [], expect: '«Đang tải bảng giá…» thay cả bước; không có ô tìm, danh sách, nút đáy.' },
    { id: 'S-AC16', label: 'Danh mục rỗng', data: 'models-empty', ready: '[data-id="ti-search"]', steps: [], expect: '[CẦN CHỐT] Hiện tại: tiêu đề «Model phổ biến» + danh sách trống, không thông báo, «Tiếp tục» khoá. Gõ bất kỳ → «Chưa có kết quả».' },
    { id: 'S-AC17', label: 'Ảnh model lỗi / thiếu', data: 'img-bad', steps: [], expect: 'iPhone 13 (không ảnh) và iPhone 15 (link ảnh chết) → cùng ô icon xám 40×40, không ảnh vỡ (sửa 2026-12-11).' },
    { id: 'S-AC12', label: 'Chỉ dùng bàn phím', steps: [], expect: 'Tab tới ô model → Enter hoặc Space chọn (ti-model ×1 mỗi lần nhấn), Tab vào chip dung lượng → Enter chọn. Focus thấy rõ.' },
  ],
};
