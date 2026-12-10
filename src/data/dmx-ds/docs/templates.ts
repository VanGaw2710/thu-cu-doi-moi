/**
 * Trang mẫu (QC 2026-10-29) — 3 trang chốt dựng sẵn để copy sang dự án khác, chỉ mở vùng của luồng cần làm.
 * Trang docs `/templates/{slug}` · trang trần `/preview/templates/{slug}?active=a,b|all`. Vùng ở `src/data/coreflow/templates.ts`.
 */
import { CART_ZONES, CHECKOUT_ZONES, HOME_ZONES, LISTING_ZONES, ORDER_ZONES, PDP_ZONES, type TemplateZoneInfo } from '@/data/dmx-ds/coreflow/templates';

export interface TemplateDoc {
  slug: 'home' | 'listing' | 'pdp' | 'cart' | 'checkout' | 'order';
  /** Tên component */
  name: 'HomeTemplate' | 'ListingTemplate' | 'PDPTemplate' | 'CartTemplate' | 'CheckoutTemplate' | 'OrderTemplate';
  title: string;
  /** Route prototype tương ứng */
  route: string;
  zones: TemplateZoneInfo[];
  /** Vùng mở sẵn ở khung Xem tương tác — ví dụ 1 luồng */
  example: string[];
  /** Luồng ví dụ cho code mẫu */
  flow: string;
}

export const TEMPLATES: TemplateDoc[] = [
  { slug: 'home', name: 'HomeTemplate', title: 'Trang chủ', route: '#/home', zones: HOME_ZONES, example: ['used'], flow: 'Trang chủ > Máy cũ' },
  { slug: 'listing', name: 'ListingTemplate', title: 'Trang ngành', route: '#/listing/tivi', zones: LISTING_ZONES, example: ['filter', 'products'], flow: 'Trang ngành > Lọc > Chọn SP' },
  { slug: 'pdp', name: 'PDPTemplate', title: 'Trang chi tiết', route: '#/pdp/3041094002208', zones: PDP_ZONES, example: ['buybox', 'buybar'], flow: 'PDP > Chọn quà > Mua ngay' },
  // 2026-11-04: bước mua
  { slug: 'cart', name: 'CartTemplate', title: 'Giỏ hàng', route: '#/cart', zones: CART_ZONES, example: ['lines', 'coupon', 'total'], flow: 'Giỏ hàng > Áp mã > Đặt mua' },
  { slug: 'checkout', name: 'CheckoutTemplate', title: 'Thanh toán', route: '#/checkout', zones: CHECKOUT_ZONES, example: ['shipments', 'payment', 'consent', 'total'], flow: 'Thanh toán > Chọn gói giao > Đồng ý > Thanh toán' },
  { slug: 'order', name: 'OrderTemplate', title: 'Thankyou', route: '#/order', zones: ORDER_ZONES, example: ['payment', 'summary', 'actions'], flow: 'Thankyou > Đổi phương thức / Về trang chủ' },
];

export const templatePath = (t: TemplateDoc) => `src/components/organisms/${t.name}/${t.name}.tsx`;
export const findTemplate = (slug: string) => TEMPLATES.find((t) => t.slug === slug);

/** Code mẫu: mở các vùng ví dụ + nối điều hướng sang router của dự án */
export const templateUsage = (t: TemplateDoc) =>
  `import { ${t.name} } from '@/components/dmx-ds/organisms/${t.name}/${t.name}';

// Luồng "${t.flow}": chỉ ${t.example.map((z) => `"${z}"`).join(' + ')} bấm được, phần còn lại của trang đóng băng
export default function Page() {
  const router = useRouter();
  return <${t.name} active={${JSON.stringify(t.example).replace(/"/g, "'")}} onNavigate={(href) => router.push(toRoute(href))} />;
}`;
