'use client';

import { useState } from 'react';
import { TopAppBar } from '@/components/zen/organisms/TopAppBar/TopAppBar';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Avatar } from '@/components/zen/atoms/Avatar/Avatar';
import { ZenLogo } from '@/components/zen/atoms/ZenLogo/ZenLogo';
import { IconArrowLeftLine, IconBell01Line, IconDotsHorizontalLine, IconSearchMdLine } from '@/components/zen/atoms/Icon/icons';

/* DỰNG — dữ liệu mock */
const CARDS = [1, 2, 3, 4, 5, 6];

export function Demo() {
  return (
    <div className="relative h-140 w-full max-w-sm overflow-y-auto rounded-3xl border border-border-neutral-pale bg-bg-canvas">
      <TopAppBar
        sticky
        variant="glass"
        title="Chào buổi sáng, Mai"
        subtitle="ZEN Store · 3 việc cần xử lý"
        leadingAction={<Avatar src="/zen/avatars/4.jpg" name="Mai" size="sm" />}
        trailingActions={
          <>
            <IconButton icon={IconSearchMdLine} label="Tìm kiếm" level="flat" size="md" />
            <IconButton icon={IconBell01Line} label="Thông báo" level="flat" size="md" />
          </>
        }
        dataId="tab-demo"
      />
      <div className="flex flex-col gap-3 p-4">
        {CARDS.map((i) => (
          <div key={i} className="h-32 rounded-lg bg-cover bg-center" style={{ backgroundImage: `url(/zen/images/${i}.jpg)` }} />
        ))}
      </div>
    </div>
  );
}

export function Variants() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-4 rounded-3xl bg-bg-canvas p-3">
      <TopAppBar variant="solid" title="ZEN Store" leadingAction={<ZenLogo size={28} />} trailingActions={<IconButton icon={IconBell01Line} label="Thông báo" level="flat" />} dataId="tab-solid" />
      <div className="overflow-hidden rounded-lg bg-[url('/zen/images/7.jpg')] bg-cover bg-center pb-10">
        <TopAppBar variant="glass" title="Chi tiết đơn" subtitle="#A1024 · Đang giao" leadingAction={<IconButton icon={IconArrowLeftLine} label="Quay lại" level="flat" />} trailingActions={<IconButton icon={IconDotsHorizontalLine} label="Tuỳ chọn" level="flat" />} dataId="tab-glass" />
      </div>
      <TopAppBar variant="transparent" title="Cài đặt" leadingAction={<IconButton icon={IconArrowLeftLine} label="Quay lại" level="flat" />} dataId="tab-transparent" />
    </div>
  );
}

const STEPS = ['Quy mô gia đình', 'Thói quen', 'Mức cảnh báo'];

export function Progress() {
  const [step, setStep] = useState(0);
  return (
    <div className="flex w-full max-w-sm flex-col overflow-hidden rounded-3xl border border-border-neutral-pale bg-bg-surface">
      <TopAppBar
        title={STEPS[step]}
        subtitle={`Bước ${step + 1}/${STEPS.length}`}
        progress={((step + 1) / STEPS.length) * 100}
        leadingAction={<IconButton icon={IconArrowLeftLine} label="Quay lại" level="flat" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))} />}
        dataId="tab-progress"
      />
      <div className="flex flex-col gap-3 p-4">
        <p className="text-body-base text-content-neutral-light">Nội dung bước {step + 1}</p>
        <Button size="lg" onClick={() => setStep((s) => (s + 1) % STEPS.length)} dataId="tab-progress-next">
          {step === STEPS.length - 1 ? 'Làm lại' : 'Tiếp tục'}
        </Button>
      </div>
    </div>
  );
}
