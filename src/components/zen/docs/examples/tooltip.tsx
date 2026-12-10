'use client';

import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconHeartLine, IconShare01Line, IconTrashLine } from '@/components/zen/atoms/Icon/icons';

export function Demo() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip content="Yêu thích">
        <IconButton icon={IconHeartLine} label="Yêu thích" />
      </Tooltip>
      <Tooltip content="Chia sẻ" color="accent">
        <IconButton icon={IconShare01Line} label="Chia sẻ" />
      </Tooltip>
      <Tooltip content="Xoá khỏi giỏ" side="bottom" color="black">
        <IconButton icon={IconTrashLine} label="Xoá" level="danger-subtle" />
      </Tooltip>
      <Tooltip content="Trả góp 0% qua thẻ tín dụng" side="right" color="white">
        <Button level="tertiary" size="sm">Trả góp 0%</Button>
      </Tooltip>
    </div>
  );
}

export function Colors() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-14 pt-10">
      <Tooltip open content="Default"><span className="text-body-small text-content-neutral-light">default</span></Tooltip>
      <Tooltip open color="accent" content="Accent"><span className="text-body-small text-content-neutral-light">accent</span></Tooltip>
      <Tooltip open color="white" content="White Overlay"><span className="text-body-small text-content-neutral-light">white</span></Tooltip>
      <Tooltip open color="black" content="Black Overlay"><span className="text-body-small text-content-neutral-light">black</span></Tooltip>
    </div>
  );
}

export function Sides() {
  return (
    <div className="grid grid-cols-2 gap-x-24 gap-y-16 py-10 sm:grid-cols-4">
      <Tooltip open side="top" content="Top"><span className="rounded-sm border border-border-neutral-subtle px-3 py-1 text-body-small">top</span></Tooltip>
      <Tooltip open side="bottom" content="Bottom"><span className="rounded-sm border border-border-neutral-subtle px-3 py-1 text-body-small">bottom</span></Tooltip>
      <Tooltip open side="left" size="sm" content="Small"><span className="rounded-sm border border-border-neutral-subtle px-3 py-1 text-body-small">left · sm</span></Tooltip>
      <Tooltip open side="right" size="sm" content="Small"><span className="rounded-sm border border-border-neutral-subtle px-3 py-1 text-body-small">right · sm</span></Tooltip>
    </div>
  );
}
