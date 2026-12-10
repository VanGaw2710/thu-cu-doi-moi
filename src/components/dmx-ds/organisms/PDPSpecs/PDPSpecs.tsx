'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { IconChevronRightLineMedium } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';
import { specSections } from '@/data/dmx-ds/coreflow/pdp';

interface PDPSpecsProps {
  product: CoreProduct;
  /** Mở sẵn popup bảng đầy đủ (demo) */
  defaultOpen?: boolean;
  /** `fixed` = popup phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  /** Nội dung lồng cuối khối — trang chi tiết đặt `PDPInfo` ("Thông tin sản phẩm") TRONG khối Thông số như prototype */
  children?: ReactNode;
}

/**
 * Khối "Thông số kỹ thuật" PDP: bento LUÔN đủ 5 ô thông số (QC 2026-11-12 #9 — thiếu ô chính thì lấy tiếp dòng bảng) + ô "Xem chi tiết" nền trắng viền mảnh
 * (QC 2026-11-02, trước nền xanh nhạt) — desktop 3 cột, mobile 2 cột (QC 2026-10-19). Nút đóng popup = X thường (không vòng tròn).
 * Popup bảng đầy đủ (QC 2026-10-20): desktop popup giữa màn hình 600px, cao 86vh tối đa 880, bo 24 (KHÔNG phải ngăn kéo) · mobile bottom sheet 92dvh — ảnh SP, dải tab nhóm dính đầu
 * (cuộn tới đâu tab sáng tới đó, bấm tab cuộn tới nhóm), Esc / nền / X để đóng. Bảng thông số THẬT (staging), nhóm theo `SPEC_GROUPS`.
 * Viết lại từ `pdp-specs` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI, 2026-10-28). CHƯA port: chip kích thước / khối lượng trên ảnh, thanh mini khi cuộn qua ảnh.
 */
export function PDPSpecs({ product: p, defaultOpen = false, position = 'fixed', children }: PDPSpecsProps) {
  const { groups, bento } = specSections(p);
  const [open, setOpen] = useState(defaultOpen);
  const [tab, setTab] = useState(groups[0]?.id ?? '');
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const onScroll = () => {
    const el = body.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + 56;
    const cur = [...el.querySelectorAll<HTMLElement>('[data-group]')].filter((g) => g.getBoundingClientRect().top <= top).pop();
    if (cur?.dataset.group && cur.dataset.group !== tab) setTab(cur.dataset.group);
  };
  const go = (id: string) => {
    setTab(id);
    body.current?.querySelector<HTMLElement>(`[data-group="${id}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  };

  if (!groups.length) return null;
  return (
    <section data-id="pdp-specs" className="rounded-cf-section bg-bg-surface p-lg text-text-primary">
      <h2 className="mb-sm text-lg font-semibold">Thông số kỹ thuật</h2>
      <div data-id="pdp-specs-bento" className="mt-sm grid grid-cols-2 gap-sm lg:grid-cols-3">
        {bento.map((r) => (
          <div key={r.label} data-id="pdp-specs-bento-item" className="flex min-h-18 min-w-0 flex-col justify-center gap-0.5 rounded-xl bg-cf-hover p-md ring-1 ring-border-light ring-inset">
            <span className="text-xs text-cf-ink-2">{r.label}</span>
            <span className="truncate text-sm font-semibold">{r.value}</span>
          </div>
        ))}
        <button
          type="button"
          data-id="pdp-specs-more"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="flex min-h-18 min-w-0 cursor-pointer items-center justify-center gap-xs rounded-xl bg-bg-surface p-md text-sm font-semibold text-link ring-1 ring-border-light ring-inset hover:bg-cf-hover"
        >
          Xem chi tiết
          <IconChevronRightLineMedium className="size-4" />
        </button>
      </div>
      {children}

      {open && (

        <div
          data-id="pdp-specs-dialog"
          onClick={() => setOpen(false)}
          className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-end justify-center bg-bg-inverse/45 md:items-center md:p-xl`}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Thông số kỹ thuật ${p.shortName}`}
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full flex-col overflow-hidden rounded-t-sheet bg-bg-surface md:max-h-220 md:max-w-150 md:rounded-dialog ${position === 'fixed' ? 'max-h-[92dvh] md:h-[86vh]' : 'max-h-[92%] md:h-[86%]'}`}
          >
            <div className="flex flex-none items-center justify-between gap-sm px-lg pt-md pb-sm">
              <div className="min-w-0 text-base font-semibold">Thông số kỹ thuật</div>
              <button type="button" data-id="pdp-specs-dialog-close" aria-label="Đóng" onClick={() => setOpen(false)} className="flex size-11 flex-none cursor-pointer items-center justify-center rounded-full">
                <CloseIcon className="size-5.5" />

              </button>
            </div>
            <div ref={body} onScroll={onScroll} data-id="pdp-specs-dialog-body" className="min-h-0 flex-1 overflow-y-auto pb-xl">
              <div data-id="pdp-specs-dialog-hero" className="flex items-center gap-md px-lg pb-md">
                <img src={p.image} alt="" aria-hidden className="size-20 flex-none object-contain" />
                <div className="text-sm font-semibold">{p.name}</div>
              </div>
              <div data-id="pdp-specs-dialog-tabs" role="tablist" className="no-scrollbar sticky top-0 z-1 flex gap-sm overflow-x-auto border-b border-border-light bg-bg-surface px-lg">
                {groups.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={g.id === tab}
                    data-id={`pdp-specs-dialog-tab-${g.id}`}
                    onClick={() => go(g.id)}
                    className={`min-h-11 flex-none cursor-pointer border-b-2 px-xs text-sm whitespace-nowrap ${g.id === tab ? 'border-selected font-semibold text-link' : 'border-transparent text-cf-ink-2'}`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              {groups.map((g) => (
                <div key={g.id} data-group={g.id} data-id={`pdp-specs-dialog-group-${g.id}`} className="scroll-mt-12 px-lg pt-lg">
                  <div className="mb-xs text-sm font-semibold">{g.label}</div>
                  {g.rows.map((r) => (
                    <div key={r.label} data-id="pdp-specs-dialog-row" className="grid grid-cols-[2fr_3fr] gap-md border-b border-border-light py-2.5 text-sm">
                      <span className="text-cf-ink-2">{r.label}</span>
                      <span className="wrap-anywhere">{r.value}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
