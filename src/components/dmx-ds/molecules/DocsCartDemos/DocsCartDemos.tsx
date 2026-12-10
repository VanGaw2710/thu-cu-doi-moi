'use client';

import { useState, type ReactNode } from 'react';
import { CheckoutHeader } from '@/components/dmx-ds/organisms/CheckoutHeader/CheckoutHeader';
import { CouponRow } from '@/components/dmx-ds/organisms/CouponRow/CouponRow';
import { LoyaltyRow } from '@/components/dmx-ds/molecules/LoyaltyRow/LoyaltyRow';
import { CartGiftBox } from '@/components/dmx-ds/molecules/CartGiftBox/CartGiftBox';
import { CartServiceBox } from '@/components/dmx-ds/molecules/CartServiceBox/CartServiceBox';
import { CartVoucherSheet } from '@/components/dmx-ds/molecules/CartVoucherSheet/CartVoucherSheet';
import { CartTotalBar } from '@/components/dmx-ds/organisms/CartTotalBar/CartTotalBar';
import { CartFulfillment, type CartMode } from '@/components/dmx-ds/organisms/CartFulfillment/CartFulfillment';
import { CartLineItem } from '@/components/dmx-ds/organisms/CartLineItem/CartLineItem';
import { CartOrderPromo } from '@/components/dmx-ds/organisms/CartOrderPromo/CartOrderPromo';
import { CartEmpty } from '@/components/dmx-ds/molecules/CartEmpty/CartEmpty';
import { CheckoutRecipient } from '@/components/dmx-ds/organisms/CheckoutRecipient/CheckoutRecipient';
import { CheckoutShipment } from '@/components/dmx-ds/organisms/CheckoutShipment/CheckoutShipment';
import { CheckoutRequests } from '@/components/dmx-ds/organisms/CheckoutRequests/CheckoutRequests';
import { CheckoutPayAmount, type PayAmount } from '@/components/dmx-ds/organisms/CheckoutPayAmount/CheckoutPayAmount';
import { CheckoutPayMethods } from '@/components/dmx-ds/organisms/CheckoutPayMethods/CheckoutPayMethods';
import { CheckoutBreakdown } from '@/components/dmx-ds/organisms/CheckoutBreakdown/CheckoutBreakdown';
import { CheckoutConsent } from '@/components/dmx-ds/organisms/CheckoutConsent/CheckoutConsent';
import { OrderHero } from '@/components/dmx-ds/organisms/OrderHero/OrderHero';
import { OrderPayment } from '@/components/dmx-ds/organisms/OrderPayment/OrderPayment';
import { OrderSummary } from '@/components/dmx-ds/organisms/OrderSummary/OrderSummary';
import { OrderShipments } from '@/components/dmx-ds/organisms/OrderShipments/OrderShipments';
import { OrderActions } from '@/components/dmx-ds/organisms/OrderActions/OrderActions';
import { CartSheet, SheetButton } from '@/components/dmx-ds/molecules/CartSheet/CartSheet';
import { SheetRows } from '@/components/dmx-ds/molecules/SheetRows/SheetRows';
import { SheetRadioList, type SheetRadioItem } from '@/components/dmx-ds/molecules/SheetRadioList/SheetRadioList';
import { CartServicePicker } from '@/components/dmx-ds/molecules/CartServicePicker/CartServicePicker';
import { CartVariantPicker } from '@/components/dmx-ds/molecules/CartVariantPicker/CartVariantPicker';
import { CartShipInfoForm, shipInfoOk, type ShipInfo } from '@/components/dmx-ds/molecules/CartShipInfoForm/CartShipInfoForm';
import { CartDialog } from '@/components/dmx-ds/molecules/CartDialog/CartDialog';
import { CartBnplRow } from '@/components/dmx-ds/molecules/CartBnplRow/CartBnplRow';
import { ChangeList } from '@/components/dmx-ds/organisms/CartTemplate/CartTemplate';
import {
  CART_ADDRESSES,
  CART_CONSENT,
  CART_CUSTOMER,
  PKGS_AC,
  PKGS_TIVI,
  SHIP_DEPOSIT,
  unitRows,
  CART_DELIVERY_SLOTS,
  CART_ORDER_GIFTS,
  CART_PICKUP_SLOTS,
  CART_SEED,
  CART_STORES,
  CART_VOUCHERS,
  ORDER_DEMO,
  PAY_METHODS,
  SHIP_METHODS,
  loyaltyValue,
  priceCart,
  type CartLine,
  type ShipMethod,
} from '@/data/dmx-ds/coreflow/cart';

const noop = () => {};
const fmt = (n: number) => n.toLocaleString('vi-VN') + 'đ';
const GIFT_ITEMS: SheetRadioItem[] = (CART_SEED[1].gifts[0].options ?? []).map((o) => ({ id: o.id, title: o.label, sub: o.variant, image: o.image, icon: 'gift', right: `Trị giá ${fmt(o.value)}` }));
const STORE_ITEMS: SheetRadioItem[] = CART_STORES.map((x) => ({ id: x.id, title: x.name, sub: `${x.addr} · cách ${x.km.toLocaleString('vi-VN')} km`, note: x.note }));
const SLOT_ITEMS: SheetRadioItem[] = CART_DELIVERY_SLOTS.map((t, i) => ({ id: String(i), title: t, note: i === 2 ? 'Còn ít suất' : undefined, noteTone: 'warning' }));

/** Radio list giữ state (popup + mục SheetRadioList) */
function RadioDemo({ items, init, label }: { items: SheetRadioItem[]; init: string; label: string }) {
  const [v, setV] = useState(init);
  return <SheetRadioList items={items} value={v} onChange={setV} ariaLabel={label} />;
}
function ServiceDemo({ ac }: { ac: boolean }) {
  const [v, setV] = useState(ac ? { id: 'lapdat', items: ['cong'] } : { id: 'standard', items: [] as string[] });
  return <CartServicePicker pkgs={ac ? PKGS_AC : PKGS_TIVI} value={v} onChange={setV} />;
}
function VariantDemo() {
  const [v, setV] = useState('3041094002205');
  return <CartVariantPicker title="Kích thước màn hình" variants={CART_SEED[0].variants ?? []} value={v} onChange={setV} />;
}
function ShipFormDemo({ init }: { init: ShipInfo }) {
  const [v, setV] = useState(init);
  return <CartShipInfoForm value={v} onChange={setV} />;
}
const GUEST0: ShipInfo = { salute: 'Anh', name: '', phone: '', area: '', addr: '' };

/** Popup mở sẵn trong khung 1 màn hình — đóng thì hiện nút mở lại */
function Reopen({ children, label }: { children: (close: () => void) => ReactNode; label: string }) {
  const [open, setOpen] = useState(true);
  return open ? (
    <>{children(() => setOpen(false))}</>
  ) : (
    <div className="p-lg">
      <button type="button" onClick={() => setOpen(true)} className="h-10 cursor-pointer rounded-cf-btn-40 px-lg text-sm font-semibold text-link ring-1 ring-action ring-inset">
        Mở lại {label}
      </button>
    </div>
  );
}

function SheetDemo({ section }: { section: string }) {
  const L0 = CART_SEED[0];
  const conf: Record<string, { title: string; desc?: string; body: ReactNode; foot: 'done' | 'ok' | 'close'; dataId?: string }> = {
    unit: { title: 'Chi tiết giá sản phẩm', body: <SheetRows rows={unitRows(L0)} />, foot: 'done' },
    'unit-flash': { title: 'Chi tiết giá sản phẩm', body: <SheetRows rows={unitRows({ ...L0, qty: 3 })} />, foot: 'done' },
    breakdown: {
      title: 'Chi tiết thanh toán',
      body: (
        <SheetRows
          dataId="cart-breakdown"
          rows={PRICE.rows.map((r) => ({ label: r.label, value: (r.kind === 'minus' ? '- ' : '') + (r.value === 0 && r.zero ? r.zero : fmt(r.value)), tone: r.kind === 'minus' ? ('positive' as const) : undefined }))}
          total={{ label: 'Tổng tạm tính', value: fmt(PRICE.total) }}
          foot="Phí giao hàng và ưu đãi theo phương thức thanh toán được tính ở bước Thanh toán."
        />
      ),
      foot: 'close',
    },
    service: { title: 'Chọn dịch vụ đi kèm', desc: 'Mỗi sản phẩm chỉ áp dụng một gói dịch vụ.', body: <ServiceDemo ac />, foot: 'close' },
    variant: { title: L0.name, body: <VariantDemo />, foot: 'ok' },
    gift: { title: 'Đổi quà tặng', desc: 'Chỉ hiển thị các lựa chọn còn hàng.', body: <RadioDemo items={GIFT_ITEMS} init="o1" label="Quà tặng" />, foot: 'close' },
    store: { title: 'Chọn siêu thị nhận hàng', desc: 'Tồn kho theo từng siêu thị do hệ thống trả về.', body: <RadioDemo items={STORE_ITEMS} init="s1" label="Siêu thị" />, foot: 'close' },
    ship: { title: 'Thông tin nhận hàng', body: <ShipFormDemo init={GUEST0} />, foot: 'ok' },
    slot: { title: 'Chọn thời gian giao', desc: 'Khung giờ do hệ thống giao vận trả về theo từng lần giao.', body: <RadioDemo items={SLOT_ITEMS} init="0" label="Khung giờ" />, foot: 'close', dataId: 'checkout-sheet' },
    deposit: {
      title: 'Chi tiết số tiền tối thiểu',
      body: (
        <SheetRows
          dataId="checkout-deposit"
          rows={[
            { label: 'Lần giao 1', sub: 'Cọc giữ hàng, trừ vào tổng đơn', value: fmt(SHIP_DEPOSIT[1]) },
            { label: 'Lần giao 2', sub: 'Cọc gồm phí lắp đặt dự kiến', value: fmt(SHIP_DEPOSIT[2]) },
          ]}
          total={{ label: 'Tối thiểu để giữ hàng', value: fmt(SHIP_DEPOSIT[1] + SHIP_DEPOSIT[2]) }}
          foot="Công thức cọc theo từng lần giao đang chờ Payment/Finance chốt (OP-018)."
        />
      ),
      foot: 'close',
      dataId: 'checkout-sheet',
    },
    policy: {
      title: 'Chính sách xử lý dữ liệu cá nhân',
      body: (
        <div data-id="checkout-policy" className="flex flex-col gap-sm text-sm">
          <p>{CART_CONSENT.text}</p>
          <p className="text-xs text-text-secondary">
            {CART_CONSENT.version} · {CART_CONSENT.note}
          </p>
        </div>
      ),
      foot: 'close',
      dataId: 'checkout-sheet',
    },
  };
  const c = conf[section] ?? conf.unit;
  return (
    <Reopen label="popup">
      {(done) => (
        <CartSheet
          title={c.title}
          desc={c.desc}
          onClose={done}
          position="contained"
          dataId={c.dataId}
          footer={c.foot === 'close' ? <SheetButton variant="secondary" onClick={done}>Đóng</SheetButton> : <SheetButton onClick={done}>{c.foot === 'ok' ? 'Xác nhận' : 'Xong'}</SheetButton>}
        >
          {c.body}
        </CartSheet>
      )}
    </Reopen>
  );
}
const PRICE = priceCart(CART_SEED, { coupon: 500000, ship: 0, payDiscount: 100000 });
const RECIPIENT = { who: `${CART_CUSTOMER.name} - ${CART_CUSTOMER.phone}`, address: CART_ADDRESSES[0].text };
const L = (i: number, patch: Partial<CartLine> = {}): CartLine => ({ ...CART_SEED[i], ...patch });

/** Nền xám trang Giỏ / Thanh toán quanh khối trắng (khối tách nền như trang thật) */
const Page = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-sm bg-bg-page p-sm">{children}</div>;

function LineDemo({ line, ...rest }: { line: CartLine } & Partial<Parameters<typeof CartLineItem>[0]>) {
  const [l, setL] = useState(line);
  return (
    <Page>
      <div className="rounded-lg bg-bg-surface px-md">
        <CartLineItem
          line={l}
          first
          onToggle={() => setL({ ...l, selected: !l.selected })}
          onQty={(d) => setL({ ...l, qty: Math.min(5, Math.max(1, l.qty + d)) })}
          onPromoPick={(g, o) => setL({ ...l, promoGroups: l.promoGroups.map((x) => (x.id === g ? { ...x, selected: o } : x)) })}
          onAddonToggle={(a) => setL({ ...l, addons: l.addons.map((x) => (x.id === a ? { ...x, on: !x.on } : x)) })}
          onRemove={noop}
          onGiftSwap={noop}
          onServiceChange={noop}
          {...rest}
        />
      </div>
    </Page>
  );
}

function FulfillmentDemo({ mode: m0, guest = false }: { mode: CartMode; guest?: boolean }) {
  const [mode, setMode] = useState(m0);
  return (
    <Page>
      <CartFulfillment mode={mode} onModeChange={setMode} recipient={guest ? undefined : RECIPIENT} store={CART_STORES[0]} />
    </Page>
  );
}

function LoyaltyDemo({ on: on0, rail = false }: { on: boolean; rail?: boolean }) {
  const [on, setOn] = useState(on0);
  const amount = loyaltyValue(PRICE.merchandise);
  return (
    <div className="rounded-lg bg-bg-surface px-md">
      <LoyaltyRow on={on} onChange={setOn} amount={amount} note={rail ? `Dùng tối đa ${amount.toLocaleString('vi-VN')}đ` : undefined} dataId="cart-loyalty" />
    </div>
  );
}

function ShipmentDemo({ no, method: m0, pickup = false }: { no: 1 | 2; method: ShipMethod['id']; pickup?: boolean }) {
  const [method, setMethod] = useState(m0);
  const [noEarly, setNoEarly] = useState(false);
  return (
    <Page>
      <div className="flex flex-col gap-md rounded-lg bg-bg-surface px-sm py-md">
        <CheckoutShipment
          no={no}
          showHead={no === 2}
          lines={CART_SEED.filter((l) => l.group === no)}
          methods={SHIP_METHODS[no]}
          method={method}
          onMethod={setMethod}
          slot={pickup ? CART_PICKUP_SLOTS[0] : CART_DELIVERY_SLOTS[no - 1]}
          noEarly={noEarly}
          onNoEarly={setNoEarly}
          store={pickup ? CART_STORES[0] : undefined}
        />
      </div>
    </Page>
  );
}

function RequestsDemo({ open }: { open?: boolean }) {
  const [v, setV] = useState<string[]>(['r1']);
  const [note, setNote] = useState('');
  return (
    <Page>
      <CheckoutRequests value={v} onChange={setV} note={note} onNote={setNote} defaultOpen={open} />
    </Page>
  );
}

function AmountDemo({ value }: { value: PayAmount }) {
  const [v, setV] = useState(value);
  return (
    <Page>
      <CheckoutPayAmount value={v} onChange={setV} total={PRICE.total} minimum={PRICE.minimum} />
    </Page>
  );
}

function MethodsDemo({ all }: { all?: boolean }) {
  const [v, setV] = useState('bank');
  return (
    <Page>
      <CheckoutPayMethods methods={PAY_METHODS} value={v} onChange={setV} defaultExpanded={all} />
    </Page>
  );
}

function ConsentDemo({ checked, error }: { checked?: boolean; error?: boolean }) {
  const [on, setOn] = useState(!!checked);
  return (
    <Page>
      <CheckoutConsent checked={on} onChange={setOn} error={error} />
    </Page>
  );
}

function VoucherDemo(props: { loggedIn?: boolean; defaultCode?: string }) {
  const [open, setOpen] = useState(true);
  return open ? (
    <CartVoucherSheet vouchers={CART_VOUCHERS} position="contained" onClose={() => setOpen(false)} {...props} />
  ) : (
    <div className="p-lg">
      <button type="button" onClick={() => setOpen(true)} className="h-10 cursor-pointer rounded-cf-btn-40 px-lg text-sm font-semibold text-link ring-1 ring-action ring-inset">
        Mở lại popup mã giảm
      </button>
    </div>
  );
}

const ROWS = [
  { label: 'Khách hàng:', value: `${CART_CUSTOMER.name}, ${CART_CUSTOMER.phone}` },
  { label: 'Giao đến:', value: `${CART_ADDRESSES[0].text} (nhân viên sẽ gọi xác nhận trước khi giao)` },
  { label: 'Điểm tích Quà tặng VIP:', value: `+${ORDER_DEMO.points.toLocaleString('vi-VN')} điểm` },
];
const SHIPS = ([1, 2] as const).map((g, i) => ({ no: i + 1, lines: CART_SEED.filter((l) => l.group === g), slot: CART_DELIVERY_SLOTS[i] }));

/** Demo các component Giỏ hàng · Thanh toán · Thankyou (2026-11-04) — 1 hàm cho mọi mục `PATTERNS` của `patterns-cart.ts`, chọn theo tên component + id mục */
export function DocsCartDemo({ name, section }: { name: string; section: string }): ReactNode {
  switch (name) {
    case 'CheckoutHeader':
      return <div className="bg-bg-page px-sm">{section === 'cart' ? <CheckoutHeader title="Giỏ Hàng" dataId="cart-header" /> : <CheckoutHeader title="Thanh toán" dataId="checkout-header" backLabel="Quay lại giỏ hàng" />}</div>;
    case 'CouponRow': {
      const p = { applied: { label: 'Mã giảm', amount: 500000 }, pending: { label: 'Mã giảm', amount: 0, pending: 1 }, guest: { label: 'Mã giảm', amount: 0, note: 'Đăng nhập để dùng mã giảm của bạn' }, wallet: { label: 'Ví voucher', amount: 1450000 } }[section]!;
      return (
        <div className="rounded-lg bg-bg-surface px-md">
          <CouponRow {...p} onClick={noop} dataId={section === 'wallet' ? 'checkout-benefits-voucher' : 'cart-coupon'} />
        </div>
      );
    }
    case 'LoyaltyRow':
      return <LoyaltyDemo on={section === 'on'} rail={section === 'rail'} />;
    case 'CartGiftBox':
      return (
        <Page>
          {section === 'order' ? (
            <CartGiftBox scope="order" gifts={CART_ORDER_GIFTS} dataId="cart-order-gifts" />
          ) : (
            <div className="rounded-lg bg-bg-surface p-md">
              <CartGiftBox gifts={CART_SEED[section === 'late' ? 2 : 1].gifts} onSwap={noop} dataId={`cart-gift-${section === 'late' ? 'L3' : 'L2'}`} />
            </div>
          )}
        </Page>
      );
    case 'CartServiceBox':
      return (
        <div className="rounded-lg bg-bg-surface p-md">
          <CartServiceBox service={CART_SEED[0].service!} onChange={section === 'readonly' ? undefined : noop} defaultOpen={section === 'open'} dataId="cart-service-L1" />
        </div>
      );
    case 'CartVoucherSheet':
      return <VoucherDemo loggedIn={section !== 'empty'} defaultCode={section === 'error' ? 'ABC123' : undefined} />;
    case 'CartTotalBar':
      if (section === 'rail' || section === 'disabled')
        return (
          <Page>
            <CartTotalBar layout="rail" price={section === 'disabled' ? priceCart([]) : PRICE} ctaLabel="Đặt mua" onSubmit={noop} dataId="cart-rail" />
          </Page>
        );
      return (
        <CartTotalBar
          layout="sticky"
          price={PRICE}
          ctaLabel={section === 'checkout' ? 'Thanh toán' : 'Đặt mua'}
          totalLabel={section === 'checkout' ? 'Thanh toán' : undefined}
          top={section === 'sticky' ? <CouponRow label="Mã giảm" amount={500000} onClick={noop} dataId="cart-coupon" /> : undefined}
          onSubmit={noop}
          dataId={section === 'checkout' ? 'checkout-sticky' : 'cart-sticky'}
          position="contained"
        />
      );
    case 'CartFulfillment':
      return <FulfillmentDemo mode={section === 'pickup' ? 'pickup' : 'delivery'} guest={section === 'guest'} />;
    case 'CartLineItem':
      if (section === 'gift-swap') return <LineDemo line={L(1)} />;
      if (section === 'required') return <LineDemo line={L(0, { promoGroups: CART_SEED[0].promoGroups.map((g) => ({ ...g, selected: undefined })) })} />;
      if (section === 'open') return <LineDemo line={L(0)} defaultFlashOpen defaultPromoOpen defaultServiceOpen />;
      if (section === 'price') return <LineDemo line={L(0, { qty: 2 })} defaultPriceOpen />;
      if (section === 'blocked') return <LineDemo line={L(2, { blocked: 'Không giao được tới địa chỉ này', selected: false })} onChangeAddress={noop} />;
      return <LineDemo line={L(0)} />;
    case 'CartOrderPromo':
      return (
        <Page>
          <CartOrderPromo amount={300000} items={CART_SEED.slice(0, 2).map((l) => ({ name: l.name, qty: l.qty }))} defaultOpen={section === 'open'} />
        </Page>
      );
    case 'CartEmpty':
      return <Page><CartEmpty onHome={noop} /></Page>;
    case 'CheckoutRecipient':
      return (
        <Page>
          <CheckoutRecipient mode={section === 'pickup' ? 'pickup' : 'delivery'} name={CART_CUSTOMER.name} phone={CART_CUSTOMER.phone} address={section === 'pickup' ? `${CART_STORES[0].name}, ${CART_STORES[0].addr}` : CART_ADDRESSES[0].text} />
        </Page>
      );
    case 'CheckoutShipment':
      return section === 'split' ? <ShipmentDemo no={2} method="fast" /> : <ShipmentDemo no={1} method="std" pickup={section === 'pickup'} />;
    case 'CheckoutRequests':
      return <RequestsDemo open={section === 'open'} />;
    case 'CheckoutPayAmount':
      return <AmountDemo value={section === 'min' ? 'min' : 'full'} />;
    case 'CheckoutPayMethods':
      return <MethodsDemo all={section === 'all'} />;
    case 'CheckoutBreakdown':
      return (
        <Page>
          <CheckoutBreakdown price={PRICE} defaultOpen={section !== 'closed'} payNow={section === 'minimum' ? PRICE.minimum : undefined} />
        </Page>
      );
    case 'CheckoutConsent':
      return <ConsentDemo checked={section === 'checked'} error={section === 'error'} />;
    case 'OrderHero':
      return (
        <Page>
          <OrderHero status={section as 'pending'} who={CART_CUSTOMER.salute} method={section === 'failed' ? 'Thẻ tín dụng' : ORDER_DEMO.method} paid={PRICE.minimum} remaining={PRICE.total - PRICE.minimum} onRetry={noop} />
        </Page>
      );
    case 'OrderPayment':
      return (
        <Page>
          <OrderPayment amount={PRICE.total} bank={ORDER_DEMO.bank} expire={ORDER_DEMO.expire} methods={PAY_METHODS} onRecheck={noop} defaultOpen={section === 'methods'} />
        </Page>
      );
    case 'OrderSummary':
      return (
        <Page>
          <OrderSummary code={ORDER_DEMO.code} rows={ROWS} paid={section === 'paid'} total={PRICE.total} onCopy={noop} />
        </Page>
      );
    case 'OrderShipments':
      return (
        <Page>
          <OrderShipments shipments={section === 'split' ? SHIPS : section === 'pickup' ? [{ ...SHIPS[0], store: CART_STORES[0] }] : [SHIPS[0]]} />
        </Page>
      );
    case 'OrderActions':
      return section === 'mobile' ? <OrderActions who={CART_CUSTOMER.salute} position="contained" /> : <Page><OrderActions who={CART_CUSTOMER.salute} position="static" /></Page>;
    case 'CartSheet':
      return <SheetDemo section={section} />;
    case 'SheetRows':
      return (
        <div className="rounded-lg bg-bg-surface p-lg">
          {section === 'total' ? (
            <SheetRows rows={PRICE.rows.map((r) => ({ label: r.label, value: (r.kind === 'minus' ? '- ' : '') + fmt(r.value), tone: r.kind === 'minus' ? ('positive' as const) : undefined }))} total={{ label: 'Tổng tạm tính', value: fmt(PRICE.total) }} foot="Phí giao hàng và ưu đãi theo phương thức thanh toán được tính ở bước Thanh toán." />
          ) : (
            <SheetRows rows={unitRows(section === 'flash' ? { ...CART_SEED[0], qty: 3 } : CART_SEED[0])} />
          )}
        </div>
      );
    case 'SheetRadioList':
      return (
        <div className="rounded-lg bg-bg-surface p-lg">
          {section === 'store' ? <RadioDemo items={STORE_ITEMS} init="s1" label="Siêu thị" /> : section === 'slot' ? <RadioDemo items={SLOT_ITEMS} init="0" label="Khung giờ" /> : <RadioDemo items={GIFT_ITEMS} init="o1" label="Quà tặng" />}
        </div>
      );
    case 'CartServicePicker':
      return <div className="rounded-lg bg-bg-surface p-lg"><ServiceDemo ac={section === 'ac'} /></div>;
    case 'CartVariantPicker':
      return <div className="rounded-lg bg-bg-surface p-lg"><VariantDemo /></div>;
    case 'CartShipInfoForm':
      return <div className="rounded-lg bg-bg-surface p-lg"><ShipFormDemo init={section === 'error' ? { ...GUEST0, name: 'Nguyễn Minh Khang', phone: '0912' } : GUEST0} /></div>;
    case 'CartDialog':
      return (
        <Reopen label="hộp thoại">
          {(done) =>
            section === 'change' ? (
              <CartDialog dataId="cart-change-dialog" size="medium" position="contained" title="Giỏ hàng vừa thay đổi" description="Hệ thống kiểm tra lại trước khi sang bước Thanh toán và phát hiện các thay đổi sau. Vui lòng xác nhận để tiếp tục." onClose={done} actions={[{ label: 'Xem lại giỏ hàng', tone: 'secondary', onClick: done }, { label: 'Chấp nhận và tiếp tục', onClick: done }]}>
                <ChangeList />
              </CartDialog>
            ) : (
              <CartDialog dataId="cart-remove-confirm" position="contained" title="Bạn chắc chắn muốn xóa sản phẩm này?" description={CART_SEED[0].name} onClose={done} actions={[{ label: 'Hủy', tone: 'secondary', onClick: done }, { label: 'Xóa', tone: 'danger', onClick: done }]} />
            )
          }
        </Reopen>
      );
    case 'CartBnplRow':
      return (
        <div className="rounded-lg bg-bg-surface px-lg py-sm">
          <CartBnplRow note="Kiểm tra khả năng duyệt ngay ở bước thanh toán" defaultOpen={section === 'open'} />
        </div>
      );
    default:
      return null;
  }
}
