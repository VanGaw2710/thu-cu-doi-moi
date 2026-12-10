'use client';

import { useState, type FormEvent } from 'react';
import { SmallCheck } from '@/components/dmx-ds/organisms/CheckoutShipment/CheckoutShipment';

export interface ScenarioRestockValue {
  gender: 'anh' | 'chi';
  name: string;
  phone: string;
  email: string;
}

interface ScenarioRestockProps {
  /** Tên SP — dùng ở lời cảm ơn sau khi đăng ký */
  product: string;
  /** Số khách đã đăng ký — dòng "N người đã đăng ký. Xem danh sách" */
  count: number;
  /** `id` của `<form>` — nút "Đăng kí nhận thông tin" ở thanh mua (`ScenarioBuyBar mode="notify"`) gửi form qua thuộc tính `form` */
  formId?: string;
  onSubmit?: (v: ScenarioRestockValue) => void;
  onViewList?: () => void;
  /** Đã đăng ký sẵn (biến thể tĩnh ở docs) */
  defaultDone?: ScenarioRestockValue;
}

// Ô nhập cao 40 bo 10 như nút Core Flow · viền xám · gợi ý text-secondary (đạt AA)
const FIELD = 'min-h-10 w-full rounded-cf-btn-40 bg-bg-surface px-md text-sm text-text-primary ring-1 ring-border-light ring-inset placeholder:text-text-secondary';

/**
 * Khối "Đăng ký nhận thông tin khi hàng về" của SP hàng sắp về: chọn Anh / Chị · Họ tên · Số điện thoại · Email (không bắt buộc) ·
 * ô đồng ý Chính sách xử lý dữ liệu cá nhân · "N người đã đăng ký. Xem danh sách". Gửi bằng nút ở thanh mua (cùng `formId`).
 * Gửi xong → thẻ cảm ơn "Cảm ơn {anh/chị} {tên} đã đăng ký… gởi đến {anh/chị} qua số điện thoại …" + dòng số người đã đăng ký.
 * Viết theo Figma New Core 2026 › "Hàng sắp về" (node 1962:171448 · 5377:172536) — 2026-11-03.
 */
export function ScenarioRestock({ product, count, formId = 'pdp-scn-restock-form', onSubmit, onViewList, defaultDone }: ScenarioRestockProps) {
  const [v, setV] = useState<ScenarioRestockValue>({ gender: 'anh', name: '', phone: '', email: '' });
  const [agree, setAgree] = useState(false);
  const [done, setDone] = useState<ScenarioRestockValue | null>(defaultDone ?? null);
  const total = done && !defaultDone ? count + 1 : count;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!v.name.trim() || !/^0\d{9}$/.test(v.phone) || !agree) return;
    setDone(v);
    onSubmit?.(v);
  };

  const countRow = (
    <p data-id="pdp-scn-restock-count" className="text-center text-cf-promo text-cf-ink-2">
      {total} người đã đăng ký.{' '}
      <button type="button" data-id="pdp-scn-restock-list-btn" onClick={onViewList} className="cursor-pointer font-semibold text-link">
        Xem danh sách
      </button>
    </p>
  );

  if (done) {
    const who = done.gender === 'anh' ? 'anh' : 'chị';
    return (
      <div data-id="pdp-scn-restock-done" className="mx-lg mb-lg rounded-xl bg-brand-tint p-md text-center text-cf-promo">
        <p>
          Cảm ơn {who} {done.name.trim().split(' ').at(-1)} đã đăng ký nhận thông tin của <b>{product}</b>
        </p>
        <p className="mt-sm">
          Thông tin hàng về sẽ được gởi đến {who} qua số điện thoại <b>{done.phone}</b>
        </p>
        <div className="mt-sm border-t border-border-light pt-sm">{countRow}</div>
      </div>
    );
  }

  const ready = v.name.trim() !== '' && /^0\d{9}$/.test(v.phone) && agree;

  return (
    <form id={formId} data-id="pdp-scn-restock" data-ready={ready || undefined} onSubmit={submit} className="mx-lg mb-lg flex flex-col gap-md">
      <fieldset className="overflow-hidden rounded-xl ring-1 ring-border-light ring-inset">
        <legend className="sr-only">Đăng ký nhận thông tin khi hàng về</legend>
        <div aria-hidden className="bg-bg-subtle px-md py-sm text-cf-promo font-semibold">
          Đăng ký nhận thông tin khi hàng về
        </div>
        <div className="flex flex-col gap-md p-md">
          <div role="radiogroup" aria-label="Danh xưng" className="flex gap-lg text-sm">
            {(['anh', 'chi'] as const).map((g) => (
              <label key={g} className="flex cursor-pointer items-center gap-xs">
                <input type="radio" name="pdp-scn-restock-gender" checked={v.gender === g} onChange={() => setV({ ...v, gender: g })} className="size-4 accent-action" />
                {g === 'anh' ? 'Anh' : 'Chị'}
              </label>
            ))}
          </div>
          <label className="flex flex-col gap-xs text-xs text-text-secondary">
            Họ tên
            <input data-id="pdp-scn-restock-name" required value={v.name} onChange={(e) => setV({ ...v, name: e.target.value })} placeholder="Nhập họ tên" autoComplete="name" className={FIELD} />
          </label>
          <label className="flex flex-col gap-xs text-xs text-text-secondary">
            Số điện thoại
            <input
              data-id="pdp-scn-restock-phone"
              required
              inputMode="tel"
              value={v.phone}
              onChange={(e) => setV({ ...v, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
              placeholder="Nhập số điện thoại"
              autoComplete="tel"
              className={FIELD}
            />
          </label>
          <label className="flex flex-col gap-xs text-xs text-text-secondary">
            Email (Không bắt buộc)
            <input data-id="pdp-scn-restock-email" type="email" value={v.email} onChange={(e) => setV({ ...v, email: e.target.value })} placeholder="Nhập email" autoComplete="email" className={FIELD} />
          </label>
          {/* QC 2026-11-11 #5: ô đồng ý = checkbox DS (`SmallCheck` 16 — cùng ô đồng ý của CheckoutConsent), thay checkbox trình duyệt */}
          <div className="flex items-start gap-sm text-xs">
            <button
              type="button"
              data-id="pdp-scn-restock-agree"
              role="checkbox"
              aria-checked={agree}
              aria-required
              aria-label="Đồng ý Chính sách xử lý dữ liệu cá nhân"
              onClick={() => setAgree(!agree)}
              className="-mx-xs flex h-4 w-6 flex-none cursor-pointer items-center justify-center"
            >
              <SmallCheck on={agree} />
            </button>
            <span onClick={() => setAgree(!agree)} className="cursor-pointer">
              Tôi đồng ý với{' '}
              <a href="#" className="text-link">
                Chính sách xử lý dữ liệu cá nhân
              </a>{' '}
              của Điện Máy Xanh
            </span>
          </div>
        </div>
      </fieldset>
      {countRow}
    </form>
  );
}
