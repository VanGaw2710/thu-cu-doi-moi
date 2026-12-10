'use client';

import { useState } from 'react';
import { IconCheckLine, IconChevronDownLine, IconChevronRightLineSmall } from '@/components/dmx-ds/atoms/Icon/icons';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import type { CartService } from '@/data/dmx-ds/coreflow/cart';

interface CartServiceBoxProps {
  service: CartService;
  /** Giỏ hàng: "Đổi ›" mở popup đổi gói. Bỏ trống = Thanh toán (chỉ đọc, không xổ nội dung) */
  onChange?: () => void;
  /** CHỈ cho docs: mở sẵn nội dung gói */
  defaultOpen?: boolean;
  /** Gắn nguyên văn vào `data-id` (`cart-service-L1`) — sinh `-toggle` · `-detail` */
  dataId: string;
}

const price = (n = 0) => (n === 0 ? 'Miễn phí' : '+' + fmtPrice(n));

/**
 * "Dịch vụ đi kèm" của 1 dòng SP — tiêu đề nền xanh nhạt + "Đổi ›" (mở popup đổi gói) · dòng tên gói + giá ("Miễn phí" xanh).
 * Giỏ hàng: bấm tên gói xổ nội dung gói NGAY trong khung (dấu tick + hạng mục + giá, không popup — QC 2026-10-29 đợt 3 #9 #10).
 * Thanh toán: chỉ đọc. Từ `cart-service-*` (DMXCart.dc.html) · `checkout-…-svc` (DMXCheckout.dc.html).
 */
export function CartServiceBox({ service, onChange, defaultOpen = false, dataId }: CartServiceBoxProps) {
  const [open, setOpen] = useState(defaultOpen);
  const editable = !!onChange;
  const name = (
    <>
      <span className="inline-flex min-w-0 items-center gap-xs">
        <span className="truncate">{service.name}</span>
        {editable && <IconChevronDownLine className={`size-3.5 flex-none transition-transform ${open ? 'rotate-180' : ''}`} />}
      </span>
      <span className={`flex-none ${service.price === 0 ? 'text-cf-positive' : ''}`}>{price(service.price)}</span>
    </>
  );
  return (
    <div data-id={dataId} className="overflow-hidden rounded-md border border-border-light">
      <div className="flex min-h-8 items-center justify-between gap-sm bg-cf-sub-head px-sm">
        <span className="text-xs font-semibold">Dịch vụ đi kèm</span>
        {editable && (
          <button type="button" onClick={onChange} className="inline-flex min-h-8 cursor-pointer items-center text-sm text-link">
            Đổi
            <IconChevronRightLineSmall className="size-4" />
          </button>
        )}
      </div>
      {editable ? (
        <button
          type="button"
          data-id={`${dataId}-toggle`}
          aria-expanded={open}
          aria-label={`Xem nội dung ${service.name}`}
          onClick={() => setOpen(!open)}
          className="flex min-h-9 w-full cursor-pointer items-center justify-between gap-sm bg-bg-surface px-sm text-left text-xs"
        >
          {name}
        </button>
      ) : (
        <div className="flex min-h-9 items-center justify-between gap-sm px-sm text-xs">{name}</div>
      )}
      {editable && open && (
        <div data-id={`${dataId}-detail`} className="flex flex-col gap-1.5 px-sm pb-2.5 text-xs">
          {service.desc && <div className="text-text-secondary">{service.desc}</div>}
          <ul className="flex flex-col gap-xs">
            {service.items.map((i) => (
              <li key={i.name} className="flex items-start gap-1.5">
                <IconCheckLine className="size-4 flex-none text-cf-positive" />
                <span className="min-w-0 flex-1">{i.name}</span>
                {i.price !== undefined && <span className={`flex-none ${i.price === 0 ? 'text-cf-positive' : ''}`}>{price(i.price)}</span>}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
