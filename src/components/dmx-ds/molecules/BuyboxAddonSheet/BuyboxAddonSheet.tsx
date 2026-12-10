'use client';

import { useState } from 'react';
import { IconChevronDownLine, IconChevronUpLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { BottomSheet } from '@/components/dmx-ds/molecules/BottomSheet/BottomSheet';
import { AddonCard } from '@/components/dmx-ds/molecules/BuyboxAddons/BuyboxAddons';
import { ADDON_META, addonLock, addonTab, type AddonGroup } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxAddonSheetProps {
  /** Nhóm mua kèm (`addonGroups`) — nhóm `treo` (khung treo) không vào popup */
  groups: AddonGroup[];
  /** Món đang chọn trên trang — popup mở với bản NHÁP từ danh sách này */
  selected: string[];
  /** "Chọn sản phẩm" — trả danh sách nháp để trang áp vào khối Mua kèm + tổng tiền */
  onSubmit: (ids: string[]) => void;
  /** Đóng không lưu (X · nền · Esc · kéo) = huỷ nháp */
  onClose: () => void;
  /** Tab mở sẵn (nhãn tab, vd "Tai nghe Sony") — biến thể tĩnh ở docs. Bỏ trống = tab đầu */
  defaultTab?: string;
  /** `contained` = trong khung docs */
  position?: 'fixed' | 'contained';
}

const slug = (t: string) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/gi, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Mỗi nhóm hiện tối đa 3 SP, phần còn lại sau "Xem thêm N sản phẩm" (prototype `lim = 3`) */
const LIM = 3;

/**
 * Popup "Mua kèm khuyến mãi sốc" (Figma 11632:253618, QC 2026-11-09) mở từ "Xem thêm N sản phẩm" của khối Mua kèm (`BuyboxAddons onMore`). Khung `BottomSheet desktopPopup`.
 * QC 2026-11-16 (#1 + #2): BỎ tab "Gợi ý" — mở ở tab đầu · mỗi tab = [Ngành hàng] + [Hãng] kèm số SP (vd "Loa thanh LG (1)", "Tai nghe Sony (4)") vì mỗi hãng có chương trình KM riêng.
 * Trong tab: nhóm theo chương trình (tiêu đề 14/700 + chip "Chọn 1" / "Đã chọn 1/1") → tối đa 3 thẻ (cùng thẻ khối Mua kèm) + "Xem thêm N sản phẩm" / "Thu gọn".
 * Lựa chọn là NHÁP: "Chọn sản phẩm" mới áp; X / nền / Esc = huỷ. Đủ số lượng ngành / chương trình chọn 1 đã có SP → SP còn lại khoá + lý do (`addonLock`, KHÔNG tự đổi món).
 * Tab chip cao 36 bo tròn (chip lọc, như prototype). Viết lại từ `pdp-addon-popup` trong `dmx/DMXPDPBuybox.dc.html` + `addon-data.js` (DMX-AI-UI run-b05da5, QC 2026-11-16).
 */
export function BuyboxAddonSheet({ groups, selected, onSubmit, onClose, defaultTab, position = 'fixed' }: BuyboxAddonSheetProps) {
  const rest = groups.filter((g) => g.id !== 'treo');
  const [draft, setDraft] = useState<string[]>(selected);
  const [exp, setExp] = useState<Record<string, boolean>>({});
  const names = [...new Set(rest.map(addonTab))];
  const [tab, setTab] = useState(defaultTab && names.includes(defaultTab) ? defaultTab : names[0]);
  const isOn = (x: { id: string }) => draft.includes(x.id);
  const lockOf = (g: AddonGroup, id: string) => (draft.includes(id) ? '' : addonLock(rest, g, isOn));
  const pick = (g: AddonGroup, id: string) => {
    if (draft.includes(id)) setDraft(draft.filter((x) => x !== id));
    else if (!lockOf(g, id)) setDraft([...draft, id]);
  };

  return (
    <BottomSheet
      title="Mua kèm khuyến mãi sốc"
      onClose={onClose}
      position={position}
      dataId="pdp-addon-popup"
      desktopPopup
      footer={
        <div className="flex items-center justify-end gap-md">
          <span data-id="pdp-addon-popup-count" aria-live="polite" className="min-w-0 text-cf-promo text-cf-ink-2">
            Đã chọn: {draft.length} sản phẩm
          </span>
          {/* Nút có chữ cao 44 → bo 12 (Core Flow không pill) */}
          <button type="button" data-id="pdp-addon-popup-submit" onClick={() => onSubmit(draft)} className="min-h-11 flex-none cursor-pointer rounded-lg bg-action px-5 text-base font-semibold text-text-inverse hover:bg-action-hover">
            Chọn sản phẩm
          </button>
        </div>
      }
    >
      <div data-id="pdp-addon-popup-tabs" role="tablist" aria-label="Ngành hàng mua kèm" className="no-scrollbar sticky top-0 z-1 -mx-lg flex gap-sm overflow-x-auto bg-bg-surface px-lg pb-md border-b border-border-light">
        {names.map((t) => {
          const n = rest.filter((g) => addonTab(g) === t).reduce((a, g) => a + g.items.length, 0);
          const on = t === tab;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={on}
              data-id={`pdp-addon-popup-tab-${slug(t)}`}
              onClick={() => setTab(t)}
              className={`min-h-9 flex-none cursor-pointer rounded-full px-3.5 text-cf-promo whitespace-nowrap ring-1 ring-inset ${on ? 'bg-brand-subtle font-semibold text-link ring-action' : 'bg-bg-surface font-medium text-cf-ink-2 ring-cf-chip-border'}`}
            >
              {t} ({n})
            </button>
          );
        })}
      </div>
      <div data-id="pdp-addon-popup-body" className="flex flex-col gap-lg pt-md">
        {rest
          .filter((g) => addonTab(g) === tab)
          .map((g) => {
            const open = !!exp[g.id];
            const picked = g.items.filter(isOn).length;
            const shown = open ? g.items : g.items.slice(0, LIM).concat(g.items.slice(LIM).filter(isOn));
            const hid = g.items.length - shown.length;
            const promo = ADDON_META[g.id]?.promo ?? g.title;
            const Chev = open ? IconChevronUpLine : IconChevronDownLine;
            return (
              <div key={g.id} data-id={`pdp-addon-popup-group-${g.id}`} role="group" aria-label={promo} className="flex flex-col gap-sm">
                <div data-id={`pdp-addon-popup-group-${g.id}-head`} className="flex items-center justify-between gap-sm">
                  <span className="min-w-0 text-sm font-bold">{promo}</span>
                  <span
                    data-id={`pdp-addon-popup-group-${g.id}-badge`}
                    className={`flex h-5 flex-none items-center rounded-full px-sm text-xs font-semibold whitespace-nowrap ${picked ? 'bg-action text-text-inverse' : 'bg-bg-surface text-link ring-1 ring-action ring-inset'}`}
                  >
                    {g.single ? (picked ? `Đã chọn ${picked}/1` : 'Chọn 1') : picked ? `Đã chọn ${picked}` : 'Chọn nhiều'}
                  </span>
                </div>
                {shown.map((i) => (
                  <AddonCard key={i.id} dataId={`pdp-addon-popup-item-${i.id}`} item={i} single={false} on={isOn(i)} lock={lockOf(g, i.id)} onClick={() => pick(g, i.id)} />
                ))}
                {g.items.length > LIM && (open || hid > 0) && (
                  <button
                    type="button"
                    data-id={`pdp-addon-popup-group-${g.id}-more`}
                    aria-expanded={open}
                    onClick={() => setExp({ ...exp, [g.id]: !open })}
                    className="flex min-h-9 cursor-pointer items-center gap-xs self-center rounded-md bg-bg-surface px-lg text-cf-promo font-medium text-link ring-1 ring-cf-chip-border ring-inset hover:bg-cf-hover"
                  >
                    {open ? 'Thu gọn' : `Xem thêm ${hid} sản phẩm`}
                    <Chev className="size-4" />
                  </button>
                )}
              </div>
            );
          })}
      </div>
    </BottomSheet>
  );
}
