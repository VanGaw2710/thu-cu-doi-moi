/**
 * Tab "Rule" (tài liệu) ở trang `/patterns/{slug}` — user chốt 2026-10-28: mỗi component nói rõ DÙNG ĐỂ LÀM GÌ, XUẤT HIỆN Ở ĐÂU, RULE HIỂN THỊ.
 * Nguồn: JSDoc + comment QC trong source · `dmx/rule-notes.js` (Note rule hiển thị — QC 2026-10-23) · `dmx-theme.css` · BRD trong prototype DMX-AI-UI.
 * Giá trị đã chốt (QC / BRD / PO) ghi kèm mốc — đổi rule ở đây là đổi tài liệu, KHÔNG đổi code; sửa code thì sửa rule tương ứng.
 * `sections[id]` = rule riêng của 1 biến thể (khớp `PATTERNS[].sections[].id`) — hiện trên cùng tab Rule của mục đó.
 */

export interface RuleGroup {
  title: string;
  items: string[];
}

export interface ComponentRule {
  /** Dùng để làm gì — 1–2 câu */
  purpose: string;
  /** Xuất hiện ở đâu trên 3 trang chốt (#/home · #/listing/tivi · #/pdp/3041094002208) */
  usedOn: string[];
  /** Rule hiển thị chung cho mọi biến thể */
  groups: RuleGroup[];
  /** Rule riêng từng biến thể — key = id section */
  sections?: Record<string, string[]>;
}

import { CART_RULES } from './rules-cart';
import { AUTH_RULES } from './rules-auth';

// Rule nút dùng chung Core Flow (dmx-theme.css, QC 2026-10-14 → 10-19)
const BUTTON_RADIUS = 'Nút có chữ KHÔNG pill — bo theo cao: ≤ 36 → 8 · 40 → 10 · 44 / 48 → 12 · 56 → 16. Nút chỉ có icon (rộng = cao) vẫn tròn (QC 2026-10-19).';

// ── Trang mẫu (QC 2026-10-29 — user: "copy 1 phát toàn bộ UI trang, chỉ tương tác được theo mô tả của người dùng")
const TEMPLATE_RULE = (page: string, flow: string): ComponentRule => ({
  purpose: `Dựng sẵn toàn bộ UI ${page} để copy sang dự án khác làm 1 luồng — chỉ khu vực của luồng đó tương tác được.`,
  usedOn: [`Dự án khác dựng luồng có ${page} — vd ${flow}`],
  groups: [
    {
      title: 'Vùng tương tác',
      items: [
        'Mặc định cả trang đóng băng: vùng không nằm trong `active` gắn `inert` — vẫn hiển thị y nguyên, không bấm / rê / focus / gõ phím được.',
        'Chuyển động tự chạy (dải chính sách, rail tự cuộn, đồng hồ Flash Sale, video livestream, chữ chạy) VẪN CHẠY ở vùng đóng băng (user chốt 2026-10-29).',
        'Không đánh dấu vùng đang mở — trang trông giống hệt trang thật (user chốt 2026-10-29).',
        '`active={\'all\'}` mở hết. Id vùng cố định (bảng Vùng) — đổi id là vỡ code của dự án đã copy.',
      ],
    },
    {
      title: 'Điều hướng',
      items: [
        'Trang mẫu KHÔNG tự chuyển trang: mọi bấm dẫn sang trang khác trong vùng đang mở (link, chọn SP, chọn ngành, Mua ngay…) gọi `onNavigate(href)` — dự án bên kia tự nối router (user chốt 2026-10-29).',
        'href theo route của prototype: `#/listing/{ngành}` · `#/pdp/{id}` · `#/search?q=` · `#/cart` … Link ngoài (vd dienmayxanh.com) cũng đi qua `onNavigate`. Link neo trong trang (`#pdp-reviews`) giữ nguyên.',
        'Không truyền `onNavigate` → link chạy như thường, callback không làm gì.',
      ],
    },
    { title: 'Dữ liệu', items: ['SP THẬT từ catalog prototype; phần trạng thái (lịch sử xem, quà, voucher, giao 6h, đánh giá) là [Mock] tất định như prototype.'] },
  ],
});

export const RULES: Record<string, ComponentRule> = {
  // ── Popup · Bottom sheet dùng chung (QC 2026-11-05) — port dmx/dmx-sheet.js
  BottomSheet: {
    purpose: 'Khung lớp phủ trượt từ đáy cho thao tác phụ không rời trang (chọn, xem chi tiết, form ngắn) — mobile-first, thay modal (Design Principle 5).',
    usedOn: ['Giỏ hàng · Thanh toán: mọi popup (qua CartSheet = BottomSheet desktopPopup)', 'Dùng được mọi trang — KHÔNG mở từ card generative trong khung chat Trợ lý (§12)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'CHỈ dùng trên mobile (QC UI 2026-11-17). Desktop dùng Popup — hoặc `desktopPopup` để cùng 1 component tự đổi.',
          'Lớp nền đen 45% · khung trắng full ngang bo 28 hai góc trên · cao tối đa 85% màn hình.',
          'Header DÍNH (không cuộn): thanh nắm 40×4 · tiêu đề 18/600 · nút X 32 · mô tả 13 xám (tuỳ chọn). Thân cuộn riêng (`overscroll-contain`) — thanh cuộn CHỈ trong thân, không đè header / đáy (QC UI 2026-11-17). Đáy cố định ngoài vùng cuộn, kẻ trên — nhiều nút xếp 1 hàng chia đều, 1 nút full ngang.',
          '`desktopPopup`: từ `lg` thành Popup giữa màn hình rộng 480 bo 24, ẩn thanh nắm (cách Giỏ hàng / Thanh toán desktop).',
        ],
      },
      {
        title: 'Hành vi (prototype QC 2026-11-03, theo rule sheet Khuyến mãi PDP QC 2026-10-21 đợt 6)',
        items: [
          'Mở: nền hiện dần 180ms · khung trượt lên 200ms. Đóng (X · bấm nền · Esc): khung trượt xuống 220ms, nền trong dần — xong mới gọi `onClose`.',
          'Kéo header / thanh nắm xuống > 80px hoặc vuốt nhanh (> 24px, > 0,5px/ms) → đóng; chưa đủ → bật về 200ms. Bấm trúng nút / ô nhập trong header không tính kéo. Dạng popup không kéo.',
          '`prefers-reduced-motion`: bỏ hiệu ứng, đóng ngay.',
        ],
      },
    ],
  },
  Popup: {
    purpose: 'Hộp thoại giữa màn hình cho nội dung ngắn cần dừng luồng — xác nhận, thông báo, chi tiết trên desktop.',
    usedOn: ['Giỏ hàng / Thanh toán desktop (dạng popup của CartSheet)', 'Mọi trang khi cần xác nhận — trên mobile ưu tiên BottomSheet'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Rộng 480 (mobile co theo màn, lề 16) · bo 24 · cao tối đa 85% · nền đen 45%. Cùng khung BottomSheet: header dính (tiêu đề 18/600 + mô tả + X) · thân cuộn · đáy cố định, nút chia đều 1 hàng.',
          'Không thanh nắm, không kéo đóng. Không có thân (chỉ hỏi xác nhận) → chỉ header + đáy.',
        ],
      },
      { title: 'Hành vi', items: ['Mở hiện dần + nhích lên 180ms · đóng (X · bấm nền · Esc) mờ dần 220ms rồi gọi `onClose`. Giảm chuyển động → đóng ngay.'] },
    ],
  },
  HomeTemplate: TEMPLATE_RULE('trang chủ', '"Trang chủ > Máy cũ" → active={[\'used\']}'),
  ListingTemplate: TEMPLATE_RULE('trang ngành tivi', '"Lọc tivi > chọn SP" → active={[\'filter\', \'products\']}'),
  PDPTemplate: TEMPLATE_RULE('trang chi tiết sản phẩm', '"Chọn quà > Mua ngay" → active={[\'buybox\', \'buybar\']}'),
  CartTemplate: TEMPLATE_RULE('trang Giỏ hàng', '"Áp mã > Đặt mua" → active={[\'lines\', \'coupon\', \'total\']}'),
  CheckoutTemplate: TEMPLATE_RULE('trang Thanh toán', '"Chọn gói giao > Đồng ý > Thanh toán" → active={[\'shipments\', \'payment\', \'consent\', \'total\']}'),
  OrderTemplate: TEMPLATE_RULE('trang Thankyou', '"Đổi phương thức / Về trang chủ" → active={[\'payment\', \'actions\']}'),
  ...CART_RULES,
  ...AUTH_RULES,

  ProductCard: {
    purpose: 'Thẻ sản phẩm (OSP) dùng chung mọi nơi liệt kê SP — giúp khách so giá, ưu đãi, độ tin cậy trong 1 cái nhìn rồi bấm vào PDP.',
    usedOn: ['Trang chủ: Gợi ý cho bạn, Mùa vụ, Bán chạy, Flash Sale (lưới) · Sản phẩm đã xem (ngang)', 'Listing tivi: lưới sản phẩm', 'Listing điện thoại TGDĐ: lưới + hàng biến thể (QC 2026-11-29)', 'PDP: Mua kèm / SP liên quan', 'Khung chat Trợ lý: dòng gọn'],
    groups: [
      {
        title: 'Hàng biến thể — điện thoại TGDĐ (QC 2026-11-29)',
        items: [
          'Tên card 1 dòng, chỉ tên máy — dung lượng + màu chuyển xuống hàng biến thể.',
          'Chip dung lượng cao 20 bo 4, chữ 11/14: bản đang xem viền + chữ đen, còn lại viền xám nhạt chữ xám. Nhãn RAM/ROM dài → tối đa 2 chip, còn lại 3; luôn giữ bản đang xem.',
          'Chấm màu 14px màu THẬT, tối đa 5 + "+n"; màu đang xem có vòng trắng 1px + vòng đen 1px.',
        ],
      },
      {
        title: 'Label — đè đáy ảnh (Note A, QC 2026-10-23)',
        items: [
          'Mỗi card CHỈ dùng 1 trong 2 kiểu label.',
          'Chương trình riêng (hãng / ngành / SP): 1 label dài hiển thị 1 mình, rộng 100% ô ảnh × cao 30px (ảnh gốc 663×100).',
          'Chương trình chung: chuỗi tối đa 4 label nhỏ cao 24px, luôn theo thứ tự Sự kiện chung toàn hệ thống (10.10, 11.11, Black Friday… 43×24) › Voucher (PMH đã áp / tự add, 42×24) › Quà (có quà đi kèm, 43×24) › Trả chậm 0% (43×24, QC 2026-11-06). Thiếu cái nào thì dồn trái; ô ảnh hẹp hơn 171px thì mọi chip co cùng tỉ lệ (QC 2026-11-11).',
          'Mỗi campaign MKT làm thêm 1 label riêng — PM gửi lại kích thước khi đổi.',
          'Hiện tại [Mock]: SP không voucher và không quà → label chương trình riêng (sticker); còn lại → chuỗi chip.',
        ],
      },
      {
        title: 'Tag — hàng dưới tên, cao 18px (Note B, RULE B QC 2026-10-23)',
        items: [
          'Tối đa 2 tag / card: 1 Promo + 1 Proof. Promo đứng trước, Proof đứng sau.',
          'Promo (giá trị / thời gian ưu đãi), lấy 1 theo ưu tiên: Flash Sale còn ≤ 2 giờ (đồng hồ đỏ đếm ngược tới 0h) › Quà [trị giá] › #Top 5 deal HOT (giảm > 20% hoặc xếp hạng "khuyến mãi").',
          'Proof (nhiều người quan tâm / mới), lấy 1 theo ưu tiên: #Top 5 bán chạy › #Sản phẩm mới.',
          'VD: SP có Quà + Deal HOT + Bán chạy + Mới → hiện Quà + #Top 5 bán chạy.',
        ],
      },
      {
        title: 'Ưu đãi cạnh giá — icon loại ưu đãi (QC 2026-11-05)',
        items: [
          'Prop `deal` (voucher · bundle) → icon Voucher ngay sau giá; giá card VẪN là giá bán (prototype mặc định tắt chế độ "PMH theo mức giỏ"). Bật `dealApplied` mới trừ phiếu theo mức giỏ 500k / 1,5tr / 3,5tr (`dealPrice`) — đối chiếu 2026-11-17.',
          'Icon: Voucher = đã áp phiếu mua hàng (không phân loại PMH đích danh / PMH theo mức giỏ) · Promotion = đã áp khuyến mãi giảm tiền · BundleDeals = áp đồng thời cả hai. Cùng icon dòng "Đã áp dụng …" dưới giá PDP.',
          'Phạm vi (`dealOf`, `@/data/dmx-ds/coreflow/deal`): khối Sản phẩm nổi bật trang chủ — 100% SP · trang ngành hàng — 70% SP · nơi khác KHÔNG truyền `deal`. Trong phạm vi chia 40% cả hai · 30% chỉ phiếu · 30% chỉ khuyến mãi (xếp hạng mã băm trong từng ngành, DỰNG).',
          'Khách chưa đăng nhập: phiếu không tự áp → BundleDeals thành Promotion, Voucher thành không ưu đãi (`dealOf(p, scope, false)`).',
          'Bỏ nhãn chữ "Đã trừ PMH x" dưới giá — chỉ dùng icon.',
        ],
      },
      {
        title: 'Giá · đánh giá · giao hàng',
        items: [
          'Nhãn "Giảm x%" góc trên-trái ảnh CHỈ khi có giảm. Giá bán màu đen (QC 2026-10-22), giá gạch đi kèm khi có giảm.',
          'QC 2026-11-12: giá cuối CHỈ trừ voucher → icon cạnh giá chỉ còn Voucher 18px (`product-card-price-voucher`), KHÔNG tooltip. `deal` = voucher / bundle → giá trừ phiếu + icon; promotion → giá bán, không icon (thay rule 3 icon QC 2026-11-05 ở trên).',
          'Hàng cuối: ★ điểm · "đã bán". Có badge giao 6h thì rút gọn "đã bán" cho vừa hàng.',
          'Tên tối đa 2 dòng, giữ chỗ đủ 2 dòng để giá các card thẳng hàng.',
          'Ảnh phóng theo khung vật thể đã đo để SP từ 2 nguồn ảnh to nhỏ đều nhau (QC 2026-10-22).',
        ],
      },
    ],
    sections: {
      'grid-listing': [
        'Nút chữ "+ So sánh" cuối thẻ, cách badge 6h 8px (QC 2026-11-10) — đã chọn: "✓ Đã thêm so sánh" + viền xanh 2px quanh thẻ. Có nút chữ thì ẨN checkbox góc ảnh (QC 2026-11-16 #16).',
        'Có hàng giao 6h (~60% SP, [Mock]).',
        'Tag Flash Sale bật khi SP thuộc Flash Sale và còn ≤ 2 giờ.',
      ],
      'grid-listing-feats': [
        'Khối "Tính năng nổi bật" NGOÀI card (QC 2026-11-04): chui ra từ dưới mép card (card đè lên, khung cắt -16px), trượt xuống 300ms đồng thời khung giãn 0fr → 1fr để lưới không nhảy (QC 2026-11-10).',
        'Nền primary-50 `brand-subtle` #E3F1FE · tiêu đề 12/16 đậm · tối đa 3 dòng chấm đầu dòng, cắt chữ 1 dòng.',
        'Thuật ngữ có giải thích (4K, 120Hz, OLED, webOS…) → rê / focus hiện tooltip nền tối (họp SEO 2026-11-10, câu chữ DỰNG chờ ONLINE duyệt); không có → `title` nhãn đầy đủ.',
      ],

      'grid-home': ['KHÔNG có ô so sánh.', 'KHÔNG gắn tag Flash Sale — trang chủ đã có khối Flash Sale riêng (QC 2026-10-22).', '100% card có badge giao 6h (QC 2026-10-21).', 'Tab "Tất cả" Gợi ý cho bạn: mỗi ngành lớn lấy 3 SP (ưu tiên Quà hấp dẫn › Deal HOT, kèm tag Proof), xếp ngẫu nhiên; "Xem thêm" mở 12 SP kế tiếp cùng rule (Note D).'],
      row: ['Khối "Sản phẩm đã xem" trang chủ: ảnh 80px · tên 2 dòng · giá — không tag, không label.', 'Nút X bỏ SP khỏi danh sách.'],
      mini: ['Dòng gọn trong sheet / khung chat Trợ lý: ảnh · tên 2 dòng · giá. Bấm cả dòng mở PDP.'],
    },
  },

  CoreHeader: {
    purpose: 'Đầu trang mọi màn hình Core Flow: tìm kiếm, giỏ hàng, tài khoản và lối vào 9 ngành hàng.',
    usedOn: ['Trang chủ · Listing · PDP — luôn ở đầu trang'],
    groups: [
      { title: 'QC 2026-11-09', items: ['Desktop cuộn xuống → ẩn dải ngành (#12), cuộn lên hiện lại.', 'Mega menu rộng 1248, cột chia đều (#14).', 'Ô 8 "Máy cũ" · ô 9 "Dịch vụ/Tiện ích" (data `CORE_HEADER_BAR`).'] },
      {
        title: 'Bố cục',
        items: [
          'Hàng 1 nền xanh brand: logo (desktop đầy đủ / mobile dấu tròn) · ô tìm kiếm giãn hết chỗ, chạy chữ gợi ý · Giỏ hàng (badge số SP; desktop ghi chữ) · tài khoản.',
          'Hàng 2 (desktop, cao 40): 9 ngành — icon 20 + chữ 14 + mũi tên; rê mở mega menu trắng nhiều cột + chip kênh, canh trái theo ngành đang mở.',
          'Mobile ẩn hàng 2 (QC 2026-10-27).',
        ],
      },
      {
        title: 'Hiển thị',
        items: [
          'Ô tìm kiếm, chip tài khoản, nút Giỏ hàng được phép pill (QC 2026-10-19 / 10-22). Chip kênh trong mega bo 8 theo rule nút.',
          'Bấm ô tìm kiếm chuyển sang trang Tìm kiếm riêng (#/search) — không mở panel tại chỗ.',
        ],
      },
    ],
    sections: {
      mega: ['Mega menu (desktop): rê 1 ngành ở hàng 2 → bảng trắng nhiều cột + chip kênh, canh trái theo ngành đang mở.'],
      menu: ['Menu tài khoản: mở khi rê / bấm chip tài khoản (đã đăng nhập).'],
      'logged-in': ['Tài khoản = icon voucher (badge số phiếu) + tên + khu vực; rê mở menu tài khoản.'],
      guest: ['Tài khoản = nút trắng "Đăng nhập".'],
    },
  },

  CoreFooter: {
    purpose: 'Chân trang: tổng đài hỗ trợ, thông tin công ty, chính sách và dòng pháp lý.',
    usedOn: ['Trang chủ · Listing · PDP — cuối trang'],
    groups: [{ title: 'Hiển thị', items: ['3 cột tự xếp (tối thiểu 200px / cột): Tổng đài hỗ trợ (số gọi được) · Về công ty · Thông tin khác.', 'Link chính sách là chữ trình bày như prototype — chưa có trang đích.'] }],
  },

  CoreBottomNav: {
    purpose: 'Điều hướng chính trên mobile: Trang chủ · Danh mục · Trợ lý · Thông báo · Tài khoản.',
    usedOn: [
      'Mobile (< lg) trên Trang chủ · Trang ngành (prototype: cả Danh mục · Thông báo · Tài khoản) — nổi đáy màn hình',
      'KHÔNG hiện: trang chi tiết sản phẩm (QC 2026-11-05, thay QC 2026-11-02 — thanh mua 2 dòng nằm sát đáy) · Giỏ hàng · Thanh toán · Thankyou · Trợ lý · Đăng nhập · desktop',
    ],
    groups: [
      { title: 'Tài khoản (QC 2026-11-10)', items: ['Mặc định đã đăng nhập "A. Khang" (DỰNG). `userName={null}` = chưa đăng nhập.'] },
      {
        title: 'Hiển thị',
        items: [
          'Thẻ pill nổi cách trái / phải 12px, đáy 16px; nền trắng đặc + viền mảnh, không đổ bóng (QC 2026-10-21).',
          '5 mục chia đều; mục đang chọn = nền xanh pill trượt giữa các mục + icon solid + chữ trắng đậm. Được phép pill (data-pill-ok).',
          'Trợ lý chỉ có mascot 40px, không chữ. Thông báo có badge số chưa đọc.',
        ],
      },
    ],
  },

  CoreQuiz: {
    purpose: '"Tư vấn nhanh" cho khách chưa biết chọn tivi nào: 5 câu → 3 model hợp nhất.',
    usedOn: ['Listing tivi: dưới hàng nhu cầu (nút "Tư vấn nhanh" mở lại TẠM ẨN từ QC 2026-11-03 — đóng rồi thì không mở lại trên trang)'],
    groups: [
      {
        title: 'Luồng',
        items: [
          'Giới thiệu → 5 câu chọn nhanh (thanh tiến độ, "Bỏ qua") → 3 model + nút "So sánh 3 model".',
          'Chấm điểm: lọc theo ngân sách rồi chấm tấm nền · tần số quét · cỡ · đánh giá (cùng công thức prototype `quizResult`).',
          'Nội dung bước mới mờ dần vào (QC 2026-10-18); tắt khi khách bật giảm chuyển động.',
          BUTTON_RADIUS,
        ],
      },
    ],
    sections: { question: ['Đang trả lời: thanh tiến độ 5 bước, 3 lựa chọn, "Bỏ qua" để nhảy câu.'], result: ['Kết quả: 3 model chấm điểm cao nhất + "So sánh 3 model" (nút cao 48 bo 12).'] },
  },

  PDPBuybox: {
    purpose: 'Cột mua hàng PDP: chốt phiên bản, thấy đủ "Tổng dự kiến bạn trả" (không phí ẩn) và mọi ưu đãi trước khi mua.',
    usedOn: ['PDP: cột phải desktop (400px) · dưới gallery trên mobile'],
    groups: [
      {
        title: 'Thứ tự khối',
        items: [
          'Phiên bản (nếu SP có ≥ 2) › Giá + giao 6h › Khuyến mãi › Đăng nhập nhận phiếu (khi chưa đăng nhập) › Cam kết › Ưu đãi thanh toán › Gói dịch vụ (+ khung treo).',
          'Không có dòng "Giao tới … · Đổi địa chỉ" — prototype ẩn từ QC 2026-10-20.',
          'QC 2026-11-24 (PO): gỡ khối "Mua kèm cho máy này" dưới thẻ · khung KM có dòng hạn áp dụng · Dịch vụ vượt trội theo Figma ServiceBundle (radio, 3 kiểu thẻ).',
        ],
      },
      {
        title: 'Tính tiền (Full-Cost Transparency)',
        items: [
          'Tổng dự kiến = giá phiên bản + phí giao + gói dịch vụ + gói 1 đổi 1 + món mua kèm − KM đã chọn − phiếu trong ví.',
          'Mỗi dòng trong bảng phí có giải thích. Đổi phiên bản bỏ khung treo đã chọn (khung không còn chắc hợp cỡ mới).',
        ],
      },
    ],
    sections: {
      'logged-in': ['Đã đăng nhập: 2 phiếu trong ví tự áp giảm 300.000đ vào tổng dự kiến; bảng phí có dòng trừ phiếu, nút mời đăng nhập được ẩn.'],
      addons: ['`withAddons`: thêm khối "Mua kèm cho máy này" + "Siêu thị trưng bày gần bạn" dưới buybox.'],
    },
  },
  BuyboxVariantPicker: {
    purpose: 'Chọn phiên bản (cỡ màn hình, dung tích…) — giá buybox đổi theo phiên bản.',
    usedOn: ['PDP buybox — CHỈ khi SP có ≥ 2 phiên bản (SP mẫu tivi 43" chỉ 1 nên không hiện)'],
    groups: [
      {
        title: 'Hiển thị (QC 2026-11-12 · 11-16)',
        items: [
          'Thẻ trắng bo 20 riêng trên khối giá. Tiêu đề trục 13/600, KHÔNG kèm "· {đang chọn}" (QC 2026-11-12).',
          'Phiên bản 1 HÀNG cuộn ngang (thay lưới 3 cột): ô tên 13/600 + giá 12, cao ≥ 48 bo 12; đang chọn viền xanh 2px, chưa chọn viền xám 1px. Hết hàng: chữ mờ + badge "Hết hàng" đỏ nền trắng đè lên viền trên thẻ (QC 2026-11-17 — thẻ thấp lại, trước là dòng thứ 3), bấm không đổi.',
          'Tràn → chevron tròn 28 hai bên, CHỈ hiện khi còn chỗ cuộn về phía đó; bấm cuộn 70% bề ngang. Vuốt (cảm ứng) / kéo chuột (desktop) để cuộn — kéo > 4px không tính là bấm (QC 2026-11-16 #9).',
          'SP > 1 màu (điện thoại, tai nghe, camera — màu THẬT staging): dải "Màu sắc" cùng cách cuộn, chip bo tròn chấm màu 16 + tên. Chọn màu chỉ là state buybox, không đổi giá / ảnh.',
          '≤ 1 phiên bản và ≤ 1 màu → không render.',
        ],
      },
    ],
    sections: { colors: ['iPhone 17 Pro Max (THẬT staging #/pdp/0131491004723): 4 dung lượng + 3 màu.'] },
  },
  BuyboxPrice: {
    purpose: 'Cho khách thấy số tiền thật phải trả và vì sao ra số đó (Full-Cost Transparency).',
    usedOn: ['PDP: đầu thẻ buybox'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'KHÔNG còn nhãn "Tổng dự kiến bạn trả" (QC 2026-11-16 đợt 4 #1, có tab hay không) — chỉ nhãn kịch bản "Giá dự kiến" / "Mua giá thường" (12 đậm viết hoa).',
          'Giá 20/26 semibold; giảm > 20% → cỡ 26/32 (QC 2026-10-16). Màu ĐỎ CHỈ khi kịch bản bán hàng còn hiệu lực (Flash sale / Ưu đãi online / xả kho còn suất, còn hạn; không kịch bản → SP Flash sale) — hết suất / hết hạn / giá thường → ĐEN (QC 2026-11-16 đợt 4 #2, prop `red`; trước: đỏ khi giảm > 20%). Giá gạch + % đỏ chỉ khi có giảm.',
          'Dòng xanh link + icon Voucher sát hàng giá: 1 câu "Đã áp dụng ưu đãi" khi có khuyến mãi giảm tiền HOẶC phiếu tự áp (QC 2026-11-12 — thay 3 trạng thái khuyến mãi / voucher / cả hai). Không có → ẩn.',
          'Nút chevron tròn cạnh giá (thay hàng "Chi tiết giá", QC 2026-10-20) mở bảng chi tiết dạng OVERLAY — không đẩy các dòng dưới (QC 2026-10-21).',
          'Bảng chi tiết: mỗi dòng có icon (i), bấm → tooltip nền tối giải thích (F23) · dòng "Tạm tính" · ghi chú vật tư phát sinh. Esc / bấm ngoài để đóng.',
          'Buybox PDP: dòng chọn giao hàng KHÔNG nằm trong khối giá — `PDPBuybox` đặt `ScenarioDeliveryInfo` 1 dòng DƯỚI khối Khuyến mãi, `BuyboxPrice` truyền `eta={false}` (QC UI 2026-11-17). Prop `ship` chỉ còn cho PDPScenario.',
          'Không có `ship` (cha chưa giữ state giao, vd trạng thái "Chỉ bán online" của PDPScenario) → dòng giao cũ: badge "6h" đậm (QC 2026-10-14/21) + "Dự kiến trước HH:MM hôm nay" (giờ hiện tại + 4h); quá 21:00 → "Nhận trước 12:00 ngày mai". Đặt trước (`etaOverride`) luôn là dòng badge.',
          'Dòng "Đã gồm giao lắp · …" và "Giao tới … · Đổi địa chỉ" prototype đang ẩn → không hiển thị.',
        ],
      },
    ],
    sections: {
      hot: ['Giảm > 20%: giá cỡ 26/32, tracking -0,9, VẪN màu đen — giá đỏ chỉ trong kịch bản bán hàng (`red`, PDPScenario) — QC UI 2026-11-17.'],
      voucher: ['Đang chọn giảm tiền + có phiếu: "Đã áp dụng ưu đãi"; bảng phí có dòng "Khuyến mãi · …" và "Phiếu mua hàng (2)" trừ tiền.'],
      'voucher-only': ['Chọn quà (không giảm tiền) + có phiếu: vẫn "Đã áp dụng ưu đãi".'],
      detail: ['Bảng chi tiết mở: nổi dưới hàng giá, bo 16, đổ bóng; hộp trong nền nhạt bo 12.'],
      why: ['Giải thích 1 dòng: tooltip nền tối chữ trắng 12/17 ngay dưới dòng, bấm ngoài để đóng.'],
    },
  },
  BuyboxPromoList: {
    purpose: 'Cho khách thấy nhanh mình được nhận những khuyến mãi gì, và đổi quà ngay tại buybox. Khung chỉ tóm tắt, popup mới liệt kê đủ.',
    usedOn: ['PDP buybox — ngay dưới dòng chip phiếu, trên khối "Ưu đãi có điều kiện" (BuyboxCondPromo)'],
    groups: [
      {
        title: 'Dòng hạn áp dụng (QC 2026-11-24 #4, PO)',
        items: ['Cuối khung: "Giá và khuyến mãi dự kiến áp dụng đến 23:59 | dd/mm" — 12/16 chữ phụ. Ngày = hôm nay (DỰNG, chưa có hạn thật theo CTBH) · prop `deadline` truyền ngày khác, `null` ẩn.'],
      },
      {
        title: 'Số dòng (QC 2026-11-10 — PO B1 giữ cắt dòng QC 2026-11-02)',
        items: [
          'Khung hiện TỐI ĐA 3 dòng (tính cả dòng chọn 1). Quá 3 → CẮT, dòng 3 = KM thứ 3 theo thứ tự ưu tiên (QC 2026-11-12 #5: bỏ dòng "Xem thêm M khuyến mãi") — phần còn lại xem qua "Xem chi tiết".',
          'VD mặc định: chọn 1 + 12 phiếu = 2 dòng. Thêm 1 quà + 1 may rủi → dòng 2 quà, dòng 3 PMH gom; may rủi chỉ ở popup.',
        ],
      },
      {
        title: 'Thứ tự trong khung (BRD khung KM 10/11 — PO duyệt 2026-11-10, thay 7 mức QC 2026-11-02)',
        items: [
          '1 — Chọn 1 (giảm tiền / chọn quà): LUÔN dòng 1, CHỈ ghi lựa chọn đang chọn (mặc định Giảm tiền) — không kèm "Giá X", không ghi "Đang chọn … · hoặc …" (PO thay B2 của BRD 8.3).',
          '2 — Quà đi kèm (không cần chọn) · 3 — Phiếu mua hàng: gom 1 dòng "Tặng N phiếu mua hàng · Cao nhất X" (KHÔNG cộng tổng; 1 phiếu thì ghi nguyên tên) · 4 — May rủi (trúng thưởng, quay số, bốc thăm): gom 1 dòng ("{n} cơ hội trúng thưởng", 1 KM thì nguyên văn) · 5 — Mua nhiều / Khác: dòng chữ cuối khung (QC 2026-11-12 #7).',
          'Cùng mức → giá trị danh nghĩa lớn đứng trước; bằng nhau giữ thứ tự ngành hàng khai báo.',
          'RA KHỎI khung: thu cũ → khối "Ưu đãi có điều kiện" (BuyboxCondPromo) · mua kèm ẩn (trùng khối Mua kèm, QC 2026-11-12 #6) · KM thanh toán online → Ưu đãi thanh toán (#14) · dịch vụ tặng kèm (công lắp đặt, vật tư, vệ sinh máy…) → TODO gộp vào Gói an tâm (BRD C2, chưa thiết kế) · ưu đãi thanh toán → Ưu đãi thanh toán.',
          'SP có NHIỀU nhóm chọn 1 → mỗi nhóm 1 dòng ở vị trí 1…n (PO A5) — CHƯA dựng, data hiện tối đa 1 nhóm.',
        ],
      },
      {
        title: 'Hiển thị (QC 2026-10-27 đợt 9–15 · 2026-11-02 / 11-03 / 11-10)',
        items: [
          'Khối nền xanh nhạt bo 12. Tiêu đề "Khuyến mãi" + link "Xem chi tiết ›" góc phải LUÔN hiện (QC 2026-11-16 #8 — khung chỉ là bản rút gọn). KHÔNG hiện "Tiết kiệm ngay X".',
          'Mỗi dòng = 1 dải phiếu: ô số 32 (số trong vòng trắng) · răng cưa · thân gradient đậm → nhạt, chữ trắng 13 đậm. Chữ dài hơn khung tự cuộn ĐỒNG BỘ mọi dải 30px/s, nghỉ 1,5s 2 đầu; khách vuốt / lăn / kéo → dừng 4s (QC 2026-11-12 #12–13).',
          'MỌI dải (trừ dải chọn 1) là NÚT → mở popup chi tiết (QC 2026-11-16 #8, trước: chỉ dòng gom). Không icon — QC 2026-11-05.',
          'Dải chọn 1: lựa chọn giảm tiền ghi nguyên nhãn; quà chỉ khác màu gộp "{tên quà} (chọn màu)". Bấm → danh sách radio NỔI rộng bằng dải (ảnh quà 40 / icon phiếu cho giảm tiền, KHÔNG ghi giá) — bấm ngoài / Esc / chọn xong thì đóng.',
          'Dòng "Chọn quà khác" (animation trượt xuống) dưới dải 1 chỉ hiện lần đầu vào PDP của SP đó — giữ để khách nhận ra dải đã chọn sẵn, bấm để đổi; mở danh sách 1 lần → ẩn hẳn cho SP đó (nhớ theo SP).',
        ],
      },
    ],
    sections: {
      default: ['Chọn 1 + 12 phiếu mua hàng = 2 dòng (dịch vụ vệ sinh máy + thu cũ đã ra khỏi khung) + link "Xem chi tiết" ở tiêu đề.'],
      gift: ['Đang chọn quà: 2 lựa chọn cùng loa chỉ khác màu → dải ghi "Loa Bluetooth Marshall (chọn màu)" (không kèm giá — QC 2026-11-05).'],
      overflow: ['3 đơn vị (quà · PMH · may rủi) cho 2 chỗ → dòng 2 quà + dòng 3 PMH gom; may rủi bị cắt, xem qua "Xem chi tiết".'],
      nopick: ['Không có nhóm chọn 1 → 3 chỗ: Quà → PMH (1 phiếu ghi nguyên tên) → "2 cơ hội trúng thưởng" (gom). Dịch vụ lắp đặt + thu cũ không lên khung.'],
      priority: ['Khai báo lộn xộn: 2 quà xếp theo giá trị (nồi chiên 890.000 → bộ nồi 450.000) + may rủi; mua nhiều / khác bị cắt (chỉ 3 chỗ). Thu cũ sang BuyboxCondPromo, mua kèm ẩn.'],
      single: ['Chỉ có nhóm chọn 1, không chương trình nào khác → 1 dòng. Không có gì cả → không render khối.'],
      open: ['Danh sách chọn 1 NỔI đè nội dung dưới, rộng bằng dải — ảnh quà / icon phiếu, radio, chọn xong tự đóng.'],
      seen: ['Đã mở danh sách của SP này 1 lần → không còn dòng "Chọn quà khác".'],
    },
  },
  BuyboxBanner: {
    purpose: 'Truyền thông chiến dịch ngay trong cột mua PDP, không chen vào khối giá / KM.',
    usedOn: ['PDP — dưới thẻ buybox, trên khối "Mua kèm tiết kiệm" (mobile + desktop, prototype part="addon")'],
    groups: [
      {
        title: 'Hiển thị (QC 2026-11-09)',
        items: [
          'Dải trượt 3 banner tỉ lệ 3:1, bo 20, nền xanh khi ảnh chưa tải. Ảnh = 3 banner hero trang ngành (chưa có banner riêng PDP — DỰNG).',
          'Tự chuyển 4s · vuốt (mobile) / kéo chuột (desktop) · chấm vị trí: đang ở dài 16 trắng, còn lại 6 trắng mờ.',
          'Rê chuột dừng tự chuyển · chạm / kéo thì nghỉ 6s · giảm chuyển động → không tự chuyển. Chỉ trình bày, không bấm.',
        ],
      },
    ],
  },
  BuyboxCondPromo: {
    purpose: 'Tách ưu đãi CÓ ĐIỀU KIỆN (phải thu cũ, là học sinh - sinh viên… mới được giảm) ra khỏi khung Khuyến mãi — khách không hiểu nhầm là đã trừ vào giá.',
    usedOn: ['PDP buybox — ngay dưới khung Khuyến mãi, trên dòng giao hàng'],
    groups: [
      {
        title: 'Nội dung (QC 2026-11-12 · 11-16)',
        items: [
          'CHỈ còn: 1. Thu cũ đổi mới · 2. Ưu đãi cho Học sinh - Sinh viên (CHỈ ngành ICT; bỏ giáo viên / giảng viên — QC 2026-11-16 #6) · KM tương tự khác xếp sau.',
          'Mua kèm ẩn (trùng khối Mua kèm tiết kiệm) · mua nhiều lên khung Khuyến mãi (dòng chữ cuối) · KM "… khi thanh toán online" chuyển về Ưu đãi thanh toán (QC 2026-11-12).',
          'Không thu cũ và không HSSV → không render. Không tự trừ vào giá.',
        ],
      },
      {
        title: 'Hiển thị',
        items: [
          'QC 2026-12-01 (đợt 22, Figma ICON---Simon 9:1009 · 9:1601): mỗi ưu đãi là 1 DÒNG GỌN 1 hàng — đệm 4 · bo 8 · khoảng 4 · minh hoạ 24 · chữ 14/20 đậm 600 · chevron 14 xanh. KHÔNG tiêu đề, KHÔNG thẻ trắng viền.',
          'Thu cũ: nền xanh nhạt #EDF6FE · minh hoạ hộp xanh · "Thu cũ - Đổi mới trợ giá đến 1,5 triệu" (số tiền đỏ giá, ≥ 1 triệu viết "x,y triệu") · bỏ mô tả + nút «Định giá ngay».',
          'HSSV: THẺ RIÊNG `pdp-edu-promo` dưới thu cũ (QC 2026-11-25 đợt 5) · nền hồng nhạt #FFE6EF · minh hoạ học sinh · "Giảm thêm 500.000đ cho Học sinh - Sinh viên" (số tiền đỏ) · bỏ 2 nút Mua ngay | Trả chậm.',
          'Cả dòng là LINK tới trang chương trình + chevron phải (QC 2026-11-16 #5 — link DỰNG, chờ ONLINE cấp).',
        ],
      },
    ],
    sections: { default: ['Tivi mẫu: 1 dòng thu cũ DỰNG.'], many: ['Ngành ICT: thu cũ (mua kèm / mua nhiều trong data không vào khối) → HSSV.'] },
  },
  BuyboxVoucherChips: {
    purpose: 'Cho khách thấy ngay SP này nhận được những phiếu mua hàng nào, trước khối Khuyến mãi.',
    usedOn: ['PDP buybox — ngay dưới khối giá, sát khối giá (QC 2026-11-10 bỏ margin-top 8px), trên Khuyến mãi (cả khi chưa đăng nhập)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Chip "Giảm {mệnh giá rút gọn}" xếp lớn → nhỏ, trùng mệnh giá chỉ hiện 1 lần. Rút gọn cắt xuống tối đa 2 số lẻ ("1,45 triệu", "500k") — KHÔNG làm tròn lên.',
          'Chip cao 24 · bo 4 · nền error-bg · viền error-border · chữ price 12/16 đậm — không icon (3 chip vừa 1 hàng ở 375).',
          'Khung chip cao đúng 1 hàng: chip không vừa bị ẩn và CHỈ lúc đó hiện mũi tên › (đo lại khi đổi cỡ).',
          'Bấm cả dòng → popup danh sách phiếu (PDP dùng PDPVoucherSheet — vé 80px, khác popup mã giảm của Giỏ hàng). Không có phiếu → không render.',
          'Mệnh giá PDP (như prototype `vchChips`): phiếu trong ví còn dùng được (đã nhận + đủ điều kiện) + mọi phiếu chưa nhận; phiếu % tính trên giá phiên bản, chặn trần.',
        ],
      },
    ],
  },
  VoucherTicket: {
    purpose: 'Cho khách thấy từng phiếu mua hàng như một tấm vé xé được, và trạng thái dùng được hay chưa.',
    usedOn: ['Popup phiếu mua hàng của PDP (PDPVoucherSheet)'],
    groups: [
      {
        title: 'Bố cục',
        items: [
          'Dải 3 cột cao 80px: cuống icon phiếu (44 ở 375 · 56 từ lg) · đường xé SVG 7px · thân chữ.',
          'Đường xé: mép trên / dưới khoét nửa tròn r3,5, 8 lỗ tròn r1,6 cách 8px — cùng họ với đường xé của dải Khuyến mãi (7×32), chỉ kéo dài.',
          'Thân: tiêu đề 14/600 cắt 1 dòng · mô tả 12 tối đa 2 dòng · bên phải là ô chọn, nút chi tiết nằm NGAY DƯỚI ô chọn.',
          'Ô chọn là vòng tròn 16px (không phải ô vuông) — tích trắng khi đang áp.',
        ],
      },
      {
        title: 'Ma trận trạng thái',
        items: [
          'Đã nhận × đủ điều kiện → ô chọn bấm được; đang áp thì thân nền brand-subtle + viền action.',
          'Đã nhận × chưa đủ điều kiện → cuống và đường xé xám text-muted, ô chọn khoá, lý do chữ warning-text thay chỗ mô tả.',
          'Chưa nhận → nút "Nhận" thay ô chọn (cuống vẫn xanh nếu đủ điều kiện).',
          'Bị phiếu CÙNG NHÓM khoá (`blockedBy`) → hiện như chưa đủ điều kiện, lý do ghi rõ phải bỏ phiếu kia trước.',
        ],
      },
      {
        title: 'Panel chi tiết',
        items: [
          'Mở bằng nút chevron: panel RỘNG HẾT VÉ (QC 2026-11-12, trước thụt bằng cuống) · BỎ hàng mã phiếu + mệnh giá · lý do (nếu có — bỏ cụm "Bỏ phiếu đó để dùng phiếu này.") · Hạn sử dụng · "Ưu đãi" + "Áp dụng cho sản phẩm" CÙNG 1 HÀNG (cột Ưu đãi rộng vừa nội dung, không xuống dòng) · Điều kiện sử dụng.',
          'Nội dung điều kiện sinh từ chính dữ liệu phiếu (`voucherDetail` trong data/coreflow/wallet.ts) theo mẫu PMH của TGDĐ / ĐMX — KHÔNG viết tay từng mã.',
        ],
      },
    ],
  },
  PDPVoucherSheet: {
    purpose: 'Cho khách xem và đổi tổ hợp phiếu mua hàng áp vào đơn, ngay trên trang chi tiết.',
    usedOn: ['PDP — mở từ dòng chip phiếu BuyboxVoucherChips'],
    groups: [
      {
        title: 'Khác gì CartVoucherSheet',
        items: [
          'Đây là popup của PDP: mỗi phiếu là 1 VoucherTicket cao 80px, chia 2 nhóm. Giỏ hàng / Thanh toán vẫn dùng CartVoucherSheet (thiết kế Figma Giỏ, ô nhập mã + nút tròn +/✓) — KHÔNG trộn 2 kiểu.',
          'Không có ô nhập mã và không có đáy "Đã giảm · Xác nhận": phiếu đổi là tổng ngoài buybox tự tính lại.',
        ],
      },
      {
        title: 'Luật',
        items: [
          'Hệ thống tự áp tổ hợp giảm nhiều nhất — mỗi nhóm phiếu lấy 1 mã cao nhất trong số phiếu đã nhận + đủ điều kiện.',
          'Mặc định áp sẵn tổ hợp giảm giá SP đang xem xuống thấp nhất (mỗi nhóm mã cao nhất), xếp LÊN ĐẦU danh sách. Phiếu CÙNG NHÓM với phiếu đang áp bị khoá, không cộng gộp; bỏ phiếu đang áp thì nhóm để trống, KHÔNG tự nhảy sang mã khác · thứ tự danh sách cố định, bấm không đổi chỗ (QC UI 2026-11-17).',
          'Nhóm trên "Phiếu đang có" = đã nhận + đủ điều kiện · nhóm dưới "Chưa nhận hoặc chưa đủ điều kiện" = phần còn lại.',
          'Nhận phiếu xong mà đủ điều kiện thì vé nhảy lên nhóm trên và tự áp.',
        ],
      },
      { title: 'Khung', items: ['Dùng BottomSheet desktopPopup — mobile bottom sheet, từ lg là popup giữa màn hình rộng 480. KHÔNG dựng khung riêng.'] },
    ],
  },
  BuyboxVoucherRow: {
    purpose: 'Mời khách đăng nhập để nhận phiếu mua hàng.',
    usedOn: ['ĐANG ẨN trên PDP (QC 2026-11-10, BRD khung KM · C6, PO duyệt) — component giữ trong DS để bật lại. Trước: dưới dòng giao hàng, CHỈ khi chưa đăng nhập'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'QC 2026-11-10: PDPBuybox KHÔNG ghép nút này (prototype `pmhGuest: false`, giữ code).',
          'Chưa đăng nhập: nút nền xanh nhạt + vệt sáng nghiêng chạy ngang (QC 2026-10-27).',
          'Đã đăng nhập: KHÔNG render — số phiếu đã áp hiện ở dòng dưới giá (QC 2026-10-19). Hàng "Phiếu mua hàng" cũ đã gỡ.',
        ],
      },
    ],
  },
  BuyboxGuarantee: {
    purpose: 'Nhắc cam kết của ĐMX (đổi trả, bảo hành, lắp đặt) ngay cạnh nút mua — Trust-First.',
    usedOn: ['PDP: trong thẻ buybox, dưới hàng đăng nhập nhận phiếu (trên Ưu đãi thanh toán)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'QC 2026-11-03 (prototype) → port DS 2026-11-05: dùng UI dải chính sách trang chủ / trang ngành (`PolicyStrip size="sm"`) thay hàng "Cam kết Điện máy XANH •" chữ xoay + popover. Không nền, không tiêu đề.',
          'Cao 16: icon đặc xanh 16 · tiêu đề xanh 12/16 đậm · mô tả xám 12/16 · cách mục 24 · cách hàng trên 16. 1 hàng tự cuộn 40s, rê / focus dừng, tắt khi giảm chuyển động.',
          'QC 2026-11-05: bấm dải (hoặc Enter / Space) → popup "Cam kết khi mua tại Điện Máy Xanh" xổ ngay dưới dải, không đẩy khối dưới — liệt kê đủ cam kết: icon 18 · tiêu đề đậm + mô tả xám · nguyên văn 12px. Bấm ngoài / Esc / X đóng.',
          'Nội dung = cam kết THẬT của từng SP (`commitments`): tách tiêu đề + mô tả ngắn + icon theo nội dung (Giao hàng tận nhà · N đổi N trong … · Hư gì đổi nấy · Bảo hành chính hãng · Lắp đặt miễn phí · Hướng dẫn sử dụng · Trong thùng có · Sản phẩm mới, chính hãng), không khớp thì cắt trước dấu phẩy / ngoặc. Dòng lưu ý (phí vật tư, dùng cho kinh doanh) ghép vào tooltip dòng trước.',
          'SP chưa có cam kết → 7 quyền lợi chung như dải trang chủ, tooltip DỰNG (chờ ONLINE duyệt).',
          'QC 2026-11-05: dòng "Trong thùng / hộp có …" KHÔNG vào dải / popup cam kết — thuộc mục "Lưu ý" của PDP (`commitmentNotes` ở `data/coreflow/policy.ts`).',
        ],
      },
      {
        title: 'Hành vi',
        items: [
          'Rê chuột / focus bàn phím 1 mục → tooltip nền tối rộng 240 phía trên dải, canh giữa mục = nguyên văn cam kết; rời chuột / Esc đóng. Màn cảm ứng không có tooltip (như prototype).',
          'Gói 1 đổi 1 (`BuyboxWarrantyCompare`) từng nằm cuối popover cũ — prototype ẩn popover nên thẻ buybox không còn chỗ chọn gói.',
        ],
      },
    ],
  },
  BuyboxPaymentPromos: {
    purpose: 'Ưu đãi theo cách thanh toán (ngân hàng, ví, thẻ) — áp ở bước thanh toán, tách khỏi KM sản phẩm.',
    usedOn: ['PDP: trong thẻ buybox, dưới Cam kết — trên Gói dịch vụ (QC 2026-10-19)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Ngăn với khối trên bằng đường kẻ. Tiêu đề "Ưu đãi thanh toán (N)" 13 đậm.',
          'Dải thẻ CUỘN NGANG, bắt điểm theo thẻ; tràn ra 2 mép thẻ buybox để lộ thẻ kế tiếp.',
          'Thứ tự: ưu đãi ngân hàng THẬT của SP trước (QC 2026-10-19) → cổng ví [Mock] (VNPAY · ZaloPay · MoMo · Thẻ TD).',
          'Thẻ: logo THẬT 40px (ngân hàng / Visa) — cổng chưa có logo giữ ô chữ, KHÔNG bịa logo · tiêu đề 1 dòng · điều kiện tối đa 2 dòng "…" · chevron (QC 2026-10-19).',
          'Thẻ ôm theo độ dài tiêu đề, dòng điều kiện không đẩy rộng thẻ (QC 2026-10-20). Rê thẻ → nền xanh nhạt + viền xanh.',
        ],
      },
    ],
  },
  BuyboxServicePackages: {
    purpose: 'Chọn gói giao lắp / an tâm — giá gói cộng thẳng vào tổng dự kiến.',
    usedOn: ['PDP: cuối thẻ buybox'],
    groups: [
      {
        title: 'Hiển thị (QC 2026-11-24 — Figma MWG UI kit ServiceBundle / ServiceType / ServiceCard / ServiceList / ServiceBadge, PO)',
        items: [
          'Gói = RADIO chọn 1, HIỆN cả gói tiêu chuẩn khi có gói khác để chọn (thay checkbox bật / tắt + ẩn gói tiêu chuẩn). Cách nhau 16 — nhãn gói nhô lên 10px.',
          '3 kiểu thẻ (nhận theo id / tên gói): basic (Gói tiêu chuẩn / Chỉ giao — vạch dưới đầu + 1 dòng mô tả 14/20, chọn = nền brand-tint viền action) · install (Lắp đặt trọn bộ — đầu gradient xanh, nhãn PHỔ BIẾN) · care (An tâm — dải vàng + kim cương, nhãn KHUYÊN DÙNG; chọn = nền vàng nhạt viền vàng đậm).',
          'Chưa chọn: dịch vụ con = danh sách chấm (care có mô tả 10/16). Đang chọn: thẻ dịch vụ (ServiceCard) — bật = thẻ trắng p12 bo 8, ô chọn 16, giá 12/18 + giá gạch 10/16 dưới; dòng bắt buộc khoá, ô chọn mờ 30%.',
          'Thay QC 2026-11-12 #11 ("bỏ nền vàng / nhãn Khuyên dùng") theo Figma PO gửi 24/11. Các dòng dưới là LỊCH SỬ QC 2026-11-16, phần lệch đã thay bằng các dòng trên.',
          'Ngăn bằng đường kẻ, tiêu đề "Dịch vụ vượt trội" 13/600 (QC 2026-11-05). Không còn gói nào và không có thẻ thêm → ẩn cả khối.',
          'Thẻ gói 2 CỘT (#1): trái = ô chọn 16 + tên 14/600 + tóm tắt dịch vụ con bật sẵn (khi chưa chọn) · phải = giá gói "+X" + giá gạch NẰM DƯỚI (#12; giá gạch = tổng giá gạch dịch vụ đang chọn).',
          'Gói đang chọn: viền xanh 2px, mở danh sách dịch vụ con checkbox (dòng bắt buộc khoá) — mỗi dòng giá "+X" có giá gạch dưới (#11). Chưa khai báo giá niêm yết → giá gạch DỰNG = giá × 1,25.',
          'Nút "Xem quyền lợi và tùy chỉnh gói" (cao 28, bo 8) dưới danh sách → mở popup BuyboxServiceSheet.',
          'Gói An tâm mọi ngành cùng UI PDP tivi (QC 2026-11-12 #11). Bấm lại gói đang chọn → về gói tiêu chuẩn. Tivi: thẻ khung treo nằm ngay dưới các gói.',
        ],
      },
    ],
    sections: { picked: ['Chọn gói An tâm: tick sẵn Bảo hành 1 đổi 1 (bắt buộc) → +1.575.000đ vào tổng; bật thêm dịch vụ con thì cộng tiếp.'] },
  },
  BuyboxServiceSheet: {
    purpose: 'Cho khách xem và tuỳ chỉnh dịch vụ trong gói An tâm (bật / tắt dịch vụ, chọn thời hạn) trước khi mua.',
    usedOn: ['PDP — mở từ nút "Xem quyền lợi và tùy chỉnh gói" của BuyboxServicePackages'],
    groups: [
      {
        title: 'Hiển thị (QC 2026-11-16 #13–#15)',
        items: [
          'Khung BottomSheet desktopPopup — tiêu đề = tên gói, dòng phụ = mô tả gói. Khối "Quyền lợi của gói" ẨN (#14, dữ liệu giữ).',
          '"Tùy chỉnh dịch vụ trong gói": mỗi dịch vụ 1 thẻ (viền xanh 2px khi chọn) — ô chọn 16 · tên 14/500 + nhãn "Bắt buộc" · mô tả 12 · cột giá: giá bán ĐỎ trên, giá gạch dưới (#15). Dịch vụ 0đ ghi "Đã gồm".',
          'QC UI 2026-11-17: chip thời hạn cao 24 nằm GIỮA tên và mô tả, CHỈ hiện khi dịch vụ đang chọn · mỗi thẻ có text button "Xem quyền lợi ⌄" góc dưới phải (luôn hiện) mở danh sách quyền lợi của dịch vụ.',
          'Dịch vụ bảo hành có dòng chip thời hạn 4 cột (#13): THÁNG 6 | 12 | 18 | 24 cho 1 đổi 1 / rơi vỡ / bảo hiểm · NĂM 1 | 2 | 3 | 4 cho bảo hành mở rộng / gas. Mặc định = thời hạn ghi trong tên / mô tả. Giá CHƯA đổi theo thời hạn (DỰNG, chờ bảng giá).',
          'Đáy: "Tiền dịch vụ đã chọn" đỏ 18/600 + nút "Xác nhận" cao 48 bo 12.',
        ],
      },
    ],
  },
  BuyboxPromoSheet: {
    purpose: 'Xem ĐỦ khuyến mãi của SP, phân nhóm rõ ràng.',
    usedOn: ['PDP: mở từ link "Xem chi tiết" hoặc bất kỳ dải KM nào (trừ dải chọn 1) của khối Khuyến mãi (QC 2026-11-16 #8)'],
    groups: [
      {
        title: 'Nhóm (QC 2026-11-10 — BRD khung KM 10/11, PO duyệt A3)',
        items: [
          'Đúng 4 nhóm theo thứ tự khung, nhóm rỗng ẩn: 1. Giảm ngay / Chọn quà (Giảm thẳng · Chọn 1 trong N · Giao hàng chọn 1 trong 2) · 2. Quà đi kèm · 3. Phiếu mua hàng (Liên quan sản phẩm → Ngành khác) · 4. Cơ hội trúng thưởng — mô tả "Có cơ hội nhận được giải thưởng bất ngờ" (QC 2026-11-16 #3–4, trước "May rủi").',
          'Bỏ nhóm "Giao hàng" riêng (gộp vào Giảm ngay — BR-KM-11) và "Khuyến mãi khác": tiền có điều kiện → BuyboxCondPromo · thanh toán → Ưu đãi thanh toán · dòng truyền thông bỏ · dịch vụ tặng kèm ra khỏi popup.',
          'Đổi lựa chọn chọn 1 trong popup = đổi luôn trên buybox.',
        ],
      },
      {
        title: 'Hiển thị (QC 2026-11-04)',
        items: [
          'Khung `BottomSheet desktopPopup`: mobile trượt từ đáy, desktop hộp giữa 480 · header dính khi cuộn · nền / X / Esc / kéo thanh nắm để đóng.',
          'Mỗi nhóm 1 thẻ viền bo 16: ô icon 32 màu nhóm (Giảm ngay đỏ % · Quà cam · Phiếu xanh · May rủi tím) · tiêu đề 15/600 + mô tả 12 xám · chip "N ưu đãi" · nhóm con ngăn đường kẻ, nhãn nhóm con chỉ khi ≥ 2 nhóm con · mỗi ưu đãi tick màu nhóm.',
          'Tiêu đề "Khuyến mãi được nhận (N)" — N đếm mọi dòng trong popup.',
        ],
      },
    ],
  },
  BuyboxWarrantyCompare: {
    purpose: '"Trả thêm x thì được gì?" — so Bảo hành hãng ↔ Gói 1 đổi 1 để khách tự quyết.',
    usedOn: ['PDP: trong danh sách Cam kết — CHỈ khi SP có giá gói 1 đổi 1 (SP mẫu 43" chưa có nên không hiện)'],
    groups: [{ title: 'Hiển thị (F17, AC-F17.03)', items: ['Phải nêu số tiền chênh cụ thể; SP chưa có số thì ẩn cả khối (BR-E-022).', 'Chọn gói 1 đổi 1 → cộng chênh vào tổng + bảng phí.'] }],
  },
  BuyboxAddons: {
    purpose: 'Gợi ý mua kèm đúng ngữ cảnh SP (F35): khung treo hợp cỡ, loa thanh.',
    usedOn: ['PDP tivi: thẻ khung treo dưới Gói dịch vụ · khối Mua kèm dưới buybox'],
    groups: [
      {
        title: 'Thẻ',
        items: [
          'Ô chọn vuông 16 (mọi thẻ, kể cả ưu đãi chọn 1 — QC 2026-11-09) · ảnh 56 không viền (QC 2026-10-20) · tên 14/18 đậm tối đa 2 dòng · giá 13 + giá gạch + % đỏ căn đáy (QC 2026-10-21).',
          'Mỗi hãng 1 chương trình KM riêng (loa thanh LG / Samsung, tai nghe Sony / JBL…), mỗi chương trình CHỌN 1 (QC 2026-11-16 #2). Khoá SP còn lại (mờ 50% + lý do, không bấm được): ngành đã đủ số lượng khai báo ("Đã chọn đủ 2 tai nghe" — không khai báo = 1) hoặc chương trình chọn 1 đã có SP. KHÔNG tự đổi món (QC 2026-11-09).',
          'Giá mua kèm chỉ áp khi mua cùng máy; món đã chọn cộng vào tổng.',
        ],
      },
      {
        title: 'Khối Mua kèm (QC 2026-11-09 / 11-10 — Figma New Core Update 2026 › Block mua kèm)',
        items: [
          'Tiêu đề cùng style "Thông số kỹ thuật" (18 đậm, bỏ icon túi): desktop "Mua kèm tiết kiệm đến X%" · mobile "Mua kèm sản phẩm giảm đến X%" — X = % giảm cao nhất, đỏ. Không có % → "Mua kèm cho máy này".',
          'Danh sách PHẲNG (bỏ tiêu đề nhóm) tối đa 3 SP mọi cỡ màn (QC 2026-11-10): ≥ 2 chương trình → SP đầu của 3 chương trình đầu · 1 chương trình → 3 SP đầu. SP đã chọn ngoài danh sách nối ngay dưới; bỏ chọn → ẩn lại.',
          'Còn SP ẩn → text button "Xem thêm N sản phẩm ›" mở popup "Mua kèm khuyến mãi sốc" (BuyboxAddonSheet). Bỏ dòng "Nhấn vào để thêm sản phẩm".',
        ],
      },
    ],
    sections: {
      wall: ['Khung treo: chọn 1, chỉ gợi khung hợp cỡ + chuẩn VESA của tivi.'],
      context: ['SP đầu của 3 chương trình đầu (loa thanh cùng hãng tivi lên trước, rồi loa hãng khác, tai nghe); bấm "Xem thêm" mở popup.'],
    },
  },
  BuyboxAddonSheet: {
    purpose: 'Cho khách xem đủ SP mua kèm theo từng ngành + hãng và chọn trong 1 lần.',
    usedOn: ['PDP tivi — mở từ "Xem thêm N sản phẩm" của khối Mua kèm (BuyboxAddons)'],
    groups: [
      {
        title: 'Hiển thị (Figma 11632:253618 · QC 2026-11-09 / 11-16)',
        items: [
          'Khung BottomSheet desktopPopup, tiêu đề "Mua kèm khuyến mãi sốc".',
          'Tab = [Ngành hàng] + [Hãng] kèm số SP — "Loa thanh LG (1)", "Tai nghe Sony (4)" (QC 2026-11-16 #2); KHÔNG có tab "Gợi ý", mở ở tab đầu (#1). Tab chip cao 36 bo tròn, đang chọn nền xanh nhạt viền xanh.',
          'Trong tab: mỗi chương trình 1 nhóm — tiêu đề 14/700 + chip "Chọn 1" / "Đã chọn 1/1" · tối đa 3 thẻ (cùng thẻ khối Mua kèm) + "Xem thêm N sản phẩm" / "Thu gọn".',
          'Lựa chọn là NHÁP: "Chọn sản phẩm" mới áp vào khối Mua kèm + tổng tiền; X / nền / Esc = huỷ. Đáy "Đã chọn: N sản phẩm".',
          'Khoá theo cùng luật khối Mua kèm (ngành đủ số lượng / chương trình chọn 1 đã có SP). Giá mua kèm + chương trình DỰNG; tên / ảnh / giá gốc tai nghe THẬT.',
        ],
      },
    ],
    sections: { headphone: ['Tab Tai nghe Sony: 4 SP → 3 thẻ + "Xem thêm 1 sản phẩm".'] },
  },
  BuyboxStores: {
    purpose: 'Cho khách biết siêu thị gần nhất CÒN HÀNG / có trưng bày để xem tận mắt hoặc giữ hàng (theo mẫu TGDĐ "Xem siêu thị có hàng").',
    usedOn: ['PDP: dưới buybox (desktop) · mobile dưới hàng "Đã qua SD | Lưu ý", ngoài buybox (PDPBuybox `storesOutside`)'],
    groups: [
      {
        title: 'Khối (QC 2026-11-05 · 11-12)',
        items: [
          'Tiêu đề "Siêu thị có hàng trưng bày" 14/20 KHÔNG in hoa (QC 2026-11-12, trước 12/16 in hoa) + tên khu vực bên phải.',
          'Tối đa 3 siêu thị CÒN HÀNG gần nhất: tên 13/600 + nhãn "Có máy trưng bày" · địa chỉ 1 dòng "…" + quãng đường cùng hàng · "Xem bản đồ" + "Đặt giữ hàng" (giữ 24 giờ). Bỏ nhãn tồn kho (QC 2026-11-06).',
          'Mobile 1 hàng cuộn, mỗi khung 1,1 thẻ · desktop xếp dọc (QC 2026-11-10). Khu vực hết hàng → 1 dòng thông báo.',
          'Nút dưới: "Xem tất cả N siêu thị có hàng" (> 3) hoặc "Xem siêu thị có hàng khu vực khác" → mở popup.',
        ],
      },
      {
        title: 'Popup "Xem siêu thị có hàng"',
        items: [
          'Khung BottomSheet desktopPopup. SP nhiều phiên bản → chip "Chọn sản phẩm cần kiểm tra" (đổi luôn phiên bản buybox).',
          'Tỉnh / Thành + Phường / Xã là DROPDOWN TỰ DỰNG (QC 2026-11-12 — KHÔNG dùng <select> của thiết bị): nút cao 40 bo 8, chevron cách phải 12, danh sách nổi tick mục đang chọn, Esc / bấm ngoài đóng.',
          'Đếm "x / y siêu thị còn hàng · {tỉnh}" · danh sách còn hàng trước, gần trước, kèm địa chỉ cũ. Khu vực khác không tính quãng đường.',
          'Danh bạ + tồn kho DỰNG (chưa có API) — băm theo mã SP + phiên bản.',
        ],
      },
    ],
    sections: { empty: ['Khu vực tạm hết hàng → 1 dòng thông báo, vẫn có nút xem khu vực khác.'], popup: ['Popup mở sẵn ở TP. Hồ Chí Minh.'], dropdown: ['Dropdown Tỉnh / Thành mở: 9 tỉnh, tick mục đang chọn.'] },
  },

  CoreAssistant: {
    purpose: 'Trợ lý ĐMX trên mọi trang: hỏi đáp chọn SP, gợi SP ngay trong luồng chat.',
    usedOn: ['Trang chủ · Listing · PDP — nút nổi góc phải dưới; mobile vào từ mục Trợ lý ở thanh điều hướng (PDP mobile không có thanh điều hướng — QC 2026-11-05 — chỉ nút nổi, nằm trên thanh mua)'],
    groups: [
      {
        title: 'Generative UI (CLAUDE.md §12)',
        items: [
          'Trong khung chat KHÔNG mở drawer / sheet / modal — cần chọn thêm thì AI hỏi lại bằng tin nhắn mới + card trong luồng chat.',
          'Mỗi card generative luôn đi kèm 1 đoạn tin nhắn của AI. Chữ AI không chứa số tiền (BR-GEN-06).',
          'Khung chat được phép pill (data-pill-ok).',
        ],
      },
    ],
    sections: {
      launcher: ['Đóng: chỉ nút nổi mascot 48px + bong bóng gợi ý.'],
      chat: ['Mở: desktop khung bên phải 400px · mobile toàn màn hình.'],
    },
  },
  AssistantLauncher: {
    purpose: 'Lối vào Trợ lý ĐMX khi khung chat đang đóng.',
    usedOn: ['Trang chủ · Listing · PDP — góc phải dưới (mobile nằm trên thanh điều hướng · PDP nằm trên thanh mua, vẫn qua prop `aboveNavbar`)'],
    groups: [
      { title: 'QC 2026-11-10 / 11-11', items: ['Bong bóng gợi ý cùng hàng, BÊN TRÁI nút, canh đáy.', 'Nút tắt bong bóng = X thường (không vòng tròn).'] },{ title: 'Hiển thị', items: ['Mascot 48px. Bong bóng gợi ý cạnh nút: bấm chữ mở chat, X để tắt; KHÔNG có avatar trong bong bóng (QC 2026-10-27).'] }],
    sections: { plain: ['Đã tắt bong bóng → chỉ còn nút.'], nudge: ['Bong bóng nhắc theo ngữ cảnh trang.'] },
  },
  AssistantChatHeader: {
    purpose: 'Thanh đầu khung chat: nhận diện Trợ lý + các thao tác khung.',
    usedOn: ['Khung chat Trợ lý (mở trên mọi trang)'],
    groups: [
      { title: 'QC 2026-11-10', items: ['Nút đóng khung chat = X thường (không vòng tròn).'] },{ title: 'Hiển thị', items: ['Mascot nhìn phải + tên · lịch sử · "Mở rộng" (pill xám — được phép pill trong khung chat) · đóng.'] }],
  },
  AssistantWelcome: {
    purpose: 'Màn chào khi chưa có tin nhắn — gợi câu hỏi để khách bắt đầu.',
    usedOn: ['Khung chat Trợ lý — khi trống'],
    groups: [{ title: 'Hiển thị', items: ['Mascot 48 · lời chào · chip gợi ý (bấm gửi luôn) · ghi chú lưu trò chuyện.'] }],
  },
  AssistantMessage: {
    purpose: '1 tin nhắn trong luồng chat (khách hoặc Trợ lý).',
    usedOn: ['Khung chat Trợ lý'],
    groups: [{ title: 'Hiển thị', items: ['Thẻ SP sinh ngay trong luồng chat (ProductCard dòng gọn) — KHÔNG mở drawer / sheet (§12).'] }],
    sections: {
      user: ['Bong bóng xanh bên phải.'],
      pending: ['Chấm "đang trả lời".'],
      reply: ['Chữ trả lời + "Em hiểu mình cần" (chip điều kiện đã hiểu) + thẻ SP + chip hỏi tiếp.'],
    },
  },
  AssistantComposer: {
    purpose: 'Ô nhập câu hỏi cho Trợ lý.',
    usedOn: ['Khung chat Trợ lý — đáy khung'],
    groups: [{ title: 'Hiển thị', items: ['Bo tròn · + đính kèm · ô chữ tự giãn · micro · nút gửi.', 'Enter gửi, Shift+Enter xuống dòng. Nút gửi xám khi trống / đang trả lời, xanh khi có chữ.'] }],
    sections: { typing: ['Có chữ: nút gửi xanh.'], busy: ['Trợ lý đang trả lời: nút gửi xám, Enter không gửi.'] },
  },

  PDPGallery: {
    purpose: 'Cho khách xem SP thật kỹ: ảnh, xoay 360°, ảnh khách chụp, bình luận nổi bật.',
    usedOn: ['PDP: đầu cột trái'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Khung 3:2 (QC 2026-10-18) · 2 nút chevron đi vòng trong nhóm đang xem · bộ đếm · nhãn xếp hạng góc trên-trái (pill — BRD). Trang chi tiết KHÔNG truyền nhãn (QC 2026-11-03 — tag xuống dưới tên SP).',
          'Tự chuyển ảnh mỗi 5s; khách tự chuyển (bấm thumb / chevron / chạm khung) → dừng tự chạy tới khi đổi SP (QC 2026-11-09).',
          'Nhãn xếp hạng = đúng nhãn của SP ngoài listing ("Top 5 bán chạy trong tháng" · "Top 5 khuyến mãi HOT" · "Sản phẩm vừa ra mắt" + icon theo loại — BRD BR-06); SP không nhãn thì ẩn hẳn.',
          'Thứ tự ô: video (chỉ tivi có video demo, tự chạy tắt tiếng, hết video sang ảnh 1 — QC 2026-10-16) → ảnh thumb 600×600 của SP → ảnh chi tiết. Thumb video có nút play phủ.',
          '6 bình luận 4–5★ chạy lên ở góc dưới phải, tên người viết che dạng "N***Huy", bấm → khối Đánh giá. CHỈ hiện khi SP có > 3 đánh giá tốt (QC 2026-11-16 #10).',
          'Nút X 28px tròn nền tối góc trên-TRÁI khung bình luận (góc phải trùng chevron Ảnh tiếp ở mobile) — ẩn khối tới khi tải lại trang, không lưu (QC 2026-11-09).',
          'Nhãn ô "Ảnh tại / siêu thị" ngắt đúng 2 dòng (QC 2026-11-10).',
          'Dải thumb cuộn ngang + ô "360°" (kéo ngang / phím ← → xoay) + ô "Ảnh tại siêu thị" (5 ô ảnh khách chụp — DỰNG, nền sọc chéo). Ô đang chọn = viền xanh 1px (QC 2026-10-18).',
          'Desktop: bo 20 + viền mảnh. Mobile: ảnh lên đầu trang, tràn sát mép, không bo.',
        ],
      },
    ],
    sections: { photo: ['Ảnh: chevron đi vòng trong nhóm ảnh, bộ đếm, bình luận chạy góc dưới phải.'], '360': ['Xoay 360°: kéo ngang / phím ← → xoay; nút ô 360° đang bật.'], real: ['Ảnh tại siêu thị: 5 ô ảnh khách chụp (DỰNG — khung giữ chỗ, QC 2026-10-20), bấm ô để xem lớn.'] },
  },
  PDPSpecs: {
    purpose: 'Thông số kỹ thuật: 5 số quan trọng nhất trước, bảng đầy đủ khi cần.',
    usedOn: ['PDP: cột trái, dưới gallery — chứa luôn khối "Thông tin sản phẩm" (children) như prototype'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Bento LUÔN đủ 5 ô thông số (QC 2026-11-12 #9) — thiếu ô chính thì lấy tiếp dòng bảng, bỏ nhãn / giá trị số trùng — + ô "Xem chi tiết" (desktop 3 cột, mobile 2 cột — QC 2026-10-19).',
          'Ô "Xem chi tiết" nền TRẮNG + viền mảnh, chữ xanh (QC 2026-11-02 — trước nền xanh nhạt).',
          'Nút đóng popup = X thường, không vòng tròn.',
          'Bảng thông số THẬT, nhóm theo ngành (SPEC_GROUPS).',
        ],
      },
    ],
    sections: {
      dialog: [
        'Desktop: POPUP giữa màn hình 600px, cao 86vh tối đa 880, bo 24 — KHÔNG phải ngăn kéo (QC 2026-10-20).',
        'Mobile: bottom sheet 92dvh.',
        'Ảnh SP · dải tab nhóm dính đầu — cuộn tới đâu tab sáng tới đó, bấm tab cuộn tới nhóm. Esc / nền / X để đóng.',
      ],
    },
  },
  PDPInfo: {
    purpose: '"Thông tin sản phẩm": tóm tắt điểm nổi bật + bài viết + câu hỏi thường gặp.',
    usedOn: ['PDP: cột trái, dưới Thông số kỹ thuật'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Cùng cấp h2 18/24 với "Thông số kỹ thuật" (QC 2026-10-21). Thẻ "Điểm nổi bật" nền gradient + nhãn "Nội dung được tóm tắt bởi AI".',
          'Nội dung DỰNG từ tên, điểm nổi bật, bảng thông số, cam kết THẬT — catalog chưa có bài viết thật. Câu cuối bài: bảng thông số là nguồn đúng khi có khác biệt.',
        ],
      },
    ],
    sections: {
      card: ['Xem trước cao 150px, 56px cuối mờ dần; "Xem tất cả" mở popup.'],
      dialog: [
        'Desktop hộp giữa 760px · mobile bottom sheet 92dvh.',
        'Tóm tắt đọc to (Web Speech API): câu đang đọc tô xanh, bấm câu đọc từ câu đó, Ngắn gọn / Đầy đủ, giọng Nam / Nữ. Máy không có giọng Việt → ghi chú, dùng giọng mặc định.',
        'Mục lục thu gọn được, bấm cuộn tới mục · bài viết theo nhóm thông số + ảnh · câu hỏi thường gặp mở từng câu.',
      ],
    },
  },
  PDPReviews: {
    purpose: 'Đánh giá thật của người mua (F15) — có cả bài chê, lọc theo hoàn cảnh giống nhà mình.',
    usedOn: ['PDP: cột trái, dưới khối Thông số (có Thông tin) — mobile dưới khối Lưu ý (QC 2026-11-10)'],
    groups: [
      {
        title: 'Rule',
        items: [
          'Bài chê KHÔNG bị lược ở mọi bộ lọc / cách xếp (BR-E-019).',
          'Nhãn "Đã mua tại Điện Máy Xanh" CHỈ khi có dữ liệu đơn (BR-E-018).',
          'Bài chưa khai hoàn cảnh không lọt qua bộ lọc của trường đó — không suy đoán hộ người viết.',
          'Desktop 5 bài / trang ("Xem thêm" +1 trang) · mobile 3 bài, mỗi lần "Xem thêm" +3 (QC 2026-11-09). Kho bài [Mock] tất định theo id SP.',
          'Lọc theo hoàn cảnh = lớp xổ NGAY DƯỚI hàng lọc, không đẩy danh sách (QC 2026-11-05, trước: bottom sheet).',
          'AI tổng quan mặc định TẮT (prop `aiOverview`, QC 2026-11-05) — xem ReviewSummary.',
        ],
      },
    ],
    sections: { filtered: ['Đang lọc: hàng chip bộ lọc + "Bỏ lọc"; danh sách chỉ còn bài khớp, bài chê vẫn giữ.'] },
  },
  ReviewSummary: {
    purpose: 'Tóm tắt nhanh chất lượng SP qua đánh giá.',
    usedOn: ['PDP: đầu khối Đánh giá'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'AI tổng quan mặc định TẮT (QC 2026-11-05): lưới 2 cột đều ở MỌI cỡ màn hình — trái ô điểm "★ 4,9/5 · N đánh giá" (không nền xám) | phải phân bố sao; tiêu đề KHÔNG kèm điểm.',
          'Dãy ảnh khách chụp nằm cột trái, ngay dưới ô điểm: tối đa 6 ô, ô cuối "+N" khi còn ảnh (QC 2026-11-09). Lưới tự co — mobile cột hẹp tự xuống hàng. Không có ảnh → ẩn. Ảnh là minh hoạ (DỰNG).',
          'Phân bố sao đọc từ chính kho bài, không phải số cứng.',
        ],
      },
    ],
    sections: { ai: ['Bật AI tổng quan (`aiOverview`): điểm lên góc tiêu đề · desktop phân bố | thẻ "AI tóm tắt đánh giá" nền gradient (QC 2026-10-21), mobile xếp dọc · dãy ảnh ô 64px thành hàng riêng dưới khối.'] },
  },
  ReviewToolbar: {
    purpose: 'Lọc / xếp danh sách đánh giá.',
    usedOn: ['PDP: khối Đánh giá, trên danh sách bài'],
    groups: [{ title: 'Hiển thị', items: ['Nút icon lọc · 3 cách xếp Mới nhất · Bài chê trước · Hữu ích nhất (cuộn ngang).', 'Hàng chip bộ lọc đang bật (X thường, không vòng tròn) + "Bỏ lọc" — CHỈ khi có lọc.', 'Lớp lọc (`sheet`) neo trong khung `pdp-review-filter` bọc hàng lọc → xổ ngay dưới (QC 2026-11-05).', BUTTON_RADIUS] }],
  },
  ReviewCard: {
    purpose: '1 bài đánh giá.',
    usedOn: ['PDP: danh sách đánh giá'],
    groups: [{ title: 'Hiển thị', items: ['Chữ cái đầu (của họ) · tên che dạng "N***Huy" (QC 2026-10-29, như prototype) · nhãn đã mua (chỉ khi có đơn) · sao · ngày · lượt hữu ích · nội dung · hoàn cảnh · tim.'] }],
    sections: { photos: ['Hàng ảnh khách chụp (DỰNG) chỉ ở 3–5 bài đầu.'], low: ['Bài chê hiển thị đủ nội dung như bài khen.'] },
  },
  ReviewFilterSheet: {
    purpose: 'Lọc đánh giá theo hoàn cảnh giống nhà khách.',
    usedOn: ['PDP: mở từ nút lọc ở khối Đánh giá'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Lớp xổ NGAY DƯỚI hàng lọc (QC 2026-11-05 — trước: bottom sheet): không đẩy danh sách đánh giá, cao tối đa min(520px, 70% màn hình), cuộn trong lớp.',
          'Đúng 3 trục (AC-F15.03): nhà mấy người · phòng bao nhiêu m² · đã dùng bao lâu.',
          'Bấm lại lựa chọn đang bật để bỏ. Nút "Xem N bài" đếm theo bộ lọc.',
          'Đóng: bấm ngoài (lớp trong suốt) · Esc · X thường (không vòng tròn) · "Xem N bài".',
        ],
      },
    ],

  },
  PDPUsed: {
    purpose: 'Gợi ý máy đã qua sử dụng cùng model cho khách muốn rẻ hơn.',
    usedOn: ['PDP desktop: hàng dưới Đánh giá, cột trái (Đã qua SD | Lưu ý) · mobile: dưới Đánh giá'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Khối riêng `pdp-used` nền trắng bo 20 (trước 2026-11-16 DS gộp tab folder với Lưu ý). Desktop cạnh `PDPNotes` 2 cột gap 8 (QC 2026-11-16 #18).',
          'Tiêu đề "Sản phẩm đã qua sử dụng" 16/22 + "Xem thêm ›" canh phải dẫn dienmayxanh.com/may-doi-tra (tab mới, QC 2026-11-09).',
          'Thẻ 256px: badge "Giảm x%" góc trên-trái cùng kiểu badge Giảm ô SP (QC 2026-11-09 #24) · ảnh 64 · tên "(Cũ đẹp 99%)" 2 dòng · giá đỏ, KHÔNG giá gạch.',
          'Không có máy cũ cùng model → ẩn khối (QC 2026-11-16 #18). Dữ liệu DỰNG: ~2/3 SP có máy, giá −30…40% (QC 2026-11-09 #25).',
        ],
      },
    ],
  },
  PDPNotes: {
    purpose: 'Lưu ý trước khi mua: thùng máy có gì, điều kiện bảo hành, phí vật tư.',
    usedOn: ['PDP mobile: ngay dưới Thông số (QC 2026-11-10) · desktop: hàng dưới Đánh giá, cạnh Đã qua sử dụng'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Khối riêng `pdp-notes`: tiêu đề "Lưu ý" 16/22 · danh sách chấm 13/18 chữ phụ.',
          'Nội dung = dòng cam kết THẬT dạng lưu ý (thùng / bộ sản phẩm / không bảo hành / chỉ… / không áp dụng…) + 1 dòng "Miễn phí công lắp đặt, chỉ tính phí vật tư" DỰNG khi SP lắp miễn phí.',
          'Không có dòng nào → ẩn. Desktop: không có máy cũ thì Lưu ý giãn hết hàng.',
        ],
      },
    ],
  },
  PDPSimilar: {
    purpose: 'Gợi ý SP thay thế cùng tầm giá khi khách còn phân vân.',
    usedOn: ['PDP: cuối trang, trên footer'],
    groups: [
      {
        title: 'Rule',
        items: [
          'Chỉ SP CÙNG NGÀNH, giá trong ±30% giá SP đang xem, tối đa 6 — không có SP nào thì ẨN cả khối (QC 2026-11-16 #17; trước: lấp SP bất kỳ cùng ngành).',
          'Tiêu đề "{Ngành} tương tự" 18/24.',
          'Desktop lưới 6 cột. Mobile 1 hàng cuộn ngang, thẻ = (100% − 8px) / 2, snap từng thẻ, mũi tên tròn 36 trái / phải ẩn ở đầu / cuối dải (QC 2026-11-11, thay lưới 2 cột QC 11-10).',
        ],
      },
    ],
  },
  PDPTabBar: {
    purpose:
 'Nhảy nhanh tới phần cần xem trên trang sản phẩm dài (mobile).',
    usedOn: ['PDP mobile: dính đầu trang, trên ảnh'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          '4 tab: Hình ảnh · Giá/khuyến mãi · Thông số kỹ thuật · Đánh giá (QC 2026-11-05). Cao 44, chữ 14, cuộn ngang khi chật, nền trắng kẻ đáy.',
          'Tab đang chọn: chữ xanh link đậm + gạch chân 2px `selected`; tab khác chữ xám đậm `cf-ink-2`.',
          'Chỉ mobile — desktop 2 cột không có tabbar.',
        ],
      },
      {
        title: 'Hành vi',
        items: [
          'Bấm tab → cuộn mượt tới khối, chừa cao tabbar + 8px.',
          'Cuộn trang → tab tự sáng theo khối đang nằm dưới tabbar; khoá 700ms sau khi bấm để tab không nhảy trong lúc cuộn mượt.',
        ],
      },
    ],
  },
  PDPBuyBar: {
    purpose: 'Luôn có nút mua trong tầm tay khi cuộn PDP (Sticky CTA).',
    usedOn: ['PDP: dính đáy màn hình'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Thẻ bo 20 nổi trên nền, tối đa 1280px.',
          'Desktop: ảnh thumb + tên SP bên trái (QC 2026-10-19), 1 hàng. Mobile (QC 2026-11-05, mọi PDP): 2 dòng — "Tổng dự kiến:" ··· giá / nút giỏ · Mua ngay · Trả chậm.',
          'Giá tổng = số ở buybox; ĐỎ cùng rule khối giá — chỉ khi kịch bản bán hàng còn hiệu lực, không kịch bản → SP Flash sale (QC 2026-11-16 đợt 4 #2, prop `red`; trước: giảm > 20%).',
          'Nút giỏ (icon, nền xanh nhạt) thêm vào giỏ, ở lại trang · "Mua ngay" nền cam `cta-orange` (#FC7600, chữ trắng 2,72:1 — theo staging, QC 2026-10-07) sang giỏ · "Trả chậm" nền xanh `action` mở popup chọn hình thức trả chậm (chuyển từ giỏ hàng, QC 2026-11-05). 2 nút chữ cao 48 bo 12, mobile chia đều. ' + BUTTON_RADIUS,
        ],
      },
    ],
  },

  ListingNeedTabs: {
    purpose: 'Lối tắt theo nhu cầu (xem bóng đá, phòng khách…) — bấm là lọc sẵn.',
    usedOn: ['Listing tivi: đầu cột nội dung, cạnh cột lọc'],
    groups: [{ title: 'Hiển thị (QC 2026-11-03 / 11-10)', items: ['Thẻ ảnh 112px bo 12 + tên. CHỈ CHỌN 1: chọn thẻ mới bỏ thẻ cũ, bấm lại thẻ đang chọn = bỏ chọn.', 'Thẻ rộng CỐ ĐỊNH = khổ 4 thẻ (desktop (100% − 36) / 4, mobile 168) — 1–4 thẻ không giãn; tối đa 4 (Họp SEO 2026-11-10).', 'Đang chọn: nền xanh nhạt + viền xanh 2px. Mỗi nhu cầu = 1 bộ lọc (vd "Tivi xem bóng đá" → 120Hz).'] }],
    sections: { active: ['Đang chọn: nền xanh nhạt viền 2px, lưới SP lọc theo nhu cầu đó.'] },
  },
  ListingSortBar: {
    purpose: 'Sắp xếp danh sách + mở bộ lọc (mobile) + bật điểm nổi bật trên card.',
    usedOn: ['Listing tivi: trên lưới SP'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Mobile: nút "Lọc" cao 32 bo 8 — chưa lọc viền xám 1px, đã lọc viền đen 2px + badge số bộ lọc. CHƯA lọc → chip xu hướng (chip hãng = logo); ĐÃ lọc → chip bộ lọc đã chọn thay vào (QC 2026-11-10).',
          'Mọi cỡ: Bán chạy · Khuyến mãi HOT · Mới nhất (chữ 13; đang chọn xanh 600 — QC 2026-10-16/19) + "Giá ⌄" mở menu thấp → cao / cao → thấp. Tab "Nổi bật" TẠM ẨN (QC 2026-11-09).',
          'Phải: công tắc "Xem điểm nổi bật" (QC 2026-11-06) — 375 chỉ còn công tắc. Mặc định TẮT, tự bật khi có bộ lọc, tự tắt khi bỏ hết, KHÔNG nhớ localStorage (QC 2026-11-16 U.2/U.3). Công tắc tắt nền #D0D5DD.',
          'Nút "Tư vấn nhanh" TẠM ẨN (QC 2026-11-03). ' + BUTTON_RADIUS,
        ],
      },
    ],
    sections: { filtered: ['Đã lọc: nút Lọc viền 2px + badge, dải chip bộ lọc đã chọn, công tắc đang bật.'], 'price-menu': ['Menu Giá mở ngay dưới nút: Thấp → cao · Cao → thấp; bấm ngoài / Esc / chọn để đóng.'] },
  },
  ListingFilterPanel: {
    purpose: 'Bộ lọc trang ngành.',
    usedOn: ['Listing tivi: cột trái 280px (desktop) · bottom sheet từ nút "Lọc" (mobile)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Mỗi nhóm: tên + số mục đang chọn. Giá = thanh trượt 2 đầu; nhóm khác = chip chọn nhiều bo 12 (QC 2026-10-18).',
          'Thương hiệu = ô LOGO hãng 72×32 bo 8 (QC 2026-11-02); logo lỗi → tên hãng.',
          'Icon "i" xanh cạnh tên nhóm có định nghĩa (Họp SEO 2026-11-10) + rê / chạm CHIP giá trị hiện tooltip giải thích (QC 2026-11-16 đợt 3 #3). Câu chữ DỰNG, chờ ONLINE duyệt.',
          '"Xoá tất cả (n)" khi đã chọn. Nhóm lọc = facet THẬT của ngành.',
        ],
      },
    ],
    sections: {
      sidebar: ['CHỈ desktop: cột trái 280px, dính theo header, tự cuộn bên trong.'],
      'focus-brand': ['?focus=brand (QC 2026-11-09): cuộn tới nhóm Hãng, nháy nền xanh nhạt 1,6s, focus ô đầu.'],
      sheet: ['Thanh nắm KÉO được (QC 2026-11-10) · X thường · dải tab nhảy nhóm "{tên} (n)" · Esc / nền / X để đóng · nút "Xem N sản phẩm" cao 48 bo 12.'],
    },
  },
  ListingEmptyState: {
    purpose: 'Khi bộ lọc ra 0 SP — chỉ cách nới lọc thay vì trang trống.',
    usedOn: ['Listing tivi: thay lưới SP khi lọc không còn kết quả'],
    groups: [{ title: 'Hiển thị', items: ['Icon lọc · tiêu đề · gợi ý nới giá / bỏ bớt lọc · nút PRIMARY "Xoá bộ lọc và xem tất cả" · dòng lý do (nếu có) · chip "Hoặc thử nới rộng".', BUTTON_RADIUS] }],
    sections: { install: ['Rỗng do chip "Lắp trong hôm nay": tiêu đề "Không máy nào lắp được hôm nay", nút "Tắt lọc lắp trong hôm nay" (sau 17h: "ngày mai").'] },
  },
  ListingFeatured: {
    purpose: 'Đưa SP bán chạy nhất ngành lên đầu trang ngành.',
    usedOn: ['Trang ngành: dưới breadcrumb, trên banner (QC 2026-11-06)'],
    groups: [{ title: 'Hiển thị', items: ['Layout khối Flash Sale trang chủ: tab folder xanh "SẢN PHẨM NỔI BẬT" + khung xanh bo 24 (QC 2026-11-02).', '1 hàng cuộn ngang tự chạy 3s; chevron 40 ở mọi cỡ, ẩn ở đầu / cuối. Desktop 6 thẻ / khung (QC 2026-11-10) · mobile 2,1. Card không có ô so sánh.', '10 SP bán chạy nhất ngành. Ngành < 6 SP hoặc ngành ICT → không hiện khối.'] }],
  },
  ListingSeries: {
    purpose: 'Sau khi chọn hãng, cho lọc tiếp theo dòng SP của hãng (vd LG QNED · LG OLED).',
    usedOn: ['Trang ngành: ngay trên thanh sắp xếp — CHỈ khi đã chọn Hãng'],
    groups: [{ title: 'Hiển thị (QC 2026-11-10 / 11-12)', items: ['Chip cao 32 bo 8 chữ 13 + số SP xám "(n)", xếp theo số SP giảm dần, chọn nhiều.', 'Chỉ hiện khi lọc ra được tập con (≥ 2 dòng, hoặc 1 dòng không phủ hết). Bỏ hãng → bỏ luôn lọc dòng.', 'Dòng SP suy từ tên SP THẬT (seriesOf).'] }],
    sections: { picked: ['Dòng đang lọc: nền xanh nhạt viền xanh.'] },
  },
  ListingActiveChips: {
    purpose: 'Cho khách mobile thấy và bỏ nhanh từng bộ lọc đang áp dụng mà không mở sheet.',
    usedOn: ['Trang ngành mobile: cạnh nút "Lọc" trên thanh sắp xếp, khi đã chọn ≥ 1 bộ lọc (thay chip xu hướng)'],
    groups: [{ title: 'Hiển thị (QC 2026-11-10)', items: ['Chip cao 32 bo 8, nền xanh nhạt viền xanh, chữ xanh 13 + dấu × 14. Bấm cả chip = bỏ lọc.', 'Khoảng giá = 1 chip "a triệu – b triệu"; dòng SP cũng thành chip. Tràn thì cuộn ngang.'] }],
  },

  // ── Trang ngành — section port 2026-10-29 (DMXListing.dc.html). Thứ tự trang: Breadcrumb › Banner › Chính sách › [Lọc cột trái | Nhu cầu › Tiêu chí › Tư vấn nhanh › Tiêu đề › Sắp xếp › Lưới SP]
  Breadcrumb: {
    purpose: 'Cho khách biết đang ở đâu và quay lại cấp trên.',
    usedOn: ['Trang ngành: đầu trang', 'PDP: đầu trang (dòng pdp-crumbs)'],
    groups: [{ title: 'Hiển thị', items: ['Trang chủ › {ngành} (› tên SP ở PDP). QC 2026-11-04 / 11-05: bỏ "Khám phá {ngành}" — trang Khám phá là trang riêng, không phải cấp cha.', 'Mục trước: link xám, rê xanh · mục cuối: chữ đậm, aria-current="page", không link.', '1 dòng, chữ 13; tràn thì cuộn ngang.'] }],
  },
  ListingHero: {
    purpose: 'Banner chiến dịch đầu trang ngành.',
    usedOn: ['Trang ngành: dưới breadcrumb'],
    groups: [{ title: 'Hiển thị (QC 2026-11-06 / 11-09 / 11-16)', items: ['Desktop: 2 cột bằng nhau, mỗi cột 1 banner 3:1 bo 24, trượt 1 lượt 2 banner (2 trang) · 2 chevron tròn 40 trái / phải, không chấm.', 'Mobile: 1 banner / khung bo 12, vuốt ngang, 3 chấm chỉ vị trí. Tự chuyển 4s, chạm nghỉ 6s.', 'Mọi banner object-cover (QC 2026-11-16 #4). Chỉ trình bày, không bấm. Ngành ICT ẩn khối.'] }],
  },
  ListingNeedDesc: {
    purpose: 'Giải thích nhu cầu đang chọn cần tiêu chí gì — biến bộ lọc thành lời khuyên.',
    usedOn: ['Trang ngành: ngay dưới hàng thẻ Nhu cầu — CHỈ khi có nhu cầu đang bật'],
    groups: [{ title: 'Hiển thị (QC 2026-10-21 / 11-02)', items: ['Nền gradient nhạt xanh → hồng bo 16: "Tiêu chí cho {nhu cầu}" 14 đậm + danh sách tiêu chí 13.', 'Tối đa 5 tiêu chí. Thẻ Nhu cầu chỉ chọn 1 (QC 2026-11-03) → không còn trường hợp gộp nhiều nhu cầu (QC UI 2026-11-17).', 'Nội dung DỰNG (tivi viết riêng; ngành khác lấy câu gợi ý của thẻ).'] }],
  },
  ListingToolbar: {
    purpose: 'Tiêu đề trang ngành + số SP khớp bộ lọc.',
    usedOn: ['Trang ngành: dưới Tư vấn nhanh, trên thanh sắp xếp (QC 2026-10-18/21)'],
    groups: [{ title: 'Hiển thị', items: ['h1 "{Ngành} mới" 20/28 đậm · phải: "{n} sản phẩm phù hợp" 13 xám, đọc lại khi đổi lọc.', 'Không padding đáy — sát hàng sắp xếp (QC 2026-10-22).'] }],
  },
  ListingProductGrid: {
    purpose: 'Lưới SP trang ngành.',
    usedOn: ['Trang ngành: dưới thanh sắp xếp'],
    groups: [{ title: 'Hiển thị', items: ['ProductCard lưới listing: ô so sánh, hàng giao 6h, nhãn cúp xếp hạng. Desktop CỐ ĐỊNH 5 cột (QC 2026-11-02) · mobile cột ≥ 160px, khoảng cách 4px.', 'Lúc đầu 20 SP; cuộn chạm đáy tự nạp 4 hàng (QC 2026-10-20). Nút "Xem thêm" (cao 44 bo 12) giữ làm dự phòng.', 'Hết SP → "Bạn đã xem hết N sản phẩm". Không SP nào khớp → ListingEmptyState thay lưới.', 'CHƯA port: video demo tự phát ở thẻ tivi đầu.'] }],
    sections: { more: ['Đã bấm Xem thêm: thêm 4 hàng.'], end: ['Đủ SP: không còn nút, hiện dòng hết SP.'] },
  },

  // ── Trang chủ (DMXHome.dc.html, port 2026-10-28) — tiêu đề section IN HOA chữ đen (QC 2026-10-21); khoảng cách section desktop 28 · mobile 16
  HomeWinterBanner: {
    purpose: 'Banner đầu trang chủ theo mùa — dẫn thẳng vào 5 ngành mùa lạnh.',
    usedOn: ['Trang chủ: đầu trang (hero "Mùa đông không lạnh")'],
    groups: [{ title: 'Hiển thị', items: ['Bento: desktop 3 cột — cột 1 Máy lọc không khí · Máy sấy, cột 2 Máy sưởi (cao 2 hàng), cột 3 Máy giặt · Máy nước nóng; mobile banner lớn trên, 4 ô 2×2.', 'Không tiêu đề hiển thị (QC 2026-10-22) — tên giữ cho trình đọc màn hình.', 'Ảnh DỰNG bằng AI, mức giảm 50% theo brief PO (QC 2026-10-15). Bấm ô → trang ngành; rê → bóng đổ.'] }],
  },
  HomeCategoryMenu: {
    purpose: 'Lối vào ngành hàng + phiên livestream đang chạy.',
    usedOn: ['Trang chủ: dưới dải Quyền lợi'],
    groups: [
      { title: 'Ô cuối (QC 2026-11-10)', items: ['Ô cuối danh mục "Xem tất cả danh mục" (`onViewAll`).'] },
      { title: 'Livestream (desktop)', items: ['Cột 1/6 bề ngang, tỉ lệ 200:306. Ngành khai báo phiên → video tự phát không tiếng, nhãn LIVE đỏ + số người xem, tên phiên 2 dòng.', 'Không có phiên → ô gạch chéo "Livestream chưa có phiên". Livestream hiện là DỰNG (ngành Tivi).'] },
      { title: 'Danh mục', items: ['Desktop 2 hàng × 8 cột cuộn ngang, chevron 2 bên mờ ở đầu / cuối · mobile 2 hàng × 4 cột + thanh chỉ báo cuộn hiện khi đang cuộn.', 'Ảnh căn đáy, phóng theo kích thước thật (tủ lạnh = chuẩn, nén k\' = .6 + .4k — QC 2026-10-14).', 'CHỈ 4 ngành lõi (Tivi · Máy lạnh · Tủ lạnh · Máy giặt) bấm được → vào thẳng trang ngành; ngành khác hiện như thường, không nhãn "Sắp có".'] },
    ],
    sections: { 'no-live': ['Ngành chưa khai báo phiên → ô giữ chỗ gạch chéo.'] },
  },
  HomeFlashSale: {
    purpose: 'Deal giờ vàng trong ngày — tạo khẩn cấp bằng đồng hồ + thanh suất.',
    usedOn: ['Trang chủ: dưới Danh mục'],
    groups: [
      { title: 'Tab + đồng hồ', items: ['Chỉ còn tab Flash Sale (QC 2026-10-14). Tab xanh kiểu folder cạnh cong chữ S; desktop cao 72 chữ 18 IN HOA đồng hồ cùng hàng · mobile cao 56 chữ 12, đồng hồ dưới nhãn.', 'Đồng hồ đếm ngược tới 0h — ưu đãi reset mỗi ngày.'] },
      { title: 'Dải SP', items: ['12 SP giảm ≥ 10%, KHÁC 6 SP giảm sâu nhất, mỗi ngành 1 SP trước rồi bù đủ (QC 2026-10-21).', 'Desktop 6 thẻ / màn · mobile 2. Tự cuộn 1 thẻ / 3s; rê dừng, chạm nghỉ 6s; chevron cả mobile (QC 2026-10-21 đợt 5).', 'Thẻ: % giảm đỏ · tên 2 dòng · giá đỏ 20 · thanh suất: Vừa mở bán / Còn x/y suất / Hết suất (lửa xám).', 'Cuối dải ô "Xem thêm" + nút "Xem thêm" dưới khối.'] },
    ],
  },
  HomeSeasonal: {
    purpose: 'SP theo mùa / xu hướng — đổi theo lịch mùa vụ.',
    usedOn: ['Trang chủ: dưới Flash Sale'],
    groups: [
      { title: 'Tab (Note G)', items: ['Tab 1 chạy theo mùa vụ (Xuyên Tết · Mùa nóng · Mùa mưa · Mùa lạnh · Lễ hội cuối năm). Có sự kiện HOT do NH promote → thay tab 1 trong 1–2 tuần, tab cũ lùi, tab 3 tạm ẩn.', 'Hiện tại: MÙA MƯA · HOT TREND · HÀNG MỚI VỀ (tab folder).'] },
      { title: 'Dải SP', items: ['ProductCard (QC 2026-10-23), desktop 6 thẻ / màn · mobile 2,15. Tự cuộn 1 thẻ / 5s, dừng khi rê / focus.', 'Tối đa 2 SP / ngành / tab; không trùng giữa các tab và với Flash Sale. SP đã có ở đây thì section ngành CE bên dưới hiện SP khác cùng ngành (Note H).', 'Cuối dải "Xem thêm": cuộn / vuốt tiếp khi đã tới cuối → vòng tròn chạy tiến trình, đủ 100% sang trang của tab.'] },
    ],
    sections: { rain: ['Mùa mưa: máy giặt giảm sâu trước, rồi máy lọc nước / tủ lạnh.'], hot: ['HOT trend: giảm sâu nhất.'], new: ['Hàng mới về: SP vừa ra mắt / đời mới nhất trước.'] },
  },
  HomeSuggest: {
    purpose: '"Gợi ý cho bạn" — lưới SP lớn nhất trang chủ, lọc theo ngành CE.',
    usedOn: ['Trang chủ: giữa trang'],
    groups: [
      { title: 'Tab (RULE C, Note C)', items: ['Theo tỉ trọng doanh thu Online ĐMX T9/2026: Sản phẩm nổi bật (QC 2026-11-02, trước "Tất cả") › Máy giặt, sấy 19,7% › Máy lạnh 19,1% › Tủ lạnh, tủ đông 16,5% › Tivi 11,3%. 5 tab chia đều bề ngang.', 'Dải tab dính dưới header khi cuộn, rời đi cùng hàng SP cuối.'] },
      { title: 'Lưới SP', items: ['Desktop 6 cột · mobile 2 cột, lượt đầu 12 SP.', 'Tab "Sản phẩm nổi bật" (RULE D mới): xen kẽ theo thứ tự tab — Máy giặt 1 › Máy lạnh 1 › Tủ lạnh 1 › Tivi 1 › Máy giặt 2 …, mỗi tab theo lượt bán. "Xem thêm" +12 / lượt tới HẾT SP rồi ẩn nút (QC 2026-11-12; bản DS cắt 96 SP).', 'Tab ngành: theo lượt bán, mở tới 24 SP (desktop +12 · mobile +4 / lượt), đủ 24 thì nút thành "Xem tất cả {ngành}" → trang ngành (QC 2026-11-12).', 'ProductCard không ô so sánh, không tag Flash Sale, 100% có badge 6h.'] },
    ],
    sections: { tivi: ['Tab ngành: chỉ SP ngành đó, theo lượt bán.'], more: ['Đã bấm Xem thêm: 24 SP.'], 'cate-max': ['Tab ngành đủ 24 SP: nút "Xem tất cả tivi" → #/listing/tivi.'] },
  },
  HomeHousehold: {
    purpose: 'Lối vào ngành gia dụng (nhà cửa, bếp) + SP bán chạy ngay trên trang chủ.',
    usedOn: ['Trang chủ: dưới Gợi ý cho bạn, trên Điện thoại, Laptop'],
    groups: [
      { title: 'Bố cục v2 (QC 2026-11-02, mặc định prototype)', items: ['Tiêu đề "Đồ gia dụng" + tab folder Nhà cửa | Nhà bếp (QC 2026-11-10: Nhà cửa trước), cùng UI tab Gợi ý.', 'Desktop: banner 240 bên trái (gradient xanh, tiêu đề vàng DỰNG, "Giảm đến X%" = % giảm cao nhất nhóm, nút "Khám phá ngay") + cột nội dung. Mobile: không banner.'] },
      { title: 'Dải ô ngành (QC 2026-11-09 / 11-11)', items: ['Ô đầu "Sản phẩm nổi bật" chọn sẵn = SP bán chạy nhất lần lượt từng ngành của nhóm (xen kẽ).', 'Tối đa 8 ngành có SP, ô cuối "Xem thêm" → trang Gia dụng. Thứ tự ngành = doanh thu Online T9/2026 + mùa (Note J).', 'Ô cao 48 ảnh 32 desktop · 40 ảnh 24 mobile; bấm lại ô đang chọn = bỏ chọn.'] },
      { title: 'Chip hãng + Xem tất cả (rule note AB)', items: ['Chip hãng lấy theo SP ĐANG HIỆN ở dải (≤ 10 hãng, logo THẬT, lỗi logo → tên). Bấm → listing ngành đang chọn (hoặc ngành có nhiều SP của hãng nhất trong dải) lọc sẵn hãng.', '"Xem tất cả": đã chọn ngành → listing ngành mở bộ lọc Hãng (?focus=brand) · đang ở Nổi bật → trang Gia dụng.', 'Desktop: link chữ cuối hàng hãng · mobile: chip cuối dải hãng (QC 2026-11-11).'] },
      { title: 'Dải SP', items: ['≤ 15 ProductCard cuộn ngang: desktop 4,5 thẻ / màn · mobile 2,2; chevron desktop ẩn ở đầu / cuối.'] },
    ],
    sections: { bep: ['Tab Nhà bếp: 11 ngành, ảnh banner nồi cơm.'], cate: ['Đã chọn ngành: dải SP + chip hãng chỉ của ngành đó.'] },
  },
  HomeIct: {
    purpose: 'Lối vào ngành ICT (điện thoại, laptop, phụ kiện) — ĐMX bán chéo TGDĐ.',
    usedOn: ['Trang chủ: ngay dưới Đồ gia dụng (QC 2026-11-01)'],
    groups: [{ title: 'Hiển thị', items: ['Tiêu đề "Điện thoại, Laptop" — KHÔNG có nút "Xem tất cả" cạnh tiêu đề (QC 2026-11-12).', '1 thẻ trắng bo 16, lưới ô viền [ảnh] tên ngành: 11 ngành + ô cuối "Xem tất cả" → listing Điện thoại. Desktop 6 cột × 2 hàng ảnh 72 · mobile 3 cột × 4 hàng ảnh 48 (QC 2026-11-09 bỏ Máy in).', 'Ngành đã có listing (Điện thoại, Tai nghe, Camera) → trang ngành; khác → tìm kiếm tên ngành. Ảnh THẬT thegioididong.com, ô DỰNG.'] }],
  },
  HomeDealStores: {
    purpose: 'Lối vào các gian hàng / chiến dịch ưu đãi đang chạy trên dienmayxanh.com.',
    usedOn: ['Trang chủ: dưới Banner thương hiệu, trên Quyền lợi (4) (QC 2026-11-09)'],
    groups: [{ title: 'Hiển thị (QC 2026-11-02 đợt 5)', items: ['4 banner dọc 656×1064 bo 16 — desktop 4 cột · mobile cuộn ngang 2,2 ô.', 'Ảnh + link THẬT trang chủ dienmayxanh.com (02/11/2026), mở tab mới.'] }],
  },
  HomeBestSeller: {
    purpose: '"Gia dụng giá rẻ dưới 1 triệu" — SP rẻ bán chạy ngoài nhóm CE lớn, mở rộng ngành khách quan tâm.',
    usedOn: ['Trang chủ: dưới Điện thoại, Laptop, trên Quyền lợi (2)'],
    groups: [{ title: 'Rule (QC 2026-11-01 QĐ 7 · 11-09 · 11-10 · 11-11)', items: ['12 SP giá THẬT < 1.000.000đ, CHỈ ngành ngoài CE lớn (bỏ máy giặt / sấy, máy lạnh, tủ lạnh / tủ đông, tivi), 1 SP / ngành; thiếu ngành thì lấy tiếp SP bán chạy kế tiếp.', 'Ngành xếp theo lượt bán SP rẻ đầu ngành; không trùng SP với Hàng mới về (BR-A2).', 'Dải cuộn desktop 6 / màn · mobile 2,3; tự cuộn 1 thẻ / 3s (rê dừng, chạm nghỉ 6s, giảm chuyển động → đứng).', 'Chevron 2 bên cả mobile, ẩn ở đầu / cuối; nền trắng mờ 72% + blur, không viền.', 'Mọi thẻ mang nhãn cúp "Top 5 bán chạy trong tháng".'] }],
  },
  HomeUsed: {
    purpose: 'Lối vào máy cũ / hàng trưng bày giá tốt.',
    usedOn: ['Trang chủ: dưới dải Quyền lợi thứ 2'],
    groups: [{ title: 'Hiển thị', items: ['Tab folder Máy cũ · Hàng trưng bày.', 'Desktop 7 ngành + "Xem thêm" (8 cột, ảnh 96) · mobile 5 ngành + "Xem thêm" (3 cột, ảnh 72) — QC 2026-10-21/22.', '"Xem thêm" chỉ chữ, chevron trung tính, mở trang máy đổi trả dienmayxanh.com tab mới.'] }],
    sections: { 'trung-bay': ['Cùng ngành, đổi đích đến sang Hàng trưng bày.'] },
  },
  HomeBrandBanner: {
    purpose: 'Banner thương hiệu ĐMX toàn bề ngang.',
    usedOn: ['Trang chủ: dưới Máy cũ / Hàng trưng bày'],
    groups: [{ title: 'Hiển thị', items: ['1 ảnh 3:1, bo 24 desktop / 12 mobile, nền xanh khi ảnh chưa tải. Ảnh DỰNG (chiến dịch 2026-10-15).'] }],
  },
  HomeSpecials: {
    purpose: 'Lối vào chuyên trang dịch vụ (thu cũ, trả chậm, doanh nghiệp, thợ).',
    usedOn: ['Trang chủ: dưới Banner hãng'],
    groups: [{ title: 'Hiển thị', items: ['Tiêu đề + dải 3 cam kết (HomeTrustLine).', 'Lưới 2×2 banner 3:1 bo 16 cả desktop lẫn mobile (QC 2026-10-15/19). Tên chuyên trang THẬT, ảnh DỰNG.'] }],
  },
  HomeBrandMall: {
    purpose: '"Fan club hãng" (QC 2026-11-01, trước "Gian hàng chính hãng") — khách theo hãng yêu thích vào thẳng ngành của hãng.',
    usedOn: ['Trang chủ: dưới Quyền lợi (2), trên Máy cũ'],
    groups: [{ title: 'Hiển thị', items: ['Thẻ trắng bo 24: tiêu đề + dải 3 cam kết (desktop; mobile ẨN — QC 2026-11-10) · 1 dải thẻ lớn cuộn ngang kiểu Coolblue — desktop 3 / màn, mobile thẻ 240 + ló (QC 2026-11-12). Không banner gian hàng (QC 2026-10-15).', 'Mobile nhỏ 1 cỡ (QC 2026-11-12): ảnh 136 (desktop 160), tiêu đề 14, chữ 13.', '20 hãng bán chạy nhất catalog. Chevron trượt 1 màn, ẩn ở đầu / cuối (QC 2026-10-21).', 'Thẻ: ảnh cụm SP (DỰNG) + logo THẬT trên ô trắng (logo hỏng → tên hãng) · "Xem thế giới của {hãng}" · mô tả tối đa 3 dòng (DỰNG) · 3 ngành nhiều SP nhất của hãng (THẬT) ngăn "|".'] }],
  },
  HomeSocial: {
    purpose: 'Nội dung mạng xã hội của ĐMX — tạo tin cậy, giữ khách lâu hơn.',
    usedOn: ['Trang chủ: gần cuối trang'],
    groups: [{ title: 'Hiển thị', items: ['Thẻ trắng bo 24: tiêu đề + tab phân đoạn Tất cả · YouTube · TikTok · Facebook.', 'Dải 4 bài cuộn ngang (desktop 4 / màn · mobile 1,3): khung 16:9 giữ chỗ + loại nội dung + nền tảng · tiêu đề 2 dòng · lượt xem · ngày.', 'Bài đăng DỰNG (chưa có nguồn thật).'] }],
    sections: { youtube: ['Lọc 1 nền tảng: chỉ bài của nền tảng đó.'] },
  },
  HomeTagCloud: {
    purpose: '"Mọi người cũng tìm kiếm" — từ khoá xu hướng dẫn sang tìm kiếm.',
    usedOn: ['Trang chủ: cuối trang, trên footer'],
    groups: [{ title: 'Hiển thị', items: ['12 từ khoá = ngành + 1–2 hãng bán chạy nhất ngành (catalog THẬT).', 'Chip cao 32 bo 8 (rule nút Core Flow), xuống dòng tự do. Bấm → trang Tìm kiếm.'] }],
  },
  HomeRecentlyViewed: {
    purpose: 'Đưa khách quay lại SP vừa xem.',
    usedOn: ['Trang chủ: dưới Danh mục — CHỈ khi có lịch sử xem'],
    groups: [{ title: 'Hiển thị', items: ['Tiêu đề + "Xóa tất cả" · dải ProductCard ngang (row) — desktop 4,5 / màn · mobile 1,5 (QC 2026-10-21 đợt 8).', 'Mỗi thẻ có X bỏ khỏi danh sách; tối đa 12 SP, mới nhất trước.'] }],
  },
  PolicyStrip: {
    purpose: 'Nhắc 7 quyền lợi / chính sách mua hàng xuyên suốt trang (Trust-First).',
    usedOn: ['Trang chủ: lặp 4 vị trí — home-benefits · -2 · -3 · -4', 'Trang ngành: ngay dưới banner (listing-policy)', 'PDP: dải cam kết trong thẻ buybox (pdp-policy, qua BuyboxGuarantee — QC 2026-11-03 / port 2026-11-05)'],
    groups: [
      { title: 'Popup chính sách (QC 2026-11-10)', items: ['Bấm dải → desktop popup / mobile bottom sheet liệt kê đủ chính sách (prop `detail`). Bản `sm` trong buybox PDP mặc định không mở popup.'] },
      { title: 'Hiển thị (QC 2026-10-14 đợt 5 · 2026-10-21)', items: ['[icon đặc xanh 20] Tiêu đề xanh 14 đậm + mô tả xám 12, 1 hàng chạy ngang liên tục 40s mọi cỡ màn hình; rê / focus dừng; tắt khi giảm chuyển động.', '7 mục: Freeship 20km · Trả góp 0% · Bảo hành chính hãng · Ví MWG · 1 đổi 1 · Thu cũ giá ngon · Cam kết chính hãng.', 'Không khung nền. Trang ngành dùng y nội dung + UI của trang chủ (QC 2026-10-21) — 1 component, đổi `dataId` / `label`.'] },
      { title: 'PDP — size="sm" (QC 2026-11-03 "cao 16px")', items: ['Icon 16 · tiêu đề 12/16 · cách icon 4. Mục = cam kết của SP (`items`, `commitmentPolicies`).', 'Mục có `tip` → rê / focus hiện tooltip nền tối rộng 240 phía trên dải, canh giữa mục; Esc / rời chuột đóng. Dải trang chủ / trang ngành chưa có tooltip trong DS (prototype đã có từ QC 2026-11-03 — chưa đồng bộ).'] },
    ],
  },
  LiveStream: {
    purpose: 'Phiên livestream bán hàng đang phát — kéo khách vào phòng live.',
    usedOn: ['Trang chủ: ô đầu khối Danh mục (desktop)', 'Mọi trang: thẻ nổi góc dưới trái — CHỈ khi ngành có khai báo phiên'],
    groups: [
      { title: 'Chung', items: ['1 phiên dùng chung cho ô và thẻ nổi (DỰNG: ngành Tivi, video demo) — đổi phiên sửa 1 chỗ.', 'Video tự phát không tiếng, lặp. Nhãn LIVE đỏ + số người xem + tên phiên 2 dòng trên lớp phủ tối.'] },
      { title: 'Ô trong Danh mục', items: ['Tỉ lệ 200:306 bo 16, cột 1/6 bề ngang. Chưa có phiên → ô gạch chéo "Livestream chưa có phiên".'] },
      {
        title: 'Thẻ nổi (QC 2026-10-15 → 10-22)',
        items: [
          'Không có phiên → KHÔNG hiện. Rộng 140 (desktop) / 96 (mobile), bo 12 / 8, cách mép trái 24 / 12, nằm trên thanh điều hướng / thanh so sánh / thanh mua PDP.',
          'Nút X tắt cho cả phiên duyệt. Ẩn khi mở Trợ lý toàn màn hình.',
          'Trang chủ: giấu khi ô Livestream còn trên màn hình, cuộn qua thì hiện (QC 2026-10-20/22). Cuộn xuống (thanh điều hướng ẩn) → nép mép trái chỉ ló 16px, cuộn lên trả về (QC 2026-10-19).',
        ],
      },
    ],
    sections: { 'tile-empty': ['Ngành chưa khai báo phiên → ô giữ chỗ gạch chéo.'], 'overlay-peek': ['Nép mép: chỉ 16px ló ra ở mép trái màn hình.'] },
  },
  HomeFolderTabs: {
    purpose: 'Tab folder trắng dùng chung các khối trang chủ.',
    usedOn: ['Trang chủ: Theo mùa · Gợi ý cho bạn · Máy cũ'],
    groups: [{ title: 'Hiển thị', items: ['Tab chọn = folder trắng nối liền khung dưới, 2 cạnh cong chữ S + bóng nhẹ; tab đầu không cạnh trái, tab cuối không cạnh phải.', 'Tab chưa chọn = folder màu đặc xám nhạt (QC 2026-10-22), rê → trắng. Chữ 15 IN HOA, không gạch chân.', 'Khung dưới bo 16, góc trên phía tab đầu / cuối đang chọn vuông (folderPanelRadius).'] }],
  },
  HomeRail: {
    purpose: 'Dải cuộn ngang dùng chung (Flash Sale, Theo mùa, Gian hàng hãng).',
    usedOn: ['Trang chủ'],
    groups: [{ title: 'Hiển thị', items: ['Bắt điểm theo thẻ; chevron trắng 40 chồng 2 mép, ẩn ở đầu / cuối dải (QC 2026-10-14 đợt 2).', 'Tự cuộn tuỳ chọn: 1 thẻ / N ms, chạm cuối về đầu; dừng khi rê / focus / tab ẩn / giảm chuyển động; chạm tay nghỉ 6s.'] }],
  },
  HomeTrustLine: {
    purpose: '3 cam kết ngắn đầu khối hãng / chuyên trang.',
    usedOn: ['Trang chủ: Gian hàng chính hãng · Chuyên trang'],
    groups: [
      { title: 'QC 2026-11-10', items: ['Mobile ẨN hẳn. Desktop chữ dài hơn khung thì tự cuộn qua lại (`animate-cf-pp`) — thay rule chạy liên tục 10-29.'] },{ title: 'Hiển thị', items: ['Đổi trả 15 ngày · Chính hãng 100% · Miễn phí vận chuyển — icon đặc + chữ xanh 13.', 'Mobile: chạy liên tục sang trái 14s, rê dừng (QC 2026-10-29); giảm chuyển động → đứng yên, cuộn tay. Desktop đứng yên.'] }],
  },
  // ── Kịch bản bán hàng PDP — Figma New Core 2026 › "Giá - Kịch bản" (node 1962:171250), đối chiếu "Bản đồ Core mới ĐMX-TGĐD" §3.9–3.12 · §5 · §6 (2026-11-03)
  PDPScenario: {
    purpose: 'Bảng soi ma trận "kịch bản bán hàng × lớp buybox × nút mua" của PDP — để PO duyệt trước khi chốt hiển thị trên Core Flow.',
    usedOn: ['Chưa ghép trang nào — CHỈ ở DS (user 2026-11-03: duyệt DS trước, chốt Core Flow sau)', 'Đích: PDP buybox, thay khối giá + thanh mua theo CTBH / trạng thái KD'],
    groups: [
      {
        title: 'Thứ tự lớp',
        items: [
          'Biến thể giá Core Flow (giảm ≤ / > 20%, voucher, bảng phí) đứng đầu — mọi kịch bản dùng chung lõi giá này.',
          'Tab xả kho → khối giá (Price & Status, chứa dải kịch bản) HOẶC khối trạng thái → form hàng về → combo → giao / phục vụ → note cam → thanh mua.',
          'QC 2026-11-11 (PO, prototype `dda3c34`): gỡ banner "ghé TopZone*" (ScenarioAltStore) của Tạm hết hàng — thừa thãi · chọn giao CHỈ 1 dòng, kể cả Mua 2 tính 1 · khối giá nền đỏ / cam (tone hot · saving) → phần dưới vùng giá là frame trắng bo 20 + bóng nhẹ đè lên vùng giá (`pdp-scn-price-below`); nền trắng giữ như cũ.',
          'Gói dịch vụ + khung Khuyến mãi KHÔNG nằm trong bảng này — đã có BuyboxServicePackages · BuyboxPromoList.',
          'Kịch bản nhận diện bằng `gtype` trên URL (Core §5) — `gtype` quyết định nút mua nào hiện.',
        ],
      },
      {
        title: 'Adapt DS ĐMX (user 2026-11-03) — khác Figma',
        items: [
          'Chỉ thêm token khi QC yêu cầu (hiện có 2: gradient Flash sale) — còn lại dùng token DS / Core Flow sẵn có.',
          'Dải Flash sale / Ưu đãi online: ĐÚNG gradient Figma (QC 2026-11-03 lần 2) — 108,75° `cf-flash-sale-from` #E70127 23% → `-via` #FF437B 79% → `-to` #FF9900 98%. Chữ "Flash sale" + ô số đồng hồ màu `cf-flash-sale-ink` #FFF9E8, số đồng hồ #E70127. Pill suất `fs-stock-from` → `fs-stock-to` + icon lửa của OSP Flash Sale.',
          'Cháy suất: nền là ẢNH của Figma (`public/coreflow/scenario/flash-sale-burnt-bg.png`, node 8068:192210) + pill "Đã cháy suất" nền `fs-stock-track` rộng 160.',
          'Tab xả kho: Figma gradient xanh → chàm → `action`, thumb trượt 300ms. Đặt trước: bỏ dải xanh tự dựng → dòng giao DS của BuyboxPrice (badge "Đặt trước" + "Giao từ 7 - 15 ngày").',
          'Nền khối giá: hồng → `error-bg` · cam OLTK → `warning-bg`. Tiêu đề Ngưng / Không KD / Tin đồn / Mới ra mắt → `error`.',
          'Nút: Figma "Mua ngay" cam #FF6E01 → `Button buy` nền cam `cta-orange` (QC 2026-11-05: "Button mua ngay cần đổi sang màu cam" — chữ trắng dưới AA, theo QC; trước dùng `primary` xanh) · "Trả chậm 0%" → `Button outline` · giỏ = nút tròn nền xanh nhạt. Cao 48 bo 12 (không pill).',
          'Khối giá: lõi `BuyboxPrice` Core Flow (biến thể giá là key — QC 2026-11-03), bỏ cụm "Giá tại {tỉnh}". Chữ: dòng phụ buybox 13/18 (`text-cf-promo`). Note dưới khung KM: Figma #DC6803 (3,3:1) → `warning-text`.',
          'Thẻ: cả khối là 1 thẻ bo 20 viền xám như thẻ buybox Core Flow; banner TopZone bỏ viền nét đứt → thẻ `warning-bg` bo 12.',
        ],
      },
      {
        title: 'Rule giá (sticky note Figma)',
        items: [
          'Giá đỏ = giá đã trừ KM giảm tiền đích danh.',
          'KM chọn CÓ khai báo gạch giá trên web → "Tạm tính" trừ thêm phần KM chọn.',
          'KM chọn KHÔNG khai báo gạch giá → "Tạm tính" giữ nguyên giá chưa trừ.',
          'Chọn KM không giảm tiền (quà) → "Tạm tính" = giá chưa giảm.',
          'Hết suất kịch bản → chuyển về bán thường, hiện giá thường; OSP chỉ còn ở trang chủ / trang flashsale nếu còn khai báo hiện hết suất.',
        ],
      },
      {
        title: 'Chưa chốt / lệch nguồn (báo PO)',
        items: [
          'KM giảm tiền trừ THẲNG vào giá chính, phần giảm hiện ở bảng chi tiết giá (QC 2026-11-03) — đã bỏ dải "Giảm X còn Y".',
          'Core §6 ghi "Chưa xử lý": KM chọn giảm tiền hoặc quà · hết quà hoàn tiền · kịch bản xả kho · hàng sắp về nhận thông tin · ưu đãi HSSV · chỉ bán tại siêu thị — ITQA §7 lại ghi Done cho một số mục.',
          'Xả kho (§6) và Hàng thanh lý `gtype=onlineliquidation` (§5) có phải cùng 1 kịch bản không — chưa rõ.',
          'Giá đỏ: ĐÃ CHỐT QC 2026-11-16 (đợt 4 #2) — đỏ chỉ khi kịch bản còn hiệu lực (campaign chưa cháy suất / còn hạn, xả kho), hết suất / giá thường → đen. Thay rule "giảm > 20%".',
        ],
      },
    ],
  },
  ScenarioPrice: {
    purpose: 'Khối giá đầu buybox theo kịch bản: giá theo tỉnh, giá gạch, trả góp, trạng thái bán.',
    usedOn: ['PDP buybox (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'KHÔNG còn cụm "Giá tại {tỉnh}" (QC 2026-11-03) — giá vẫn theo location ở dữ liệu (Core §3.9), chỉ bỏ dòng hiển thị.',
          'Lõi = `BuyboxPrice` Core Flow (QC 2026-11-03: biến thể giá Core Flow là key): KHÔNG nhãn "Tổng dự kiến bạn trả" (QC 2026-11-16 đợt 4 #1) · giá 20/26, giảm > 20% → 26/32 · ĐỎ chỉ khi kịch bản còn hiệu lực (`red`, mặc định suy từ `tone` hot / saving và chưa `regularLabel`; xả kho nền trắng phải truyền `red`) · giá gạch + % đỏ · chevron mở bảng phí · "Đã áp dụng ưu đãi" · dòng giao 6h.',
          'Nhãn đổi theo kịch bản: "Giá dự kiến" (hàng sắp về có báo giá CMS) · "Mua giá thường" (đã cháy suất). Có chữ trạng thái không giao được (tạm hết hàng, hàng sắp về, chỉ nhận tại siêu thị…) → ẩn dòng giao 6h.',
          'Tuỳ chọn `priceTabs` (QC 2026-11-04): tab folder DS (HomeFolderTabs sm, chia đều) "Mua ngay | Trả chậm 0%" trên khối giá (nhãn tab trái đổi 2026-11-05; QC 2026-11-10 bỏ nhãn "Tạm tính" trên giá khi có tab) — tab đang chọn cùng nền khối giá (trắng · `error-bg` Flash sale · `warning-bg` OLTK, prop `activeFill`). PDPScenario bật tab cho MỌI kịch bản có trả chậm (QC 2026-11-04); tab Trả chậm = ScenarioInstallmentPrice. Bật tab thì bỏ khung trả góp (trùng nội dung).', 'Khung trả góp (QC 2026-11-03): nền `brand-tint` viền `action` bo 12 · badge "Trả chậm 0% · Trả trước 0đ" nền `cf-promo-tab` (xanh đậm, chữ trắng 4,9:1) ĐÈ lên viền trên — chỉ gói 0% · nội dung "Chỉ từ X/tháng · N tháng". SP không có gói → ẩn khung.', 'Chọn giao = `ScenarioDeliveryInfo kind="shipping" bare` (prop `ship`) thay dòng giao 6h gốc của BuyboxPrice — CHỈ biến thể 1 dòng (QC 2026-11-11, gỡ 2 thẻ `cards`) cho MỌI kịch bản có chọn giao, kể cả Mua 2 tính 1; phí giao siêu nhanh cộng vào Tổng dự kiến + bảng phí. PDPBuybox KHÔNG lồng giao vào khối giá — dòng giao đứng riêng dưới khối Khuyến mãi (QC 2026-11-05).',

          'Chữ cam 18 đậm trạng thái bán (`sale-status`). KHÔNG còn dải "Giảm X còn Y" (giảm trừ thẳng vào giá, xem ở bảng chi tiết giá). Đặt trước = dòng giao badge "Đặt trước". Phần mềm / dịch vụ: ẩn dòng giao 6h (QC 2026-11-03).',
          'Nền: trắng · `error-bg` khi có Flash sale / Ưu đãi online · `warning-bg` OLTK.',
          'Chữ hoa trạng thái viết sẵn trong data (chưa chốt `uppercase` cho chữ Việt — câu hỏi mở).',
        ],
      },
    ],
  },
  ScenarioInstallmentPrice: {
    purpose: 'Giá theo góc nhìn trả chậm (góp mỗi tháng) + chi tiết dự kiến — cho khách so sánh với Tổng dự kiến ngay trên khối giá.',
    usedOn: ['PDP buybox — tab "Trả chậm 0%" của ScenarioPrice khi bật priceTabs (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Cùng bố cục BuyboxPrice (QC 2026-11-04 "vẫn component giá và mũi tên dropdown"): nhãn viết hoa "Trả chậm 0% · Trả trước 0đ" (CHỈ gói 0% — QC 2026-11-12 bỏ nhãn "TRẢ CHẬM" trùng tab) + logo MWG Paylater 81×24 cùng hàng canh phải (QC 2026-11-16 đợt 4 #3, ảnh THẬT) · giá góp 20/26 + "/tháng" · "× N tháng" · chevron tròn 32.',
          'Dòng "Đã áp dụng ưu đãi" + icon Voucher dưới giá góp — cùng điều kiện + UI dòng tab Mua ngay (QC 2026-11-16 đợt 4 #4, prop `applied`).',
          'Chevron mở OVERLAY "Chi tiết dự kiến trả chậm" (cùng khung overlay Chi tiết giá): Giá trả chậm · Trả trước · Lãi suất · Kỳ hạn · Góp mỗi tháng · Tổng trả — overlay nổi, không đẩy khối dưới; Esc / bấm ngoài để đóng.',
          'Số liệu DỰNG, đối tác Home Credit · FE Credit · HD Saison theo prototype. Gói không phải 0% → không nhãn, không logo, lãi "Theo đối tác".',
        ],
      },
    ],
  },
  ScenarioCampaignBar: {
    purpose: 'Dải nhận diện kịch bản có đếm suất (OLGR · OLTK · OL on top · Flash sale) ngay dưới giá.',
    usedOn: ['PDP buybox, trong ScenarioPrice (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Gradient 108,75° `cf-flash-sale-from` → `-via` → `-to` đúng Figma, bo 12, lề 12 / 8. Chữ "Flash sale" = Inter Bold 16 + tia chớp SVG xuất từ Figma (`flash-sale-bolt.svg`) thay chữ "l"; kịch bản khác (Ưu đãi online) chữ thường cùng cỡ.',
          'Có đếm suất: mốc kết thúc cạnh tên (ô số 20 bo 4 nền kem số đỏ) hoặc dòng dưới (ngày) · pill cao 24 gradient vàng + icon lửa "Còn x/y suất" bên phải.',
          'Không khai báo suất: "Kết thúc sau …" bên phải. Không có thời hạn: chỉ tên.',
          'Đã cháy suất: nền ảnh Figma · chữ "Flash sale" xám `text-secondary`, KHÔNG tia chớp (QC 2026-11-11 — chữ kem trên ảnh gần trắng không đọc được) · pill "Đã cháy suất" nền `fs-stock-track` + icon lửa ÔM nội dung, căn phải (QC 2026-11-11, trước: rộng 160 như Figma); giá quay về giá thường (ScenarioPrice `regularLabel`).',
          'Đồng hồ là chuỗi DỰNG — trang tự chạy đếm ngược rồi truyền xuống.',
        ],
      },
    ],
  },
  ScenarioPriceTabs: {
    purpose: 'Cho khách chọn mua giá xả kho (suất giới hạn) hay giá thường.',
    usedOn: ['PDP buybox hàng xả kho, trên khối giá (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Segmented 2 tab nền xám bo tròn. Tab xả kho đang chọn: nền `action` chữ trắng + nút ⓘ; tab Giá thường đang chọn: nền trắng đổ bóng nhẹ.',
          'ⓘ mở tooltip nền tối (`cf-tooltip`, như bảng phí buybox) "Giá xả kho là gì?" — Esc để đóng. Nút ⓘ là anh em của tab, không lồng nút trong nút.',
          'Đổi tab = đổi toàn bộ giá + KM bên dưới (trang xử lý).',
        ],
      },
    ],
    sections: { 'regular-only': ['Hết suất: tab xả kho mờ + `disabled`, tự về Giá thường.'], 'clearance-only': ['SP chỉ có giá xả kho: 1 tab full ngang.'] },
  },
  ScenarioStatusNotice: {
    purpose: 'Thay khối giá + KM + nút mua khi SP không bán được.',
    usedOn: ['PDP buybox (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Tiêu đề `error` 18 đậm: NGƯNG KINH DOANH · KHÔNG KINH DOANH · TIN ĐỒN · MỚI RA MẮT.',
          'Chỉ còn hotline 1900 232 461 (7:30 - 22:00) — BỎ dòng bảo hành chính hãng ở mọi trạng thái (QC 2026-11-03).',
          'KHÔNG có thanh mua, KHÔNG có khung KM.',
        ],
      },
    ],
  },
  ScenarioRestock: {
    purpose: 'Thu thông tin khách muốn được báo khi hàng sắp về có hàng.',
    usedOn: ['PDP hàng sắp về (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Khung viền: tiêu đề nền xám "Đăng ký nhận thông tin khi hàng về" · Anh / Chị · Họ tên · Số điện thoại (10 số, bắt đầu 0) · Email không bắt buộc · ô đồng ý chính sách dữ liệu cá nhân.',
          'Ô đồng ý = checkbox DS (`SmallCheck` 16, cùng ô đồng ý CheckoutConsent) — KHÔNG dùng checkbox trình duyệt (QC 2026-11-11).',
          'Gửi bằng nút "Đăng kí nhận thông tin" ở thanh mua (cùng `formId`) — thiếu họ tên / SĐT / đồng ý thì không gửi.',
          '"N người đã đăng ký. Xem danh sách" dưới form → mở ScenarioRestockList.',
        ],
      },
    ],
    sections: { done: ['Sau khi gửi: thẻ cảm ơn gọi theo danh xưng + tên, nhắc SĐT nhận tin; thanh mua ẩn.'] },
  },
  ScenarioRestockList: {
    purpose: 'Cho khách kiểm tra mình đã đăng ký nhận tin hàng về chưa.',
    usedOn: ['PDP hàng sắp về — bấm "Xem danh sách" (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          'Bottom sheet: ô "Tìm theo số điện thoại" + nút "Tìm" · "N khách hàng đã đăng ký" · bảng Tên khách hàng | Trạng thái.',
          'SĐT che, chỉ để 3 số cuối (xxxxxxx136). Tìm phải khớp đủ số — không lộ danh sách theo vài số.',
          'Hiện tối đa 8 thông tin, nhiều hơn thì cuộn (sticky note Figma). Esc / nền / X để đóng.',
        ],
      },
    ],
  },
  ScenarioComboList: {
    purpose: 'Cho khách thấy combo gồm những SKU nào, giá và quà từng món.',
    usedOn: ['PDP SP combo — bộ dàn loa, đồng hồ cặp (chưa ghép Core Flow)'],
    groups: [{ title: 'Hiển thị', items: ['Khung bo 16 viền xám · tiêu đề nền xám "Sản phẩm thuộc Combo" · mỗi SKU = OSP ngang của DS (`ProductCard variant="row"`: ảnh + nhãn Giảm · tên 2 dòng · tag · giá) — QC 2026-11-03.', 'Quà = TAG (nền `brand` bo 4 cao 18 + icon quà, như tag "Quà 500k" của card) với giá trị rút gọn "400k" / "1,45tr".', 'Mua cả combo bằng "Mua ngay combo" ở thanh mua. Ảnh SKU con chưa có → WireBox.', 'Core §6: combo cùng ngành hàng đã xử lý, khác ngành hàng chưa; đồng hồ cặp ĐMX đang Testing.'] }],
  },
  ScenarioDeliveryInfo: {
    purpose:
      'SP dịch vụ: báo địa chỉ + khung giờ phục vụ trước khi đặt. SP có tải giao: cho khách thấy phí giao + chọn Giao tiết kiệm (miễn phí) hoặc Giao siêu nhanh 6h (có phí). 1 component cho mọi cách chọn giao — chọn giao CHỈ còn biến thể 1 dòng (QC 2026-11-11, PO: "Chỉ dùng mỗi biến thể này" — gỡ 2 thẻ `cards`); bản dòng "Giao hàng" + menu của ShipRow đã gỡ (QC 2026-11-05).',
    usedOn: [
      'PDP dịch vụ (vệ sinh máy lạnh) · PDP có tải giao (vd Mua 2 tính 1) — chưa ghép Core Flow',
      'Lồng trong khối giá ScenarioPrice (prop `ship` → `bare`) — PDPScenario, kể cả Mua 2 tính 1 (QC 2026-11-11)',
      'PDPBuybox Core Flow: đứng riêng dưới khối Khuyến mãi + Ưu đãi có điều kiện. Overlay chỉ truyền thông 2 hình thức, không chọn được (QC 2026-11-09 #20) · icon 6h trên chevron khi đang giao tiết kiệm (#19)',
    ],
    groups: [
      {
        title: 'Hiển thị',
        items: [
          '`service` — "Thông tin dịch vụ" 16 · "Phục vụ tại: {địa chỉ} - Đổi" · hình thức phục vụ = CHỈ thẻ "Giao tiết kiệm · Miễn phí" (thẻ giao 1 hình thức, ẩn Giao siêu nhanh — QC 2026-11-04); giờ phục vụ + thợ lắp đặt nằm trong tooltip ⓘ.',
          '`shipping` — CHỈ 1 dòng + giờ giao + overlay (QC 2026-11-11, prototype `pdp-ship-line`). Biến thể 2 thẻ `cards` (QC 2026-11-04) ĐÃ GỠ — không dùng lại.',
          'QC 2026-11-04: gỡ tiêu đề "Thông tin vận chuyển", dòng "Giao đến … - Đổi" và danh sách chữ hình thức giao — trang chi tiết Core Flow không có khối này (prototype ẩn dòng "Giao tới" từ QC 2026-10-20).',
          'Khung khối (`pdp-scn-delivery-shipping`): lề ngang 16 · kẻ trên · đệm dọc 12. `bare` bỏ khung khi lồng vào khối khác (ScenarioPrice).',
          'Kịch bản có `shipping` thì khối giá TẮT dòng giao — khách chỉ chọn hình thức giao 1 lần; phí siêu nhanh vẫn cộng vào Tổng dự kiến, bảng phí, Tạm tính.',
          'Không hiện chọn giao ở SP không giao hàng (phần mềm, dịch vụ), SP đặt trước (dòng "Đặt trước") và các trạng thái không bán.',
        ],
      },
      {
        title: 'Hành vi',
        items: [
          'Hình thức đang chọn (`ship.value`) quyết định phí giao ở Tổng dự kiến, bảng chi tiết giá và Tạm tính. Phiếu FREESHIP chỉ bù phí giao thường, KHÔNG bù phụ phí siêu nhanh (QC 2026-11-05).',
          'Overlay: Esc hoặc bấm ngoài để đóng. Danh sách chỉ truyền thông, không chọn được (QC 2026-11-09 #20).',
          'Chevron mở overlay là chevron nét (`ChevronRightLineSmall`, xoay ⌄ khi mở) — KHÔNG dùng tam giác `Chevron*01` (QC 2026-11-05).',
        ],
      },
    ],
    sections: {
      'shipping-line-standard': [
        'Dòng chính = hình thức ĐANG chọn: "Giao tiết kiệm:" + nhãn Miễn phí (`free` trên `cf-positive-bg`) · chevron › xoay ⌄ khi mở.',
        'Dòng giờ giao 12px dưới tên — tiết kiệm: "Giao 10h00 - 12h00, ngày (hôm nay + 2)" · siêu nhanh: "Giao trước (giờ đang xem + 6 tiếng)". DỰNG tới khi có API khung giờ; trang truyền `ship.eta` để đè.',
      ],
      'shipping-line-fast': ['"Giao siêu nhanh:" + DeliveryBadge 6h + phí.'],
      'shipping-line-open': ['Bấm dòng → overlay xổ ngay dưới, KHÔNG đẩy khối dưới, KHÔNG phải bottom sheet / modal. Đủ 2 hình thức cùng bố cục, chỉ truyền thông (không nền chọn, không tick — QC 2026-11-09).'],
    },
  },
  ScenarioBuyBar: {
    purpose: 'Thanh mua cuối buybox — nhóm nút đổi theo kịch bản (Core §5 "Rule show nút Mua").',
    usedOn: ['PDP buybox / sticky đáy (chưa ghép Core Flow)'],
    groups: [
      {
        title: 'Nhóm nút theo kịch bản',
        items: [
          '`full` giỏ + Mua ngay + Trả chậm 0% — kịch bản thường, Flash sale / OL có trả góp, xả kho.',
          '`buy` (cả `service` / `combo`) giỏ + Mua ngay — không trả chậm. Prototype KHÔNG còn nhãn "Đặt dịch vụ" / "Mua ngay combo" (đối chiếu QC UI 2026-11-17).',
          'LUÔN giữ cấu trúc giỏ | Mua ngay | Trả chậm (nếu có). Mua ngay và Trả chậm rộng bằng nhau.',
          '`notify` giữ dòng giá + 1 nút "Đăng kí nhận thông tin" thay cụm nút (QC 2026-11-11 #4).',
          '`none` không render — tạm hết hàng, ngưng / không kinh doanh, tin đồn, mới ra mắt, đã đăng ký hàng về.',
        ],
      },
      {
        title: 'Hiển thị',
        items: [
          'Lưu ý kịch bản ("Giá hoặc khuyến mãi không áp dụng trả góp lãi suất đặc biệt…" · "Chính sách bảo hành, đổi trả áp dụng như mua giá thường.") KHÔNG nằm ở thanh mua — chuyển vào cuối overlay chi tiết giá (`BuyboxPrice notes`, QC 2026-11-03), chữ `warning-text` nền `warning-bg`.',
          '"Tổng dự kiến:" 14/500 (hàng sắp về có giá dự kiến → "Giá dự kiến:") ··· giá 20 semibold — ĐỎ chỉ khi kịch bản còn hiệu lực (`red`). Nút cao 48. ' + BUTTON_RADIUS,
          'Giỏ: nút tròn 48 nền `brand-subtle` · Mua ngay: `Button buy` nền cam · Trả chậm 0%: `Button primary` nền XANH ĐẶC, không chevron (QC UI 2026-11-17 #11 — trước: viền xanh) — mở popup chọn hình thức trả chậm.',
        ],
      },
    ],
  },
};

/**
 * Rule cho mục docs KHÔNG phải Pattern (trang Component atom · Nền tảng) — key = `dataId` của `DocsTabs` / `DocsDemo` ở mục đó.
 * `DocsTabs` tự chèn tab "Rule" (thứ 2) khi có key khớp — thêm mục docs mới thì thêm rule ở đây (user chốt 2026-10-28: MỌI mục trong DS đều có Rule).
 * Nguồn: CLAUDE.md §5 (quyết định PO, token, contrast, tiếng Việt) + JSDoc atom.
 */
export const SECTION_RULES: Record<string, ComponentRule> = {
  // ── Component (atom) ──
  'button-variants': {
    purpose: 'Nút hành động — 1 primitive cho mọi CTA, đổi vai trò bằng `variant`.',
    usedOn: ['Mọi trang: CTA chính, nút phụ, "Xem thêm N sản phẩm", link dạng nút'],
    groups: [
      {
        title: 'Chọn biến thể',
        items: [
          'primary — CTA chính, nền action #2A83E9 chữ trắng (3,80:1, PO chấp nhận). Mỗi khối tối đa 1 primary.',
          'outline — hành động phụ đứng cạnh primary.',
          'neutral — nút trung tính ("Xem thêm N sản phẩm").',
          'text — link dạng nút, không nền.',
          'buy — nền cam, CHỈ cho "Mua ngay" sticky bar mobile PDP cũ.',
          '`className` chỉ cho bố cục — KHÔNG truyền class màu / bo / cao để đè.',
        ],
      },
    ],
  },
  'button-sizes': {
    purpose: 'Chọn cao nút theo mật độ khối.',
    usedOn: ['Mọi trang'],
    groups: [{ title: 'Kích thước', items: ['sm 32 · md 40 (mặc định) · lg 48. Tap target mobile ≥ 44 → nút chính trên mobile dùng lg.', 'Chữ 12 (sm) / 14 (md, lg); tracking 0.'] }],
  },
  'button-shapes': {
    purpose: 'Hình dạng nút.',
    usedOn: ['Mọi trang'],
    groups: [
      {
        title: 'Chọn hình dạng',
        items: [
          'pill — control 1 dòng (PO chốt 2026-10-07, mặc định).',
          'Component Core Flow dùng `scaled`: KHÔNG pill, bo theo cao 32 → 8 · 40 → 10 · 48 → 12 (dmx-theme.css, QC 2026-10-19).',
          'rounded — 1 dòng bo 8. block — nút nhiều dòng bo 8.',
        ],
      },
    ],
  },
  'button-icons': {
    purpose: 'Nút có icon kèm chữ.',
    usedOn: ['Mọi trang'],
    groups: [{ title: 'Rule', items: ['Icon là component SVG (`atoms/Icon/icons`), KHÔNG emoji / ký tự Unicode.', 'Icon 16–20px, cách chữ 4px. Nút chỉ có icon → dùng IconButton.'] }],
  },
  'button-states': {
    purpose: 'Trạng thái vô hiệu và nút chỉ để trình bày.',
    usedOn: ['Card, sticky bar (phần tử trình bày)'],
    groups: [
      {
        title: 'Rule',
        items: [
          'disabled: nền trắng, viền xám, chữ phụ — không đổi theo variant.',
          '`as="span"` cho phần tử CHỈ trình bày ("Mua ngay" trên card, sticky bar) — KHÔNG biến thành nút thật khi chưa có yêu cầu (QC rule).',
          'Focus dùng rule global `:focus-visible` (viền action 2px) — không tự vẽ ring, không `outline-none`.',
        ],
      },
    ],
  },
  'icon-button-variants': {
    purpose: 'Nút tròn chỉ có icon.',
    usedOn: ['Đóng popup / sheet, mũi tên rail, thao tác nhanh'],
    groups: [
      {
        title: 'Rule',
        items: ['`label` BẮT BUỘC — là tên nút cho trình đọc màn hình.', 'ghost — đóng / thao tác trên nền sáng · raised — mũi tên rail (viền + bóng nhẹ).', 'Luôn tròn (rộng = cao) — kể cả trong Core Flow.'],
      },
    ],
  },
  'icon-button-inverse': {
    purpose: 'IconButton trên nền tối (ảnh, lớp phủ).',
    usedOn: ['Lightbox, gallery, lớp phủ tối'],
    groups: [{ title: 'Rule', items: ['ghost-inverse: icon trắng, rê nền trắng 10%. CHỈ đặt trên nền tối (bg-inverse / ảnh).'] }],
  },
  'icon-button-sizes': {
    purpose: 'Cỡ IconButton.',
    usedOn: ['Mọi trang'],
    groups: [{ title: 'Kích thước', items: ['xs 24 · sm 36 (mặc định) · md 40 · lg 44.', 'Nút chạm chính trên mobile dùng lg (≥ 44).'] }],
  },
  'badge-tones': {
    purpose: 'Nhãn / tag 1 dòng.',
    usedOn: ['Card, buybox, bảng'],
    groups: [
      {
        title: 'Rule',
        items: ['Chữ 12px, bo 4px (Badge / Tag — PO chốt 2026-10-07).', 'neutral — thông tin phụ · neutral-strong — nhấn mạnh · price — liên quan giá (đỏ red-5).', 'Ngoại lệ BRD: badge xếp hạng gallery PDP giữ pill.'],
      },
    ],
  },
  'delivery-badge-sizes': {
    purpose: 'Badge giao hàng nhanh trên card sản phẩm.',
    usedOn: ['ProductCard: hàng giao 6h (listing) · trang chủ 100% card'],
    groups: [
      {
        title: 'Rule',
        items: [
          'Luôn nằm HÀNG RIÊNG dưới hàng ★ · đã bán — không chung hàng (PO chốt 2026-10-07).',
          'Phần chữ là text thật trên nền gradient đỏ cam (gradient icon giao hàng — QC giữ).',
          '`gradientId` phải duy nhất trên trang — trùng id mà bản đầu bị ẩn thì mọi bản sau mất màu.',
        ],
      },
    ],
  },
  'ai-avatar-sizes': {
    purpose: 'Icon AI chung — mọi chỗ mang nghĩa AI / Trợ lý ĐMX.',
    usedOn: ['Nút Trợ lý, khung chat, AI tóm tắt đánh giá, thanh điều hướng mobile'],
    groups: [{ title: 'Rule', items: ['MỌI icon AI dùng avatar mascot, KHÔNG dùng glyph sao lấp lánh (QC 2026-10-14). Mặc định 24px.', 'Glyph sao vẫn dùng được cho trang trí không mang nghĩa AI.'] }],
  },
  'ai-avatar-facing': {
    purpose: 'Hướng nhìn của mascot.',
    usedOn: ['Khung chat, AI tóm tắt'],
    groups: [{ title: 'Rule', items: ['SVG gốc nhìn trái. Avatar đứng TRƯỚC chữ → `facing="right"` để nhìn vào nội dung (QC 2026-10-28).'] }],
  },
  'ai-avatar-inline': {
    purpose: 'Avatar trong dòng chữ.',
    usedOn: ['Nhãn "AI tóm tắt…", tiêu đề khung chat'],
    groups: [{ title: 'Rule', items: ['Cỡ bằng cao dòng chữ đi kèm (16 với chữ 12–14), canh giữa dọc, cách chữ 4px.'] }],
  },
  'wire-box-examples': {
    purpose: 'Giữ chỗ cho asset CHƯA có thật (banner, logo hãng, ảnh bài viết).',
    usedOn: ['Khối có asset chưa giao'],
    groups: [{ title: 'Rule', items: ['KHÔNG bịa asset, không dùng ảnh tạm trông như thật — dùng WireBox (khung xám 2 đường chéo).', 'Giữ đúng tỉ lệ khung asset thật sẽ thay vào.'] }],
  },

  // ── Nền tảng ──
  'brand-logo': {
    purpose: 'Logo ĐMX ở header.',
    usedOn: ['Header mọi trang'],
    groups: [{ title: 'Rule', items: ['Dùng `atoms/Logo` (file `logo-dmx-lockup.svg` từ DS, đã bỏ metadata C2PA) — không vẽ lại, không đổi màu.', 'Header Core Flow: desktop logo đầy đủ · mobile dấu tròn.'] }],
  },
  'brand-marks': {
    purpose: 'Các file logo ĐMX có sẵn.',
    usedOn: ['Header, footer, tài liệu'],
    groups: [{ title: 'Rule', items: ['Chỉ dùng file trong `public/brands` / `public/coreflow`. Vàng logo `#FFF200` vs `#FFF500` còn là câu hỏi mở — không tự chọn.'] }],
  },
  'illo-set': {
    purpose: 'Bộ illustration 3D của Core Flow — minh hoạ ưu đãi, cam kết bán hàng, gói dịch vụ (2026-12-11, chép từ kho ảnh DMX-AI-UI).',
    usedOn: ['PDP › buybox: dòng Thu cũ đổi mới + thẻ HSSV (BuyboxCondPromo)', 'PDP › khối Cam kết bán hàng (prototype `pdp-commit-col-illo` — DS chưa có component)', 'PDP › popup Gói dịch vụ (khiên gói bảo hành)'],
    groups: [{ title: 'Rule', items: [
      'Ảnh là `<img>` file WebP nền trong trong `public/coreflow/promo` · `public/coreflow/illo` — KHÔNG vẽ lại bằng SVG, KHÔNG đổi màu bằng CSS.',
      'Trang trí → `alt=""` + `aria-hidden` (chữ cạnh ảnh đã nói nghĩa).',
      'Thu cũ đổi mới dùng CHUNG mọi ngành (QC 2026-12-10) — không làm ảnh riêng từng ngành.',
      'Cam kết bán hàng: chỉ 3 cam kết có illustration (Bảo hành chính hãng · Hư gì đổi nấy · Lắp đặt miễn phí, QC 2026-12-10 đợt 2); cam kết khác giữ icon 20 trong ô 40 cho thẳng hàng.',
    ] }],
  },
  'illo-sizes': {
    purpose: 'Cỡ hiển thị thật của từng illustration trên prototype.',
    usedOn: ['Như bộ illustration'],
    groups: [{ title: 'Rule', items: ['24px trong dòng ưu đãi buybox · 32px popup gói dịch vụ · 40px khối cam kết. Dùng `object-contain`, ảnh không chạm mép.'] }],
  },
  'brand-group': {
    purpose: 'Logo thương hiệu cùng tập đoàn MWG.',
    usedOn: ['Footer'],
    groups: [{ title: 'Rule', items: ['Logo nhiều màu → file PNG / SVG trong `public/brands` + `<img>`; KHÔNG đưa màu cứng vào `src/`.'] }],
  },
  'icons-usage': {
    purpose: 'Cách dùng icon trong code.',
    usedOn: ['Mọi component'],
    groups: [
      {
        title: 'Rule',
        items: [
          'Mỗi icon là 1 component: `<IconChevronDownLine className="size-4" />` import từ `@/components/dmx-ds/atoms/Icon/icons`.',
          'KHÔNG emoji / ký tự Unicode làm icon. `icons.tsx` sinh tự động — không sửa tay.',
          'Icon đơn sắc ăn màu chữ (`currentColor`) — đổi màu bằng class text-*.',
        ],
      },
    ],
  },
  icons: {
    purpose: 'Bộ 446 icon đơn sắc của DS.',
    usedOn: ['Mọi component'],
    groups: [{ title: 'Rule', items: ['Cỡ chuẩn 16 / 20 / 24. Icon AI = AiAvatar, không dùng glyph sao.', 'Thiếu glyph → chạy lại `scripts/gen-icons.mjs`, không vẽ tay vào icons.tsx.'] }],
  },
  'icons-multi': {
    purpose: '40 icon nhiều màu (định dạng file, logo mạng xã hội).',
    usedOn: ['Footer (mạng xã hội), tài liệu đính kèm'],
    groups: [{ title: 'Rule', items: ['Dùng `<img src="/brands/icons/{Name}.svg">` — fill cứng, không đổi màu bằng class.'] }],
  },
  spacing: {
    purpose: 'Khoảng cách có tên cho padding / margin / gap.',
    usedOn: ['Mọi component'],
    groups: [
      {
        title: 'Rule',
        items: [
          '5 bước xs 4 · sm 8 · md 12 · lg 16 · xl 24 cho p-* / m-* / gap-*.',
          'KHÔNG dùng w- / min-w- / max-w-{xs…xl}: spacing có tên đè cả width (max-w-md ra 12px). Không thêm key spacing có tên mới.',
        ],
      },
    ],
  },
  radius: {
    purpose: 'Bo góc theo vai trò.',
    usedOn: ['Mọi component'],
    groups: [
      {
        title: 'Rule',
        items: [
          'Badge / Tag 4 · card 8 mobile / 12 từ md · dialog 24 · sheet 28 (PO chốt 2026-10-07).',
          'Nút Core Flow có chữ: ≤ 36 → 8 · 40 → 10 (`rounded-cf-btn-40`) · 44/48 → 12 · 56 → 16; nút icon tròn (QC 2026-10-19).',
          'rounded-xs = 2 và rounded-xl = 12 là mặc định Tailwind, không theo thang spacing.',
        ],
      },
    ],
  },
  shadow: {
    purpose: 'Đổ bóng tách lớp.',
    usedOn: ['Card, popover, overlay'],
    groups: [{ title: 'Rule', items: ['Tách lớp bằng viền là chính, bóng rất tiết chế. Palette bóng mặc định Tailwind đã tắt (shadow-sm… không tồn tại) — chỉ dùng token.'] }],
  },
  'type-ramp': {
    purpose: 'Thang chữ.',
    usedOn: ['Mọi component'],
    groups: [
      {
        title: 'Rule tiếng Việt + Inter',
        items: [
          'Sàn chữ có dấu 12px cho chữ MỚI (text-2xs 10px chỉ cho ngoại lệ PO duyệt).',
          'Giữ line-height mặc định (12/16 · 14/20 · 16/24). KHÔNG ép 14/16 — Inter vượt line box, cắt dấu.',
          'Tracking 0 cho chữ ≤ 16px; tracking âm chỉ từ 24px.',
          'Không ghép leading-tight / leading-none với line-clamp / overflow-hidden.',
        ],
      },
    ],
  },
  'type-weights': {
    purpose: 'Độ đậm chữ.',
    usedOn: ['Mọi component'],
    groups: [{ title: 'Rule', items: ['GIỮ weight hiện có: h1 / h2 và giá font-bold; badge PDP 700; nhãn cúp card semibold (BRD).', 'KHÔNG áp rule "tối đa 600" của DS — PO chưa chốt.'] }],
  },
};

// Nhóm màu ở trang Màu sắc — key `colors-{id nhóm}` (tokens.ts › COLOR_GROUPS)
const COLOR_RULE = (purpose: string, items: string[]): ComponentRule => ({ purpose, usedOn: ['Mọi component — qua class token (bg-*, text-*, border-*)'], groups: [{ title: 'Rule', items }] });
Object.assign(SECTION_RULES, {
  'colors-neutral': COLOR_RULE('Nền, chữ, viền trung tính.', [
    'Hex đặc, không alpha (viền alpha chồng nhau thành vệt).',
    'Chữ đọc được dùng text-primary / text-secondary. text-muted (2,58:1) KHÔNG cho thông tin cần đọc.',
    'bg-page CHỈ cho nền trang; panel trong card dùng bg-subtle. Chữ trên nền tối = text-inverse; nền tối = bg-inverse.',
  ]),
  'colors-brand': COLOR_RULE('Xanh ĐMX theo vai trò.', [
    'action = nền CTA · link = chữ link · selected = viền / gạch chân đang chọn · brand-subtle = nền đang chọn.',
    'text-brand chỉ cho icon / trang trí, không cho chữ. KHÔNG dùng lại `accent` (đã xoá).',
  ]),
  'colors-status': COLOR_RULE('Lỗi, cảnh báo, miễn phí.', ['Luôn đi cặp màu chữ + nền tương ứng; không dùng màu trạng thái để trang trí.']),
  'colors-commerce': COLOR_RULE('Giá, khuyến mãi, xếp hạng, giao hàng.', [
    'Giá đỏ red-5 #D92D20 (4,83:1). KHÔNG dùng negative #E5532E cho giá (fail AA).',
    'Literal — không trỏ sang DS. Giá trị BRD khoá (edge-label, hook-border…) không đổi khi chưa có PO duyệt.',
  ]),
  'colors-staging': COLOR_RULE('Màu đo từ staging.dienmayxanh.com.', ['Một số cặp dưới AA (PO chấp nhận để giống staging) — CHỈ dùng trong khối clone, không cho chữ mới.']),
  'colors-v2': COLOR_RULE('Màu Figma New Core 2026 (thử nghiệm).', ['Chưa qua PO — CHỈ dùng trong khối home-v2-*.']),
  'colors-docs': COLOR_RULE('Màu khung trang tài liệu.', ['Chỉ cho khung docs (có giá trị tối). Không dùng trong component sản phẩm — sản phẩm không có dark mode.']),
  'colors-other': COLOR_RULE('Token chưa xếp nhóm (Core Flow `cf-*`…).', ['Token Core Flow chỉ dùng trong component Core Flow tương ứng; giá trị mới thêm vào `globals.css` kèm comment nguồn.']),
});
