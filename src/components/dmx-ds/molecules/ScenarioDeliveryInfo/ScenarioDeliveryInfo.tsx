'use client';

import { useEffect, useState } from 'react';
import { DeliveryBadge } from '@/components/dmx-ds/atoms/DeliveryBadge/DeliveryBadge';
import { IconChevronRightLineSmall, IconInfoCircleLine, IconMarkerPin01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { SCENARIO_SHIP_TIPS, type ScenarioShipTip } from '@/data/dmx-ds/coreflow/scenario';

export type ScenarioShipMode = 'fast' | 'standard';

export interface ScenarioDeliveryOption {
  id: string;
  name: string;
  /** Nhãn xanh cạnh tên ("Trong 4h") */
  badge?: string;
  lines: string[];
}

/** Hình thức giao đang chọn + đổi — cha giữ state (cha là client). Phí siêu nhanh cộng vào Tổng dự kiến (trang xử lý qua `onChange`) */
export interface ScenarioShipState {
  value: ScenarioShipMode;
  onChange: (mode: ScenarioShipMode) => void;
  /** Phí giao siêu nhanh 6h — giao tiết kiệm / tiêu chuẩn mặc định miễn phí */
  fastFee: number;
  /** Phí giao tiết kiệm — 0 = "Miễn phí" */
  standardFee?: number;
  /** Dòng giờ giao từng hình thức. Bỏ trống = tự tính lúc chạy: tiết kiệm "Giao 10h00 - 12h00, ngày (hôm nay + 2)" · siêu nhanh "Giao trước (giờ đang xem + 6 tiếng)" — DỰNG */
  eta?: Partial<Record<ScenarioShipMode, string>>;
  /** Mở sẵn overlay (biến thể tĩnh ở docs) */
  defaultOpen?: boolean;
}

/**
 * `service` = "Thông tin dịch vụ · Phục vụ tại" (SP dịch vụ — địa chỉ + khung giờ thợ đến) ·
 * `shipping` = hình thức giao 1 dòng (QC 2026-11-11: CHỈ biến thể này — 2 thẻ `cards` đã gỡ; QC 2026-11-04: không tiêu đề, địa chỉ, danh sách chữ)
 */
type ScenarioDeliveryInfoProps =
  | { kind: 'service'; address: string; options: ScenarioDeliveryOption[]; onChangeAddress?: () => void }
  | {
      kind: 'shipping';
      ship: ScenarioShipState;
      /** Bỏ khung khối (lề ngang · kẻ trên · đệm dọc, `pdp-scn-delivery-shipping`) — khi lồng trong khối khác, vd dòng giao của `ScenarioPrice` */
      bare?: boolean;
    };

/**
 * Khối giao / phục vụ trong buybox, dưới khối giá. 1 component cho mọi cách chọn giao (QC 2026-11-05: "ShipLine và ShipRow là 1 biến thể của DeliveryInfo").
 * `service` — SP dịch vụ (vệ sinh máy lạnh): tiêu đề · "Phục vụ tại: {địa chỉ} - Đổi" · hình thức phục vụ = 1 thẻ Giao tiết kiệm (`ShipCards modes={['standard']}`, QC 2026-11-04) — giờ phục vụ / thợ lắp trong tooltip ⓘ.
 * `shipping` — SP có tải giao: 1 dòng (prototype `pdp-ship-line`) — hình thức đang chọn + phí + giờ giao, bấm xổ danh sách 2 hình thức.
 *   QC 2026-11-11 (PO, prototype dda3c34 — "Chỉ dùng mỗi biến thể này"): bỏ biến thể 2 thẻ `cards`, kể cả kịch bản Mua 2 tính 1. Bản menu ShipRow gỡ 2026-11-05 (git `3090562`).
 * `bare` bỏ khung khối để lồng vào khối giá (`ScenarioPrice ship`).
 * Viết theo Figma New Core 2026 › "Dịch vụ vệ sinh máy lạnh" · "Mua 2 tính 1" (node 1962:171516 · 1962:171469) — 2026-11-03.
 */
export function ScenarioDeliveryInfo(props: ScenarioDeliveryInfoProps) {
  if (props.kind === 'shipping') {
    const { ship, bare = false } = props;
    const body = <ShipLine {...ship} />;
    if (bare) return body;
    return (
      <section data-id="pdp-scn-delivery-shipping" aria-label="Hình thức giao" className="mx-lg border-t border-border-light py-md">
        {body}
      </section>
    );
  }
  const { address, options, onChangeAddress } = props;
  return (
    <section data-id="pdp-scn-delivery-service" className="mx-lg border-t border-border-light py-md">
      <h3 className="text-cf-promo font-semibold">Thông tin dịch vụ</h3>
      <p className="mt-sm flex gap-xs text-cf-promo">
        <IconMarkerPin01Line className="mt-0.5 size-4 flex-none" />
        <span>
          <b className="font-semibold">Phục vụ tại:</b> {address} -{' '}
          <button type="button" data-id="pdp-scn-delivery-service-change" onClick={onChangeAddress} className="cursor-pointer text-link underline">
            Đổi
          </button>
        </span>
      </p>
      {/* Hình thức phục vụ = thẻ chọn giao như bản giao hàng (QC 2026-11-04 "dùng biến thể 2"), CHỈ thẻ Giao tiết kiệm — dịch vụ không có giao siêu nhanh.
          Dòng giờ / thợ lắp của hình thức chuyển vào tooltip ⓘ */}
      {options.map((o) => (
        <div key={o.id} data-id={`pdp-scn-delivery-option-${o.id}`} className="mt-md">
          <ShipCards
            value="standard"
            fastFee={0}
            modes={['standard']}
            tips={{ ...SCENARIO_SHIP_TIPS, standard: { title: o.badge ? `${o.name} · ${o.badge}` : o.name, lines: o.lines } }}
          />
        </div>
      ))}
    </section>
  );
}

// ── Thẻ giao — CHỈ còn dùng cho `service` (1 thẻ Giao tiết kiệm). Bản 2 thẻ chọn của `shipping` gỡ 2026-11-11 ───────────────────────────────────────────────────────────

/**
 * 2 thẻ ngang (QC 2026-11-04): "Giao tiết kiệm · Miễn phí" | "Giao siêu nhanh 6h · 90.000đ" — radio chọn 1, mặc định tiết kiệm (trang đặt `value`).
 * Thẻ tiết kiệm trắng thường, chọn = viền `selected`. Thẻ siêu nhanh khi chọn: viền gradient đỏ cam (token `delivery-*`) chạy + quầng sáng phập phồng (`animate-cf-fire-border`) + lửa liếm từ đáy thẻ
 * (`animate-cf-fire-flicker`); giảm chuyển động thì đứng yên. Phím ← → đổi lựa chọn như radio.
 * Nút ⓘ góc phải mỗi thẻ (QC 2026-11-04): rê / focus / chạm → tooltip nền tối "giao trong bao lâu + lưu ý" (`SCENARIO_SHIP_TIPS`), Esc để đóng.
 * Nút ⓘ là ANH EM của nút radio (không lồng nút trong nút) — thẻ là `div` khung viền.
 * `modes` = thẻ được hiện: SP chỉ có 1 hình thức (vd dịch vụ chỉ Giao tiết kiệm — QC 2026-11-04) → 1 thẻ full ngang, luôn đang chọn, không cần `onChange`.
 */
function ShipCards({
  value,
  onChange,
  fastFee,
  tips = SCENARIO_SHIP_TIPS,
  modes = ['standard', 'fast'],
}: {
  value: ScenarioShipMode;
  onChange?: (mode: ScenarioShipMode) => void;
  fastFee: number;
  /** Nội dung tooltip ⓘ từng thẻ — mặc định `SCENARIO_SHIP_TIPS` (DỰNG) */
  tips?: Record<ScenarioShipMode, ScenarioShipTip>;
  /** Thẻ hiện, theo thứ tự — mặc định cả 2 */
  modes?: ScenarioShipMode[];
}) {
  const ids = modes;
  const [tip, setTip] = useState<ScenarioShipMode | null>(null);

  useEffect(() => {
    if (!tip) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setTip(null);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [tip]);

  return (
    <div
      role="radiogroup"
      aria-label="Chọn hình thức giao"
      data-id="pdp-scn-ship-cards"
      onKeyDown={(e) => {
        if (ids.length < 2 || (e.target as HTMLElement).getAttribute('role') !== 'radio') return;
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        const next = value === 'fast' ? 'standard' : 'fast';
        onChange?.(next);
        e.currentTarget.querySelector<HTMLElement>(`[data-id="pdp-scn-ship-card-${next}"]`)?.focus();
      }}
      className={`grid gap-sm ${ids.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}
    >
      {ids.map((id) => {
        const on = id === value;
        const fire = on && id === 'fast';
        const name = id === 'fast' ? 'Giao siêu nhanh' : 'Giao tiết kiệm';
        return (
          <div
            key={id}
            data-id={`pdp-scn-ship-card-${id}-box`}
            className={`relative flex rounded-lg p-px transition-shadow duration-200 ${
              fire
                ? 'animate-cf-fire-border bg-linear-to-r from-delivery-from via-delivery-mid to-delivery-from bg-size-[200%_100%] motion-reduce:animate-none'
                : on
                  ? 'bg-selected ring-1 ring-selected'
                  : 'bg-border-light'
            }`}
          >
            <button
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              data-id={`pdp-scn-ship-card-${id}`}
              onClick={() => onChange?.(id)}
              className="relative flex min-w-0 flex-1 cursor-pointer flex-col gap-0.5 overflow-hidden rounded-[calc(var(--radius-lg)_-_1px)] bg-bg-surface py-sm pr-xl pl-md text-left"
            >
              {fire && (
                <span
                  aria-hidden
                  data-id="pdp-scn-ship-card-fire"
                  className="pointer-events-none absolute inset-0 origin-bottom animate-cf-fire-flicker bg-linear-to-t from-delivery-mid/25 via-delivery-from/5 to-transparent motion-reduce:animate-none"
                />
              )}
              <span className="relative text-sm font-semibold whitespace-nowrap text-text-primary">{name}</span>
              {id === 'fast' ? (
                // Badge 6h cùng hàng giá — thẻ rộng ~180 không đủ chỗ cạnh tên
                <span className="relative flex items-center gap-xs">
                  <b data-id="pdp-scn-ship-card-fee" className={`text-cf-promo font-semibold ${fire ? 'text-price' : 'text-text-primary'}`}>
                    {fmtPrice(fastFee)}
                  </b>
                  <DeliveryBadge label="6h" dataId="pdp-scn-ship-card-badge" />
                </span>
              ) : (
                <span data-id="pdp-scn-ship-card-free" className="relative self-start rounded-sm bg-cf-positive-bg px-xs text-xs leading-5 font-semibold text-free">
                  Miễn phí
                </span>
              )}
            </button>
            <button
              type="button"
              data-id={`pdp-scn-ship-card-${id}-info`}
              aria-label={`Thông tin ${name}`}
              aria-describedby={tip === id ? `pdp-scn-ship-tip-${id}` : undefined}
              aria-expanded={tip === id}
              onMouseEnter={() => setTip(id)}
              onMouseLeave={() => setTip(null)}
              onFocus={() => setTip(id)}
              onBlur={() => setTip(null)}
              onClick={() => setTip(tip === id ? null : id)}
              className="absolute top-1.5 right-1.5 flex size-6 cursor-pointer items-center justify-center rounded-full text-cf-ink-2 hover:bg-bg-subtle hover:text-text-primary"
            >
              <IconInfoCircleLine className="size-4" />
            </button>
            {tip === id && (
              <div
                id={`pdp-scn-ship-tip-${id}`}
                role="tooltip"
                data-id={`pdp-scn-ship-tip-${id}`}
                // Neo theo mép ngoài thẻ (tiết kiệm trái · siêu nhanh phải) để tooltip không tràn khỏi buybox
                className={`absolute top-[calc(100%_+_6px)] z-30 w-60 rounded-lg bg-cf-tooltip px-md py-2.5 text-xs leading-4.25 text-text-inverse shadow-popover ${id === 'fast' ? 'right-0' : 'left-0'}`}
              >
                <div className="font-semibold">{tips[id].title}</div>
                <ul className="mt-xs flex flex-col gap-0.5">
                  {tips[id].lines.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── shipping 1 dòng (trước là ScenarioShipLine) ────────────────────────────────

const LINE_NAME: Record<ScenarioShipMode, string> = { standard: 'Giao tiết kiệm', fast: 'Giao siêu nhanh' };
const p2 = (n: number) => String(n).padStart(2, '0');
const dm = (d: Date) => `(${p2(d.getDate())}/${p2(d.getMonth() + 1)})`;
function autoEta(mode: ScenarioShipMode, now: Date) {
  if (mode === 'fast') {
    const d = new Date(now.getTime() + 6 * 3600e3);
    return `Giao trước ${p2(d.getHours())}h${p2(d.getMinutes())}, ngày ${dm(d)}`;
  }
  const d = new Date(now);
  d.setDate(d.getDate() + 2);
  return `Giao 10h00 - 12h00, ngày ${dm(d)}`;
}

/**
 * Dòng giao hàng 1 dòng (QC 2026-11-05 — prototype Core Flow `pdp-ship-line`, Cấu hình › Chọn giao hàng › "1 dòng"):
 * "Giao tiết kiệm: [Miễn phí] ›" + dòng giờ giao bên dưới; đang giao tiết kiệm thì cột phải có icon 6h trên chevron (QC 2026-11-09 #19).
 * Bấm → overlay xổ ngay dưới dòng (không đẩy khối dưới) liệt kê đủ 2 hình thức cùng bố cục — CHỈ truyền thông, không chọn được (QC 2026-11-09 #20,
 * trước: radio + tick, chọn xong tự đóng). Bấm ngoài / Esc đóng. `onChange` không được gọi ở biến thể này.
 * Phí siêu nhanh cộng vào Tổng dự kiến — trang xử lý qua `onChange` (phiếu FREESHIP chỉ bù phí giao thường, không bù phụ phí siêu nhanh).
 */
function ShipLine({ value, fastFee, standardFee = 0, eta, defaultOpen = false }: ScenarioShipState) {
  const [open, setOpen] = useState(defaultOpen);
  // Giờ giao tính sau khi mount — tránh lệch SSR / client
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const etaOf = (m: ScenarioShipMode) => eta?.[m] ?? (now ? autoEta(m, now) : ' ');
  const fee = (m: ScenarioShipMode) =>
    m === 'fast' ? (
      <>
        <DeliveryBadge label="6h" dataId={`pdp-ship-line-${m}-badge`} />
        <b className="text-sm font-semibold text-text-primary">{fmtPrice(fastFee)}</b>
      </>
    ) : standardFee > 0 ? (
      <b className="text-sm font-semibold text-text-primary">{fmtPrice(standardFee)}</b>
    ) : (
      <span className="rounded-xs bg-cf-positive-bg px-1 text-xs font-semibold text-free">Miễn phí</span>
    );
  const body = (m: ScenarioShipMode) => (
    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
      <span className="flex min-w-0 items-center gap-1.5">
        <span className="text-sm font-semibold whitespace-nowrap text-text-primary">{LINE_NAME[m]}:</span>
        {fee(m)}
      </span>
      <span data-id={`pdp-ship-line-${m}-eta`} className="text-xs text-text-secondary">
        {etaOf(m)}
      </span>
    </span>
  );

  return (
    <div data-id="pdp-ship-line" className="relative">
      <button
        type="button"
        data-id="pdp-ship-line-toggle"
        aria-expanded={open}
        aria-controls="pdp-ship-line-list"
        onClick={() => setOpen(!open)}
        className="flex min-h-13 w-full cursor-pointer items-center gap-1.5 py-1.5 text-left"
      >
        {body(value)}
        {/* QC 2026-11-09 (#19): cột phải — icon hỏa tốc 6h (khi đang giao tiết kiệm) nằm TRÊN chevron, báo có giao siêu nhanh. Chevron nét › xoay ⌄ khi mở */}
        <span data-id="pdp-ship-line-aside" className="flex flex-none flex-col items-end gap-xs">
          {value !== 'fast' && <DeliveryBadge label="6h" dataId="pdp-ship-line-fast-hint" />}
          <IconChevronRightLineSmall className={`size-4.5 flex-none text-text-secondary transition-transform duration-150 ${open ? 'rotate-90' : ''}`} />
        </span>
      </button>
      {open && (
        <>
          <div aria-hidden data-id="pdp-ship-line-backdrop" onClick={() => setOpen(false)} className="fixed inset-0 z-20" />
          {/* QC 2026-11-09 (#20): danh sách CHỈ truyền thông 2 hình thức giao — không chọn được (bỏ radio / tick / nền chọn). Đổi hình thức: biến thể `cards` */}
          <div
            id="pdp-ship-line-list"
            data-id="pdp-ship-line-list"
            role="list"
            aria-label="Các hình thức giao"
            className="absolute inset-x-0 top-[calc(100%+4px)] z-30 flex flex-col gap-1 rounded-xl bg-bg-surface p-1.5 shadow-cf-menu"
          >
            {(['standard', 'fast'] as const).map((m) => (
              <div key={m} role="listitem" data-id={`pdp-ship-line-${m}`} className="flex min-h-13 w-full items-center gap-1.5 rounded-lg px-2 py-1.5">
                {body(m)}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
