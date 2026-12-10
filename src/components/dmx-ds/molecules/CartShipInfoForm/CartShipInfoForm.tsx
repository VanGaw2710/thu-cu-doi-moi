export interface ShipInfo {
  salute: 'Anh' | 'Chị';
  name: string;
  phone: string;
  area: string;
  addr: string;
}

interface CartShipInfoFormProps {
  value: ShipInfo;
  onChange: (v: ShipInfo) => void;
  onLogin?: () => void;
}

/** SĐT hợp lệ: 0 + 9–11 số (prototype) */
export const phoneOk = (p: string) => /^0\d{8,10}$/.test(p.replace(/\s/g, ''));
/** Đủ thông tin để bật nút Xác nhận */
export const shipInfoOk = (v: ShipInfo) => !!(v.name && v.addr && phoneOk(v.phone));

/**
 * Nội dung popup "Thông tin nhận hàng" — khách chưa đăng nhập / chưa có thông tin (QC 2026-10-30 #13, Figma Giỏ 433:391526 bước 1):
 * dải xanh nhạt "Đã có tài khoản? Đăng nhập…" + nút Đăng nhập (OTP) · "Thông tin người đặt": Anh | Chị · Họ và tên · Số điện thoại (sai định dạng → viền + chữ đỏ) ·
 * "Địa chỉ nhận hàng": Tỉnh/Thành, Quận/Huyện, Phường/Xã · Số nhà, tên đường. Ô cao 44 bo 8. Nhập đủ → nút Xác nhận đáy popup bật, dòng nhận hàng của giỏ hiện như thành viên.
 * Từ `cart-ship-form` (DMXCart.dc.html).
 */
export function CartShipInfoForm({ value: v, onChange, onLogin }: CartShipInfoFormProps) {
  const set = (p: Partial<ShipInfo>) => onChange({ ...v, ...p });
  const bad = !!v.phone && !phoneOk(v.phone);
  const field = 'h-11 w-full rounded-md border bg-bg-surface px-md text-sm placeholder:text-text-secondary';
  return (
    <div data-id="cart-ship-form" className="flex flex-col gap-md">
      <div data-id="cart-ship-form-login" className="flex items-center gap-2.5 rounded-lg bg-cf-sub-head px-md py-2.5">
        <span className="min-w-0 flex-1 text-cf-promo">Đã có tài khoản? Đăng nhập để lấy nhanh thông tin giao hàng và dùng mã giảm của bạn.</span>
        <button type="button" onClick={onLogin} className="h-8 flex-none cursor-pointer rounded-md bg-action px-md text-xs font-semibold text-text-inverse">
          Đăng nhập
        </button>
      </div>
      <div className="text-sm font-semibold">Thông tin người đặt</div>
      <div role="radiogroup" aria-label="Danh xưng" className="flex gap-lg">
        {(['Anh', 'Chị'] as const).map((t) => (
          <button key={t} type="button" role="radio" aria-checked={v.salute === t} onClick={() => set({ salute: t })} className="inline-flex min-h-8 cursor-pointer items-center gap-1.5 text-sm">
            <span aria-hidden className={`size-4 rounded-full bg-bg-surface ${v.salute === t ? 'border-5 border-action' : 'border border-control-border'}`} />
            {t}
          </button>
        ))}
      </div>
      <input data-id="cart-ship-form-name" value={v.name} onChange={(e) => set({ name: e.target.value })} placeholder="Họ và tên" autoComplete="name" aria-label="Họ và tên" className={`${field} border-control-border`} />
      <div className="flex flex-col gap-xs">
        <input
          data-id="cart-ship-form-phone"
          value={v.phone}
          onChange={(e) => set({ phone: e.target.value })}
          placeholder="Số điện thoại"
          inputMode="tel"
          autoComplete="tel"
          aria-label="Số điện thoại"
          aria-invalid={bad}
          className={`${field} ${bad ? 'border-error' : 'border-control-border'}`}
        />
        {bad && <div className="text-xs text-error">Số điện thoại chưa đúng định dạng</div>}
      </div>
      <div className="text-sm font-semibold">Địa chỉ nhận hàng</div>
      <input data-id="cart-ship-form-area" value={v.area} onChange={(e) => set({ area: e.target.value })} placeholder="Tỉnh/Thành, Quận/Huyện, Phường/Xã" aria-label="Tỉnh/Thành, Quận/Huyện, Phường/Xã" className={`${field} border-control-border`} />
      <input data-id="cart-ship-form-addr" value={v.addr} onChange={(e) => set({ addr: e.target.value })} placeholder="Số nhà, tên đường" autoComplete="street-address" aria-label="Số nhà, tên đường" className={`${field} border-control-border`} />
    </div>
  );
}
