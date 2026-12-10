'use client';

import Link from 'next/link';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconArrowRightLine, IconCommandLine, IconPaletteLine, IconZapLine, IconLayersThree01Line } from '@/components/zen/atoms/Icon/icons';

const STATS = [
  { icon: IconPaletteLine, value: '399', label: 'Semantic color · Light/Dark' },
  { icon: IconLayersThree01Line, value: '30', label: 'Component có animation' },
  { icon: IconZapLine, value: '1.585', label: 'Icon gốc từ .fig' },
  { icon: IconCommandLine, value: '5', label: 'Mode token chuyển tức thì' },
];

export function Overview() {
  return (
    <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
      {STATS.map((s, i) => (
        <div
          key={s.label}
          className="group/st animate-slide-up rounded-2xl border border-border-neutral-pale bg-bg-surface p-4 transition-all duration-(--motion-slow) ease-smooth hover:-translate-y-1 hover:shadow-bottom-2"
          style={{ animationDelay: `${i * 80}ms` }}
        >
          <span className="mb-6 inline-flex size-10 items-center justify-center rounded-full bg-bg-accent-subtle text-content-accent-base transition-transform duration-(--motion-base) ease-smooth group-hover/st:scale-110 group-hover/st:rotate-6">
            <Icon glyph={s.icon} />
          </span>
          <p className="text-heading-2 font-semibold">{s.value}</p>
          <p className="text-body-small text-content-neutral-light">{s.label}</p>
        </div>
      ))}
    </div>
  );
}

export function Workflow() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Link href="/design-system/zen-kaiz/button">
        <Button size="lg" trailingIcon={IconArrowRightLine}>Xem component đầu tiên</Button>
      </Link>
      <Link href="/design-system/zen-kaiz/color">
        <Button size="lg" level="tertiary">Foundation · Color</Button>
      </Link>
    </div>
  );
}
