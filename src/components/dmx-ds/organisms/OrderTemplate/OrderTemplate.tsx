'use client';

import { OrderHero } from '@/components/dmx-ds/organisms/OrderHero/OrderHero';
import { OrderPayment } from '@/components/dmx-ds/organisms/OrderPayment/OrderPayment';
import { OrderSummary } from '@/components/dmx-ds/organisms/OrderSummary/OrderSummary';
import { OrderShipments } from '@/components/dmx-ds/organisms/OrderShipments/OrderShipments';
import { OrderActions } from '@/components/dmx-ds/organisms/OrderActions/OrderActions';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import { CART_ADDRESSES, CART_CUSTOMER, CART_DELIVERY_SLOTS, CART_SEED, ORDER_DEMO, PAY_METHODS, priceCart, type OrderStatus } from '@/data/dmx-ds/coreflow/cart';

interface OrderTemplateProps extends TemplateProps {
  /** Kết quả thanh toán — `pending` (chuyển khoản chờ, mặc định) · `success` · `failed` · `partial` (đã trả tối thiểu) */
  status?: OrderStatus;
}

/**
 * Trang kết quả đơn (Thankyou) mẫu (2026-11-04) — ghép `#/order` của `DMX Core Flow v-pre-AI.dc.html` (DMXOrderResult.dc.html, Figma "New core - Giỏ hàng 2026" › Thankyou 2932:106275).
 * Thứ tự: hero mascot + trạng thái → khối thanh toán (QR + phương thức khác — chỉ khi chờ / thất bại; thất bại thêm "Thanh toán lại") → thông tin đơn → Chi tiết giao hàng →
 * chính sách hoàn tiền → khảo sát hài lòng + "Về trang chủ" (dính đáy ở mobile). Khung 1 cột rộng tối đa 640, không header site.
 * Vùng: `ORDER_ZONES`. CHƯA port: nút Kịch bản demo (góc phải), trạng thái "Chưa có kết quả đơn hàng", kiểm tra lại chuyển khoản thật.
 */
export function OrderTemplate({ active = [], onNavigate, contained = false, status = 'pending' }: OrderTemplateProps) {
  const { rootRef, rootClass } = useTemplateShell(contained);
  const go = (href: string) => onNavigate?.(href);
  const lines = CART_SEED;
  const price = priceCart(lines, { coupon: 500000, ship: 0, payDiscount: 100000 });
  const paid = status === 'success' || status === 'partial';
  const amount = status === 'partial' ? price.minimum : price.total;
  const rows = [
    { label: 'Khách hàng:', value: `${CART_CUSTOMER.name}, ${CART_CUSTOMER.phone}` },
    { label: 'Giao đến:', value: `${CART_ADDRESSES[0].text} (nhân viên sẽ gọi xác nhận trước khi giao)` },
    ...(status === 'pending' ? [] : [{ label: 'Hình thức thanh toán:', value: ORDER_DEMO.method }]),
    { label: 'Điểm tích Quà tặng VIP:', value: `+${ORDER_DEMO.points.toLocaleString('vi-VN')} điểm` },
  ];

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="order-template" className={`bg-bg-page ${rootClass}`}>
        <div data-id="order-page" className="mx-auto flex max-w-160 flex-col gap-sm px-lg pt-lg pb-50 lg:pb-10">
          <TemplateZone id="hero">
            <OrderHero status={status} who={CART_CUSTOMER.salute} method={ORDER_DEMO.method} paid={amount} remaining={price.total - amount} onRetry={() => go('#/checkout')} />
          </TemplateZone>
          {(status === 'pending' || status === 'failed') && (
            <TemplateZone id="payment">
              <OrderPayment amount={price.total} bank={ORDER_DEMO.bank} expire={ORDER_DEMO.expire} methods={PAY_METHODS} onConfirmMethod={(id) => go(`#/order?pay=${id}`)} onRecheck={status === 'pending' ? () => go('#/order?status=success') : undefined} />
            </TemplateZone>
          )}
          <TemplateZone id="summary">
            <OrderSummary code={ORDER_DEMO.code} rows={rows} paid={paid} total={paid ? amount : price.total} onManage={() => go('#/don-hang')} onCancel={() => go(`#/don-hang/${ORDER_DEMO.code}/huy`)} />
          </TemplateZone>
          <TemplateZone id="shipments">
            <OrderShipments
              shipments={([1, 2] as const).map((g, i) => ({ no: i + 1, lines: lines.filter((l) => l.group === g), slot: CART_DELIVERY_SLOTS[i] })).filter((s) => s.lines.length)}
            />
          </TemplateZone>
          <TemplateZone id="actions">
            <OrderActions who={CART_CUSTOMER.salute} onHome={() => go('#/home')} onRefund={() => go('#/chinh-sach/hoan-tien')} position={contained ? 'contained' : 'fixed'} />
          </TemplateZone>
        </div>
      </div>
    </TemplateZoneProvider>
  );
}
