'use client';

import { useState } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconBell01Line, IconTruckLine, IconCheckCircleSolid } from '@/components/zen/atoms/Icon/icons';
import type { Tone } from '@/components/zen/lib/tones';

export function Demo() {
  const [count, setCount] = useState(3);
  const [tags, setTags] = useState(['Trả góp 0%', 'Freeship', 'Hàng mới']);
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4">
        <span className="relative inline-flex size-10 items-center justify-center rounded-full bg-bg-neutral-subtle">
          <Icon glyph={IconBell01Line} />
          {count > 0 && <Badge tone="red" variant="solid" size="xs" className="absolute -top-1 -right-2">{count}</Badge>}
        </span>
        <Button size="sm" level="tertiary" onClick={() => setCount((c) => c + 1)}>Thêm thông báo</Button>
        <Button size="sm" level="flat" onClick={() => setCount(0)}>Đọc hết</Button>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {tags.map((t) => (
          <Badge key={t} tone="accent" size="md" dot onRemove={() => setTags((x) => x.filter((y) => y !== t))}>{t}</Badge>
        ))}
        {tags.length === 0 && <Button size="xs" level="flat-accent" onClick={() => setTags(['Trả góp 0%', 'Freeship', 'Hàng mới'])}>Khôi phục</Button>}
      </div>
    </div>
  );
}

const TONES: Tone[] = ['accent', 'neutral', 'red', 'orange', 'yellow', 'brown', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'plum', 'pink', 'crimson'];

export function Themes() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((t) => <Badge key={t} tone={t} variant="solid">{t}</Badge>)}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((t) => <Badge key={t} tone={t} variant="subtle">{t}</Badge>)}
      </div>
      <div className="flex gap-2 rounded-2xl bg-bg-neutral-solid p-3">
        <Badge tone="inverse" variant="solid">Inverse</Badge>
        <Badge tone="on-color" variant="solid">On-Color</Badge>
        <Badge tone="on-color" variant="subtle">On-Color subtle</Badge>
      </div>
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge size="xs" tone="green" variant="solid">XSmall</Badge>
      <Badge size="sm" tone="green" dot>Small</Badge>
      <Badge size="md" tone="green" dot>Medium</Badge>
    </div>
  );
}

export function WithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Badge tone="green" icon={IconCheckCircleSolid}>Đã giao</Badge>
      <Badge tone="blue" icon={IconTruckLine} size="md">Giao 2h</Badge>
      <Badge tone="orange" dot>Chờ duyệt</Badge>
      <Badge tone="red" variant="solid" size="xs">99+</Badge>
      <Badge tone="neutral" onRemove={() => {}}>Có nút xoá</Badge>
    </div>
  );
}
