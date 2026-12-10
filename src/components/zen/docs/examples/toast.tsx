'use client';

import { Toaster, useToast } from '@/components/zen/molecules/Toast/Toaster';
import { Toast } from '@/components/zen/molecules/Toast/Toast';
import { Button } from '@/components/zen/atoms/Button/Button';

function Triggers() {
  const { toast } = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button size="sm" onClick={() => toast({ tone: 'positive', title: 'Đã thêm vào giỏ', description: 'Tivi Samsung 55 inch', actionLabel: 'Xem giỏ' })}>Thêm vào giỏ</Button>
      <Button size="sm" level="tertiary" onClick={() => toast({ tone: 'subtle', title: 'Đã xoá 1 sản phẩm', actionLabel: 'Hoàn tác' })}>Xoá</Button>
      <Button size="sm" level="danger-subtle" onClick={() => toast({ tone: 'negative', title: 'Không thể kết nối', description: 'Kiểm tra mạng và thử lại' })}>Lỗi</Button>
      <Button size="sm" level="flat" onClick={() => toast({ tone: 'neutral', title: 'Đã copy mã giảm giá' })}>Copy mã</Button>
    </div>
  );
}

export function Demo() {
  return (
    <div className="relative h-80 w-full max-w-sm overflow-hidden rounded-3xl border border-border-neutral-pale bg-bg-canvas">
      <Toaster contained>
        <div className="p-6">
          <Triggers />
        </div>
      </Toaster>
    </div>
  );
}

export function Types() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Toast tone="neutral" title="Neutral" description="Thông báo trung tính" onClose={() => {}} />
      <Toast tone="info" title="Info" description="Đơn hàng đang giao" onClose={() => {}} />
      <Toast tone="positive" title="Positive" description="Thanh toán thành công" onClose={() => {}} />
      <Toast tone="warning" title="Warning" description="Sắp hết phiên đăng nhập" onClose={() => {}} />
      <Toast tone="negative" title="Negative" description="Thanh toán thất bại" onClose={() => {}} />
      <Toast tone="subtle" title="Subtle" description="Nền popover kính mờ" onClose={() => {}} />
    </div>
  );
}

export function Content() {
  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <Toast title="Chỉ tiêu đề" />
      <Toast tone="info" title="Tiêu đề + mô tả" description="Mô tả ngắn 1 dòng" />
      <Toast tone="positive" title="Có hành động" actionLabel="Hoàn tác" onClose={() => {}} />
      <Toast tone="subtle" title="Có thanh thời gian" description="Tự đóng sau 6 giây" duration={6000} onClose={() => {}} />
    </div>
  );
}
