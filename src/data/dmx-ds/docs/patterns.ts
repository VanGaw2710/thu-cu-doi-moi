/**
 * Danh mục component Core Flow (viết lại TSX từ prototype dmx/*.dc.html của DMX-AI-UI) cho trang docs `/patterns/{slug}`.
 * Mô tả + props + phụ thuộc đọc tự động từ source (src/data/docs/source.ts). Demo sống ở organisms/DocsPatternDemos — khoá = tên component › id section.
 */
import { SCENARIOS, SCENARIO_GROUPS } from '@/data/dmx-ds/coreflow/scenario';
import { CART_PATTERNS } from './patterns-cart';
import { AUTH_PATTERNS } from './patterns-auth';

export type PatternLevel = 'molecules' | 'organisms';

/** 1 biến thể / trạng thái = 1 mục trên trang docs, có khung Xem thử · Giá trị · Code riêng (QC 2026-10-28) */
export interface PatternSection {
  /** Neo `#id` + khoá demo `PATTERN_DEMOS[name][id]` + `/preview/{slug}?s={id}` */
  id: string;
  title: string;
  /** Code mẫu (JSX) cho đúng biến thể này */
  usage: string;
  /** Ghi chú dưới tiêu đề mục */
  note?: string;
  /** Molecule nhỏ: canh giữa, có lề quanh demo */
  padded?: boolean;
  /** Chiều cao tối thiểu khung preview (component position: fixed / popup) */
  minHeight?: number;
  /** Bề ngang desktop của mục này (px) — đè `PatternDoc.canvas` (vd popup cần nền cả trang) */
  canvas?: number;
  /** Thiết bị mục này có thật (vd cột lọc chỉ desktop, bottom sheet chỉ mobile — QC 2026-10-28). Bỏ trống = cả 2 */
  devices?: ('desktop' | 'mobile')[];
  /** Popup / sheet phủ màn hình → khung đúng 1 màn hình thật (1440×900 · 375×812) */
  viewport?: boolean;
}

/** Tính năng (nhóm menu docs) — thứ tự = thứ tự nhóm trên menu trái */
// Thứ tự theo luồng trang (QC 2026-10-29): khung → card → trang chủ → trang ngành → PDP → buybox → Trợ lý
export const PATTERN_FEATURES = [
  ['shell', 'Khung trang'],
  // QC 2026-11-05: "Thiếu 2 component quan trọng là popup và bottom sheet" — khung dùng chung mọi trang, nhóm riêng trên menu
  ['overlay', 'Popup · Bottom sheet'],
  ['card', 'Card sản phẩm'],
  ['home', 'Trang chủ'],
  ['listing', 'Trang ngành'],
  ['pdp', 'Trang sản phẩm (PDP)'],
  ['buybox', 'PDP · Buybox'],
  ['scenario', 'PDP · Kịch bản bán hàng'],
  ['assistant', 'Trợ lý ĐMX'],
  // 2026-11-04: bước mua — Giỏ hàng · Thanh toán · Thankyou (patterns-cart.ts)
  ['cart', 'Giỏ hàng'],
  ['checkout', 'Thanh toán'],
  ['order', 'Thankyou'],
  // 2026-11-30: Đăng nhập TGDĐ + ĐMX (patterns-auth.ts, BRD Đăng nhập v0.1 to-be)
  ['auth', 'Đăng nhập'],
] as const;
export type PatternFeature = (typeof PATTERN_FEATURES)[number][0];

/** Tag vị trí (QC 2026-10-29) — component đặt ở trang nào. Menu "Khối theo trang" + ô tìm kiếm + đầu trang Pattern đọc từ đây */
export const PAGE_TAGS = [
  ['all', 'Mọi trang'],
  ['home', 'Trang chủ'],
  ['listing', 'Trang ngành'],
  ['pdp', 'Trang sản phẩm'],
  ['cart', 'Giỏ hàng'],
  ['checkout', 'Thanh toán'],
  ['order', 'Thankyou'],
] as const;
export type PageTag = (typeof PAGE_TAGS)[number][0];
export const PAGE_TAG_LABEL = Object.fromEntries(PAGE_TAGS) as Record<PageTag, string>;
const FEATURE_PLACES: Record<PatternFeature, PageTag[]> = { shell: ['all'], overlay: ['all'], card: ['home', 'listing'], home: ['home'], listing: ['listing'], pdp: ['pdp'], buybox: ['pdp'], scenario: ['pdp'], assistant: ['all'], cart: ['cart'], checkout: ['checkout'], order: ['order'], auth: ['all'] };
/** Vị trí đặt component — `places` nếu khai, không thì suy từ `feature` */
export const patternPlaces = (p: PatternDoc): PageTag[] => p.places ?? FEATURE_PLACES[p.feature];

export interface PatternDoc {
  name: string;
  level: PatternLevel;
  feature: PatternFeature;
  /** Trang đặt component (tag vị trí) — bỏ trống = suy từ `feature`. Khai khi dùng ở nhiều trang (vd PolicyStrip: trang chủ + trang ngành) */
  places?: PageTag[];
  /** File prototype gốc trong DMX-AI-UI/dmx/ */
  source: string;
  /** Bề ngang desktop thật của khối trên trang (px) — khung Xem thử dựng đúng cỡ này. Bỏ trống = cả trang 1440 */
  canvas?: number;
  /** Mục "Xem tương tác" đầu trang — `canvas` riêng · `flow` = demo cao theo nội dung, không ép khung 1 màn hình ·
   *  `minHeight` đè chiều cao mặc định (= cao nhất trong các biến thể) — 0 = cao theo nội dung (QC 2026-11-03: "chừa quá nhiều không gian") */
  interactive?: { canvas?: number; flow?: boolean; minHeight?: number };
  /** Biến thể bên dưới cũng bấm được (không `inert`) — QC 2026-11-03 nhóm Kịch bản bán hàng: "không chọn được thành phần bên trong" */
  liveSections?: boolean;
  sections: PatternSection[];
}

/** Component Core Flow viết lại TSX (2026-10-27). Từ 2026-10-28 CHỈ giữ component xuất hiện trên 3 trang chốt của `DMX Core Flow v-pre-AI.dc.html`: #/home · #/listing/tivi · #/pdp/3041094002208 (kể cả lớp bấm mở tại chỗ và nhánh ẩn theo SP / trạng thái) */
export const PATTERNS: PatternDoc[] = [
  {
    name: 'ProductCard',
    canvas: 960,
    level: 'molecules',
    feature: 'card',
    source: 'DMXProductCard.dc.html › product-card · product-card-variants (TGDĐ)',
    sections: [
      {
        id: 'grid-listing',
        title: 'Lưới · listing',
        usage: `<ProductCard product={p} section="listing-grid" compared={isCompared(p.id)} onCompare={() => toggle(p.id)} onOpen={() => go(p.id)} />`,
        note: 'section="listing-grid" bật hàng giao 6h thay cho ★ · đã bán + nút chữ "+ So sánh" cuối thẻ (QC 2026-11-10) — checkbox góc ảnh ẩn (QC 2026-11-16 #16). Tag Flash Sale chỉ hiện khi còn ≤ 2 giờ tới 0h — demo cố định giờ 22:30.',
        padded: true,
      },
      {
        id: 'grid-listing-feats',
        title: 'Lưới listing · tính năng nổi bật bật',
        usage: `<ProductCard product={p} section="listing-grid" showFeats />`,
        note: 'Công tắc “Tính năng nổi bật” ở thanh sắp xếp mặc định tắt. Bật → khối "Tính năng nổi bật" NGOÀI card trượt ra dưới mép (nền primary-50, QC 2026-11-04), tối đa 3 thông số thật; rê thuật ngữ (4K, 120Hz, webOS…) hiện giải thích.',

        padded: true,
      },
      {
        id: 'grid-tgdd-phone',
        title: 'Lưới listing · điện thoại TGDĐ (hàng biến thể)',
        usage: `<ProductCard product={p} section="listing-grid" nameOneLine storages={storages} colors={colors} />`,
        note: 'QC 2026-11-29 (site TGDĐ, DMXListing.dc.html › product-card-variants): tên 1 dòng chỉ tên máy · chip dung lượng (RAM/ROM dài → tối đa 2, còn lại 3, luôn giữ bản đang xem) · chấm màu THẬT tối đa 5 + "+n". Hàng chip đáy ảnh có thêm Trả chậm 0%; rê ảnh → dải ảnh gallery tự chạy 1,2s.',
        padded: true,
      },
      {
        id: 'grid-home',
        title: 'Lưới · trang chủ',
        usage: `<ProductCard product={p} section="home-suggest" noFlash showCompare={false} onOpen={() => go(p.id)} />`,
        note: 'Trang chủ: hàng ★ đánh giá · đã bán, không tag Flash Sale (đã có khối riêng), không ô so sánh.',
        padded: true,
      },
      {
        id: 'row',
        title: 'Ngang · Sản phẩm đã xem',
        usage: `<ProductCard product={p} variant="row" onRemove={() => remove(p.id)} />`,
        note: 'Ảnh 80px bên trái, nút X bỏ SP khỏi danh sách. Demo khung 1280: desktop 5 thẻ, mobile lộ 1,5 thẻ và cuộn ngang. Khối "Sản phẩm đã xem" thật trên trang chủ lộ 4,5 thẻ desktop.',
        padded: true, canvas: 1280 }, // QC 2026-11-03: khung 400 ép 3 thẻ desktop vào 1 hàng hẹp
      {
        id: 'mini',
        title: 'Dòng gọn · sheet / Trợ lý',
        usage: `<ProductCard product={p} variant="mini" />`,
        note: 'Dùng trong sheet Yêu thích và thẻ SP trong khung chat Trợ lý.',
        padded: true, canvas: 400 },
    ],
  },
  {
    name: 'CoreHeader',
    level: 'organisms',
    feature: 'shell',
    source: 'DMX Core Flow v-pre-AI.dc.html › main-header (HDR2)',
    sections: [
      {
        id: 'logged-in',
        title: 'Đã đăng nhập',
        usage: `<CoreHeader loggedIn cartCount={2} voucherCount={3} sticky onSearch={openSearch} onCategory={(id) => go(id)} />`,
        note: 'Từ 1024px rê ngành ở hàng 2 mở mega, rê tài khoản mở menu. Dưới 1024px còn logo dấu tròn + ô tìm kiếm + giỏ, ẩn hàng ngành.',
        minHeight: 560,
      },
      {
        id: 'guest',
        title: 'Chưa đăng nhập',
        usage: `<CoreHeader cartCount={0} onLogin={openLogin} />`,
        note: 'Nút tài khoản thành nút trắng "Đăng nhập".',
        minHeight: 560,
      },
      { id: 'mega', title: 'Mega menu ngành', usage: `<CoreHeader loggedIn defaultMega="tivi-loa" />`, note: 'Rê 1 ngành ở hàng 2 → mega trắng nhiều cột + chip kênh, canh trái theo ngành.', devices: ['desktop'], minHeight: 560 },
      { id: 'menu', title: 'Menu tài khoản', usage: `<CoreHeader loggedIn defaultMenu />`, note: 'Rê / bấm chip tài khoản khi đã đăng nhập.', devices: ['desktop'], minHeight: 560 },
    ],
  },
  {
    name: 'CoreFooter',
    level: 'organisms',
    feature: 'shell',
    source: 'DMX Core Flow v-pre-AI.dc.html › home-footer',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<CoreFooter bottomInset /> {/* chừa chỗ thanh điều hướng mobile */}` }],
  },
  {
    name: 'CoreBottomNav',
    level: 'organisms',
    feature: 'shell',
    // QC 2026-11-05: KHÔNG ở PDP mobile (prototype thay QC 11-02 — thanh mua nằm sát đáy) → không còn "Mọi trang"
    places: ['home', 'listing'],
    source: 'DMX Core Flow v-pre-AI.dc.html › navbar',
    sections: [
      {
        id: 'default',
        devices: ['mobile'],
        title: 'Mặc định',
        usage: `<CoreBottomNav current={tab} onSelect={setTab} notiCount={3} hidden={scrollingDown} />`,
        note: 'Bấm từng mục để xem nền xanh trượt. Chỉ dùng trên mobile — trang tự ẩn ở desktop. KHÔNG có ở trang chi tiết sản phẩm (thanh mua thay chỗ).',
        padded: true,
      },
    ],
  },
  {
    name: 'CoreQuiz',
    canvas: 900,
    level: 'organisms',
    feature: 'listing',
    source: 'DMXQuiz.dc.html',
    sections: [
      {
        id: 'default',
        title: 'Mặc định',
        usage: `<CoreQuiz onClose={hide} onCompare={(ps) => compare(ps)} onOpenProduct={(p) => go(p.id)} />`,
        note: 'Bấm "Bắt đầu ngay!" và trả lời 5 câu — kết quả chấm điểm từ tivi THẬT trong dữ liệu mẫu.',
        padded: true,
        minHeight: 420,
      },
      { id: 'question', title: 'Đang trả lời (câu 2/5)', usage: `<CoreQuiz defaultStep={1} defaultAnswers={['Phòng khách']} />`, note: 'Thanh tiến độ + 3 lựa chọn + Bỏ qua.' },
      { id: 'result', title: 'Kết quả 3 model', usage: `<CoreQuiz defaultStep={5} defaultAnswers={answers} />`, note: '3 tivi THẬT chấm theo công thức quizResult + nút So sánh 3 model.' },
    ],
  },
  {
    name: 'PDPBuybox',
    canvas: 400,
    level: 'organisms',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html',
    sections: [
      {
        id: 'default',
        title: 'Mặc định',
        usage: `<PDPBuybox product={p} variants={variants} variantLabel="Kích thước" loggedIn={false} />`,
        note: 'Bấm chevron cạnh giá để xem bảng phí; đổi dải 1 (Chọn 1 trong 3) giữa Giảm 200.000đ và quà, hoặc tick "Gói an tâm sử dụng" trong Dịch vụ vượt trội — giá tính lại. Khung KM theo PO 10/11: Chọn 1 → Quà → PMH → May rủi, dưới là "Ưu đãi có điều kiện".',
        padded: true,
        minHeight: 900,
      },
      {
        id: 'logged-in',
        title: 'Đã đăng nhập · phiếu trong ví tự áp',
        usage: `<PDPBuybox product={p} variants={variants} variantLabel="Kích thước" loggedIn wallet={{ count: 2, discount: 300000 }} />`,
        note: 'Hai phiếu trong ví tự áp, giảm tổng dự kiến 300.000đ và xuất hiện trong bảng chi tiết giá. Dòng “Đăng nhập để nhận phiếu mua hàng” được ẩn.',
        padded: true,
        minHeight: 900,
      },
      {
        id: 'addons',
        title: 'Có mua kèm + siêu thị trưng bày',
        usage: `<PDPBuybox product={tv} variants={variants} withAddons />`,
        note: 'Tivi có số chênh gói 1 đổi 1: mở "Cam kết" để so gói. Chọn khung treo (dưới Gói dịch vụ) hoặc loa thanh — tổng tiền + bảng phí cộng thêm.',
        padded: true,
        minHeight: 1400,
      },
    ],
  },
  {
    name: 'BuyboxVariantPicker',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-variant-selector · pdp-color-selector (QC 2026-11-12 / 11-16)',
    sections: [
      {
        id: 'default',
        title: 'Mặc định — 1 hàng cuộn ngang',
        usage: `<BuyboxVariantPicker label="Kích thước" variants={variants} value={vi} onChange={setVi} />`,
        note: 'Ô thứ 3 hết hàng — bấm không đổi. Tràn thì chevron trái / phải, kéo chuột / vuốt để cuộn (QC 2026-11-16 #9).',
      },
      {
        id: 'colors',
        title: 'Phiên bản + Màu sắc (iPhone 17 Pro Max)',
        usage: `<BuyboxVariantPicker label="Dung lượng" variants={PDP_DEMO_IPHONE.variants} value={vi} onChange={setVi} colors={PDP_DEMO_IPHONE.colors} color={ci} onColorChange={setCi} />`,
        note: 'Dữ liệu THẬT staging #/pdp/0131491004723 — dải Màu sắc chip chấm màu + tên.',
      },
    ],
  },
  {
    name: 'BuyboxPrice',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-price-row · pdp-price-detail · pdp-delivery-eta (QC 2026-11-05: dòng giao → ScenarioDeliveryInfo)',
    sections: [
      {
        id: 'default',
        title: 'Mặc định',
        usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={disc} fees={fees} eta={false} />`,
        note: 'Bấm chevron cạnh giá mở bảng chi tiết giá nổi, bấm từng dòng xem giải thích. Dòng chọn giao hàng KHÔNG thuộc khối giá — nằm dưới khối Khuyến mãi của PDPBuybox (QC UI 2026-11-17).',
        minHeight: 560,
      },
      { id: 'hot', title: 'Giảm > 20% — cỡ lớn', usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={28} fees={fees} />`, note: 'Giảm > 20% → cỡ 26/32, VẪN màu đen. Giá ĐỎ chỉ có trong kịch bản bán hàng còn hiệu lực (prop `red` — xem PDPScenario, QC 2026-11-16 đợt 4 #2 · QC UI 2026-11-17).' },
      { id: 'voucher', title: 'Đã áp dụng ưu đãi', usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={disc} fees={fees} promo vouchers={2} />`, note: 'Có khuyến mãi giảm tiền hoặc phiếu tự áp → 1 câu "Đã áp dụng ưu đãi" + icon Voucher (QC 2026-11-12, thay 3 trạng thái).' },
      { id: 'voucher-only', title: 'Chỉ áp voucher', usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={disc} fees={fees} vouchers={2} />`, note: 'Cùng câu "Đã áp dụng ưu đãi".' },
      { id: 'detail', title: 'Mở bảng chi tiết giá', usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={disc} fees={fees} defaultOpen />`, minHeight: 560 },
      {
        id: 'why',
        title: 'Giải thích 1 dòng phí',
        usage: `<BuyboxPrice total={total} originalPrice={v.originalPrice} discount={disc} fees={fees} defaultOpen defaultWhy="ship" />`,
        note: 'Tooltip nền tối chữ trắng ngay dưới dòng.',
        minHeight: 560,
      },
    ],
  },
  {
    name: 'BuyboxPromoList',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-promo-block',
    sections: [
      {
        id: 'default',
        title: 'Mặc định — đủ 3 dòng',
        usage: `<BuyboxPromoList pick={pick} onPick={setPick} total={total} onViewAll={() => setSheet(true)} productId={p.id} />`,
        note: 'Chọn 1 + 12 phiếu mua hàng (dịch vụ + thu cũ ra khỏi khung — QC 2026-11-10). Bấm dải 1 để đổi ưu đãi; dải khác + "Xem chi tiết" (luôn hiện) mở popup (QC 2026-11-16 #8).',
        padded: true,
        minHeight: 320,
      },
      { id: 'gift', title: 'Đang chọn quà (chọn màu)', usage: `<BuyboxPromoList pick={1} onPick={setPick} total={total} />`, note: 'Quà chỉ khác màu gộp "(chọn màu)" trên dải.' },
      { id: 'overflow', title: 'Quá 3 dòng — cắt', usage: `<BuyboxPromoList pick={pick} onPick={setPick} total={total} programs={PROMO_DEMO.overflow} />`, note: 'Thêm 1 quà + 1 may rủi → dòng 3 = KM thứ 3 (PMH gom), may rủi xem qua "Xem chi tiết" (QC 2026-11-12 #5: bỏ dòng "Xem thêm").' },
      { id: 'nopick', title: 'Không có nhóm chọn 1', usage: `<BuyboxPromoList pick={0} onPick={() => {}} picks={[]} programs={PROMO_DEMO.noPick} />`, note: '3 chỗ: Quà → PMH → May rủi (gom).' },
      { id: 'priority', title: 'Xếp ưu tiên + gom', usage: `<BuyboxPromoList pick={0} onPick={() => {}} picks={[]} programs={PROMO_DEMO.priority} />`, note: 'Cùng mức thì giá trị lớn trước; mua nhiều = dòng chữ cuối khung (QC 2026-11-12 #7); phần thừa cắt.' },
      { id: 'single', title: 'Chỉ nhóm chọn 1', usage: `<BuyboxPromoList pick={pick} onPick={setPick} total={total} programs={[]} />`, note: '1 dòng + link "Xem chi tiết".' },
      { id: 'open', title: 'Mở danh sách chọn 1', usage: `<BuyboxPromoList pick={pick} onPick={setPick} total={total} defaultOpen />`, note: 'Danh sách radio NỔI đè nội dung dưới.', minHeight: 360 },
      { id: 'seen', title: 'Đã mở 1 lần', usage: `<BuyboxPromoList pick={pick} onPick={setPick} total={total} productId={p.id} />`, note: 'Đã mở danh sách của SP này → ẩn dòng "Chọn quà khác" (nhớ theo SP).' },
    ],
  },
  {
    name: 'BuyboxCondPromo',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-cond-promo · pdp-edu-promo (QC 2026-11-12 / 11-16 · 12-01 đợt 22 Figma ICON---Simon 9:1009 / 9:1601)',
    sections: [
      { id: 'default', title: 'Tivi mẫu — 1 dòng thu cũ', usage: `<BuyboxCondPromo programs={programs} />`, note: 'Dòng gọn 1 hàng nền xanh nhạt · minh hoạ 24 · "Thu cũ - Đổi mới trợ giá đến <số tiền đỏ>" · chevron 14 — cả dòng là link. Không thu cũ + không HSSV → không render.', padded: true },
      { id: 'many', title: 'Ngành ICT — Thu cũ → HSSV', usage: `<BuyboxCondPromo programs={PROMO_DEMO.priority} edu />`, note: 'Thu cũ + thẻ HSSV riêng (nền hồng nhạt, "Giảm thêm 500.000đ cho Học sinh - Sinh viên") chỉ ngành ICT — mỗi thẻ cách nhau 8px (QC 2026-12-01 đợt 22).', padded: true },
    ],
  },
  {
    name: 'BuyboxBanner',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-buybox-banner (QC 2026-11-09, đối chiếu 2026-11-17)',
    sections: [
      { id: 'default', title: '3 banner tự chuyển', usage: `<BuyboxBanner />`, note: 'Dải 3:1 bo 20 trên khối Mua kèm · tự chuyển 4s · vuốt / kéo chuột · chấm vị trí. Chỉ trình bày.' },
    ],
  },
  {
    name: 'BuyboxVoucherChips',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-voucher-row (QC 2026-11-05)',
    sections: [
      { id: 'default', title: 'Vừa 1 hàng', usage: `<BuyboxVoucherChips amounts={[1000000, 500000, 300000]} onOpen={openWallet} />`, note: 'Chip đỏ nhạt viền đỏ, không icon. Cả dòng là 1 nút mở popup phiếu.', padded: true },
      { id: 'overflow', title: 'Tràn hàng', usage: `<BuyboxVoucherChips amounts={CART_VOUCHERS.map((v) => v.amount).concat(300000, 291000)} />`, note: 'Chip không vừa 1 hàng bị ẩn → hiện mũi tên ›.', padded: true },
    ],
  },
  {
    name: 'VoucherTicket',
    canvas: 520,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-wallet-ticket (QC 2026-11-06)',
    sections: [
      { id: 'applied', title: 'Đã nhận · đủ điều kiện · đang áp', usage: `<VoucherTicket voucher={v} applied onToggle={toggle} />`, note: 'Ô chọn tròn 16 tích xanh, thân vé nền xanh nhạt viền xanh.', padded: true },
      { id: 'available', title: 'Đã nhận · đủ điều kiện · chưa áp', usage: `<VoucherTicket voucher={v} onToggle={toggle} />`, padded: true },
      { id: 'locked', title: 'Đã nhận · chưa đủ điều kiện', usage: `<VoucherTicket voucher={v} />`, note: 'Cuống + đường xé xám, ô chọn khoá, lý do cam thay chỗ mô tả.', padded: true },
      { id: 'blocked', title: 'Bị phiếu cùng nhóm khoá', usage: `<VoucherTicket voucher={v} blockedBy="Voucher giảm 500.000đ" />`, note: 'Không cộng gộp phiếu cùng nhóm — phải bỏ phiếu đang áp trước.', padded: true },
      { id: 'claim', title: 'Chưa nhận', usage: `<VoucherTicket voucher={v} onClaim={claim} />`, note: 'Nút "Nhận" thay ô chọn. Nhận xong mà đủ điều kiện thì sang nhóm "Phiếu đang có".', padded: true },
      { id: 'detail', title: 'Mở chi tiết', usage: `<VoucherTicket voucher={v} applied open onToggleDetail={toggleDetail} />`, note: 'Hạn sử dụng · Ưu đãi · Áp dụng cho sản phẩm · Điều kiện sử dụng — sinh từ dữ liệu phiếu.', padded: true },
    ],
  },
  {
    name: 'PDPVoucherSheet',
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-wallet-sheet (QC 2026-11-06)',
    sections: [{ id: 'default', title: 'Popup phiếu mua hàng', usage: `<PDPVoucherSheet vouchers={PDP_WALLET} onChange={setApplied} onClose={close} />`, viewport: true }],
  },
  {
    name: 'BuyboxVoucherRow',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-pmh-login',
    sections: [
      { id: 'guest', title: 'Chưa đăng nhập (đang ẩn trên PDP)', usage: `<BuyboxVoucherRow loggedIn={false} onLogin={login} />`, note: 'QC 2026-11-10: PDPBuybox không ghép nút này (BRD KM C6) — giữ để bật lại. Đã đăng nhập thì không render.', padded: true },
    ],
  },
  {
    name: 'BuyboxGuarantee',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-policy (QC 2026-11-03 — thay pdp-guarantee; port DS 2026-11-05)',
    sections: [
      { id: 'default', title: 'Cam kết của sản phẩm (tivi mẫu)', usage: `<BuyboxGuarantee items={p.commitments} />`, note: 'Dải tự cuộn — rê / focus 1 mục để dừng + xem tooltip nguyên văn cam kết.' },
      { id: 'base', title: 'SP chưa có cam kết → quyền lợi chung', usage: `<BuyboxGuarantee />`, note: '7 quyền lợi như dải trang chủ, tooltip DỰNG (chờ ONLINE duyệt).' },
    ],
  },
  {
    name: 'BuyboxPaymentPromos',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-payment-promo',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<BuyboxPaymentPromos />`, padded: true }],
  },
  {
    name: 'BuyboxServicePackages',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-services-block',
    sections: [
      { id: 'default', title: 'Mặc định — gói tiêu chuẩn đang chọn', usage: `<BuyboxServicePackages value={pkgId} onChange={pickPkg} />`, note: 'Radio chọn 1 (QC 2026-11-24, Figma ServiceBundle): thẻ Gói tiêu chuẩn + gói An tâm (dải vàng, nhãn KHUYÊN DÙNG, dịch vụ con dạng chấm).', padded: true },
      { id: 'picked', title: 'Chọn gói An tâm', usage: `<BuyboxServicePackages value="care" onChange={pickPkg} items={items} onToggleItem={toggle} onOpenSheet={() => setSheet(true)} />`, note: 'Nền vàng nhạt viền vàng đậm · dịch vụ con = thẻ trắng có ô chọn + giá + giá gạch dưới (Figma ServiceCard) · nút vàng "Xem quyền lợi và tùy chỉnh gói" mở BuyboxServiceSheet.', padded: true },
      { id: 'ac-default', title: 'Máy lạnh — 3 gói', usage: `<BuyboxServicePackages pkgs={PDP_SVC_PKGS_AC} value={pkgId} onChange={pickPkg} />`, note: 'Gói chỉ giao hàng · Gói lắp đặt trọn bộ (đầu xanh nhạt, nhãn PHỔ BIẾN) · Gói an tâm (Figma ServiceBundle cate máy lạnh). Dữ liệu DỰNG.', padded: true },
      { id: 'install', title: 'Chọn gói Lắp đặt trọn bộ', usage: `<BuyboxServicePackages pkgs={PDP_SVC_PKGS_AC} value="lapdat" onChange={pickPkg} items={items} onToggleItem={toggle} />`, note: 'Đầu gradient xanh đậm chữ trắng · nền xanh nhạt viền Brand/800 · dịch vụ bắt buộc mờ 30% (Figma ServiceType 13041:182101).', padded: true },
    ],
  },
  {
    name: 'BuyboxServiceSheet',
    canvas: 1024,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-service-sheet (QC 2026-11-16 #13–#15)',
    sections: [
      { id: 'default', title: 'Tuỳ chỉnh gói An tâm', usage: `{sheet && <BuyboxServiceSheet pkg={pkg} items={items} onToggleItem={toggle} onClose={() => setSheet(false)} />}`, note: 'Chip thời hạn 6/12/18/24 tháng · 1–4 năm, giá đỏ trên giá gạch, ẩn "Quyền lợi của gói".', viewport: true, canvas: 1440 },
    ],
  },
  {
    name: 'BuyboxPromoSheet',
    canvas: 1024,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-promo-sheet',
    sections: [
      {
        id: 'default',
        title: 'Mặc định',
        usage: `{sheet && <BuyboxPromoSheet discount={disc} listPrice={v.originalPrice} pick={pick} onPick={setPick} onClose={() => setSheet(false)} />}`,
        note: '4 nhóm (QC 2026-11-10): Giảm ngay / Chọn quà · Quà đi kèm · Phiếu mua hàng · Cơ hội trúng thưởng (QC 2026-11-16, trước "May rủi") — nhóm rỗng ẩn. Mobile trượt từ đáy, desktop hộp giữa. Bấm nền / X / Esc để đóng.', viewport: true, canvas: 1440 },
      {
        id: 'all',
        title: 'Đủ 4 nhóm (có quà + may rủi)',
        usage: `<BuyboxPromoSheet discount={disc} listPrice={v.originalPrice} pick={pick} onPick={setPick} programs={PROMO_DEMO.overflow} onClose={close} />`,
        note: 'Data DỰNG `PROMO_DEMO.overflow`: thêm 1 quà đi kèm + 1 cơ hội trúng thưởng.',
        viewport: true,
        canvas: 1440,
      },
    ],
  },
  {
    name: 'CoreAssistant',
    level: 'organisms',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html',
    sections: [
      {
        id: 'launcher',
        title: 'Đóng · nút nổi + bong bóng nhắc',
        usage: `{/* Gắn 1 lần ở layout — nút nổi góc phải dưới, mở khung chat */}\n<CoreAssistant nudge="default" aboveNavbar={isMobile} onOpenProduct={(p) => go(p.id)} />`,
        note: 'Bấm nút mascot hoặc chữ trong bong bóng để mở khung chat.', viewport: true },
      {
        id: 'chat',
        title: 'Mở · khung chat',
        usage: `<CoreAssistant defaultOpen onOpenProduct={(p) => go(p.id)} onExpand={openAiMode} />`,
        note: 'Bấm chip "Tivi 55 inch xem bóng đá" hoặc gõ "máy lạnh dưới 10 triệu".', viewport: true },
    ],
  },
  {
    name: 'AssistantLauncher',
    canvas: 400,
    level: 'molecules',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html › ai-launcher · nudge-bubble',
    sections: [
      {
        id: 'nudge',
        title: 'Có bong bóng nhắc',
        usage: `<AssistantLauncher nudge={NUDGE_TEXT.default} onOpen={open} onDismissNudge={() => setNudge(null)} />`,
        minHeight: 240,
      },
      { id: 'plain', title: 'Chỉ nút nổi', usage: `<AssistantLauncher onOpen={open} />`, minHeight: 160 },
    ],
  },
  {
    name: 'AssistantChatHeader',
    canvas: 400,
    level: 'molecules',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html › ai-chat',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<AssistantChatHeader onHistory={openHistory} onExpand={openAiMode} onClose={close} />`, padded: true }],
  },
  {
    name: 'AssistantWelcome',
    canvas: 400,
    level: 'molecules',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html › ai-welcome',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<AssistantWelcome chips={WELCOME_CHIPS} onPick={send} />`, padded: true }],
  },
  {
    name: 'AssistantMessage',
    canvas: 400,
    level: 'molecules',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html › ai-msg-*',
    sections: [
      { id: 'user', title: 'Tin của khách', usage: `<AssistantMessage role="user" text="Tivi 55 inch xem bóng đá" />`, padded: true },
      { id: 'pending', title: 'Trợ lý đang trả lời', usage: `<AssistantMessage role="ai" pending />`, padded: true },
      {
        id: 'reply',
        title: 'Trợ lý trả lời kèm thẻ SP',
        usage: `<AssistantMessage role="ai" reply={reply('tivi 55 inch xem bóng đá')} onChip={send} onOpenProduct={(p) => go(p.id)} />`,
        note: 'Chữ · "Em hiểu mình cần" · thẻ SP mini · chip hỏi tiếp — tất cả nằm trong luồng chat, không mở sheet.',
        padded: true,
      },
    ],
  },
  {
    name: 'AssistantComposer',
    canvas: 400,
    level: 'molecules',
    feature: 'assistant',
    source: 'DMXAssistant.dc.html › ai-composer',
    sections: [
      {
        id: 'default',
        title: 'Mặc định',
        usage: `<AssistantComposer value={input} onChange={setInput} onSend={send} busy={busy} />`,
        note: 'Gõ chữ để nút gửi đổi sang xanh; Enter gửi, Shift+Enter xuống dòng.',
        padded: true,
      },
      { id: 'typing', title: 'Đang gõ', usage: `<AssistantComposer value={input} onChange={setInput} onSend={send} />`, note: 'Có chữ → nút gửi xanh.' },
      { id: 'busy', title: 'Trợ lý đang trả lời', usage: `<AssistantComposer value={input} onChange={setInput} onSend={send} busy />`, note: 'Nút gửi xám, không gửi được.' },
    ],
  },
  // ── Trang chủ (2026-10-28) — DMXHome.dc.html
  {
    name: 'HomeWinterBanner',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-winter',
    sections: [
      { id: 'default', title: 'Bento 5 ô', usage: `<HomeWinterBanner onOpen={(slug) => go(slug)} />`, note: 'Desktop 3 cột (banner giữa cao 2 hàng) · mobile banner lớn trên, 4 ô 2×2.' },
    ],
  },
  {
    name: 'HomeCategoryMenu',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-category-menu + home-live',
    sections: [
      { id: 'default', title: 'Livestream + Danh mục', usage: `<HomeCategoryMenu onOpen={(slug) => go(slug)} onLive={openLive} />`, note: 'Chỉ Tivi · Máy lạnh · Tủ lạnh · Máy giặt bấm được. Mobile không có Livestream.' },
      { id: 'no-live', title: 'Chưa có phiên livestream', usage: `<HomeCategoryMenu noLive />`, devices: ['desktop'] },
    ],
  },
  {
    name: 'HomeFlashSale',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-promo-online',
    sections: [
      { id: 'default', title: 'Flash Sale', usage: `<HomeFlashSale onOpen={(id) => go(id)} onMore={openFlash} />`, note: 'Đồng hồ đếm ngược tới 0h; tự cuộn 1 thẻ / 3s, rê để dừng. Thẻ 1 Vừa mở bán · thẻ 6 Hết suất.' },
    ],
  },
  {
    name: 'HomeSeasonal',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-seasonal-grid',
    sections: [
      { id: 'rain', title: 'Mùa mưa', usage: `<HomeSeasonal defaultTab="rain" onOpen={(id) => go(id)} onMore={(tab) => openTab(tab)} />`, note: 'Tới cuối dải, cuộn / vuốt tiếp → vòng Xem thêm chạy đủ 100% thì sang trang của tab.' },
      { id: 'hot', title: 'HOT trend', usage: `<HomeSeasonal defaultTab="hot" />` },
      { id: 'new', title: 'Hàng mới về', usage: `<HomeSeasonal defaultTab="new" />` },
    ],
  },
  {
    name: 'HomeSuggest',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-suggest-grid',
    sections: [
      { id: 'all', title: 'Tab Sản phẩm nổi bật', usage: `<HomeSuggest stickyTop={headerHeight} onOpen={(id) => go(id)} onViewAll={(cate) => openCate(cate)} />`, note: 'RULE D mới: xen kẽ Máy giặt 1 › Máy lạnh 1 › Tủ lạnh 1 › Tivi 1 › … Xem thêm tới hết rồi ẩn nút.' },
      { id: 'tivi', title: 'Tab ngành (Tivi)', usage: `<HomeSuggest defaultTab="tivi" />` },
      { id: 'more', title: 'Đã bấm Xem thêm 1 lần', usage: `<HomeSuggest defaultShown={1} />` },
      { id: 'cate-max', title: 'Tab ngành đủ 24 SP — "Xem tất cả tivi"', usage: `<HomeSuggest defaultTab="tivi" defaultShown={1} />`, note: 'QC 2026-11-12: tab ngành mở tới 24 SP rồi nút dẫn sang trang ngành.' },
    ],
  },
  {
    name: 'HomeHousehold',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-household',
    sections: [
      { id: 'default', title: 'Tab Nhà cửa · Sản phẩm nổi bật', usage: `<HomeHousehold onOpen={(id) => openPdp(id)} onBrand={(cate, brand) => openListing(cate, brand)} onMore={(cate) => (cate ? openListing(cate) : openHub())} />` },
      { id: 'bep', title: 'Tab Nhà bếp', usage: `<HomeHousehold defaultTab="hh-bep" />` },
      { id: 'cate', title: 'Đã chọn 1 ngành (Máy lọc nước)', usage: `<HomeHousehold defaultCate="may-loc-nuoc" />`, note: 'Dải SP + chip hãng theo ngành đang chọn; "Xem tất cả" → listing ngành mở bộ lọc Hãng.' },
    ],
  },
  {
    name: 'HomeIct',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-ict',
    sections: [
      { id: 'default', title: 'Điện thoại, Laptop', usage: `<HomeIct onOpen={(slug, label, listing) => (listing ? openListing(slug) : search(label))} onViewAll={() => openListing('dien-thoai')} />`, note: '11 ngành + Xem tất cả: desktop 6 × 2 · mobile 3 × 4.' },
    ],
  },
  {
    name: 'HomeBestSeller',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-best-seller',
    sections: [
      { id: 'default', title: 'Gia dụng giá rẻ dưới 1 triệu', usage: `<HomeBestSeller onOpen={(id) => go(id)} />`, note: '12 SP giá < 1 triệu, ngoài CE lớn, 1 SP / ngành; tự cuộn 3s, chevron trắng mờ.' },
    ],
  },
  {
    name: 'HomeUsed',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-used',
    sections: [
      { id: 'may-cu', title: 'Máy cũ', usage: `<HomeUsed onOpen={(tab, slug) => open(tab, slug)} />` },
      { id: 'trung-bay', title: 'Hàng trưng bày', usage: `<HomeUsed defaultTab="trung-bay" />` },
    ],
  },
  {
    name: 'HomeBrandBanner',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-brand-banner',
    sections: [
      { id: 'default', title: 'Banner hãng 3:1', usage: `<HomeBrandBanner />` },
    ],
  },
  {
    name: 'HomeSpecials',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-special',
    sections: [
      { id: 'default', title: 'Chuyên trang 2×2', usage: `<HomeSpecials onOpen={(id) => openSpecial(id)} />` },
    ],
  },
  {
    name: 'HomeBrandMall',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-brand-mall',
    sections: [
      { id: 'default', title: 'Fan club hãng', usage: `<HomeBrandMall onOpen={(brand, cate) => go(cate, brand)} />`, note: '20 hãng, desktop 3 thẻ / màn · mobile thẻ 240. Bấm chevron trượt 1 màn.' },
    ],
  },
  {
    name: 'HomeDealStores',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-deal-stores',
    sections: [{ id: 'default', title: '4 gian hàng ưu đãi', usage: `<HomeDealStores />`, note: 'Link + ảnh THẬT dienmayxanh.com, mở tab mới.' }],
  },
  {
    name: 'HomeSocial',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-social',
    sections: [
      { id: 'all', title: 'Tất cả', usage: `<HomeSocial onOpen={(id) => openPost(id)} />` },
      { id: 'youtube', title: 'Lọc YouTube', usage: `<HomeSocial defaultTab="YouTube" />` },
    ],
  },
  {
    name: 'HomeTagCloud',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-tag-cloud',
    sections: [
      { id: 'default', title: 'Mọi người cũng tìm kiếm', usage: `<HomeTagCloud onSearch={(q) => search(q)} />` },
    ],
  },
  {
    name: 'HomeRecentlyViewed',
    canvas: 1280,
    level: 'organisms',
    feature: 'home',
    source: 'DMXHome.dc.html › home-recently-viewed',
    sections: [
      { id: 'default', title: 'Có lịch sử xem', usage: `<HomeRecentlyViewed products={viewed} onRemove={remove} onClear={clear} />`, note: 'Không có SP đã xem thì không render.' },
    ],
  },
  {
    name: 'LiveStream',
    places: ['all', 'home'],
    level: 'molecules',
    feature: 'home',
    source: 'DMXHome.dc.html › home-live · DMX Core Flow v-pre-AI.dc.html › live-mini',
    sections: [
      { id: 'tile', title: 'Ô trong Danh mục', usage: `<LiveStream variant="tile" live={session} onOpen={openLive} />`, note: 'Cột Livestream khối Danh mục trang chủ (desktop).', devices: ['desktop'], canvas: 280 },
      { id: 'tile-empty', title: 'Ô — chưa có phiên', usage: `<LiveStream variant="tile" live={null} />`, devices: ['desktop'], canvas: 280 },
      {
        id: 'overlay',
        title: 'Thẻ nổi (overlay)',
        usage: `<LiveStream variant="overlay" live={session} state={navHidden ? 'peek' : 'open'} bottom={navH + barH + 12} onOpen={openLive} onClose={closeForSession} />`,
        note: 'CHỈ hiện khi có phiên. Góc dưới trái mọi trang, trên thanh điều hướng / thanh mua. Bấm X tắt cho cả phiên duyệt.',
        viewport: true,
      },
      { id: 'overlay-peek', title: 'Thẻ nổi — nép mép (cuộn xuống)', usage: `<LiveStream variant="overlay" live={session} state="peek" />`, note: 'Chỉ ló 16px ở mép trái; cuộn lên trả về.', viewport: true },
    ],
  },
  {
    name: 'PolicyStrip',
    places: ['home', 'listing', 'pdp'],
    canvas: 1280,
    level: 'molecules',
    feature: 'home',
    source: 'DMXHome.dc.html › home-benefits · DMXListing.dc.html › listing-policy · DMXPDPBuybox.dc.html › pdp-policy',
    sections: [
      { id: 'home', title: 'Trang chủ — Quyền lợi khách hàng', usage: `<PolicyStrip dataId="home-benefits-2" />`, note: 'Trang chủ lặp 4 lần: home-benefits · -2 · -3 · -4. Rê để dừng chạy.' },
      { id: 'listing', title: 'Trang ngành — Chính sách mua hàng', usage: `<PolicyStrip dataId="listing-policy" label="Chính sách mua hàng" />`, note: 'Ngay dưới banner đầu trang ngành — cùng nội dung + UI.' },
      { id: 'pdp', title: 'PDP — Cam kết của sản phẩm (size="sm" + tooltip)', canvas: 400, usage: `<PolicyStrip dataId="pdp-policy" label="Cam kết Điện máy XANH" items={commitmentPolicies(p.commitments)} size="sm" />`, note: 'Qua BuyboxGuarantee (QC 2026-11-05). Rê / focus 1 mục → tooltip nguyên văn.' },
    ],
  },
  {
    name: 'HomeFolderTabs',
    canvas: 1280,
    level: 'molecules',
    feature: 'home',
    source: 'DMXHome.dc.html › folderTabs · .dmx-ftab',
    sections: [
      { id: 'default', title: 'Tab folder + khung', usage: `<HomeFolderTabs tabs={tabs} value={tab} onChange={setTab} dataId="home-seasonal-tab" listDataId="home-seasonal-tabs" ariaLabel="Chương trình theo mùa" />\n<div className={\`bg-bg-surface p-sm \${folderPanelRadius(tabs, tab)}\`}>…</div>` },
    ],
  },
  {
    name: 'HomeRail',
    canvas: 1280,
    level: 'molecules',
    feature: 'home',
    source: 'DMXHome.dc.html › railMove · flashStep · seaStep',
    sections: [
      { id: 'default', title: 'Dải cuộn + chevron', usage: `<HomeRail dataId="home-x-rail" prevId="home-x-prev" nextId="home-x-next" railClassName="gap-sm auto-cols-[…]">{cards}</HomeRail>` },
    ],
  },
  {
    name: 'HomeTrustLine',
    canvas: 1280,
    level: 'molecules',
    feature: 'home',
    source: 'DMXHome.dc.html › home-brand-mall-trust · home-special-trust',
    sections: [
      { id: 'default', title: '3 cam kết', usage: `<HomeTrustLine dataId="home-brand-mall-trust" />`, note: 'Mobile hẹp → trượt qua lại 7s.' },
    ],
  },
  // ── Đợt 3 (2026-10-28): khối PDP / Buybox còn thiếu · Listing
  {
    name: 'PDPGallery',
    canvas: 832,
    level: 'organisms',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-gallery',
    sections: [
      { id: 'default', title: 'Mặc định', usage: `<PDPGallery product={p} video="/videos/tivi-samsung.mp4" onReviews={scrollToReviews} />`, note: 'Ô đầu là video (tivi). Ảnh gallery THẬT. Bình luận chạy chỉ khi > 3 đánh giá tốt, X góc trên-trái ẩn. Tự chuyển ảnh dừng khi khách tự chuyển. Trang chi tiết không truyền `edge` (QC 2026-11-03).', padded: true, minHeight: 640 },
      { id: '360', title: 'Xoay 360°', usage: `<PDPGallery product={p} defaultView="360" />`, note: 'Kéo ngang hoặc phím ← → để xoay (DỰNG: khung xoay là ảnh gallery).' },
      { id: 'real', title: 'Ảnh tại siêu thị', usage: `<PDPGallery product={p} defaultView="real" />`, note: '5 ô ảnh khách chụp — DỰNG, khung giữ chỗ (QC 2026-10-20).' },
    ],
  },
  {
    name: 'PDPSpecs',
    canvas: 832,
    level: 'organisms',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-specs',
    sections: [
      { id: 'bento', title: 'Bento 5 ô + Xem chi tiết', usage: `<PDPSpecs product={p}><PDPInfo product={p} /></PDPSpecs>`, note: 'Luôn đủ 5 ô (QC 2026-11-12). Ô "Xem chi tiết" nền trắng viền mảnh. Trang chi tiết lồng PDPInfo trong khối.', padded: true },
      { id: 'dialog', title: 'Popup bảng đầy đủ', usage: `<PDPSpecs product={p} defaultOpen />`, note: 'Mobile bottom sheet, desktop popup giữa màn hình 600px. Cuộn bảng — tab nhóm sáng theo.', viewport: true, canvas: 1440 },
    ],
  },
  {
    name: 'PDPInfo',
    canvas: 832,
    level: 'organisms',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-info',
    sections: [
      { id: 'card', title: 'Thẻ Điểm nổi bật', usage: `<PDPInfo product={p} />`, note: 'Xem trước 150px mờ đáy. Nội dung DỰNG từ tên, điểm nổi bật, thông số, cam kết THẬT của SP.', padded: true },
      {
        id: 'dialog',
        title: 'Popup bài viết',
        usage: `<PDPInfo product={p} defaultOpen />`,
        note: 'Bấm câu bất kỳ trong tóm tắt để đọc to từ câu đó (Web Speech API). Mục lục bấm cuộn tới mục; câu hỏi thường gặp mở từng câu.', viewport: true, canvas: 1440 },
    ],
  },
  {
    name: 'PDPReviews',
    canvas: 832,
    level: 'organisms',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-reviews + trust-data.js',
    sections: [
      { id: 'default', title: 'Mặc định', usage: `<PDPReviews product={p} />`, note: 'Bấm icon lọc → lớp "Lọc theo hoàn cảnh" xổ dưới hàng lọc (bấm ngoài / Esc đóng). Mobile 3 bài, Xem thêm +3. "Bài chê trước" đưa bài 1–2★ lên đầu — bài chê không bị lược.', padded: true, minHeight: 900 },
      { id: 'filtered', title: 'Đang lọc theo hoàn cảnh', usage: `<PDPReviews product={p} defaultFilter={{ people: '3-4', area: '15-20' }} />`, note: 'Hàng chip bộ lọc + Bỏ lọc; bài chê vẫn giữ.' },
    ],
  },
  {
    name: 'ReviewSummary',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-reviews (đầu khối) + trust-data.js',
    sections: [
      { id: 'default', title: 'AI tổng quan tắt (mặc định)', usage: `<ReviewSummary total={all.length} rating={p.rating} dist={starDist(all)} photos={17} />`, note: '2 cột ô điểm | phân bố sao; dãy ảnh khách tối đa 6 ô "+N" dưới ô điểm (QC 2026-11-09).', padded: true },
      { id: 'ai', title: 'AI tổng quan bật', usage: `<ReviewSummary total={all.length} rating={p.rating} dist={starDist(all)} photos={17} aiOverview />`, note: 'Điểm lên góc tiêu đề, thẻ AI tóm tắt, dãy ảnh hàng riêng.', padded: true },
    ],
  },
  {
    name: 'ReviewToolbar',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-reviews (lọc · xếp)',
    sections: [
      {
        id: 'default',
        title: 'Có bộ lọc đang bật',
        usage: `<ReviewToolbar sort={sort} onSort={setSort} chips={chips} onOpenFilter={open} onRemoveChip={drop} onClearAll={clear} />`,
        note: 'Bấm chip để bỏ từng bộ lọc. Không có lọc thì hàng chip ẩn.',
        padded: true,
      },
    ],
  },
  {
    name: 'ReviewCard',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-reviews (thẻ bài)',
    sections: [
      { id: 'photos', title: 'Có ảnh khách chụp', usage: `<ReviewCard review={r} photos={4} liked={liked} onLike={toggle} />`, note: 'Bấm tim để bật / tắt.', padded: true },
      { id: 'low', title: 'Bài chê (1–2★)', usage: `<ReviewCard review={r} />`, note: 'Bài chê hiển thị đủ, không lược (BR-E-019).', padded: true },
    ],
  },
  {
    name: 'ReviewFilterSheet',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-review-filter-sheet (QC 2026-11-05)',
    sections: [
      { id: 'default', title: 'Desktop — lớp xổ dưới hàng lọc', usage: `<ReviewToolbar … filterOpen={open} sheet={open && <ReviewFilterSheet value={ctx} onChange={setCtx} resultCount={n} onClose={close} />} />`, note: 'Lớp xổ dưới hàng lọc, cha `relative`. Bấm lại lựa chọn đang bật để bỏ.', padded: true, minHeight: 640, devices: ['desktop'] },
      { id: 'mobile', title: 'Mobile — bottom sheet', usage: `<ReviewFilterSheet value={ctx} onChange={setCtx} resultCount={n} onClose={close} />`, note: 'Cùng component: dưới `lg` là BottomSheet có thanh nắm, kéo xuống để đóng; đáy cố định "Bỏ lọc" + "Xem N bài" (QC UI 2026-11-17 #9).', viewport: true, devices: ['mobile'] },
    ],
  },
  {
    name: 'PDPUsed',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-used (QC 2026-11-09 / 11-16)',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<PDPUsed product={p} />`, note: 'Thẻ 256px, badge "Giảm x%" góc trái, không giá gạch. Không có máy cũ → không render. Dữ liệu máy cũ DỰNG.', padded: true }],
  },
  {
    name: 'PDPNotes',
    canvas: 832,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-notes (QC 2026-11-10)',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<PDPNotes product={p} />`, note: 'Dòng cam kết THẬT dạng lưu ý + 1 dòng phí vật tư DỰNG. Rỗng → không render.', padded: true }],
  },
  {
    name: 'PDPSimilar',
    level: 'organisms',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-related (QC 2026-11-11 / 11-16)',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<PDPSimilar product={p} pool={LISTING_TIVI} cateLabel="Tivi" onOpen={(x) => go(x.id)} />`, note: 'Cùng ngành, giá ±30%, tối đa 6; không có → ẩn. Mobile 1 hàng cuộn + mũi tên.', padded: true }],
  },

  {
    name: 'PDPTabBar',
    canvas: 400,
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-tabbar (QC 2026-11-05)',
    sections: [
      { id: 'default', title: 'Mặc định · đang ở Hình ảnh', usage: `<PDPTabBar />`, note: 'Dính đầu PDP mobile. Bấm tab cuộn tới khối; cuộn trang thì tab tự sáng theo khối đang xem.' },
      { id: 'specs', title: 'Đang ở Thông số kỹ thuật', usage: `<PDPTabBar defaultTab="specs" />`, note: 'Tab chọn: chữ xanh link đậm + gạch chân 2px.' },
    ],
  },
  {
    name: 'PDPBuyBar',
    level: 'molecules',
    feature: 'pdp',
    source: 'DMXPDP.dc.html › pdp-buybar',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<PDPBuyBar product={p} total={total} discount={disc} onAddToCart={add} onBuy={buy} onInstallment={openBnpl} />`, note: 'QC 2026-11-05: mobile 2 dòng — "Tổng dự kiến:" ··· giá / giỏ · Mua ngay (cam) · Trả chậm (xanh). Desktop 1 hàng, có ảnh + tên SP bên trái.', minHeight: 120 },
      { id: 'no-installment', title: 'SP không bán trả chậm', usage: `<PDPBuyBar product={p} total={total} installment={false} />`, note: 'Ẩn nút Trả chậm — Mua ngay chiếm hết hàng dưới (mobile).' },
    ],
  },
  {
    name: 'BuyboxWarrantyCompare',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › trust.hasPlan + trust-data.js',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<BuyboxWarrantyCompare productId={p.id} value={plan} onChange={setPlan} />`, note: 'SP không có số chênh giá thì không render (BR-E-022).', padded: true }],
  },
  {
    name: 'BuyboxAddons',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-wall-addon · pdp-addon-context + addon-data.js',
    sections: [
      { id: 'wall', title: 'Thẻ khung treo', usage: `<BuyboxServicePackages value={pkgId} onChange={setPkgId}>\n  <BuyboxAddons part="wall" groups={addonGroups(p, size)} selected={sel} onToggle={toggle} />\n</BuyboxServicePackages>`, padded: true },
      { id: 'context', title: 'Khối Mua kèm (Figma 11-09)', usage: `<BuyboxAddons part="context" groups={addonGroups(p, size)} selected={sel} onToggle={toggle} onMore={() => setSheet(true)} />`, note: 'Tiêu đề "Mua kèm tiết kiệm đến X%" · danh sách phẳng tối đa 3 · mỗi hãng 1 chương trình chọn 1 · "Xem thêm N sản phẩm" mở BuyboxAddonSheet.', padded: true },
    ],
  },
  {
    name: 'BuyboxAddonSheet',
    canvas: 1024,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-addon-popup + addon-data.js (QC 2026-11-09 / 11-16 #1–2)',
    sections: [
      { id: 'default', title: 'Popup Mua kèm khuyến mãi sốc', usage: `{sheet && <BuyboxAddonSheet groups={addonGroups(p, size)} selected={sel} onSubmit={apply} onClose={() => setSheet(false)} />}`, note: 'Tab = [Ngành] + [Hãng] (SL), không tab Gợi ý · lựa chọn là nháp, "Chọn sản phẩm" mới áp.', viewport: true, canvas: 1440 },
      { id: 'headphone', title: 'Tab Tai nghe Sony — Xem thêm', usage: `<BuyboxAddonSheet groups={groups} selected={[]} defaultTab="Tai nghe Sony" onSubmit={apply} onClose={close} />`, note: 'Nhóm > 3 SP → "Xem thêm N sản phẩm".', viewport: true, canvas: 1440 },
    ],
  },
  {
    name: 'BuyboxStores',
    canvas: 400,
    level: 'molecules',
    feature: 'buybox',
    source: 'DMXPDPBuybox.dc.html › pdp-store-availability · pdp-store-pop (QC 2026-11-05 / 11-12)',
    sections: [
      { id: 'default', title: 'Siêu thị có hàng trưng bày', usage: `<BuyboxStores productId={p.id} variants={vs} variant={vi} onVariantChange={setVi} />`, note: 'Tiêu đề 14/20 không in hoa (QC 2026-11-12) · tối đa 3 siêu thị còn hàng · nút dưới mở popup.', padded: true },
      { id: 'empty', title: 'Khu vực tạm hết hàng', usage: `<BuyboxStores stores={[]} />`, padded: true },
      { id: 'popup', title: 'Popup Xem siêu thị có hàng', usage: `<BuyboxStores productId={p.id} variants={vs} defaultPopup />`, note: 'Chọn phiên bản · Tỉnh / Thành + Phường / Xã dropdown tự dựng (không <select>).', viewport: true, canvas: 1440 },
      { id: 'dropdown', title: 'Mở dropdown Tỉnh / Thành', usage: `<BuyboxStores productId={p.id} variants={vs} defaultPopup defaultDropdown="province" />`, viewport: true, canvas: 1440 },
    ],
  },
  {
    name: 'Breadcrumb',
    places: ['listing', 'pdp'],
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › Breadcrumbs (D.breadcrumbTrail)',
    sections: [
      { id: 'listing', title: 'Trang ngành', usage: `<Breadcrumb dataId="listing-breadcrumb" items={breadcrumbTrail('tivi', null, 'listing')} />`, padded: true },
      { id: 'pdp', title: 'Trang sản phẩm', usage: `<Breadcrumb dataId="pdp-crumbs" items={breadcrumbTrail('tivi', p.name, 'pdp')} />`, note: 'Mục cuối = tên SP, không link.', padded: true },
    ],
  },
  {
    name: 'ListingHero',
    canvas: 1280,
    level: 'organisms',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-hero',
    sections: [
      { id: 'default', title: 'Dải trượt 2 banner / khung', usage: `<ListingHero />`, note: 'Desktop 2 banner 3:1 bo 24 + chevron 40 · mobile 1 banner + chấm. Tự chuyển 4s.' },
    ],
  },
  {
    name: 'ListingNeedTabs',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-need-tabs',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<ListingNeedTabs value={need} onChange={(s) => setFilters(selectNeed(filters, s))} />`, padded: true },
      { id: 'active', title: 'Đang chọn 1 nhu cầu', usage: `<ListingNeedTabs value="bong-da" onChange={setNeed} />`, note: 'Chỉ chọn 1. Thẻ đang chọn nền xanh nhạt, viền xanh 2px.' },
    ],
  },
  {
    name: 'ListingNeedDesc',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › needDescs',
    sections: [
      // QC UI 2026-11-17 #7: không còn nhu cầu gộp (thẻ Nhu cầu chọn 1 — QC 2026-11-03) → gỡ biến thể "Nhiều nhu cầu"
      { id: 'one', title: '1 nhu cầu', usage: `<ListingNeedDesc value={[need]} />`, padded: true },
    ],
  },
  {
    name: 'ListingToolbar',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-toolbar',
    sections: [
      { id: 'default', title: 'Tiêu đề + số SP', usage: `<ListingToolbar title={cate.label + \' mới\'} count={products.length} />`, padded: true },
    ],
  },
  {
    name: 'ListingProductGrid',
    canvas: 900,
    level: 'organisms',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-products-grid · listing-load-more · listing-products-end',
    sections: [
      { id: 'default', title: '20 SP đầu + Xem thêm', usage: `<ListingProductGrid products={products} compared={cmp} onCompare={toggle} onOpen={(id) => go(id)} />`, note: 'Desktop 5 cột. Cuộn chạm đáy tự nạp 4 hàng; nút Xem thêm dự phòng.' },
      { id: 'more', title: 'Đã bấm Xem thêm 1 lần', usage: `<ListingProductGrid products={products} defaultMore={1} />` },
      { id: 'end', title: 'Đã xem hết', usage: `<ListingProductGrid products={products} />`, note: 'Hết SP → dòng "Bạn đã xem hết N sản phẩm".' },
    ],
  },
  {
    name: 'ListingSortBar',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-filter-bar · listing-sort-row',
    sections: [{ id: 'default', title: 'Mặc định', usage: `<ListingSortBar value={sort} onChange={setSort} filterCount={n} onOpenFilter={openSheet} trends={trends} onToggleTrend={toggle} />`, note: 'Nút Lọc + chip xu hướng chỉ hiện dưới 1024px. Bấm "Giá" mở menu.', padded: true, minHeight: 220 },
      { id: 'filtered', title: 'Đã lọc (mobile)', usage: `<ListingSortBar value={sort} onChange={setSort} filterCount={2} active={chips} onRemoveActive={remove} featureOn onToggleFeatures={toggle} />`, note: 'Nút Lọc viền 2px · chip bộ lọc đã chọn thay chip xu hướng · công tắc tự bật.', padded: true, minHeight: 220 },
      { id: 'price-menu', title: 'Mở menu Giá', usage: `<ListingSortBar value={sort} onChange={setSort} defaultPriceOpen />`, note: 'Thấp → cao / cao → thấp; bấm ngoài / Esc đóng.', minHeight: 240 },
    ],
  },
  {
    name: 'ListingFilterPanel',
    canvas: 280,
    level: 'organisms',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-filter-sidebar · filter-sheet',
    sections: [
      { id: 'sidebar', title: 'Cột trái desktop', usage: `<ListingFilterPanel groups={TIVI_FACETS} value={filters} onChange={setFilters} />`, note: 'Thương hiệu = ô logo · icon "i" + tooltip khi rê chip.', devices: ['desktop'] },
      { id: 'focus-brand', title: 'Mở sẵn nhóm Hãng', usage: `<ListingFilterPanel groups={TIVI_FACETS} value={filters} onChange={setFilters} focusGroup="brand" />`, note: '?focus=brand — cuộn tới nhóm Hãng, nháy nền 1,6s.', devices: ['desktop'] },
      { id: 'sheet', title: 'Bottom sheet mobile', usage: `<ListingFilterPanel variant="sheet" groups={groups} value={filters} onChange={setFilters} resultCount={n} onClose={close} />`, devices: ['mobile'], viewport: true },
      { id: 'tgdd-phone', title: 'Điện thoại · site TGDĐ', usage: `<ListingFilterPanel groups={PHONE_TGDD_FACETS} value={filters} onChange={setFilters} logos={PHONE_TGDD_LOGO} />`, note: 'QC 2026-11-25 / 11-29: bộ lọc theo site thật — Ưu tiên phổ biến · Thương hiệu (logo TGDĐ) · Khoảng giá · Chọn theo dòng · RAM · Dung lượng…', devices: ['desktop'] },
    ],
  },
  {
    name: 'ListingEmptyState',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-empty-state',
    sections: [
      { id: 'default', title: 'Mặc định', usage: `<ListingEmptyState cateLower="tivi" reason={reason} relax={relax} onRelax={drop} onClear={clear} />`, padded: true },
      { id: 'install', title: 'Rỗng do lọc "Lắp trong hôm nay"', usage: `<ListingEmptyState cateLower="tivi" install="today" onClear={offInstall} />`, padded: true },
    ],
  },
  // ── Trang ngành — component mới đồng bộ prototype 2026-11-16
  {
    name: 'ListingFeatured',
    canvas: 1280,
    level: 'organisms',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-featured',
    sections: [{ id: 'default', title: 'Dải 10 SP bán chạy', usage: `<ListingFeatured products={featuredOf(list)} onOpen={(id) => go(id)} />`, note: 'Desktop 6 thẻ / khung · mobile 2,1. Tự cuộn 3s, chevron 2 bên.' }],
  },
  {
    name: 'ListingSeries',
    canvas: 900,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-series',
    sections: [
      { id: 'default', title: 'Đã chọn hãng LG', usage: `<ListingSeries options={seriesOptions(list, brands)} value={filters.series ?? []} onToggle={toggleSeries} />`, padded: true },
      { id: 'picked', title: 'Đang lọc 1 dòng', usage: `<ListingSeries options={opts} value={['LG QNED']} onToggle={toggle} />`, padded: true },
    ],
  },
  {
    name: 'ListingActiveChips',
    canvas: 375,
    level: 'molecules',
    feature: 'listing',
    source: 'DMXListing.dc.html › listing-active-chips',
    sections: [{ id: 'default', title: 'Bộ lọc đã chọn', usage: `<ListingActiveChips chips={chips} onRemove={remove} />`, note: 'Bấm chip = bỏ lọc. Thường nằm trong ListingSortBar (mobile).', padded: true }],
  },
  // ── Kịch bản bán hàng PDP — Figma New Core 2026 (2026-11-03). CHƯA ghép vào Core Flow: user duyệt DS trước rồi mới chốt hiển thị
  {
    name: 'PDPScenario',
    canvas: 400,
    level: 'organisms',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250)',
    interactive: { flow: true, minHeight: 0 },
    liveSections: true,
    sections: [
      ...Object.entries(SCENARIOS).map(([id, d]) => ({
        id,
        title: `${SCENARIO_GROUPS.find(([g]) => g === d.group)![1]} · ${d.title}`,
        usage: `<PDPScenario scenario="${id}" />`,
        note: `Figma node ${d.node} · nút mua: ${d.buy}`,
        // Overlay mở sẵn (bảng phí / chi tiết trả chậm) nổi tràn khỏi thẻ — chừa chỗ trong khung Xem thử
        minHeight: d.price?.defaultOpen || d.price?.defaultInstallOpen ? 600 : undefined,
      })),
      { id: 'restock-list', title: 'Trạng thái kinh doanh · Hàng sắp về · popup danh sách', usage: `<PDPScenario scenario="restock-form" defaultListOpen />`, note: 'Bấm "Xem danh sách" → bottom sheet, tối đa 8 dòng rồi cuộn.', minHeight: 640 },
    ],
  },
  {
    name: 'ScenarioPrice',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Price & Status + DMXPDPBuybox.dc.html › pdp-price-row (BuyboxPrice)',
    liveSections: true,
    sections: [
      // QC UI 2026-11-17 #14: gỡ biến thể "Có gói trả góp 0%" + "Trả góp không phải 0%" · Xem tương tác = biến thể Tab Mua ngay | Trả chậm 0%
      { id: 'preorder', title: 'Không trả góp · Chỉ bán online · Đặt trước (dòng giao DS)', usage: `<ScenarioPrice … status="CHỈ BÁN ONLINE" preorder="Giao từ 7 - 15 ngày" />`, note: 'Không có gói trả góp → ẩn cả cột "Hoặc".' },
      { id: 'after-promo', title: 'KM giảm tiền trừ thẳng vào giá · Tạm hết hàng', minHeight: 560, usage: `<ScenarioPrice price={final} fees={scenarioFees(final, 0, off)} status="TẠM HẾT HÀNG" />` },
      { id: 'expected', title: 'Giá dự kiến · Hàng sắp về', usage: `<ScenarioPrice … expected status="HÀNG SẮP VỀ, DỰ KIẾN T11/2024" />` },
      { id: 'tabs', title: 'Tab Mua ngay | Trả chậm 0%', usage: `<ScenarioPrice … installment={inst} priceTabs />`, note: 'Tuỳ chọn: tab folder trên khối giá; tab Trả chậm = giá góp / tháng + chevron mở chi tiết trả chậm.' },
      { id: 'notes', title: 'Lưu ý kịch bản trong chi tiết giá', usage: `<ScenarioPrice … notes={SCENARIO_NOTES} />`, note: 'Lưu ý KM loại trừ trả góp nằm cuối overlay chi tiết giá (bấm chevron), không hiện ở thân thẻ.', minHeight: 560 },
      { id: 'hot', title: 'Có kịch bản (nền hồng + dải)', usage: `<ScenarioPrice … tone="hot"><ScenarioCampaignBar … /></ScenarioPrice>`, note: 'Không trả chậm (QC UI 2026-11-17 #14).' },
    ],
  },
  {
    name: 'ScenarioInstallmentPrice',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'QC 2026-11-04 (tab Trả chậm 0% trên khối giá PDPScenario) · bố cục theo DMXPDPBuybox.dc.html › pdp-price-row (BuyboxPrice)',
    liveSections: true,
    sections: [
      { id: 'default', title: 'Giá góp / tháng', usage: `<ScenarioInstallmentPrice total={29590000} monthly={1590000} months={24} zeroLabel />`, padded: true },
      { id: 'open', title: 'Mở chi tiết dự kiến trả chậm', usage: `<ScenarioInstallmentPrice total={29590000} monthly={1590000} months={24} zeroLabel defaultOpen />`, minHeight: 520 },
    ],
  },
  // ScenarioShipRow · ScenarioShipLine gộp vào ScenarioDeliveryInfo (QC 2026-11-05 — "ShipLine và ShipRow là 1 biến thể của DeliveryInfo"): ShipLine = bản 1 dòng (từ 2026-11-11 là biến thể DUY NHẤT của `shipping`),
  // bản menu của ShipRow gỡ hẳn cùng ngày (QC "Loại bỏ biến thể 4-5-6"); 2 thẻ `cards` gỡ 2026-11-11 (PO: chỉ dùng biến thể 1 dòng)
  {
    name: 'ScenarioCampaignBar',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › KBĐB (2902:141944)',
    liveSections: true,
    sections: [
      { id: 'quota-countdown', title: 'Còn suất · đếm ngược', usage: `<ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: '00:33:11' }} quota={{ left: 100, total: 100 }} />`, padded: true },
      { id: 'quota-date', title: 'Còn suất · có thời hạn', usage: `<ScenarioCampaignBar label="Flash sale" end={{ type: 'date', value: '22:00 | 31/07' }} quota={…} />`, padded: true },
      { id: 'countdown', title: 'Không khai báo suất · đếm ngược', usage: `<ScenarioCampaignBar label="Flash sale" end={{ type: 'countdown', value: '00:33:11' }} />`, padded: true },
      { id: 'date', title: 'Ưu đãi online · có thời hạn', usage: `<ScenarioCampaignBar label="Ưu đãi online" end={{ type: 'date', value: '22:00 | 31/07' }} />`, padded: true },
      { id: 'plain', title: 'OL on top · không thời hạn', usage: `<ScenarioCampaignBar label="Ưu đãi online" />`, padded: true },
      { id: 'burnt', title: 'Đã cháy suất', usage: `<ScenarioCampaignBar label="Flash sale" burnt />`, padded: true },
    ],
  },
  {
    name: 'ScenarioPriceTabs',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Hàng xả kho (1962:171326)',
    liveSections: true,
    sections: [
      { id: 'both', title: 'Còn suất xả kho', usage: `<ScenarioPriceTabs mode="both" value={tab} onChange={setTab} />` },
      { id: 'tip', title: 'Mở "Giá xả kho là gì?"', usage: `<ScenarioPriceTabs mode="both" value={tab} onChange={setTab} defaultTip />`, minHeight: 160 },
      { id: 'regular-only', title: 'Hết suất xả kho', usage: `<ScenarioPriceTabs mode="regular-only" value="regular" onChange={setTab} />`, note: 'Tab xả kho mờ, không bấm được.' },
      { id: 'clearance-only', title: 'Chỉ có giá xả kho', usage: `<ScenarioPriceTabs mode="clearance-only" value="clearance" onChange={setTab} />` },
    ],
  },
  {
    name: 'ScenarioStatusNotice',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Các trường hợp khác (1962:171355)',
    liveSections: true,
    sections: [
      { id: 'stop', title: 'Ngưng kinh doanh', usage: `<ScenarioStatusNotice kind="stop" />` },
      { id: 'none', title: 'Không kinh doanh', usage: `<ScenarioStatusNotice kind="none" />` },
      { id: 'rumor', title: 'Tin đồn', usage: `<ScenarioStatusNotice kind="rumor" />` },
      { id: 'new', title: 'Mới ra mắt', usage: `<ScenarioStatusNotice kind="new" />`, note: 'Chỉ còn hotline.' },
    ],
  },
  {
    name: 'ScenarioRestock',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Hàng sắp về (1962:171448)',
    liveSections: true,
    sections: [
      { id: 'form', title: 'Form đăng ký', usage: `<ScenarioRestock product={name} count={2} onSubmit={save} onViewList={openList} />`, note: 'Gửi bằng nút ở ScenarioBuyBar mode="notify" (cùng formId).' },
      { id: 'done', title: 'Đã đăng ký', usage: `<ScenarioRestock product={name} count={2} defaultDone={value} />` },
    ],
  },
  {
    name: 'ScenarioRestockList',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › popup danh sách (5377:172547)',
    liveSections: true,
    sections: [{ id: 'default', title: 'Danh sách đã đăng ký', usage: `<ScenarioRestockList entries={list} onClose={close} />`, note: 'Tối đa 8 dòng, nhiều hơn thì cuộn.', minHeight: 640 }],
  },
  {
    name: 'ScenarioComboList',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Combo loa · Đồng hồ (1962:171558)',
    liveSections: true,
    sections: [{ id: 'default', title: 'Sản phẩm thuộc Combo', usage: `<ScenarioComboList items={combo} />` }],
  },
  {
    name: 'ScenarioDeliveryInfo',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source:
      'Figma New Core 2026 › Giá - Kịch bản (1962:171250) › Vệ sinh máy lạnh · Mua 2 tính 1 — QC 2026-11-05: gộp ScenarioShipLine (prototype DMXPDPBuybox.dc.html › pdp-ship-line) · QC 2026-11-11: chọn giao CHỈ còn 1 dòng (gỡ 2 thẻ `cards`)',
    // QC UI 2026-11-17 #13: bỏ biến thể "Thông tin dịch vụ" · Xem tương tác = dòng chọn giao (gộp 3 biến thể dưới) — chừa chỗ overlay chọn
    interactive: { minHeight: 300 },
    liveSections: true,
    sections: [
      { id: 'shipping-line-standard', title: '1 dòng · Giao tiết kiệm miễn phí', usage: `<ScenarioDeliveryInfo kind="shipping" ship={{ value: 'standard', onChange: setShip, fastFee: 90000 }} />`, note: 'Trước là ScenarioShipLine. Dòng giờ giao tự tính: 10h00 - 12h00 sau 2 ngày.' },
      { id: 'shipping-line-fast', title: '1 dòng · Giao siêu nhanh có phí', usage: `<ScenarioDeliveryInfo kind="shipping" ship={{ value: 'fast', onChange: setShip, fastFee: 90000 }} />`, note: 'Badge 6h + phí · giờ giao = giờ đang xem + 6 tiếng.' },
      { id: 'shipping-line-open', title: '1 dòng · mở overlay chọn', usage: `<ScenarioDeliveryInfo kind="shipping" ship={{ value: ship, onChange: setShip, fastFee: 90000, defaultOpen: true }} />`, note: 'Overlay xổ dưới dòng, không đẩy khối dưới · lựa chọn đang dùng nền brand-tint + tick.', minHeight: 280 },
    ],
  },
  {
    name: 'ScenarioBuyBar',
    canvas: 400,
    level: 'molecules',
    feature: 'scenario',
    source: 'DMXPDP.dc.html › pdp-buybar (scBuy, QC 2026-11-05 → 11-12, đối chiếu QC UI 2026-11-17)',
    liveSections: true,
    sections: [
      { id: 'full', title: 'Giỏ + Mua ngay + Trả chậm 0%', usage: `<ScenarioBuyBar mode="full" total={total} />`, note: 'Mua ngay nền cam · Trả chậm 0% nền xanh đặc, 2 nút rộng bằng nhau.' },
      { id: 'buy', title: 'Không trả chậm (KM loại trừ trả góp · chỉ bán tại siêu thị · dịch vụ · combo)', usage: `<ScenarioBuyBar mode="buy" total={total} />` },
      { id: 'notify', title: 'Hàng sắp về — Đăng kí nhận thông tin', usage: `<ScenarioBuyBar mode="notify" total={total} expected formId="pdp-scn-restock-form" />`, note: 'Giữ dòng giá ("Giá dự kiến:") + 1 nút thay cụm giỏ / Mua ngay / Trả chậm (QC 2026-11-11 #4).' },
    ],
  },
  // ── Popup · Bottom sheet dùng chung (QC 2026-11-05 — "Thiếu 2 component quan trọng là popup và bottom sheet"), port dmx/dmx-sheet.js
  {
    name: 'BottomSheet',
    level: 'molecules',
    feature: 'overlay',
    source: 'dmx/dmx-sheet.js (BottomSheet dùng chung ĐMX, QC 2026-11-03 — Giỏ hàng, Thanh toán, Hub phụ kiện)',
    liveSections: true,
    sections: [
      {
        id: 'default',
        title: 'Bottom sheet (mobile)',
        usage: `<BottomSheet title="Quyền lợi khi mua" description="…" onClose={close} footer={<Button size="lg" shape="scaled">Đã hiểu</Button>}>{nội dung}</BottomSheet>`,
        note: 'Kéo thanh nắm / header xuống > 80px hoặc vuốt nhanh để đóng; X · bấm nền · Esc cũng đóng (trượt xuống 220ms).',
        viewport: true,
        devices: ['mobile'],
      },
      { id: 'desktop-popup', title: 'desktopPopup — desktop tự đổi thành Popup', usage: `<BottomSheet desktopPopup title="…" onClose={close} footer={…}>…</BottomSheet>`, note: 'Bottom sheet CHỈ có ở mobile (QC UI 2026-11-17 #1). Cùng prop này, từ desktop khung hiện thành Popup giữa màn hình rộng 480 bo 24 — xem trang Popup. Cách Giỏ hàng / Thanh toán dùng (CartSheet).', viewport: true, devices: ['mobile'] },
      { id: 'plain', title: 'Không thanh nắm · không đáy', usage: `<BottomSheet handle={false} title="…" onClose={close}>…</BottomSheet>`, note: 'Không kéo đóng — chỉ X / nền / Esc.', viewport: true, devices: ['mobile'] },
    ],
  },
  {
    name: 'Popup',
    level: 'molecules',
    feature: 'overlay',
    source: 'dmx/dmx-sheet.js › nhánh popup giữa màn hình (Giỏ hàng desktop, QC 2026-11-03)',
    liveSections: true,
    sections: [
      {
        id: 'confirm',
        title: 'Xác nhận — 2 nút chia đều',
        usage: `<Popup title="Xoá sản phẩm khỏi giỏ?" description="…" onClose={close} footer={<><Button variant="outline">Huỷ</Button><Button>Xoá</Button></>} />`,
        note: 'Không có thân → chỉ header + đáy.',
        viewport: true,
      },
      { id: 'content', title: 'Nội dung dài — thân cuộn', usage: `<Popup title="…" onClose={close} footer={<Button>Đã hiểu</Button>}>{nội dung}</Popup>`, note: 'Cao tối đa 85% màn hình, header + đáy đứng yên.', viewport: true },
    ],
  },
  ...CART_PATTERNS,
  ...AUTH_PATTERNS,
];

export const patternSlug = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase();

export const patternPath = (p: PatternDoc) => `src/components/${p.level}/${p.name}/${p.name}.tsx`;

export const findPattern = (slug: string) => PATTERNS.find((p) => patternSlug(p.name) === slug);

/** Trang docs của 1 component (Pattern hoặc atom) — `null` nếu không có trang riêng. Dùng cho link Phụ thuộc + tab Thành phần */
const ATOM_PAGES: Record<string, string> = {
  Button: 'button',
  IconButton: 'icon-button',
  Badge: 'badge',
  DeliveryBadge: 'delivery-badge',
  AiAvatar: 'ai-avatar',
  WireBox: 'wire-box',
};
export const docHref = (name: string) => {
  if (PATTERNS.some((x) => x.name === name)) return `/patterns/${patternSlug(name)}`;
  return ATOM_PAGES[name] ? `/components/${ATOM_PAGES[name]}` : null;
};
