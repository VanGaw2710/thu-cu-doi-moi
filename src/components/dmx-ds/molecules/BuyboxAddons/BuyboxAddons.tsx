import { IconCheckLine, IconChevronRightLineMedium, IconInfoCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { addonLock, type AddonGroup, type AddonItem } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxAddonsProps {
  /** Nhóm mua kèm (`addonGroups(product, size)`): `treo` = thẻ khung treo trong khối dịch vụ · nhóm còn lại = khối "Mua kèm cho máy này" */
  groups: AddonGroup[];
  /** Id món đang chọn */
  selected: string[];
  onToggle: (group: AddonGroup, item: AddonItem) => void;
  /** wall = chỉ thẻ khung treo (gắn dưới Gói dịch vụ) · context = khối "Mua kèm cho máy này" (các nhóm khác) */
  part: 'wall' | 'context';
  /** Ghi chú trạng thái — vd đổi cỡ màn nên đã bỏ khung treo đã chọn */
  note?: string;
  /** "Xem thêm N sản phẩm ›" — mở popup `BuyboxAddonSheet` (QC 2026-11-09). Bỏ trống = chữ chỉ trình bày */
  onMore?: () => void;
}

export const pctOf = (i: AddonItem) => (i.original && i.original > i.price ? Math.floor((1 - i.price / i.original) * 100) : 0);

/** Thẻ SP mua kèm — dùng chung khối Mua kèm + popup (QC 2026-11-10: popup cùng card section) */
export function AddonCard({
  item,
  on,
  single,
  onClick,
  dataId,
  prefix = '',
  lock = '',
}: {
  item: AddonItem;
  on: boolean;
  single: boolean;
  onClick: () => void;
  dataId: string;
  prefix?: string;
  /** Lý do khoá (đã đủ số SP của ưu đãi chọn 1) — thẻ mờ, không bấm được (QC 2026-11-09 note AI) */
  lock?: string;
}) {
  const pct = pctOf(item);
  return (
    <button
      type="button"
      data-id={dataId}
      role={single ? 'radio' : 'checkbox'}
      aria-checked={on}
      aria-disabled={!!lock}
      onClick={lock ? undefined : onClick}
      className={`flex min-h-14 w-full items-start gap-2.5 rounded-xl bg-bg-surface p-md text-left ring-inset transition-[box-shadow,opacity] ${on ? 'ring-2 ring-action' : 'ring-1 ring-border-light'} ${lock ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
    >
      <span
        aria-hidden
        data-id={`${dataId}-check`}
        className={`mt-0.5 flex size-4 flex-none items-center justify-center text-text-inverse ${single ? `rounded-full ${on ? 'border-5 border-action' : 'border border-cf-chip-border'}` : `rounded-sm ${on ? 'bg-action' : 'border border-cf-chip-border bg-bg-surface'}`}`}
      >
        {on && !single && <IconCheckLine className="size-3" />}
      </span>
      {item.image && <img data-id={`${dataId}-thumb`} src={item.image} alt="" aria-hidden loading="lazy" className="size-14 flex-none rounded-md bg-bg-surface object-contain p-0.5" />}
      <span data-id={`${dataId}-info`} className="flex min-w-0 flex-1 flex-col gap-xs self-stretch">
        <span data-id={`${dataId}-name`} className="line-clamp-2 text-sm leading-4.5 font-semibold">
          {item.name}
        </span>
        <span data-id={`${dataId}-price`} className="mt-auto flex flex-wrap items-baseline gap-1.5">
          <span className="text-cf-promo font-semibold">
            {prefix}
            {fmtPrice(item.price)}
          </span>
          {pct > 0 && (
            <>
              <span className="text-xs text-text-secondary line-through">{fmtPrice(item.original!)}</span>
              <span className="text-xs font-semibold text-price">-{pct}%</span>
            </>
          )}
        </span>
        {lock && (
          <span data-id={`${dataId}-lock`} className="text-xs text-cf-ink-2">
            {lock}
          </span>
        )}
      </span>
    </button>
  );
}

/** Tối đa 3 SP ở MỌI cỡ màn (QC 2026-11-10, trước: mobile 3 · desktop 7) */
const ADDON_MAX = 3;

/**
 * Mua kèm đúng ngữ cảnh (F35, BRD 03). `wall` = thẻ khung treo (chọn 1) dưới Gói dịch vụ · `context` = khối Mua kèm dưới buybox.
 * Khối Mua kèm dựng lại theo Figma "New Core - Update 2026" › Block mua kèm (QC 2026-11-09 / 11-10, prototype `pdp-addon-context`):
 * tiêu đề cùng style "Thông số kỹ thuật" (`PDPSpecs` text-lg 600, bỏ icon) "Mua kèm tiết kiệm đến X%" desktop / "Mua kèm sản phẩm giảm đến X%" mobile — X = % giảm cao nhất (đỏ) ·
 * danh sách PHẲNG (bỏ tiêu đề nhóm) tối đa 3 SP: ≥ 2 chương trình → SP đầu của 3 chương trình đầu · 1 chương trình → 3 SP đầu; SP đã chọn ngoài danh sách nối ngay dưới ·
 * ô chọn vuông 16 cho mọi thẻ · SP cùng ưu đãi chọn 1 bị khoá khi đã chọn đủ (mờ + lý do) · "Xem thêm N sản phẩm ›" dạng text button.
 * Thẻ: ô chọn · ảnh 56 · tên 2 dòng · giá + giá gạch + % đỏ. Giá mua kèm chỉ áp khi mua cùng máy.
 * Viết lại từ `pdp-wall-addon` + `pdp-addon-context` trong `dmx/DMXPDPBuybox.dc.html` + `addon-data.js` (DMX-AI-UI, 2026-10-28 · đồng bộ 2026-11-10).
 * QC 2026-11-16 (#2): mỗi hãng 1 chương trình (nhóm `lt-{hãng}` / `tn-{hãng}`), mỗi chương trình chọn 1. Khoá theo `addonLock`: ngành đủ số lượng khai báo, hoặc chương trình chọn 1 đã có SP.
 * "Xem thêm N sản phẩm" mở popup `BuyboxAddonSheet` (`onMore`).
 */
export function BuyboxAddons({ groups, selected, onToggle, part, note, onMore }: BuyboxAddonsProps) {
  if (part === 'wall') {
    const g = groups.find((x) => x.id === 'treo');
    const it = g?.items[0];
    if (!g || !it) return null;
    return <AddonCard dataId="pdp-wall-addon" item={it} single={false} on={selected.includes(it.id)} onClick={() => onToggle(g, it)} prefix="+" />;
  }
  const rest = groups.filter((x) => x.id !== 'treo');
  if (!rest.length) return null;
  const all = rest.flatMap((g) => g.items.map((i) => ({ g, i })));
  const lead = rest.length >= 2 ? rest.slice(0, ADDON_MAX).map((g) => all.find((x) => x.g === g)!) : all.slice(0, ADDON_MAX);
  const shown = lead.concat(all.filter((x) => selected.includes(x.i.id) && !lead.includes(x)));
  const hidden = all.length - shown.length;
  const best = Math.max(0, ...all.map((x) => pctOf(x.i)));
  // Ngành đủ số lượng / ưu đãi chọn 1 đã có SP → SP còn lại khoá (prototype F35.lockReason — khách bỏ chọn món cũ rồi mới chọn món khác)
  const lockOf = (g: AddonGroup, i: AddonItem) => (selected.includes(i.id) ? '' : addonLock(rest, g, (x) => selected.includes(x.id)));
  return (
    <section data-id="pdp-addon-context" className="flex flex-col gap-sm rounded-cf-section bg-bg-surface p-lg">
      <div data-id="pdp-addon-head">
        <h2 data-id="pdp-addon-title" className="text-lg font-semibold">
          {best > 0 ? (
            <>
              <span className="hidden lg:inline">Mua kèm tiết kiệm đến </span>
              <span className="lg:hidden">Mua kèm sản phẩm giảm đến </span>
              <span data-id="pdp-addon-title-pct" className="text-price">
                {best}%
              </span>
            </>
          ) : (
            'Mua kèm cho máy này'
          )}
        </h2>
      </div>
      {note && (
        <div role="status" className="flex gap-sm rounded-xl bg-warning-bg px-md py-2.5 text-cf-promo">
          <IconInfoCircleLine className="mt-px size-4 flex-none text-warning-text" />
          <span>{note}</span>
        </div>
      )}
      <div data-id="pdp-addon-list" role="group" aria-label="Sản phẩm mua kèm" className="flex flex-col gap-sm">
        {shown.map(({ g, i }) => (
          <AddonCard key={i.id} dataId="pdp-addon-item" item={i} single={false} on={selected.includes(i.id)} lock={lockOf(g, i)} onClick={() => onToggle(g, i)} />
        ))}
      </div>
      {hidden > 0 &&
        (onMore ? (
          <button type="button" data-id="pdp-addon-more" aria-haspopup="dialog" onClick={onMore} className="flex min-h-8 cursor-pointer items-center gap-0.5 self-center py-xs text-sm font-medium text-link hover:underline">
            Xem thêm {hidden} sản phẩm
            <IconChevronRightLineMedium className="size-4 flex-none" />
          </button>
        ) : (
          <span data-id="pdp-addon-more" className="flex min-h-8 items-center gap-0.5 self-center py-xs text-sm font-medium text-link">
            Xem thêm {hidden} sản phẩm
            <IconChevronRightLineMedium className="size-4 flex-none" />
          </span>
        ))}
    </section>
  );
}
