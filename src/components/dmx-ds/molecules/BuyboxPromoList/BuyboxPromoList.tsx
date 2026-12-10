'use client';

import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { IconChevronDownLine, IconChevronRightLineSmall, IconTicket01Line } from '@/components/dmx-ds/atoms/Icon/icons';
import { CORE_PROMO_PICKS } from '@/data/dmx-ds/coreflow';
import { CORE_PROMO_PROGS, inFrame, promoRows, type PromoProgram } from '@/data/dmx-ds/coreflow/promo';

interface BuyboxPromoListProps {
  /** Vị trí ưu đãi đang chọn trong nhóm chọn 1 (`picks`) */
  pick: number;
  onPick: (index: number) => void;
  /** @deprecated QC 2026-11-05: dải chọn 1 bỏ "Giá X" — prop giữ để nơi gọi cũ không vỡ, không còn dùng */
  total?: number;
  /** Nhóm chọn 1 (dòng 1). Mảng rỗng = SP không có nhóm chọn 1 → 3 dòng dành cho chương trình khác */
  picks?: { label: string; off: number; image?: string }[];
  /** Chương trình còn lại — component tự lọc (bỏ tiền có điều kiện + dịch vụ tặng kèm) / gom / xếp / cắt theo rule (`promoRows` ở `data/coreflow/promo.ts`) */
  programs?: PromoProgram[];
  /** Link "Xem chi tiết" · mọi dải KM (trừ dải chọn 1) — mở `BuyboxPromoSheet` (QC 2026-11-16 #8) */
  onViewAll?: () => void;
  /** Popup có dòng "Giảm thẳng" (SP có giá gạch) — chỉ để đếm số KM ở link "Xem chi tiết" cho khớp tiêu đề popup. Mặc định có */
  direct?: boolean;
  /** Id SP — nhớ đã mở danh sách chọn quà của SP này (ẩn dòng "Chọn quà khác"). Bỏ trống = dòng gợi ý luôn hiện (demo) */
  productId?: string;
  /** Mở sẵn danh sách "Chọn 1 trong 3" — biến thể tĩnh ở docs */
  defaultOpen?: boolean;
  /** Đã mở danh sách trước đó → không còn dòng "Chọn quà khác" — biến thể tĩnh ở docs */
  defaultSeen?: boolean;
  /** Ngày cuối dòng hạn áp dụng "Giá và khuyến mãi dự kiến áp dụng đến 23:59 | dd/mm" (QC 2026-11-24 #4). Bỏ trống = hôm nay (DỰNG, tính sau khi mount) · `null` = ẩn dòng */
  deadline?: string | null;
}

// QC 2026-10-27 (đợt 14): đã mở dropdown chọn quà của SP 1 lần → ẩn dòng "Chọn quà khác" cho SP đó (nhớ theo SP, tối đa 200 SP)
const SEEN_KEY = 'dmx-promo-pick-seen';
const readSeen = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(SEEN_KEY) || '[]') || [];
  } catch {
    return [];
  }
};

// QC 2026-11-02 (rule 4.2/4.3): quà chỉ khác màu gộp "{tên quà} (chọn màu)" trên dải · lựa chọn giảm tiền giữ nguyên nhãn
const giftName = (t: string) => t.replace(/^tặng\s+/i, '').replace(/\s+trị giá.*$/i, '').replace(/\s+màu\s+\S+$/i, '');

/**
 * Tự cuộn chữ các dải KM ĐỒNG BỘ (QC 2026-11-12 #12–13, prototype `promoTick`): mọi dải cùng tốc độ 30px/s, cùng 1 lượt, nghỉ 1,5s ở 2 đầu —
 * dải ngắn chạm cuối thì chờ dải dài nhất rồi cùng cuộn ngược. Khung cuộn được (ẩn thanh cuộn): khách vuốt / lăn / kéo chuột để tự đọc → tạm dừng tự cuộn 4s;
 * kéo chuột > 4px thì chặn click (không mở nhầm popup). Giảm chuyển động → không tự cuộn. Trước: CSS animation riêng từng dải (`animate-cf-promo-run`).
 */
function usePromoMarquee(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const SPEED = 0.03; // px / ms = 30px/s
    const REST = 1500;
    let raf = 0;
    let t0: number | null = null;
    let hold = 0;
    let dragged = false;
    const pause = () => {
      hold = performance.now() + 4000;
      t0 = null;
    };
    const onDown = (e: MouseEvent) => {
      const c = (e.target as HTMLElement).closest<HTMLElement>('[data-promo-clip]');
      if (!c || e.button !== 0) return;
      pause();
      const x0 = e.clientX;
      const s0 = c.scrollLeft;
      dragged = false;
      const mv = (ev: MouseEvent) => {
        if (Math.abs(ev.clientX - x0) > 4) dragged = true;
        c.scrollLeft = s0 - (ev.clientX - x0);
        pause();
      };
      window.addEventListener('mousemove', mv);
      window.addEventListener('mouseup', () => window.removeEventListener('mousemove', mv), { once: true });
    };
    const onClick = (e: MouseEvent) => {
      if (!dragged) return;
      e.stopPropagation();
      e.preventDefault();
      dragged = false;
    };
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (reduce.matches || now < hold) return;
      const clips = [...el.querySelectorAll<HTMLElement>('[data-promo-clip]')];
      const ov = clips.map((c) => Math.max(0, c.scrollWidth - c.clientWidth));
      const max = Math.max(0, ...ov);
      if (!max) return;
      const run = max / SPEED;
      if (t0 === null) t0 = now;
      const t = (now - t0) % (2 * (run + REST));
      const fwd = t < REST + run;
      const d = t < REST ? 0 : t < REST + run ? (t - REST) * SPEED : t < 2 * REST + run ? max : Math.max(0, max - (t - 2 * REST - run) * SPEED);
      clips.forEach((c, i) => {
        const x = fwd ? Math.min(ov[i], d) : Math.max(0, ov[i] - (max - d));
        if (Math.abs(c.scrollLeft - x) > 0.5) c.scrollLeft = x;
      });
    };
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('wheel', pause, { passive: true });
    el.addEventListener('mousedown', onDown);
    el.addEventListener('click', onClick, true);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('wheel', pause);
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('click', onClick, true);
    };
  }, [root]);
}

/**
 * 1 dải phiếu (Figma 11995:202055 · QC 2026-10-27 đợt 9–15): ô số 32 (số trong vòng trắng 22) · răng cưa 7×32 · thân gradient
 * đậm → nhạt, chữ trắng 13/18 đậm 700 — dài hơn khung thì tự cuộn (`usePromoMarquee`, QC 2026-11-12).
 */
function PromoStrip({ n, label, children }: { n: number; label: string; children?: ReactNode }) {
  return (
    <>
      {/* QC 2026-11-02: bo 6 góc trái ô số — dải chọn 1 thiếu bo dưới trái khi có dòng "Chọn quà khác" */}
      <span aria-hidden className="flex size-8 flex-none items-center justify-center rounded-l-cf-promo bg-cf-promo-tab">
        <span className="size-5.5 rounded-full bg-bg-surface text-center text-xs leading-5.5 font-bold text-cf-promo-tab">{n}</span>
      </span>
      <svg viewBox="0 0 7 32" className="block h-8 w-1.75 flex-none text-cf-promo-tab" aria-hidden>
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M0 0A3.5 3.5 0 0 0 7 0V32A3.5 3.5 0 0 0 0 32Z M3.5 6.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 14.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z M3.5 22.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2Z"
        />
      </svg>
      <span className="flex h-8 min-w-0 flex-1 items-center justify-between gap-sm rounded-r-cf-promo bg-linear-to-r from-cf-promo-tab via-action via-45% to-cf-promo-end pr-sm pl-1.5 text-cf-promo font-bold text-text-inverse">
        <span data-promo-clip className="no-scrollbar min-w-0 flex-1 cursor-grab overflow-x-auto overflow-y-hidden overscroll-x-contain">
          <span className="inline-block whitespace-nowrap">{label}</span>
        </span>
        {children}
      </span>
    </>
  );
}

/**
 * Khối Khuyến mãi buybox PDP: nền xanh nhạt bo 12 (QC 2026-10-27 đợt 14), các dải phiếu đánh số, chữ dải dài hơn khung thì trượt qua lại.
 * Rule khung (QC 2026-11-10 — BRD khung khuyến mãi 10/11, PO duyệt; thay thứ tự 7 mức QC 2026-11-02):
 * TỐI ĐA 3 dòng · dòng 1 = nhóm Chọn 1 (giảm tiền / chọn quà) CHỈ ghi lựa chọn đang chọn (mặc định Giảm tiền) · rồi Quà đi kèm → Phiếu mua hàng (gom 1 dòng
 * "Tặng N phiếu mua hàng · Cao nhất X") → May rủi (gom 1 dòng) → Mua nhiều / Khác (dòng chữ cuối khung — QC 2026-11-12 #7); quá chỗ thì CẮT, dòng 3 = KM thứ 3 (QC 2026-11-12 #5: bỏ dòng "Xem thêm M khuyến mãi").
 * QC 2026-11-16 (#8): khung chỉ là bản RÚT GỌN → link "Xem chi tiết" LUÔN hiện + MỌI dải (trừ dải chọn 1) là nút mở popup chi tiết.
 * KHÔNG hiện "Tiết kiệm ngay X". Thu cũ → `BuyboxCondPromo` · mua kèm ẩn · dịch vụ tặng kèm ra khỏi khung (TODO gộp vào Gói an tâm).
 * Dải chọn 1 bấm mở danh sách radio NỔI (ảnh quà / icon phiếu); dòng "Chọn quà khác" (animation trượt xuống) chỉ hiện tới khi mở danh sách lần đầu (nhớ theo SP).
 * Tách từ `PDPBuybox` (2026-10-28), viết lại từ `pdp-promo-block` trong `dmx/DMXPDPBuybox.dc.html` (cập nhật theo commit `0d8cd02`, 2026-11-10).
 */
export function BuyboxPromoList({
  pick,
  onPick,
  picks = CORE_PROMO_PICKS,
  programs = CORE_PROMO_PROGS,
  onViewAll,
  direct = true,
  productId,
  defaultOpen = false,
  defaultSeen = false,
  deadline,
}: BuyboxPromoListProps) {
  // Ngày hạn tính sau khi mount — tránh lệch ngày giữa server và trình duyệt
  const [day, setDay] = useState(deadline ?? '');
  useEffect(() => {
    if (deadline !== undefined) return setDay(deadline ?? '');
    const d = new Date();
    setDay(`${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`);
  }, [deadline]);
  const [open, setOpen] = useState(defaultOpen);
  // Mặc định hiện dòng gợi ý; đọc localStorage sau khi mount (tránh lệch SSR) — dòng gợi ý trễ 400ms mới trượt xuống nên không chớp
  const [seen, setSeen] = useState(defaultSeen || defaultOpen);
  const title = useRef<HTMLButtonElement>(null);
  const block = useRef<HTMLDivElement>(null);
  usePromoMarquee(block);

  useEffect(() => {
    if (productId) setSeen(readSeen().includes(productId));
  }, [productId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      title.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const toggle = () => {
    if (!open && !seen) {
      setSeen(true);
      if (productId) {
        const list = readSeen();
        try {
          if (!list.includes(productId)) localStorage.setItem(SEEN_KEY, JSON.stringify(list.concat(productId).slice(-200)));
        } catch {}
      }
    }
    setOpen(!open);
  };

  const hasPick = picks.length > 0;
  const picked = picks[Math.min(pick, picks.length - 1)];
  // QC 2026-11-05: dải chọn 1 KHÔNG ghi " · Giá X" nữa (thay QC 2026-11-02 rule 4.2) — giá cuối đã có ở dòng giá.
  // QC 2026-11-10 (đợt 2, PO — thay B2 "Đang chọn: … · hoặc …" của BRD 8.3): dải CHỈ ghi lựa chọn đang chọn
  const stripOf = (x: { label: string; off: number }) => {
    const colors = picks.filter((y) => !(y.off > 0) && giftName(y.label) === giftName(x.label)).length;
    return x.off > 0 ? x.label : giftName(x.label) + (colors > 1 ? ' (chọn màu)' : '');
  };
  const label = picked ? stripOf(picked) : '';
  const pickTitle = `Chọn 1 trong ${picks.length} ưu đãi`;
  const rows = promoRows(programs, hasPick);
  // Số KM = tiêu đề popup: chương trình trong khung (trừ mua nhiều / "Khác" — popup không có nhóm này) + dải chọn 1 + dòng chỉ ở popup (Giao hàng chọn 1 trong 2 · Giảm thẳng khi có giá gạch) — QC 2026-11-10: tiền có điều kiện không đếm
  const count = inFrame(programs).filter((x) => x.type !== 'KHAC' && x.type !== 'MUA_NHIEU').length + (hasPick ? 1 : 0) + 1 + (direct ? 1 : 0);

  if (!hasPick && !rows.length) return null;

  return (
    <div ref={block} data-id="pdp-promo-block" className="mt-xs rounded-lg bg-cf-promo-bg px-sm pt-xs pb-sm">
      {/* QC 2026-11-02 (đợt 4): link "Xem chi tiết" ở góc phải tiêu đề (thay "Xem tất cả") — QC 2026-11-16 (#8): LUÔN hiện. "Tiết kiệm ngay X" prototype ẩn (đợt 5) → không render */}
      <div className="flex items-center justify-between gap-sm">
        <span className="flex min-h-8 min-w-0 flex-1 items-center text-cf-promo font-semibold whitespace-nowrap">Khuyến mãi</span>
        <button
          type="button"
          data-id="pdp-promo-foot-link"
          aria-haspopup="dialog"
          aria-label={`Xem chi tiết ${count} khuyến mãi`}
          onClick={onViewAll}
          className="flex min-h-8 flex-none cursor-pointer items-center gap-0.5 pl-xs text-cf-promo font-semibold whitespace-nowrap text-link"
        >
          Xem chi tiết
          <IconChevronRightLineSmall className="size-3.5" />
        </button>
      </div>
      <div className="mt-xs flex flex-col gap-xs">
        {hasPick && (
        <div data-id="pdp-promo-pick" className="relative flex flex-col">
          {/* QC 2026-10-27 (đợt 14–15): dải 1 + dòng "Chọn quà khác" chung khung bo 6, không nền */}
          <div className="flex flex-col overflow-hidden rounded-cf-promo">
            <button
              ref={title}
              type="button"
              data-id="pdp-promo-pick-title"
              aria-expanded={open}
              aria-controls="pdp-promo-pick-list"
              aria-label={`Khuyến mãi 1, ${pickTitle.toLowerCase()}: ${label}`}
              onClick={toggle}
              className="flex min-h-8 w-full cursor-pointer items-stretch text-left"
            >
              <PromoStrip n={1} label={label}>
                {/* Chevron nét thay tam giác vẽ tay 8×8 (QC 2026-11-05: mọi tam giác → chevron) */}
                <IconChevronDownLine className={`size-4 flex-none transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
              </PromoStrip>
            </button>
            {!seen && (
              <button
                type="button"
                data-id="pdp-promo-pick-hint"
                aria-expanded={open}
                aria-controls="pdp-promo-pick-list"
                onClick={toggle}
                className="flex w-full animate-cf-promo-hint cursor-pointer items-center justify-center gap-sm overflow-hidden px-xs py-0.5 text-xs font-medium text-cf-promo-tab motion-reduce:animate-none"
              >
                Chọn quà khác
                <IconChevronDownLine className="size-4 flex-none" />
              </button>
            )}
          </div>
          {open && (
            <>
              <div data-id="pdp-promo-pick-backdrop" aria-hidden onClick={() => setOpen(false)} className="fixed inset-0 z-20" />
              <div
                id="pdp-promo-pick-list"
                data-id="pdp-promo-pick-list"
                role="radiogroup"
                aria-label={pickTitle}
                className="absolute top-full right-0 left-0 z-30 mt-xs flex animate-v2-fade flex-col gap-1.5 rounded-lg bg-bg-surface p-sm shadow-cf-promo-list"
              >
                <div className="px-0.5 pb-0.5 text-xs font-semibold text-cf-ink-2">{pickTitle}</div>
                {picks.map((x, i) => (
                  <button
                    key={x.label}
                    type="button"
                    role="radio"
                    aria-checked={i === pick}
                    data-id={`pdp-promo-pick-${i + 1}`}
                    onClick={() => {
                      onPick(i);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2.5 rounded-cf-promo-pick bg-bg-surface p-2.5 text-left ring-inset ${
                      i === pick ? 'ring-2 ring-action' : 'ring-1 ring-border-light'
                    }`}
                  >
                    <span aria-hidden className={`size-4 flex-none rounded-full bg-bg-surface ${i === pick ? 'border-5 border-action' : 'border border-control-border'}`} />
                    {/* QC 2026-11-03: ảnh quà trước nhãn · lựa chọn giảm tiền không có SP → icon phiếu. Bỏ dòng "Giá X" (dải ngoài đã có giá cuối) */}
                    {x.image ? (
                      <img data-id={`pdp-promo-pick-${i + 1}-img`} src={x.image} alt="" aria-hidden loading="lazy" className="size-10 flex-none rounded-md bg-bg-surface object-contain p-0.5 ring-1 ring-border-light ring-inset" />
                    ) : (
                      <span data-id={`pdp-promo-pick-${i + 1}-img`} aria-hidden className="flex size-10 flex-none items-center justify-center rounded-md bg-cf-promo-bg text-cf-promo-tab">
                        <IconTicket01Line className="size-5" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1 text-cf-promo font-medium">{x.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
        )}
        {/* QC 2026-11-16 (#8): MỌI dải là nút → mở popup chi tiết (trước: chỉ dòng gom PMH / may rủi). Icon dropdown CHỈ ở dải chọn quà (QC 2026-11-05) */}
        {rows.map((r) => (
          <button
            key={r.n}
            type="button"
            data-id="pdp-promo-item"
            aria-haspopup="dialog"
            onClick={onViewAll}
            className="flex min-h-8 w-full cursor-pointer items-stretch overflow-hidden rounded-cf-promo text-left"
          >
            <PromoStrip n={r.n} label={r.label} />
          </button>
        ))}
      </div>
      {/* QC 2026-11-24 (#4, PO): dòng hạn áp dụng cuối khung — ngày = hôm nay (DỰNG, chưa có hạn thật theo CTBH) */}
      {deadline !== null && day && (
        <div data-id="pdp-promo-deadline" className="mt-1.5 text-xs text-cf-ink-2">
          Giá và khuyến mãi dự kiến áp dụng đến 23:59 | {day}
        </div>
      )}
    </div>
  );
}
