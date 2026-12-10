'use client';

import { useState } from 'react';
import { AlertBanner } from '@/components/zen/molecules/AlertBanner/AlertBanner';
import { Button } from '@/components/zen/atoms/Button/Button';

export function Demo() {
  const [key, setKey] = useState(0);
  const [hidden, setHidden] = useState(false);
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="w-full overflow-hidden rounded-xl border border-border-neutral-pale">
        {!hidden && (
          <AlertBanner key={key} tone="warning" actionLabel="Xem chi tiết" onDismiss={() => setHidden(true)}>
            Hệ thống bảo trì 23:00 – 23:30 hôm nay, đơn hàng vẫn được ghi nhận.
          </AlertBanner>
        )}
        <div className="bg-bg-canvas p-6 text-body-small text-content-neutral-light">Nội dung trang…</div>
      </div>
      <Button level="tertiary" size="sm" disabled={!hidden} onClick={() => { setHidden(false); setKey((k) => k + 1); }}>
        Hiện lại
      </Button>
    </div>
  );
}

/** Khung trang mẫu — Alert Banner dính mép trên của trang nên luôn xem trong khung trang (bo góc ở khung, không ở banner) */
function PageFrame({ children, dataId }: { children: React.ReactNode; dataId?: string }) {
  return (
    <div className="w-full overflow-hidden rounded-lg border border-border-neutral-pale" data-id={dataId}>
      {children}
      <div className="flex flex-col gap-2 bg-bg-canvas p-4" aria-hidden>
        <span className="h-2 w-1/3 rounded-full bg-bg-neutral-subtle" />
        <span className="h-2 w-2/3 rounded-full bg-bg-neutral-pale" />
      </div>
    </div>
  );
}

export function Themes() {
  return (
    <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
      <PageFrame dataId="ab-theme-default"><AlertBanner tone="default" actionLabel="Cập nhật">Có phiên bản ứng dụng mới.</AlertBanner></PageFrame>
      <PageFrame dataId="ab-theme-info"><AlertBanner tone="info" actionLabel="Xem">Đơn #A1029 đang được giao.</AlertBanner></PageFrame>
      <PageFrame dataId="ab-theme-positive"><AlertBanner tone="positive" actionLabel="Xem đơn">Thanh toán thành công 2.600.000đ.</AlertBanner></PageFrame>
      <PageFrame dataId="ab-theme-warning"><AlertBanner tone="warning" actionLabel="Thử lại">Mạng yếu, dữ liệu có thể chậm cập nhật.</AlertBanner></PageFrame>
      <PageFrame dataId="ab-theme-negative"><AlertBanner tone="negative" actionLabel="Kết nối">Mất kết nối máy chủ.</AlertBanner></PageFrame>
    </div>
  );
}

export function Sizes() {
  return (
    <div className="flex w-full flex-col gap-4">
      <PageFrame dataId="ab-size-md"><AlertBanner size="md" tone="info" actionLabel="Xem">Size md — 56px, có nút hành động.</AlertBanner></PageFrame>
      <PageFrame dataId="ab-size-sm"><AlertBanner size="sm" tone="info">Size sm — 32px, chỉ text + đóng.</AlertBanner></PageFrame>
    </div>
  );
}
