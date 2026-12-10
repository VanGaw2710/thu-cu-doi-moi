'use client';

import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { useEffect, useState } from 'react';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { IconButton } from '@/components/dmx-ds/atoms/IconButton/IconButton';
import { IconSearchMdLine } from '@/components/dmx-ds/atoms/Icon/icons';
import type { ScenarioRestockEntry } from '@/data/dmx-ds/coreflow/scenario';

interface ScenarioRestockListProps {
  entries: ScenarioRestockEntry[];
  onClose: () => void;
  /** `fixed` = phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
}

/** Che số điện thoại, chỉ để 3 số cuối: "xxxxxxx136" */
const maskPhone = (p: string) => 'x'.repeat(Math.max(p.length - 3, 0)) + p.slice(-3);

/**
 * Bottom sheet danh sách khách đã đăng ký nhận tin hàng về: ô "Tìm theo số điện thoại" + nút "Tìm" · "N khách hàng đã đăng ký" ·
 * bảng 2 cột Tên khách hàng (tên + SĐT che 3 số cuối) | Trạng thái (Đã đăng ký + giờ). Hiện tối đa 8 dòng, nhiều hơn thì cuộn (sticky note Figma).
 * Tìm = khớp đúng SĐT đầy đủ (không lộ danh sách theo vài số). Esc / nền / X để đóng.
 * Viết theo Figma New Core 2026 › "Hàng sắp về" › popup danh sách (node 5377:172547) — 2026-11-03.
 */
export function ScenarioRestockList({ entries, onClose, position = 'fixed' }: ScenarioRestockListProps) {
  const [q, setQ] = useState('');
  const [applied, setApplied] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const rows = applied ? entries.filter((e) => e.phone === applied) : entries;

  return (
    <div data-id="pdp-scn-restock-list" onClick={onClose} className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-end justify-center bg-bg-inverse/45`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Danh sách khách đã đăng ký nhận thông tin"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-160 rounded-t-sheet bg-bg-surface px-lg pt-sm pb-xl"
      >
        <div className="flex justify-end">
          <IconButton dataId="pdp-scn-restock-list-close" label="Đóng" size="lg" onClick={onClose}>
            <CloseIcon className="size-5" />
          </IconButton>
        </div>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            setApplied(q);
          }}
          className="flex gap-sm"
        >
          <label className="flex min-h-10 flex-1 items-center gap-sm rounded-cf-btn-40 px-md ring-1 ring-border-light ring-inset">
            <IconSearchMdLine className="size-4 flex-none text-text-secondary" />
            <input
              data-id="pdp-scn-restock-list-search"
              inputMode="tel"
              value={q}
              onChange={(e) => {
                const next = e.target.value.replace(/\D/g, '').slice(0, 10);
                setQ(next);
                if (!next) setApplied('');
              }}
              placeholder="Tìm theo số điện thoại"
              aria-label="Tìm theo số điện thoại"
              className="min-w-0 flex-1 bg-transparent text-sm placeholder:text-text-secondary"
            />
          </label>
          <Button dataId="pdp-scn-restock-list-submit" type="submit" shape="scaled">
            Tìm
          </Button>
        </form>
        <p data-id="pdp-scn-restock-list-count" className="mt-md text-cf-promo">
          {applied ? (rows.length ? `Tìm thấy ${rows.length} khách hàng` : 'Không tìm thấy số điện thoại này') : `${entries.length} khách hàng đã đăng ký`}
        </p>
        <div className="mt-sm grid grid-cols-2 border-b border-border-light pb-xs text-cf-promo font-semibold">
          <span>Tên khách hàng</span>
          <span>Trạng thái</span>
        </div>
        {/* 8 dòng × 48px — quá 8 thì cuộn */}
        <ul data-id="pdp-scn-restock-list-rows" className="max-h-96 overflow-y-auto text-cf-promo text-cf-ink-2">
          {rows.map((r, i) => (
            <li key={i} className="grid h-12 grid-cols-2 content-center">
              <span>
                {r.name}
                <span className="block">{maskPhone(r.phone)}</span>
              </span>
              <span>
                Đã đăng ký
                <span className="block">{r.at}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
