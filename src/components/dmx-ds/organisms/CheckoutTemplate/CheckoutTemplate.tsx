'use client';

import { useRef, useState } from 'react';
import { CheckoutHeader } from '@/components/dmx-ds/organisms/CheckoutHeader/CheckoutHeader';
import { CheckoutRecipient } from '@/components/dmx-ds/organisms/CheckoutRecipient/CheckoutRecipient';
import { CheckoutShipment } from '@/components/dmx-ds/organisms/CheckoutShipment/CheckoutShipment';
import { CheckoutRequests } from '@/components/dmx-ds/organisms/CheckoutRequests/CheckoutRequests';
import { CheckoutPayAmount, type PayAmount } from '@/components/dmx-ds/organisms/CheckoutPayAmount/CheckoutPayAmount';
import { CheckoutPayMethods } from '@/components/dmx-ds/organisms/CheckoutPayMethods/CheckoutPayMethods';
import { CheckoutBreakdown } from '@/components/dmx-ds/organisms/CheckoutBreakdown/CheckoutBreakdown';
import { CheckoutConsent } from '@/components/dmx-ds/organisms/CheckoutConsent/CheckoutConsent';
import { CouponRow } from '@/components/dmx-ds/organisms/CouponRow/CouponRow';
import { LoyaltyRow } from '@/components/dmx-ds/molecules/LoyaltyRow/LoyaltyRow';
import { CartTotalBar } from '@/components/dmx-ds/organisms/CartTotalBar/CartTotalBar';
import { CartVoucherSheet } from '@/components/dmx-ds/molecules/CartVoucherSheet/CartVoucherSheet';
import { CartSheet, SheetButton } from '@/components/dmx-ds/molecules/CartSheet/CartSheet';
import { SheetRows } from '@/components/dmx-ds/molecules/SheetRows/SheetRows';
import { SheetRadioList } from '@/components/dmx-ds/molecules/SheetRadioList/SheetRadioList';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { CartMode } from '@/components/dmx-ds/organisms/CartFulfillment/CartFulfillment';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import {
  CART_ADDRESSES,
  CART_CONSENT,
  SHIP_DEPOSIT,
  CART_CUSTOMER,
  CART_DELIVERY_SLOTS,
  CART_PICKUP_SLOTS,
  CART_SEED,
  CART_STORES,
  CART_VOUCHERS,
  PAY_METHODS,
  SHIP_METHODS,
  loyaltyValue,
  priceCart,
  type ShipMethod,
} from '@/data/dmx-ds/coreflow/cart';

interface CheckoutTemplateProps extends TemplateProps {
  /** Hình thức nhận hàng chọn ở Giỏ hàng */
  mode?: CartMode;
}

/**
 * Trang Thanh toán mẫu (2026-11-04) — ghép `#/checkout` của `DMX Core Flow v-pre-AI.dc.html` (DMXCheckout.dc.html, Figma "Step 2 Tổng quan" 1063:35770).
 * Mobile: header app → Khách nhận → Chi tiết giao hàng (mỗi lần giao: gói giao · SP · dịch vụ · quà) → Ví voucher + điểm VIP → Yêu cầu khác → Chọn số tiền → Phương thức →
 * Chi tiết thanh toán → đồng ý điều khoản → thanh dính "Thanh toán X · Tiết kiệm" + nút. Desktop: [cột giao hàng | cột phải 380] — cột phải: Khách nhận · Ví voucher + VIP ·
 * Chọn số tiền · Phương thức · Chi tiết · đồng ý · nút Thanh toán. Thẻ bo 12, không bóng, cách nhau 8.
 * Bấm Thanh toán khi chưa đồng ý → khối đồng ý báo lỗi + cuộn tới (QC 2026-10-29 #28). Vùng: `CHECKOUT_ZONES`.
 * Popup (`CartSheet`): mã giảm · khung giờ từng lần giao · chi tiết số tiền tối thiểu · chính sách dữ liệu.
 * CHƯA port: phiên hết hạn (BR-PAY-018), lớp "Đang xử lý thanh toán", thẩm định trả chậm. Đổi địa chỉ không có ở bước này (QC 2026-10-30).
 */
export function CheckoutTemplate({ active = [], onNavigate, contained = false, mode = 'delivery' }: CheckoutTemplateProps) {
  const { rootRef, rootClass, wide } = useTemplateShell(contained);
  const go = (href: string) => onNavigate?.(href);
  const pos = contained ? 'contained' : 'fixed';
  const lines = CART_SEED;
  const [methods, setMethods] = useState<Record<number, ShipMethod['id']>>({ 1: 'std', 2: 'std' });
  const [noEarly, setNoEarly] = useState<Record<number, boolean>>({});
  const [loyalty, setLoyalty] = useState(false);
  const [coupon, setCoupon] = useState(CART_VOUCHERS.filter((v) => v.state === 'applied').reduce((a, v) => a + v.amount, 0));
  const [sheet, setSheet] = useState(false);
  // Popup Thanh toán (port 2026-11-04 đợt 2): khung giờ từng lần giao · chi tiết số tiền tối thiểu · chính sách dữ liệu
  const [pop, setPop] = useState<{ kind: 'slot'; group: 1 | 2 } | { kind: 'deposit' | 'policy' } | null>(null);
  const [slots, setSlots] = useState<Record<number, number>>({ 1: 0, 2: 1 });
  const [requests, setRequests] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [amount, setAmount] = useState<PayAmount>('full');
  const [pay, setPay] = useState('bank');
  const [consent, setConsent] = useState(false);
  const [touched, setTouched] = useState(false);
  const consentRef = useRef<HTMLDivElement>(null);

  const groups = ([1, 2] as const).filter((g) => lines.some((l) => l.selected && l.group === g));
  const pickup = mode === 'pickup';
  const ship = pickup ? 0 : groups.reduce((a, g) => a + (SHIP_METHODS[g].find((m) => m.id === methods[g])?.fee ?? 0), 0);
  const m = PAY_METHODS.find((x) => x.id === pay);
  const price = priceCart(lines, { coupon, loyalty, ship, transferFee: m?.fee, payDiscount: m?.discount });
  const payNow = amount === 'min' ? price.minimum : price.total;
  const submit = () => {
    if (!consent) {
      setTouched(true);
      return consentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    go(`#/order?status=${pay === 'cod' ? 'success' : 'pending'}`);
  };
  const recipient = (dataId: string) => (
    <TemplateZone id="recipient">
      <CheckoutRecipient
        mode={mode}
        name={CART_CUSTOMER.name}
        phone={CART_CUSTOMER.phone}
        address={pickup ? `${CART_STORES[0].name}, ${CART_STORES[0].addr}` : CART_ADDRESSES[0].text}
        dataId={dataId}
      />
    </TemplateZone>
  );
  const benefits = (dataId: string) => (
    <TemplateZone id="benefits">
      <div data-id={dataId} className="flex flex-col rounded-lg bg-bg-surface px-md">
        <div className="border-b border-border-light">
          <CouponRow label="Ví voucher" amount={coupon} note="Chọn mã để giảm thêm cho đơn này" onClick={() => setSheet(true)} dataId="checkout-benefits-voucher" />
        </div>
        <LoyaltyRow on={loyalty} onChange={setLoyalty} amount={loyaltyValue(price.merchandise)} dataId="checkout-benefits-loyalty" />
      </div>
    </TemplateZone>
  );
  const payBlock = (
    <>
      <TemplateZone id="amount">
        <CheckoutPayAmount value={amount} onChange={setAmount} total={price.total} minimum={price.minimum} onDetail={() => setPop({ kind: 'deposit' })} />
      </TemplateZone>
      <TemplateZone id="payment">
        <CheckoutPayMethods methods={PAY_METHODS} value={pay} onChange={setPay} />
      </TemplateZone>
      <TemplateZone id="breakdown">
        <CheckoutBreakdown price={price} payNow={payNow} />
      </TemplateZone>
      <TemplateZone id="consent">
        <div ref={consentRef}>
          <CheckoutConsent checked={consent} onChange={setConsent} error={touched} onPolicy={() => setPop({ kind: 'policy' })} />
        </div>
      </TemplateZone>
    </>
  );

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="checkout-template" className={`bg-bg-page ${rootClass}`}>
        <div data-id="checkout-page" className="mx-auto max-w-320 px-sm pt-xs lg:px-lg">
          <TemplateZone id="header">
            <CheckoutHeader title="Thanh toán" dataId="checkout-header" backLabel="Quay lại giỏ hàng" onBack={() => go('#/cart')} />
          </TemplateZone>
          <div className={wide ? 'grid grid-cols-[minmax(0,1fr)_380px] items-start gap-5 pb-xl' : 'flex flex-col gap-sm pb-36'}>
            <div className="flex min-w-0 flex-col gap-sm">
              {!wide && recipient('checkout-customer')}
              <TemplateZone id="shipments">
                <div data-id="checkout-shipments" className="flex flex-col gap-md rounded-lg bg-bg-surface px-sm py-md">
                  <h2 data-id="checkout-shipments-title" className="px-xs text-sm font-semibold">
                    {pickup ? 'Chi tiết nhận hàng' : 'Chi tiết giao hàng'}
                  </h2>
                  {groups.map((g, i) => (
                    <CheckoutShipment
                      key={g}
                      no={i + 1}
                      showHead={groups.length > 1}
                      lines={lines.filter((l) => l.selected && l.group === g)}
                      methods={SHIP_METHODS[g]}
                      method={methods[g]}
                      onMethod={(id) => setMethods({ ...methods, [g]: id })}
                      slot={(pickup ? CART_PICKUP_SLOTS : CART_DELIVERY_SLOTS)[slots[g] ?? 0]}
                      onSlot={() => setPop({ kind: 'slot', group: g })}
                      noEarly={!!noEarly[g]}
                      onNoEarly={(on) => setNoEarly({ ...noEarly, [g]: on })}
                      store={pickup ? CART_STORES[i] : undefined}
                    />
                  ))}
                </div>
              </TemplateZone>
              {!wide && benefits('checkout-benefits')}
              {!wide && (
                <TemplateZone id="requests">
                  <CheckoutRequests value={requests} onChange={setRequests} note={note} onNote={setNote} />
                </TemplateZone>
              )}
              {!wide && payBlock}
            </div>
            {wide && (
              <div data-id="checkout-rail" className="sticky top-md flex flex-col gap-sm self-start">
                {recipient('checkout-customer-rail')}
                {benefits('checkout-benefits-rail')}
                <TemplateZone id="requests">
                  <CheckoutRequests value={requests} onChange={setRequests} note={note} onNote={setNote} />
                </TemplateZone>
                {payBlock}
                <TemplateZone id="total">
                  <button type="button" data-id="checkout-submit" onClick={submit} className="h-13 w-full cursor-pointer rounded-lg bg-action text-sm font-semibold text-text-inverse hover:bg-action-hover">
                    Thanh toán
                  </button>
                </TemplateZone>
              </div>
            )}
          </div>
        </div>
        {!wide && (
          <TemplateZone id="total">
            <CartTotalBar layout="sticky" price={{ ...price, total: payNow }} ctaLabel="Thanh toán" totalLabel="Thanh toán" onSubmit={submit} dataId="checkout-sticky" position={pos} />
          </TemplateZone>
        )}
        {pop && (
          <TemplateZone id={pop.kind === 'slot' ? 'shipments' : pop.kind === 'deposit' ? 'amount' : 'consent'}>
            <CartSheet
              dataId="checkout-sheet"
              position={pos}
              onClose={() => setPop(null)}
              title={pop.kind === 'slot' ? (pickup ? 'Khung giờ đến nhận' : 'Chọn thời gian giao') : pop.kind === 'deposit' ? 'Chi tiết số tiền tối thiểu' : 'Chính sách xử lý dữ liệu cá nhân'}
              desc={pop.kind === 'slot' ? 'Khung giờ do hệ thống giao vận trả về theo từng lần giao.' : undefined}
              footer={<SheetButton variant="secondary" onClick={() => setPop(null)}>Đóng</SheetButton>}
            >
              {pop.kind === 'slot' && (
                <SheetRadioList
                  ariaLabel="Khung giờ"
                  dataId="checkout-slot-picker"
                  items={(pickup ? CART_PICKUP_SLOTS : CART_DELIVERY_SLOTS).map((t, i) => ({ id: String(i), title: t, note: !pickup && i === 2 ? 'Còn ít suất' : undefined, noteTone: 'warning' as const }))}
                  value={String(slots[pop.group] ?? 0)}
                  onChange={(id) => (setSlots({ ...slots, [pop.group]: Number(id) }), setPop(null))}
                />
              )}
              {pop.kind === 'deposit' && (
                <SheetRows
                  dataId="checkout-deposit"
                  rows={groups.map((g, i) => ({ label: `${pickup ? 'Lần nhận' : 'Lần giao'} ${i + 1}`, sub: i === 0 ? 'Cọc giữ hàng, trừ vào tổng đơn' : 'Cọc gồm phí lắp đặt dự kiến', value: fmtPrice(SHIP_DEPOSIT[g]) }))}
                  total={{ label: 'Tối thiểu để giữ hàng', value: fmtPrice(price.minimum) }}
                  foot="Công thức cọc theo từng lần giao đang chờ Payment/Finance chốt (OP-018)."
                />
              )}
              {pop.kind === 'policy' && (
                <div data-id="checkout-policy" className="flex flex-col gap-sm text-sm">
                  <p>{CART_CONSENT.text}</p>
                  <p className="text-xs text-text-secondary">
                    {CART_CONSENT.version} · {CART_CONSENT.note}
                  </p>
                </div>
              )}
            </CartSheet>
          </TemplateZone>
        )}
        {sheet && (
          <TemplateZone id="benefits">
            <CartVoucherSheet vouchers={CART_VOUCHERS} onConfirm={(_, d) => setCoupon(d)} onClose={() => setSheet(false)} position={pos} />
          </TemplateZone>
        )}
      </div>
    </TemplateZoneProvider>
  );
}
