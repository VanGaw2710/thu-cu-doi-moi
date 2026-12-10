'use client';

import { useState, type ReactNode } from 'react';
import { IconCheckLine, IconGift01Line, IconPercent01Line, IconStars01Line, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import type { IconComponent } from '@/components/dmx-ds/atoms/Icon/Icon';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { CORE_PROMO_PICKS, fmtPrice } from '@/data/dmx-ds/coreflow';
import { CORE_PROMO_PROGS, inFrame, type PromoProgram } from '@/data/dmx-ds/coreflow/promo';
import { SHIP_PICKS } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxPromoSheetProps {
  /** % đã giảm + giá niêm yết — dòng "Giảm thẳng" của nhóm Giảm ngay / Chọn quà. 0 = không có dòng này */
  discount?: number;
  listPrice?: number;
  /** Nhóm chọn 1 — cùng mảng với `BuyboxPromoList`. Rỗng = không có dải chọn */
  picks?: { label: string; off: number; image?: string }[];
  /** Ưu đãi đang chọn trong nhóm chọn 1 — đổi ở đây là đổi luôn trên buybox */
  pick?: number;
  onPick?: (i: number) => void;
  /** Chương trình KM — cùng mảng với `BuyboxPromoList`. Tiền có điều kiện + dịch vụ tặng kèm tự bị lọc */
  programs?: PromoProgram[];
  /** Hiện dải "Giao hàng · chọn 1 trong 2" (DỰNG, chưa nối bảng phí) trong nhóm Giảm ngay / Chọn quà. Mặc định bật như prototype ngành dựng */
  shipPick?: boolean;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = nằm trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  onClose: () => void;
}

/** Màu từng nhóm (prototype GTONE, QC 2026-11-04 + 11-10): ô icon + chip đếm + tick. Map tĩnh — class ghép động không sinh CSS */
const TONE: Record<string, { Icon: IconComponent; ink: string; tint: string }> = {
  cash: { Icon: IconPercent01Line, ink: 'text-price', tint: 'bg-error-bg' },
  gift: { Icon: IconGift01Line, ink: 'text-promo-pick-text', tint: 'bg-promo-pick-bg' },
  pmh: { Icon: IconTicket01Line, ink: 'text-link', tint: 'bg-brand-subtle' },
  lucky: { Icon: IconStars01Line, ink: 'text-cf-lucky', tint: 'bg-cf-lucky-bg' },
};

function Radio({ on }: { on: boolean }) {
  return <span aria-hidden className={`size-4 flex-none rounded-full bg-bg-surface ${on ? 'border-5 border-action' : 'border border-rating-empty'}`} />;
}

const radioRow = (on: boolean) =>
  `flex w-full cursor-pointer items-center gap-2.5 rounded-xl p-2.5 text-left ring-inset ${on ? 'bg-brand-tint ring-[1.5px] ring-action' : 'bg-bg-surface ring-1 ring-border-light'}`;

interface Sub {
  id: string;
  chip: string;
  body: ReactNode;
}

/** 1 thẻ nhóm: ô icon màu nhóm · tiêu đề 15 + mô tả 12 · chip "N ưu đãi" · nhóm con ngăn đường kẻ (nhãn nhóm con chỉ khi ≥ 2 nhóm con) */
function Group({ id, tone, title, desc, n, subs }: { id: string; tone: keyof typeof TONE; title: string; desc: string; n: number; subs: Sub[] }) {
  const t = TONE[tone];
  return (
    <section data-id={id} aria-label={title} className="flex flex-col overflow-hidden rounded-2xl bg-bg-surface ring-1 ring-border-light ring-inset">
      <div className="flex items-center gap-2.5 px-md pt-md pb-2.5">
        <span aria-hidden className={`flex size-8 flex-none items-center justify-center rounded-lg ${t.tint} ${t.ink}`}>
          <t.Icon className="size-4.5" />
        </span>
        <span className="flex min-w-0 flex-1 flex-col gap-0.5">
          <span className="text-cf-promo-group font-semibold">{title}</span>
          <span className="text-xs text-text-secondary">{desc}</span>
        </span>
        <span className={`flex-none rounded-full px-sm py-0.5 text-xs font-semibold ${t.tint} ${t.ink}`}>{n} ưu đãi</span>
      </div>
      {subs.map((sb) => (
        <div key={sb.id} data-id={sb.id} className="flex flex-col gap-sm border-t border-border-light px-md pt-2.5 pb-md">
          {subs.length > 1 && <span className="text-xs font-semibold text-text-secondary">{sb.chip}</span>}
          {sb.body}
        </div>
      ))}
    </section>
  );
}

function Ticks({ items, ink }: { items: { label: string; note?: string }[]; ink: string }) {
  return items.map((x) => (
    <div key={x.label} className="flex items-start gap-sm">
      <IconCheckLine aria-hidden className={`mt-0.5 size-3.5 flex-none ${ink}`} />
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{x.label}</div>
        {x.note && <div className="text-xs text-text-secondary">{x.note}</div>}
      </div>
    </div>
  ));
}

/**
 * Popup "Khuyến mãi được nhận" (link "Xem chi tiết" / mọi dải KM của `BuyboxPromoList` — QC 2026-11-16 #8): khung `BottomSheet desktopPopup` — mobile trượt từ đáy,
 * desktop hộp giữa 480; bấm nền / X / Esc / kéo thanh nắm để đóng; header dính khi cuộn.
 * QC 2026-11-10 (BRD khung KM 10/11, PO duyệt A3): chia đúng 4 nhóm theo thứ tự khung, nhóm rỗng ẩn —
 * 1. Giảm ngay / Chọn quà (Giảm thẳng · Chọn 1 trong N · Giao hàng chọn 1 trong 2) · 2. Quà đi kèm · 3. Phiếu mua hàng (Liên quan sản phẩm → Ngành khác) · 4. Cơ hội trúng thưởng (QC 2026-11-16 #3–4: trước "May rủi").
 * Bỏ nhóm "Giao hàng" riêng (gộp vào Giảm ngay — BR-KM-11) và "Khuyến mãi khác" (tiền có điều kiện → `BuyboxCondPromo` · thanh toán → `BuyboxPaymentPromos` · dòng truyền thông bỏ).
 * Mỗi nhóm 1 thẻ (QC 2026-11-04): ô icon màu nhóm · tiêu đề · đếm số ưu đãi · tick màu nhóm.
 * Tách từ `PDPBuybox` (2026-10-28), viết lại từ `pdp-promo-sheet` trong `dmx/DMXPDPBuybox.dc.html` (commit `0d8cd02`).
 */
export function BuyboxPromoSheet({
  discount = 0,
  listPrice = 0,
  picks = CORE_PROMO_PICKS,
  pick = 0,
  onPick,
  programs = CORE_PROMO_PROGS,
  shipPick = true,
  position = 'fixed',
  onClose,
}: BuyboxPromoSheetProps) {
  const [ship, setShip] = useState(0);
  const list = inFrame(programs);
  const gift = list.filter((x) => x.type === 'QUA');
  const pmhRel = list.filter((x) => x.type === 'PMH' && x.rel);
  const pmhOther = list.filter((x) => x.type === 'PMH' && !x.rel);
  const lucky = list.filter((x) => x.type === 'TRUNG_THUONG');
  const pickTitle = `Chọn 1 trong ${picks.length}`;

  const cash: Sub[] = [
    ...(discount > 0
      ? [{ id: 'pdp-promo-cash-direct', chip: 'Giảm thẳng', body: <Ticks ink={TONE.cash.ink} items={[{ label: `Giảm ${discount}% so với giá niêm yết ${fmtPrice(listPrice)}`, note: 'đã trừ thẳng vào giá bán' }]} /> }]
      : []),
    ...(picks.length
      ? [
          {
            id: 'pdp-promo-gift-pick',
            chip: pickTitle,
            body: (
              <div data-id="pdp-promo-sheet-pick" role="radiogroup" aria-label={`${pickTitle} ưu đãi`} className="flex flex-col gap-1.5">
                {picks.map((x, i) => (
                  <button key={x.label} type="button" role="radio" aria-checked={i === pick} data-id={`pdp-promo-sheet-pick-${i + 1}`} onClick={() => onPick?.(i)} className={radioRow(i === pick)}>
                    <Radio on={i === pick} />
                    <span className="min-w-0 flex-1 text-cf-promo font-medium">{x.label}</span>
                  </button>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(shipPick
      ? [
          {
            id: 'pdp-promo-ship-pick',
            chip: 'Giao hàng · chọn 1 trong 2',
            body: (
              <div data-id="pdp-promo-sheet-ship" role="radiogroup" aria-label="Ưu đãi giao hàng, chọn 1 trong 2" className="flex flex-col gap-1.5">
                {SHIP_PICKS.map(([label, note], i) => (
                  <button key={label} type="button" role="radio" aria-checked={i === ship} data-id={`pdp-promo-sheet-ship-${i + 1}`} onClick={() => setShip(i)} className={radioRow(i === ship)}>
                    <Radio on={i === ship} />
                    <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                      <span className="text-cf-promo font-medium">{label}</span>
                      <span className="text-xs text-text-secondary">{note}</span>
                    </span>
                  </button>
                ))}
              </div>
            ),
          },
        ]
      : []),
  ];
  const pmh: Sub[] = [
    ...(pmhRel.length ? [{ id: 'pdp-promo-pmh-rel', chip: 'Liên quan sản phẩm', body: <Ticks ink={TONE.pmh.ink} items={pmhRel} /> }] : []),
    ...(pmhOther.length ? [{ id: 'pdp-promo-pmh-other', chip: 'Ngành khác', body: <Ticks ink={TONE.pmh.ink} items={pmhOther} /> }] : []),
  ];
  const count = (discount > 0 ? 1 : 0) + (picks.length ? 1 : 0) + (shipPick ? 1 : 0) + gift.length + pmhRel.length + pmhOther.length + lucky.length;

  return (
    <BottomSheet
      title={`Khuyến mãi được nhận (${count})`}
      description="Tất cả ưu đãi đang áp cho máy này tại khu vực bạn chọn."
      onClose={onClose}
      position={position}
      dataId="pdp-promo-sheet"
      desktopPopup
    >
      <div className="flex flex-col gap-md">
        {cash.length > 0 && (
          <Group
            id="pdp-promo-group-cash"
            tone="cash"
            title="Giảm ngay / Chọn quà"
            desc="Trừ thẳng vào giá, hoặc chọn 1 trong các ưu đãi"
            n={cash.length}
            subs={cash}
          />
        )}
        {gift.length > 0 && (
          <Group
            id="pdp-promo-group-gift"
            tone="gift"
            title="Quà đi kèm"
            desc="Tặng kèm khi mua, không cần chọn"
            n={gift.length}
            subs={[{ id: 'pdp-promo-gift-single', chip: 'Quà tặng', body: <Ticks ink={TONE.gift.ink} items={gift} /> }]}
          />
        )}
        {pmh.length > 0 && <Group id="pdp-promo-group-pmh" tone="pmh" title="Phiếu mua hàng" desc="Dùng cho lần mua sau" n={pmhRel.length + pmhOther.length} subs={pmh} />}
        {lucky.length > 0 && (
          <Group
            id="pdp-promo-group-lucky"
            tone="lucky"
            title="Cơ hội trúng thưởng"
            desc="Có cơ hội nhận được giải thưởng bất ngờ"
            n={lucky.length}
            subs={[{ id: 'pdp-promo-lucky', chip: 'Trúng thưởng', body: <Ticks ink={TONE.lucky.ink} items={lucky} /> }]}
          />
        )}
      </div>
    </BottomSheet>
  );
}
