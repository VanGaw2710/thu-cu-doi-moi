'use client';

import { useState } from 'react';
import { Avatar, AvatarGroup, type AvatarStatus } from '@/components/zen/atoms/Avatar/Avatar';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import type { Tone } from '@/components/zen/lib/tones';

const TEAM = [
  { src: '/zen/avatars/1.jpg', name: 'Lan Anh' },
  { src: '/zen/avatars/2.jpg', name: 'Minh Quân' },
  { src: '/zen/avatars/3.jpg', name: 'Thu Hà' },
  { name: 'Đức Huy', tone: 'blue' as Tone },
  { src: '/zen/avatars/5.jpg', name: 'Bảo Ngọc' },
  { src: '/zen/avatars/6.jpg', name: 'Gia Bảo' },
  { src: '/zen/avatars/7.jpg', name: 'Phương Vy' },
];

export function Demo() {
  const [status, setStatus] = useState<AvatarStatus>('active');
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4">
        <Avatar src="/zen/avatars/4.jpg" name="Nguyễn Hoàng" size="2xl" status={status} />
        <div>
          <p className="text-subheading font-semibold">Nguyễn Hoàng</p>
          <p className="text-body-small text-content-neutral-light">Quản lý ngành hàng · ZEN Store</p>
        </div>
      </div>
      <Segmented
        size="sm"
        aria-label="Trạng thái"
        value={status}
        onChange={(v) => setStatus(v as AvatarStatus)}
        options={[{ value: 'active', label: 'Active' }, { value: 'pending', label: 'Pending' }, { value: 'inactive', label: 'Inactive' }, { value: 'disabled', label: 'Disabled' }]}
      />
      <AvatarGroup items={TEAM} max={5} />
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-end justify-center gap-3">
        {(['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map((s, i) => (
          <Avatar key={s} size={s} src={`/zen/avatars/${i + 8}.jpg`} name="Khách hàng" />
        ))}
      </div>
      <div className="flex flex-wrap items-end justify-center gap-3">
        {(['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const).map((s) => (
          <Avatar key={s} size={s} shape="square" name="An Bình" tone="violet" />
        ))}
      </div>
    </div>
  );
}

const TONES: Tone[] = ['accent', 'neutral', 'red', 'orange', 'yellow', 'brown', 'green', 'teal', 'cyan', 'blue', 'indigo', 'violet', 'purple', 'plum', 'pink', 'crimson'];

export function Themes() {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((t) => <Avatar key={t} name={t} tone={t} variant="solid" />)}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {TONES.map((t) => <Avatar key={t} name={t} tone={t} variant="subtle" />)}
      </div>
    </div>
  );
}

export function StatusGroup() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex gap-4">
        <Avatar src="/zen/avatars/11.jpg" name="Active" status="active" size="lg" />
        <Avatar src="/zen/avatars/12.jpg" name="Pending" status="pending" size="lg" />
        <Avatar src="/zen/avatars/13.jpg" name="Inactive" status="inactive" size="lg" />
        <Avatar src="/zen/avatars/14.jpg" name="Disabled" status="disabled" size="lg" />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <AvatarGroup items={TEAM.slice(0, 3)} />
        <AvatarGroup items={TEAM} size="sm" max={4} />
        <AvatarGroup items={TEAM.map((t) => ({ name: t.name, tone: 'accent' as Tone }))} variant="solid" max={3} />
      </div>
    </div>
  );
}
