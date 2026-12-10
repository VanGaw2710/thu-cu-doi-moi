/**
 * Playbook trang Pattern theo khung eBay Playbook (playbook.ebay.com › Item tile) — user chốt 2026-11-03: CHỈ áp cho ProductCard (OSP),
 * component khác giữ tab Rule thường (`rules.ts`). Thứ tự mục: Nguyên tắc → Giải phẫu → Nội dung → Thuộc tính → Hành vi → Màn hình → Nên / Không nên → Thông số.
 * Nguồn: JSDoc + comment QC trong `ProductCard.tsx` · `dmx/rule-notes.js` Note A–D (QC 2026-10-23) · PO chốt 2026-10-07 · số đo lưới đọc từ component cha.
 */
import type { AnatomyMarker } from '@/components/dmx-ds/molecules/DocsAnatomy/DocsAnatomy';

export interface PlaybookItem {
  title: string;
  body: string[];
}

export interface Playbook {
  /** 3 nguyên tắc — 1 từ khoá + 1 câu */
  principles: { title: string; desc: string }[];
  /** Số trên hình Giải phẫu ↔ tên phần + 1 dòng mô tả */
  anatomy: (AnatomyMarker & { part: string; desc: string })[];
  content: string[];
  properties: PlaybookItem[];
  behavior: PlaybookItem[];
  /** Bố cục theo màn hình: khối · desktop 1440 · mobile 375 */
  screens: { place: string; desktop: string; mobile: string }[];
  screenNotes: string[];
  /** Cặp Nên / Không nên — `visual` = id hình minh hoạ do trang truyền vào: `{visual}-do` · `{visual}-dont` (QC 2026-11-03: mọi cặp có hình 2 bên như eBay) */
  practices: { topic: string; do: string; dont: string; visual: string }[];
  specs: { part: string; value: string }[];
  /** Tab Accessibility (eBay › Accessibility: Guidelines) — `status` ghi rõ hiện trạng code khi chưa đạt */
  a11y: (PlaybookItem & { status?: string })[];
}

export const PLAYBOOK: Record<string, Playbook> = {
  ProductCard: {
    principles: [
      { title: 'So nhanh', desc: 'Khách lướt lưới 20 SP và so được giá, ưu đãi, độ tin cậy trong 1 lần nhìn — mọi card cùng nhịp hàng.' },
      { title: 'Đủ để quyết', desc: 'Chỉ hiện thứ giúp chọn: giá cuối, 1 ưu đãi mạnh nhất, 1 bằng chứng tin cậy, giao nhanh. Chi tiết để PDP.' },
      { title: 'Một lối vào', desc: 'Bấm ảnh hoặc tên là sang PDP. Hành động phụ (so sánh, bỏ khỏi danh sách) tách riêng, không chồng lên lối chính.' },
    ],
    anatomy: [
      { n: 1, target: 'product-card-media', center: true, part: 'Ảnh sản phẩm', desc: 'Vuông 1:1, phóng theo khung vật thể. Bấm → PDP.' },
      { n: 2, target: 'product-card-discount', part: 'Nhãn "Giảm x%"', desc: 'Góc trên-trái ảnh, chỉ khi có giảm.' },
      { n: 3, target: 'product-card-compare', side: 'right', part: 'Ô so sánh', desc: 'Góc trên-phải, chỉ lưới listing.' },
      { n: 4, target: 'product-card-chips', part: 'Label chương trình', desc: 'Đè đáy ảnh: chuỗi chip HOẶC 1 sticker dài.' },
      { n: 5, target: 'product-card-name', part: 'Tên', desc: 'Tối đa 2 dòng, luôn giữ chỗ 2 dòng.' },
      { n: 6, target: '[data-id$="-card-tags"]', side: 'right', part: 'Tag', desc: 'Tối đa 1 Promo + 1 Proof, 1 hàng.' },
      { n: 7, target: 'product-card-price', part: 'Giá', desc: 'Giá bán cuối, đậm, màu đen.' },
      { n: 8, target: '[data-id$="-card-delivery-6h"]', part: 'Badge giao 6h', desc: 'Listing: trái hàng cuối, khi SP giao được 6h.' },
      { n: 9, target: 'product-card-meta', side: 'right', part: 'Đánh giá · đã bán', desc: '★ điểm · số lượt bán, ẩn phần chưa có.' },
    ],
    content: [
      'Tên, ảnh, giá, % giảm, điểm đánh giá, lượt bán lấy từ catalog SP (THẬT — `products.json`). Tên hiển thị là `shortName` đã bỏ mã SP (QC 2026-10-19); tên đầy đủ dùng cho alt / aria / tooltip.',
      'Tag, label, badge 6h do hệ thống chọn theo rule (Note A, B) — KHÔNG để ngành hàng tự gắn tay từng card. Hiện tại quà / voucher / 6h là [Mock] băm theo id SP.',
      'Nhãn xếp hạng (`edge`: "Top 5 khuyến mãi HOT", "Sản phẩm vừa ra mắt"…) đến từ bảng xếp hạng catalog, quyết định tag Deal HOT / Proof.',
      'Khi bật “Tính năng nổi bật” ở listing, mỗi card lấy tối đa 3 thông số từ bảng `specList` thật. Ưu tiên thông số giúp so sánh trong ngành; thiếu thì dùng thông số hợp lệ tiếp theo, không tự bịa giá trị.',
    ],
    properties: [
      {
        title: 'Ảnh sản phẩm',
        body: [
          'Bắt buộc. Khung vuông 1:1, nền trắng, ảnh `object-contain` lề 6px.',
          'Vật thể chiếm 0,648 cạnh khung — ảnh từ 2 nguồn to nhỏ lệch nhau được phóng / canh giữa theo khung vật thể đã đo (`imageFit`, QC 2026-10-22).',
        ],
      },
      {
        title: 'Nhãn "Giảm x%"',
        body: ['Góc trên-trái ảnh, nền hồng nhạt chữ đỏ, bo dưới-phải 8. Chỉ hiện khi % giảm > 0.', 'Chữ "Giảm" 10px — ngoại lệ sàn 12px PO đã duyệt; số % 12px.'],
      },
      {
        title: 'Label chương trình — đè đáy ảnh (Note A)',
        body: [
          'Mỗi card CHỈ 1 trong 2 kiểu: chuỗi chip chung HOẶC 1 sticker chương trình riêng.',
          'Chuỗi chip cao 24, tối đa 3, luôn theo thứ tự Sự kiện toàn hệ thống (10.10, 11.11…) › Voucher › Quà. Thiếu cái nào thì dồn trái.',
          'Sticker chương trình riêng (hãng / ngành / SP): 1 ảnh rộng 100% khung × cao 30, đứng 1 mình.',
          'Mỗi campaign MKT làm thêm 1 label — PM gửi lại kích thước khi đổi.',
        ],
      },
      {
        title: 'Tên',
        body: ['14/20, tối đa 2 dòng rồi cắt "…". LUÔN giữ chỗ đủ 2 dòng (`min-h-10`) để giá các card cùng hàng thẳng nhau.'],
      },
      {
        title: 'Tag — dưới tên, cao 18 (Note B, RULE B QC 2026-10-23)',
        body: [
          'Tối đa 2 tag: 1 Promo đứng trước + 1 Proof đứng sau. Luôn 1 hàng, giữ cỡ gốc; thiếu chỗ thì cuộn ngang, KHÔNG xuống dòng.',
          'Promo (lấy 1): Flash Sale còn ≤ 2 giờ tới 0h (đồng hồ đỏ đếm ngược) › Quà [trị giá] › #Top 5 deal HOT (giảm > 20% hoặc xếp hạng khuyến mãi).',
          'Proof (lấy 1): #Top 5 bán chạy › #Sản phẩm mới.',
          'VD: SP có Quà + Deal HOT + Bán chạy + Mới → hiện Quà + #Top 5 bán chạy.',
        ],
      },
      {
        title: 'Giá',
        body: ['Bắt buộc. 16/20 đậm, màu đen (QC 2026-10-22 — card KHÔNG dùng giá đỏ; giá đỏ chỉ ở buybox / dòng gọn khi giảm > 20%).', 'Đẩy xuống đáy phần chữ (`mt-auto`) — card trong hàng cao bằng nhau thì giá thẳng hàng.'],
      },
      {
        title: 'Badge giao 6h · Đánh giá · đã bán',
        body: [
          'Listing / Khám phá: 1 hàng cao 24 — badge 6h trái, ★ điểm · đã bán phải. Hàng có badge mà hẹp < 168px → bỏ chữ "đã bán", giữ số (QC 2026-10-22).',
          'Trang chủ: chỉ ★ điểm · đã bán; 100% card trên trang chủ có giao 6h (QC 2026-10-21).',
          'Chưa có đánh giá → ẩn ★; chưa bán → ẩn số đã bán; cả 2 không có → ẩn hàng.',
        ],
      },
      {
        title: 'Tính năng nổi bật — chỉ lưới listing',
        body: [
          'Mặc định ẩn. Khi bật công tắc của listing, tối đa 3 dòng thông số xuất hiện dưới hàng giao 6h / đánh giá; card không đủ dữ liệu thì hiện số dòng có sẵn.',
          'Mỗi dòng có dấu ✓ xanh, chữ 12/16, giá trị đậm; nội dung dài cắt “…” và title giữ nhãn + giá trị đầy đủ. Nhóm Tivi ưu tiên Độ phân giải › Tần số quét › Hệ điều hành › Tấm nền.',
          'Biến thể row, mini và card trang chủ không có khối này.',
        ],
      },
    ],
    behavior: [
      { title: 'Mở PDP', body: ['Bấm ảnh hoặc tên → PDP. Nút "Mua ngay" KHÔNG có trên card (card để so, không chốt đơn).'] },
      { title: 'Rê chuột', body: ['Card nổi bóng `shadow-popover` 150ms. Lưới listing: ô so sánh hiện ra khi rê.'] },
      {
        title: 'So sánh (chỉ lưới listing)',
        body: [
          'Ô vuông 16 góc trên-phải: ẩn → hiện khi rê / focus bàn phím; màn cảm ứng LUÔN hiện (QC 2026-10-21).',
          'Đã chọn: góc trên-phải thành ô xanh có dấu ✓ + viền 2px xanh quanh card. Bấm lại để bỏ.',
          'Trang chủ, PDP KHÔNG có ô so sánh.',
        ],
      },
      { title: 'Đồng hồ Flash Sale', body: ['Đếm ngược tới 0h, tick mỗi giây — CHỈ chạy khi SP thuộc Flash Sale. Tag hiện khi còn ≤ 2 giờ, hết giờ thì tag tự ẩn.', 'Trang chủ không gắn tag Flash Sale (đã có khối Flash Sale riêng).'] },
      { title: 'Dạng row — bỏ khỏi "Sản phẩm đã xem"', body: ['Nút X 24 góc trên-phải, không mở PDP khi bấm X.'] },
      { title: 'Công tắc “Tính năng nổi bật”', body: ['Công tắc ở thanh sắp xếp listing bật / tắt toàn bộ lưới; mặc định tắt và ghi nhớ lựa chọn trong trình duyệt.', 'Card chỉ hiện các thông số có dữ liệu thật, tối đa 3 dòng.'] },
    ],
    screens: [
      { place: 'Listing — lưới SP', desktop: 'Cột tự xếp, tối thiểu 160px · khe 4', mobile: '2 cột · khe 4' },
      { place: 'Trang chủ — Gợi ý cho bạn', desktop: '6 cột · khe 8', mobile: '2 cột · khe 8' },
      { place: 'Trang chủ — Bán chạy / Mùa vụ', desktop: 'Dải cuộn 6 card', mobile: 'Dải cuộn 2,3 card (lộ mép card kế)' },
      { place: 'PDP — Tivi tương tự', desktop: '6 cột, không cuộn', mobile: 'Dải cuộn 2,2 card' },
      { place: 'Trang chủ — Sản phẩm đã xem', desktop: 'Dạng row, dải cuộn lộ 4,5 card', mobile: 'Dạng row, dải cuộn lộ 1,5 card' },
    ],
    screenNotes: [
      'Card co giãn theo cột, KHÔNG có bề ngang cố định. Dải cuộn để lộ mép card kế (2,2–2,3 card) báo còn nội dung.',
      'Mobile giữ đủ phần tử như desktop — chỉ rút "đã bán" khi hàng giao 6h hẹp dưới 168px.',
      'Khi bật “Tính năng nổi bật”, card cao thêm theo tối đa 3 dòng; lưới vẫn căn các card cùng hàng.',
    ],
    practices: [
      { topic: 'Giá thẳng hàng', do: 'Giữ chỗ đủ 2 dòng tên và đẩy giá xuống đáy — giá các card cùng hàng nằm trên 1 đường.', dont: 'Để tên 1 dòng co card lại làm giá nhảy lên xuống — khách mất đường so giá.', visual: 'align' },
      { topic: 'Số tag', do: 'Tối đa 2 tag: 1 Promo + 1 Proof, chọn theo thứ tự ưu tiên.', dont: 'Xếp 3–4 tag hoặc 2 tag cùng loại (Quà + Deal HOT) — tag mất giá trị, hàng tràn.', visual: 'tags' },
      { topic: 'Label đáy ảnh', do: 'Chọn 1 kiểu: chuỗi chip theo đúng thứ tự Sự kiện › Voucher › Quà, hoặc 1 sticker riêng.', dont: 'Ghép sticker với chip, hoặc đảo thứ tự chip theo ý ngành hàng.', visual: 'label' },
      { topic: 'Màu giá', do: 'Giá card màu đen, đậm — % giảm đã nói ở nhãn góc ảnh.', dont: 'Tô đỏ giá trên card — cả lưới đỏ rực, mất điểm nhấn.', visual: 'price' },
      { topic: 'Hành động trên card', do: 'Chỉ 1 lối chính (mở PDP) + tối đa 1 hành động phụ (so sánh / bỏ).', dont: 'Thêm nút "Mua ngay", tim, giỏ hàng chồng lên ảnh — che SP, dễ bấm nhầm trên mobile.', visual: 'action' },
      { topic: 'Xuống dòng', do: 'Thiếu chỗ thì cuộn ngang hàng tag, rút gọn "đã bán".', dont: 'Cho tag / hàng giao 6h xuống dòng — card cao lệch nhau, vỡ nhịp lưới.', visual: 'wrap' },
      { topic: 'Tính năng nổi bật', do: 'Chỉ hiện khi công tắc listing bật: tối đa 3 thông số thật, ưu tiên thông số giúp so sánh.', dont: 'Vẫn hiện thông số khi công tắc tắt hoặc điền giá trị đoán khi catalog thiếu dữ liệu.', visual: 'features' },
    ],
    specs: [
      { part: 'Khung card', value: 'Bo 16 · viền 1px border-light · nền trắng · rê: shadow-popover' },
      { part: 'Phần chữ', value: 'Lề 8 · khoảng cách dọc 6' },
      { part: 'Nhãn Giảm', value: 'Cao 22 · bo dưới-phải 8 · chữ 10 + 12' },
      { part: 'Label đáy ảnh', value: 'Chip cao 24 (43 / 42 / 43 rộng) · sticker cao 30' },
      { part: 'Tên', value: '14/20 · 2 dòng · cao tối thiểu 40' },
      { part: 'Tag', value: 'Cao 18 · khe 4 · Flash Sale nền cf-flash chữ trắng 12 đậm' },
      { part: 'Giá', value: '16/20 · đậm 600 · text-primary' },
      { part: 'Hàng cuối', value: 'Cao 24 · chữ 12 · sao 12 màu cf-star' },
      { part: 'Tính năng nổi bật', value: 'Tối đa 3 dòng · chữ 12/16 · khe 4 · vạch ngăn trên · chỉ khi bật ở listing' },
      { part: 'Ô so sánh', value: '16 bo 2 (chưa chọn) · 22 xanh action (đã chọn) · vùng bấm 36' },
    ],
    a11y: [
      {
        title: 'Cấu trúc tiêu đề',
        body: [
          'Card không tự mang thẻ tiêu đề — tiêu đề khối (h2 "Gợi ý cho bạn", "Tivi tương tự"…) nằm ở component cha.',
          'Tên SP là chữ thường 14/20; trình đọc màn hình đọc theo thứ tự: tên → tag → giá → đánh giá.',
        ],
      },
      {
        title: 'Bàn phím',
        body: [
          'Ô so sánh là `button role="checkbox"` có `aria-checked` + nhãn "So sánh / Bỏ so sánh {tên SP}"; Tab tới thì hiện ra (focus-visible) dù chưa rê chuột.',
          'Nút X dạng row có nhãn "Xóa {tên SP} khỏi danh sách đã xem".',
          'Viền focus dùng rule chung 2px màu action — card không tự vẽ focus ring.',
        ],
        status: 'CHƯA ĐẠT: lối mở PDP (ảnh, tên, dòng mini) đang là `div onClick` — không Tab tới được, không có vai trò link. Cần đổi sang `<a href>` bọc ảnh + tên khi nối router thật.',
      },
      {
        title: 'Văn bản thay thế',
        body: [
          'Ảnh SP: `alt` = tên đầy đủ (có mã SP), không dùng tên rút gọn.',
          'Tag / chip / sticker là ảnh SVG nên có `alt` nói đúng nội dung ("#Top 5 bán chạy", "Có voucher", "Sale 10.10").',
          'Tag Flash Sale có `aria-label` "Flash Sale còn HH:MM:SS"; số đã bán có `aria-label` đọc đủ "22k+ đã bán" kể cả khi chữ "đã bán" bị rút gọn.',
        ],
      },
      {
        title: 'Tương phản & cỡ chữ',
        body: [
          'Nhãn "Giảm x%" chữ đỏ trên hồng 4,6:1 · Flash Sale chữ trắng trên cam 4,6:1 · giá đen 12,6:1 — đạt AA.',
          'Chữ "Giảm" 10px là ngoại lệ PO duyệt (sàn 12px); không thêm chữ 10px ở chỗ khác trên card.',
        ],
      },
      {
        title: 'Chuyển động',
        body: ['Đồng hồ Flash Sale chỉ tick khi SP thuộc Flash Sale. Rê card chỉ đổi bóng 150ms — không phóng to, không trượt.'],
      },
    ],
  },
};
