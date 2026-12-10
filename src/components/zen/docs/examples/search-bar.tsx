'use client';

import { useMemo, useState } from 'react';
import { SearchBar, type SearchSuggestion } from '@/components/zen/molecules/SearchBar/SearchBar';
import { IconLightning01Line, IconReceiptLine, IconSunLine } from '@/components/zen/atoms/Icon/icons';

/* DỰNG — danh mục mock của ZEN Store */
const CATALOG: SearchSuggestion[] = [
  { id: 'solar-1', label: 'Tấm pin mặt trời 450W', category: 'Năng lượng', icon: IconSunLine },
  { id: 'solar-2', label: 'Bộ lưu điện mặt trời 5kWh', category: 'Năng lượng', icon: IconLightning01Line },
  { id: 've-1', label: 'Vé xe buýt điện tháng', category: 'Giao thông', icon: IconReceiptLine },
  { id: 've-2', label: 'Vé tàu metro 1 lượt', category: 'Giao thông', icon: IconReceiptLine },
  { id: 'dien-1', label: 'Hoá đơn điện tháng 10', category: 'Hoá đơn', icon: IconReceiptLine },
  { id: 'dien-2', label: 'Điện kế thông minh', category: 'Năng lượng', icon: IconLightning01Line },
];
const fold = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

export function Demo() {
  const [q, setQ] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const suggestions = useMemo(() => CATALOG.filter((c) => fold(c.label).includes(fold(q.trim()))).slice(0, 6), [q]);
  return (
    <div className="flex w-full max-w-md flex-col gap-3 pb-64">
      <SearchBar
        value={q}
        onChange={setQ}
        suggestions={suggestions}
        recentSearches={['pin mặt trời', 'vé metro']}
        onSelectSuggestion={(s) => setPicked(s.label)}
        onSubmit={(v) => setPicked(`Tìm "${v}"`)}
        placeholder="Tìm sản phẩm, vé, hoá đơn…"
        dataId="sb-demo"
      />
      {picked && (
        <p key={picked} className="animate-fade-in text-body-small text-content-neutral-light" data-id="sb-demo-result">
          Đã chọn: <span className="font-medium text-content-neutral-strongest">{picked}</span>
        </p>
      )}
    </div>
  );
}

export function States() {
  const [a, setA] = useState('');
  const [b, setB] = useState('pin mặt trời');
  const [c, setC] = useState('');
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <SearchBar size="lg" value={a} onChange={setA} placeholder="Size lg" dataId="sb-lg" />
      <SearchBar size="md" value={b} onChange={setB} loading placeholder="Size md · đang tải" dataId="sb-loading" />
      <SearchBar size="sm" value={c} onChange={setC} disabled placeholder="Size sm · disabled" dataId="sb-disabled" />
    </div>
  );
}
