'use client';

import { useState } from 'react';
import { IconThumbsDownLine, IconThumbsUpLine, IconXCircleLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface OrderActionsProps {
  who: string;
  onHome?: () => void;
  onRefund?: () => void;
  /** `fixed` = dính đáy mobile, trong luồng desktop (mặc định) · `contained` = đáy khung cha (docs) · `static` = luôn trong luồng */
  position?: 'fixed' | 'contained' | 'static';
}

/**
 * Cuối trang Thankyou: link "Xem chính sách hoàn tiền online" → khối khảo sát "{who} có hài lòng…?" 2 nút 72×64 (Hài lòng · Không hài lòng) + X đóng → chọn xong "Cảm ơn bạn đã đánh giá…" xanh →
 * nút viền "Về trang chủ". Mobile: khối dính đáy bo 16 2 góc trên (Figma) · desktop: thẻ trắng cuối khung. Từ `order-actions` · `order-result-refund-link` (DMXOrderResult.dc.html).
 */
export function OrderActions({ who, onHome, onRefund, position = 'fixed' }: OrderActionsProps) {
  const [choice, setChoice] = useState<'yes' | 'no' | null>(null);
  const [closed, setClosed] = useState(false);
  const pos =
    position === 'static'
      ? 'rounded-lg p-md'
      : `${position === 'fixed' ? 'fixed' : 'absolute'} inset-x-0 bottom-0 z-30 rounded-t-2xl px-lg pt-lg pb-md shadow-overlay lg:static lg:rounded-lg lg:p-md lg:shadow-none`;
  return (
    <>
      <div className="text-center">
        <button type="button" data-id="order-result-refund-link" onClick={onRefund} className="min-h-8 cursor-pointer px-xs text-cf-promo text-link">
          Xem chính sách hoàn tiền online
        </button>
      </div>
      <div data-id="order-actions" className={`bg-bg-surface ${pos}`}>
        <div className="mx-auto flex max-w-160 flex-col gap-md">
          {!closed && !choice && (
            <div data-id="order-result-survey" className="relative flex items-center gap-md pr-7">
              <div className="min-w-0 flex-1 text-sm">{who} có hài lòng khi mua hàng tại Điện máy XANH không?</div>
              {(
                [
                  ['yes', 'Hài lòng', IconThumbsUpLine],
                  ['no', 'Không hài lòng', IconThumbsDownLine],
                ] as const
              ).map(([id, label, G]) => (
                <button key={id} type="button" data-id={`order-result-survey-${id}`} onClick={() => setChoice(id)} className="flex min-h-16 w-18 flex-none cursor-pointer flex-col items-center justify-center gap-xs rounded-lg bg-cf-hover px-xs py-1.5">
                  <G className="size-5.5" />
                  <span className="text-xs">{label}</span>
                </button>
              ))}
              <button type="button" data-id="order-result-survey-close" onClick={() => setClosed(true)} aria-label="Đóng khảo sát" className="absolute -top-sm -right-sm flex size-9 cursor-pointer items-center justify-center rounded-full text-text-secondary">
                <IconXCircleLine className="size-5" />
              </button>
            </div>
          )}
          {choice && (
            <div data-id="order-result-survey-thanks" className="text-center text-cf-promo text-cf-positive">
              Cảm ơn bạn đã đánh giá trải nghiệm mua hàng.
            </div>
          )}
          <button type="button" data-id="order-result-home" onClick={onHome} className="h-12 w-full cursor-pointer rounded-lg bg-bg-surface text-sm font-semibold text-link ring-1 ring-action ring-inset hover:bg-brand-subtle">
            Về trang chủ
          </button>
        </div>
      </div>
    </>
  );
}
