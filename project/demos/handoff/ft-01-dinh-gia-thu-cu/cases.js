/* FT-01 · Định giá thu cũ lên đời từ PDP — kịch bản đầu cuối = ca nghiệm thu §8 (2026-12-12).
   Chạy component thật DMXTradeIn trong SFTradeInHost (máy mới #p=default: iPhone 18 Pro 256GB · 38.990.000đ · trợ giá 2.000.000đ). Dữ liệu DỰNG (trade-in-data.js). */
const M = (t) => ({ t: 'click', sel: '[data-id="ti-model"]', text: t });
const C = (t) => ({ t: 'click', sel: '[data-id="ti-cap"]', text: t });
const Q = (v) => ({ t: 'type', sel: '[data-id="ti-search"]', v });
const T = (t) => ({ t: 'click', sel: '[data-id="ti-tier"]', text: t });
const W = (sel, text) => ({ t: 'wait', sel, text });
const CLICK = (sel, text) => ({ t: 'click', sel, text });
const NEXT = CLICK('[data-id="ti-next"]');
const NAME = (v) => ({ t: 'type', sel: '[data-id="ti-name"]', v });
const PHONE = (v) => ({ t: 'type', sel: '[data-id="ti-phone"]', v });
const AGREE = CLICK('[data-id="ti-consent"] label');
const TO2 = [M('iPhone 15'), C('128GB'), NEXT, W('[data-id="ti-tier-list"]')];
const TO3 = [...TO2, T('Loại 1'), NEXT, W('[data-id="ti-calc"]')];
const FORM = [NAME('Nguyễn Văn A'), PHONE('0901234567'), AGREE];
const DONE = W('[data-id="ti-done"]');
window.SF = {
  code: 'FT-01', title: 'Định giá thu cũ lên đời từ PDP', spec: 'project/docs/handoff/FT-01-dinh-gia-thu-cu.md',
  track: [...window.SF_TRACK,
    { sel: '[data-id="ti-name"]', name: 'ti-name', input: true },
    { sel: '[data-id="ti-phone"]', name: 'ti-phone', input: true },
    { sel: '[data-id="ti-consent"] label', name: 'ti-consent' },
  ],
  cases: [
    { id: 'F-AC1', label: 'Lên đời thành công', steps: [...TO3, ...FORM, NEXT, DONE], expect: 'Bước Xong: «Yêu cầu của bạn đã được gửi», mã phiếu TC-…, Nguyễn Văn A, 0901 234 567, iPhone 15 128GB · Loại 1 → iPhone 18 Pro 256GB, Dự kiến cần trả 28.390.000đ; đáy chỉ «Xong». Mô phỏng: mã sinh ở trình duyệt, không ghi đi đâu.' },
    { id: 'F-AC2', label: 'Gửi khi bỏ trống SĐT', steps: [...TO3, NAME('Nguyễn Văn A'), AGREE, NEXT], expect: 'Ở lại bước Kết quả, lỗi đỏ «Nhập số điện thoại để nhân viên gọi lại» dưới ô SĐT, không sang Xong.' },
    { id: 'F-AC3', label: 'SĐT sai định dạng', steps: [...TO3, NAME('Nguyễn Văn A'), PHONE('090123'), AGREE, NEXT], expect: 'Lỗi «Số điện thoại gồm 10 chữ số, bắt đầu bằng 0», không sang Xong.' },
    { id: 'F-AC4', label: 'Chưa tick đồng ý', steps: [...TO3, NAME('Nguyễn Văn A'), PHONE('0901234567'), NEXT], expect: 'Lỗi «Bạn cần đồng ý để nhân viên liên hệ.» dưới ô đồng ý, không sang Xong.' },
    { id: 'F-AC5', label: 'Bỏ trống họ tên [CẦN CHỐT R7]', steps: [...TO3, PHONE('0901234567'), AGREE, NEXT], expect: '[CẦN CHỐT] Hiện tại: lỗi «Nhập họ tên để nhân viên xưng hô khi gọi lại», không gửi. PRD REQ-011: họ tên không bắt buộc → phải gửi được.' },
    { id: 'F-AC6', label: 'Không tìm thấy máy → gửi không giá', steps: [Q('nokia 3310'), NEXT, W('[data-id="ti-summary"]'), ...FORM, NEXT, DONE], expect: 'Bước Thông tin: tóm tắt «nokia 3310 · Chờ định giá», «Chưa có giá cho máy này…». Xong: không có dòng «Dự kiến cần trả».' },
    { id: 'F-AC7', label: 'Ngành không nhận (laptop)', steps: [Q('macbook')], expect: '«Chưa nhận thu laptop / máy tính», nút «Tiếp tục» khoá — không có đường gửi yêu cầu.' },
    { id: 'F-AC8', label: 'Quay lại giữ lựa chọn', steps: [...TO3, CLICK('[data-id="ti-back"]'), W('[data-id="ti-tier-list"]')], expect: 'Bước Tình trạng: Loại 1 vẫn chọn, đáy «Giá thu cũ dự kiến 8.600.000đ». Bấm «Quay lại» lần nữa → bước Máy cũ: iPhone 15 + 128GB vẫn chọn.' },
    { id: 'F-AC9', label: 'Đổi máy cũ ở bước Kết quả', steps: [...TO3, CLICK('[data-id="ti-old-change"]'), M('iPhone 13'), C('128GB'), NEXT, W('[data-id="ti-tier-list"]')], expect: 'Bước Tình trạng theo iPhone 13 128GB, Loại 1 = 5.200.000đ. [CẦN CHỐT R9] Hiện tại Loại 1 của máy trước vẫn chọn sẵn.' },
    { id: 'F-AC10', label: 'Đổi phiên bản máy mới rồi gửi', steps: [...TO3, CLICK('[data-id="ti-new-variant"]', '512'), ...FORM, NEXT, DONE], expect: 'Trước khi gửi: Giá máy mới 45.990.000đ, Dự kiến cần trả 35.390.000đ. Xong ghi «iPhone 18 Pro 512GB». [CẦN CHỐT] PDP có đổi theo khi đóng popup không.' },
    { id: 'F-AC11', label: 'Đóng popup giữa chừng', steps: [...TO3, CLICK('[data-id="ti-sheet-close"]')], expect: 'Popup đóng ngay, không hỏi lại; nhật ký ti.onClose ×1. Mở lại ở chế độ «Trong trang chứa (PDP)» → bước Máy cũ trống. [CẦN CHỐT R13]' },
    { id: 'F-AC12', label: 'Giả lập: bảng giá không tải được', data: 'loading', ready: '[data-id="ti-body"]', readyText: 'Đang tải', steps: [], expect: '«Đang tải bảng giá…»; sau 10 giây → «Chưa tải được bảng giá» + «Thử lại». Bấm «Thử lại» → nạp lại được, hiện «Model phổ biến». Không được hiện «Chưa có kết quả».' },
    { id: 'F-AC13', label: 'Giả lập: bậc tình trạng không có giá', data: 'tiers-empty', steps: [M('iPhone 15'), C('128GB'), NEXT, W('[data-id="ti-old-card"]')], expect: '«Chưa có giá cho máy này», nút đáy «Để lại thông tin» → bước Thông tin: tóm tắt «iPhone 15 128GB · Chờ định giá». «Quay lại» → về Tình trạng (R3, sửa 2026-12-12).' },
    { id: 'F-AC14', label: 'Giả lập: giá đổi giữa 2 bước', data: 'price-drift', steps: [...TO2, T('Loại 1')], expect: 'Đáy «Giá thu cũ dự kiến 8.600.000đ». Đợi 15 giây rồi bấm «Tiếp tục» → bảng: giá thu −7.700.000đ, Dự kiến cần trả 29.290.000đ, không báo khách giá vừa đổi. [CẦN CHỐT E7]' },
    { id: 'F-AC15', label: 'Mất mạng khi gửi (chưa giả lập được)', steps: [...TO3, ...FORM], expect: 'Prototype gửi đồng bộ, không có lời gọi → không giả lập được. Trên bản tích hợp (DevTools Offline) bấm «Gửi thông tin»: nút «Đang gửi…» khoá; lỗi đỏ + «Gửi lại»; form giữ nguyên; không tạo yêu cầu thứ 2 (§7 E4–E6).' },
    { id: 'F-AC16', label: 'Desktop — popup 1024', w: 1024, steps: [...TO3, ...FORM, NEXT, DONE], expect: 'Popup giữa màn rộng 480, đi hết luồng giống bản sheet, bước Xong như F-AC1.' },
  ],
};
