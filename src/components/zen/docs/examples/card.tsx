'use client';

import { useState } from 'react';
import { Card, type CardTheme } from '@/components/zen/molecules/Card/Card';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconHeartLine, IconHeartSolid, IconStar01Solid, IconArrowUpRightLine, IconCheckCircleSolid } from '@/components/zen/atoms/Icon/icons';

export function Demo() {
  const [liked, setLiked] = useState(false);
  return (
    <Card appearance="shadow" spacing="sm" interactive className="w-64" dataId="card-product">
      <div className="relative overflow-hidden rounded-base">
        <img src="/zen/images/3.jpg" alt="Giày sneaker" className="aspect-square w-full object-cover transition-transform duration-(--motion-slower) ease-standard hover:scale-105" />
        <span className="absolute top-2 right-2">
          <IconButton size="sm" level="tertiary" icon={liked ? IconHeartSolid : IconHeartLine} label="Yêu thích" onClick={() => setLiked((l) => !l)} className={liked ? 'animate-pop text-content-negative-light' : ''} />
        </span>
      </div>
      <p className="mt-1 line-clamp-2 text-body-base font-medium">Giày Sneaker ZEN Runner bản giới hạn</p>
      <div className="flex items-center gap-1 text-body-small text-content-neutral-light">
        <Icon glyph={IconStar01Solid} size={16} className="text-content-warning-light" /> 4,8 · Đã bán 1,2k
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-subheading font-semibold text-content-negative-light">1.990.000đ</span>
        <span className="text-body-small text-content-neutral-light line-through">2.490.000đ</span>
      </div>
      <Button block size="sm">Mua ngay</Button>
    </Card>
  );
}

export function Themes() {
  const themes: CardTheme[] = ['default', 'pale', 'border', 'shadow', 'semi-pale'];
  return (
    <div className="grid w-full grid-cols-2 gap-4 rounded-2xl bg-bg-canvas p-4 md:grid-cols-5">
      {themes.map((t) => (
        <Card key={t} appearance={t} spacing="sm" interactive>
          <p className="text-body-base font-semibold">{t}</p>
          <p className="text-body-small text-content-neutral-light">appearance={t}</p>
        </Card>
      ))}
    </div>
  );
}

const LEAVES = [
  { id: 'annual', title: 'Phép năm', value: 15 },
  { id: 'sick', title: 'Nghỉ ốm', value: 12 },
  { id: 'unpaid', title: 'Không lương', value: 5 },
];

export function Metric() {
  const [active, setActive] = useState('annual');
  return (
    <div className="grid w-full gap-4 rounded-2xl bg-bg-canvas p-4 sm:grid-cols-3">
      {LEAVES.map((l) => (
        <Card key={l.id} selected={active === l.id} onClick={() => setActive(l.id)} dataId={`card-leave-${l.id}`}>
          <div className="flex items-center justify-between">
            <span className="text-subheading font-semibold">{l.title}</span>
            <Icon glyph={active === l.id ? IconCheckCircleSolid : IconArrowUpRightLine} className="text-content-neutral-light" />
          </div>
          <span className="mt-4 text-heading-1 font-semibold">{l.value}</span>
          <span className="text-body-small text-content-neutral-light">ngày còn lại</span>
        </Card>
      ))}
    </div>
  );
}

export function Spacing() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4 rounded-2xl bg-bg-canvas p-4">
      <Card spacing="md" className="w-56"><p className="font-semibold">Medium</p><p className="text-body-small text-content-neutral-light">pad 24 · bo 24</p></Card>
      <Card spacing="sm" className="w-56"><p className="font-semibold">Small</p><p className="text-body-small text-content-neutral-light">pad 16 · bo 16</p></Card>
      <Card spacing="md" selected className="w-56"><p className="font-semibold">Active</p><p className="text-body-small text-content-neutral-light">viền 2px Active/Neutral</p></Card>
    </div>
  );
}
