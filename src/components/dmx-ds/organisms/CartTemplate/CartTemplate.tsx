'use client';

import { useState } from 'react';
import { IconClockLine, IconTrendUp01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CheckoutHeader } from '@/components/dmx-ds/organisms/CheckoutHeader/CheckoutHeader';
import { CartFulfillment, type CartMode } from '@/components/dmx-ds/organisms/CartFulfillment/CartFulfillment';
import { CartCheck, CartLineItem } from '@/components/dmx-ds/organisms/CartLineItem/CartLineItem';
import { CartGiftBox } from '@/components/dmx-ds/molecules/CartGiftBox/CartGiftBox';
import { CartOrderPromo } from '@/components/dmx-ds/organisms/CartOrderPromo/CartOrderPromo';
import { CouponRow } from '@/components/dmx-ds/organisms/CouponRow/CouponRow';
import { LoyaltyRow } from '@/components/dmx-ds/molecules/LoyaltyRow/LoyaltyRow';
import { CartTotalBar } from '@/components/dmx-ds/organisms/CartTotalBar/CartTotalBar';
import { CartVoucherSheet } from '@/components/dmx-ds/molecules/CartVoucherSheet/CartVoucherSheet';
import { CartSheet, SheetButton } from '@/components/dmx-ds/molecules/CartSheet/CartSheet';
import { SheetRows } from '@/components/dmx-ds/molecules/SheetRows/SheetRows';
import { SheetRadioList } from '@/components/dmx-ds/molecules/SheetRadioList/SheetRadioList';
import { CartServicePicker } from '@/components/dmx-ds/molecules/CartServicePicker/CartServicePicker';
import { CartVariantPicker } from '@/components/dmx-ds/molecules/CartVariantPicker/CartVariantPicker';
import { CartShipInfoForm, shipInfoOk, type ShipInfo } from '@/components/dmx-ds/molecules/CartShipInfoForm/CartShipInfoForm';
import { CartDialog } from '@/components/dmx-ds/molecules/CartDialog/CartDialog';
import { CartEmpty } from '@/components/dmx-ds/molecules/CartEmpty/CartEmpty';
import { TemplateZone, TemplateZoneProvider, useTemplateShell, type TemplateProps } from '@/components/dmx-ds/molecules/TemplateZone/TemplateZone';
import { CORE_PRODUCTS, fmtPrice } from '@/data/dmx-ds/coreflow';
import {
  CART_ADDRESSES,
  CART_CHANGES,
  CART_CUSTOMER,
  CART_ORDER_GIFTS,
  CART_ORDER_PROMO,
  CART_SEED,
  CART_STORES,
  CART_VOUCHERS,
  loyaltyValue,
  priceCart,
  serviceFromPkg,
  unitRows,
  type CartLine,
} from '@/data/dmx-ds/coreflow/cart';

interface CartTemplateProps extends TemplateProps {
  /** Giỏ trống (AC-CART-01.01) */
  empty?: boolean;
  /** Dòng SP ban đầu — mặc định giỏ mẫu 3 SP */
  lines?: CartLine[];
  /** Đặt mua gặp version conflict → hộp "Giỏ hàng vừa thay đổi" (AC-PAY-03.05) */
  conflict?: boolean;
}

type Sheet =
  | { kind: 'voucher' | 'store' | 'breakdown' | 'ship' }
  | { kind: 'unit'; id: string }
  | { kind: 'variant'; id: string; pick: string }
  | { kind: 'service'; id: string; pick: { id: string; items: string[] } }
  | { kind: 'gift'; id: string; gift: string }
  | null;

/** SP không khai phiên bản → 1 ô duy nhất (popup ghi "Sản phẩm này hiện chỉ có 1 phiên bản.") */
const variantsOf = (l: CartLine) => l.variants ?? [{ id: l.id, label: l.variant ?? 'Mặc định', price: l.price, inStock: true }];
const EMPTY_GUEST: ShipInfo = { salute: 'Anh', name: '', phone: '', area: '', addr: '' };

/**
 * Trang Giỏ hàng mẫu (2026-11-04) — ghép `#/cart` của `DMX Core Flow v-pre-AI.dc.html` (DMXCart.dc.html, Figma "New core - Giỏ hàng 2026" Step 1 1031:37631).
 * Mobile: header app (back · "Giỏ Hàng" giữa) → Hình thức nhận hàng (tab folder) → thẻ SP (Chọn tất cả + các dòng) → Quà tặng cùng đơn → KM trên đơn → Dùng điểm VIP →
 * thanh dính đáy (Mã giảm · tổng ˄ · Đặt mua). Desktop: [cột SP | cột phải 360 dính] — cột phải: Hình thức nhận hàng · "Ưu đãi của bạn" (Mã giảm · điểm VIP · Mua trả chậm) · "Tóm tắt đơn hàng".
 * Popup (port 2026-11-04 đợt 2, `CartSheet`): mã giảm · chi tiết giá SP (mobile — desktop là dropdown dưới giá) · chọn biến thể · đổi gói dịch vụ · đổi quà · chọn siêu thị ·
 * chi tiết thanh toán (mobile, bấm tổng ˄) · thông tin nhận hàng (khách) · xác nhận xoá · "Giỏ hàng vừa thay đổi" (`conflict`).
 * State giỏ giữ trong template; tính tiền `priceCart`. Vùng: `CART_ZONES`. Site header / bottom nav ẩn ở bước mua như prototype. CHƯA port: vuốt xoá.
 */
export function CartTemplate({ active = [], onNavigate, loggedIn = true, contained = false, empty = false, lines: initial, conflict = false }: CartTemplateProps) {
  const { rootRef, rootClass, wide } = useTemplateShell(contained);
  const go = (href: string) => onNavigate?.(href);
  const pos = contained ? 'contained' : 'fixed';
  const [lines, setLines] = useState<CartLine[]>(() => (empty ? [] : (initial ?? CART_SEED)));
  const [mode, setMode] = useState<CartMode>('delivery');
  const [storeId, setStoreId] = useState(CART_STORES[0].id);
  const [loyalty, setLoyalty] = useState(false);
  const [coupon, setCoupon] = useState(() => (loggedIn ? CART_VOUCHERS.filter((v) => v.state === 'applied').reduce((a, v) => a + v.amount, 0) : 0));
  const [couponN, setCouponN] = useState(() => (loggedIn ? CART_VOUCHERS.filter((v) => v.state === 'applied').length : 0));
  const [sheet, setSheet] = useState<Sheet>(null);
  const [confirm, setConfirm] = useState<string | null>(null);
  const [changed, setChanged] = useState(false);
  const [guest, setGuest] = useState<ShipInfo>(EMPTY_GUEST);
  const [guestDraft, setGuestDraft] = useState<ShipInfo>(EMPTY_GUEST);
  const close = () => setSheet(null);

  const edit = (id: string, fn: (l: CartLine) => CartLine) => setLines((ls) => ls.map((l) => (l.id === id ? fn(l) : l)));
  const price = priceCart(lines, { coupon, loyalty });
  const selectable = lines.filter((l) => !l.blocked);
  const allOn = selectable.length > 0 && selectable.every((l) => l.selected);
  const store = CART_STORES.find((s) => s.id === storeId)!;
  const recipient = loggedIn
    ? { who: `${CART_CUSTOMER.name} - ${CART_CUSTOMER.phone}`, address: CART_ADDRESSES[0].text }
    : shipInfoOk(guest)
      ? { who: `${guest.salute} ${guest.name} - ${guest.phone}`, address: [guest.addr, guest.area].filter(Boolean).join(', ') }
      : undefined;
  const pending = loggedIn ? CART_VOUCHERS.filter((v) => v.state === 'idle').length : 0;
  const note = loggedIn ? 'Chọn mã để giảm thêm cho đơn này' : 'Đăng nhập để dùng mã giảm của bạn';
  const order = () => {
    const miss = lines.find((l) => l.selected && l.promoGroups.some((g) => g.required && !g.selected));
    if (miss) return document.querySelector(`[data-id^="promo-${miss.id}-"]`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (conflict) return setChanged(true);
    go('#/checkout');
  };
  const lineOf = (id: string) => lines.find((l) => l.id === id)!;

  const fulfillment = (dataId: string) => (
    <TemplateZone id="fulfillment">
      <CartFulfillment
        mode={mode}
        onModeChange={setMode}
        recipient={recipient}
        store={store}
        dataId={dataId}
        onEditRecipient={() => (loggedIn ? go('#/cart/address') : (setGuestDraft(guest), setSheet({ kind: 'ship' })))}
        onChangeStore={() => setSheet({ kind: 'store' })}
      />
    </TemplateZone>
  );
  const couponRow = (dataId: string) => <CouponRow label="Mã giảm" amount={coupon} count={wide ? couponN : 0} pending={pending} note={wide ? note : undefined} onClick={() => setSheet({ kind: 'voucher' })} dataId={dataId} />;
  const loyaltyRow = (desktop: boolean) => (
    <LoyaltyRow
      on={loyalty}
      onChange={setLoyalty}
      amount={loyaltyValue(price.merchandise)}
      note={desktop ? (loyalty ? `Đang dùng ${fmtPrice(loyaltyValue(price.merchandise))}` : `Dùng tối đa ${fmtPrice(loyaltyValue(price.merchandise))}`) : undefined}
      dataId="cart-loyalty"
    />
  );

  // Nội dung popup đang mở — mỗi loại = tiêu đề + mô tả + thân + đáy (prototype `sheetTitle` · `sheetDesc` · `sheetActions`)
  const popup = (() => {
    if (!sheet || sheet.kind === 'voucher') return null;
    const done = <SheetButton variant="secondary" onClick={close}>Đóng</SheetButton>;
    switch (sheet.kind) {
      case 'unit':
        return { zone: 'lines', title: 'Chi tiết giá sản phẩm', body: <SheetRows rows={unitRows(lineOf(sheet.id))} />, footer: <SheetButton onClick={close}>Xong</SheetButton> };
      case 'variant': {
        const l = lineOf(sheet.id);
        return {
          zone: 'lines',
          title: l.name,
          body: <CartVariantPicker title={l.variants ? 'Kích thước màn hình' : 'Phiên bản'} variants={variantsOf(l)} value={sheet.pick} onChange={(pick) => setSheet({ ...sheet, pick })} />,
          footer: (
            <SheetButton
              onClick={() => {
                const v = l.variants?.find((x) => x.id === sheet.pick);
                // Đổi phiên bản → tên / ảnh / giá THẬT của SP mới (products.json); quà, dịch vụ giữ như prototype `setVariant`
                const p = v && CORE_PRODUCTS.find((x) => x.id === v.id);
                if (v) edit(l.id, (x) => ({ ...x, variant: v.label, price: p?.price ?? v.price, originalPrice: p?.originalPrice ?? v.price, name: p?.name ?? x.name, image: p?.image ?? x.image }));
                close();
              }}
            >
              Xác nhận
            </SheetButton>
          ),
        };
      }
      case 'service': {
        const l = lineOf(sheet.id);
        return {
          zone: 'lines',
          title: 'Chọn dịch vụ đi kèm',
          desc: 'Mỗi sản phẩm chỉ áp dụng một gói dịch vụ.',
          body: (
            <CartServicePicker
              pkgs={l.pkgs ?? []}
              value={sheet.pick}
              onChange={(pick) => {
                setSheet({ ...sheet, pick });
                const k = l.pkgs!.find((x) => x.id === pick.id)!;
                edit(l.id, (x) => ({ ...x, serviceId: pick.id, serviceItems: pick.items, service: serviceFromPkg(k, pick.items) }));
              }}
            />
          ),
          footer: done,
        };
      }
      case 'gift': {
        const l = lineOf(sheet.id);
        const g = l.gifts.find((x) => x.id === sheet.gift)!;
        return {
          zone: 'lines',
          title: 'Đổi quà tặng',
          desc: 'Chỉ hiển thị các lựa chọn còn hàng.',
          body: (
            <SheetRadioList
              ariaLabel="Quà tặng"
              dataId="cart-gift-picker"
              items={(g.options ?? []).map((o) => ({ id: o.id, title: o.label, sub: o.variant, image: o.image, icon: o.discount ? 'percent' : 'gift', right: o.discount ? `Trừ ${fmtPrice(o.discount)}` : `Trị giá ${fmtPrice(o.value)}` }))}
              value={g.selected}
              onChange={(id) => {
                const o = g.options!.find((x) => x.id === id)!;
                edit(l.id, (x) => ({ ...x, gifts: x.gifts.map((y) => (y.id === g.id ? { ...y, selected: id, name: o.label, variant: o.variant, image: o.image } : y)) }));
                close();
              }}
            />
          ),
          footer: done,
        };
      }
      case 'store':
        return {
          zone: 'fulfillment',
          title: 'Chọn siêu thị nhận hàng',
          desc: 'Tồn kho theo từng siêu thị do hệ thống trả về.',
          body: (
            <SheetRadioList
              ariaLabel="Siêu thị nhận hàng"
              dataId="cart-store-picker"
              items={CART_STORES.map((s) => ({ id: s.id, title: s.name, sub: `${s.addr} · cách ${s.km.toLocaleString('vi-VN')} km`, note: s.note }))}
              value={storeId}
              onChange={(id) => (setStoreId(id), close())}
            />
          ),
          footer: done,
        };
      case 'breakdown':
        return {
          zone: 'total',
          title: 'Chi tiết thanh toán',
          body: (
            <SheetRows
              dataId="cart-breakdown"
              rows={price.rows.map((r) => ({ label: r.label, value: (r.kind === 'minus' ? '- ' : '') + (r.value === 0 && r.zero ? r.zero : fmtPrice(r.value)), tone: r.kind === 'minus' ? ('positive' as const) : undefined }))}
              total={{ label: 'Tổng tạm tính', value: fmtPrice(price.total) }}
              foot="Phí giao hàng và ưu đãi theo phương thức thanh toán được tính ở bước Thanh toán."
            />
          ),
          footer: done,
        };
      case 'ship':
        return {
          zone: 'fulfillment',
          title: 'Thông tin nhận hàng',
          body: <CartShipInfoForm value={guestDraft} onChange={setGuestDraft} onLogin={() => go('#/dang-nhap')} />,
          footer: (
            <SheetButton disabled={!shipInfoOk(guestDraft)} onClick={() => (setGuest(guestDraft), close())}>
              Xác nhận
            </SheetButton>
          ),
        };
    }
  })();

  return (
    <TemplateZoneProvider active={active} onNavigate={onNavigate}>
      <div ref={rootRef} data-id="cart-template" className={`bg-bg-page ${rootClass}`}>
        <div data-id="cart-page" className="mx-auto max-w-320 px-sm pt-xs lg:px-lg">
          <TemplateZone id="header">
            <CheckoutHeader title="Giỏ Hàng" dataId="cart-header" onBack={() => go('#/back')} />
          </TemplateZone>

          {lines.length === 0 ? (
            <TemplateZone id="lines">
              <CartEmpty onHome={() => go('#/home')} />
            </TemplateZone>
          ) : (
            <div className={wide ? 'grid grid-cols-[minmax(0,1fr)_360px] items-start gap-5 pb-xl' : 'flex flex-col gap-sm pb-56'}>
              <div className={`flex min-w-0 flex-col ${wide ? 'gap-md' : 'gap-sm'}`}>
                {!wide && fulfillment('cart-fulfillment')}

                <TemplateZone id="lines">
                  <div data-id="cart-lines" className="rounded-lg bg-bg-surface px-md">
                    <div data-id="cart-selection-bar" className="flex min-h-11 items-center justify-between gap-sm border-b border-border-light">
                      <button
                        type="button"
                        role="checkbox"
                        data-id="cart-select-all"
                        aria-checked={allOn}
                        onClick={() => setLines((ls) => ls.map((l) => (l.blocked ? l : { ...l, selected: !allOn })))}
                        className="flex min-h-11 cursor-pointer items-center gap-sm text-sm"
                      >
                        <CartCheck on={allOn} />
                        Chọn tất cả
                      </button>
                      <span data-id="cart-selection-count" className="text-xs">
                        Đã chọn: <b className="font-semibold">{price.count}</b>
                      </span>
                    </div>
                    {lines.map((l, i) => (
                      <CartLineItem
                        key={l.id}
                        line={l}
                        first={i === 0}
                        onToggle={() => edit(l.id, (x) => ({ ...x, selected: !x.selected }))}
                        onQty={(d) => edit(l.id, (x) => ({ ...x, qty: Math.min(5, Math.max(1, x.qty + d)) }))}
                        onRemove={() => setConfirm(l.id)}
                        onOpen={() => go(`#/pdp/${l.id}`)}
                        onPromoPick={(g, o) => edit(l.id, (x) => ({ ...x, promoGroups: x.promoGroups.map((pg) => (pg.id === g ? { ...pg, selected: o } : pg)) }))}
                        onAddonToggle={(a) => edit(l.id, (x) => ({ ...x, addons: x.addons.map((ad) => (ad.id === a ? { ...ad, on: !ad.on } : ad)) }))}
                        onVariant={() => setSheet({ kind: 'variant', id: l.id, pick: variantsOf(l).find((v) => v.label === l.variant)?.id ?? l.id })}
                        onPrice={() => !wide && setSheet({ kind: 'unit', id: l.id })}
                        onServiceChange={() => l.pkgs && setSheet({ kind: 'service', id: l.id, pick: { id: l.serviceId ?? l.pkgs[0].id, items: l.serviceItems ?? [] } })}
                        onGiftSwap={(g) => setSheet({ kind: 'gift', id: l.id, gift: g })}
                        onChangeAddress={() => go('#/cart/address')}
                      />
                    ))}
                  </div>
                </TemplateZone>

                <TemplateZone id="order-offers">
                  {price.merchandise >= CART_ORDER_PROMO.minOrder && <CartGiftBox scope="order" gifts={CART_ORDER_GIFTS} dataId="cart-order-gifts" />}
                  <CartOrderPromo amount={price.merchandise >= CART_ORDER_PROMO.minOrder ? CART_ORDER_PROMO.amount : 0} items={lines.filter((l) => l.selected).slice(0, 2).map((l) => ({ name: l.name, qty: l.qty }))} />
                  {!wide && (
                    <div data-id="cart-offers" className="rounded-lg bg-bg-surface px-md">
                      {loyaltyRow(false)}
                    </div>
                  )}
                </TemplateZone>
              </div>

              {wide && (
                <div data-id="cart-rail-col" className="sticky top-md flex flex-col gap-md self-start">
                  {fulfillment('cart-fulfillment-rail')}
                  <TemplateZone id="coupon">
                    <div data-id="cart-offers-rail" className="flex flex-col gap-1.5 rounded-lg bg-bg-surface p-lg">
                      <div className="text-base font-semibold">Ưu đãi của bạn</div>
                      {couponRow('cart-coupon')}
                      <div className="h-px bg-border-light" />
                      {loyaltyRow(true)}
                      {/* QC 2026-11-05: BỎ hàng "Mua trả chậm" (CartBnplRow) khỏi giỏ — trả chậm chọn ở Thanh toán / nút Trả chậm 0% PDP. Molecule giữ trong repo */}
                    </div>
                  </TemplateZone>
                  <TemplateZone id="total">
                    <CartTotalBar layout="rail" price={price} ctaLabel="Đặt mua" onSubmit={order} dataId="cart-rail" />
                  </TemplateZone>
                </div>
              )}
            </div>
          )}
        </div>

        {!wide && lines.length > 0 && (
          <TemplateZone id={['total', 'coupon']}>
            <CartTotalBar layout="sticky" price={price} ctaLabel="Đặt mua" onSubmit={order} onBreakdown={() => setSheet({ kind: 'breakdown' })} top={couponRow('cart-coupon')} dataId="cart-sticky" position={pos} />
          </TemplateZone>
        )}
        {sheet?.kind === 'voucher' && (
          <TemplateZone id="coupon">
            <CartVoucherSheet vouchers={CART_VOUCHERS} loggedIn={loggedIn} onConfirm={(ids, d) => (setCoupon(d), setCouponN(ids.length))} onClose={close} onLogin={() => go('#/dang-nhap')} position={pos} />
          </TemplateZone>
        )}
        {popup && (
          <TemplateZone id={popup.zone}>
            <CartSheet title={popup.title} desc={'desc' in popup ? popup.desc : undefined} onClose={close} footer={popup.footer} position={pos}>
              {popup.body}
            </CartSheet>
          </TemplateZone>
        )}
        {confirm && (
          <TemplateZone id="lines">
            <CartDialog
              dataId="cart-remove-confirm"
              title="Bạn chắc chắn muốn xóa sản phẩm này?"
              description={lineOf(confirm).name}
              onClose={() => setConfirm(null)}
              position={pos}
              actions={[
                { label: 'Hủy', tone: 'secondary', onClick: () => setConfirm(null) },
                { label: 'Xóa', tone: 'danger', onClick: () => (setLines((ls) => ls.filter((x) => x.id !== confirm)), setConfirm(null)) },
              ]}
            />
          </TemplateZone>
        )}
        {changed && (
          <TemplateZone id="total">
            <CartDialog
              dataId="cart-change-dialog"
              size="medium"
              title="Giỏ hàng vừa thay đổi"
              description="Hệ thống kiểm tra lại trước khi sang bước Thanh toán và phát hiện các thay đổi sau. Vui lòng xác nhận để tiếp tục."
              onClose={() => setChanged(false)}
              position={pos}
              actions={[
                { label: 'Xem lại giỏ hàng', tone: 'secondary', onClick: () => setChanged(false) },
                { label: 'Chấp nhận và tiếp tục', onClick: () => (setChanged(false), go('#/checkout')) },
              ]}
            >
              <ChangeList />
            </CartDialog>
          </TemplateZone>
        )}
      </div>
    </TemplateZoneProvider>
  );
}

/** Danh sách thay đổi trong hộp "Giỏ hàng vừa thay đổi" — giá tăng (cam) · KM hết (đỏ) + mã đối chiếu */
export function ChangeList() {
  return (
    <div className="flex flex-col gap-sm">
      {CART_CHANGES.map((c) => (
        <div key={c.name} className="flex items-start gap-sm rounded-lg bg-cf-hover px-md py-2.5">
          {c.kind === 'price' ? <IconTrendUp01Line className="mt-px size-4.5 flex-none text-warning-text" /> : <IconClockLine className="mt-px size-4.5 flex-none text-error" />}
          <div className="min-w-0 flex-1">
            <div className="text-cf-promo font-semibold">{c.name}</div>
            <div className="text-xs text-cf-ink-2">{c.text}</div>
          </div>
        </div>
      ))}
      <div className="text-xs text-text-secondary">Mã đối chiếu: CART-7-A93F</div>
    </div>
  );
}
