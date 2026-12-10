'use client';

import { useState } from 'react';
import { EmptyState } from '@/components/zen/organisms/EmptyState/EmptyState';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconCalendarHeartLine, IconShoppingCartLine, IconSearchMdLine } from '@/components/zen/atoms/Icon/icons';

export function Demo() {
  const [items, setItems] = useState(0);
  return items === 0 ? (
    <EmptyState
      dataId="leave-empty"
      icon={IconCalendarHeartLine}
      title="Chưa có đơn nghỉ phép"
      description="Bạn chưa gửi đơn nghỉ phép nào."
      actions={<Button block level="tertiary" onClick={() => setItems(1)}>Tạo đơn nghỉ phép</Button>}
    />
  ) : (
    <div className="flex animate-scale-in flex-col items-center gap-3">
      <p className="text-subheading font-semibold">Đã tạo 1 đơn nghỉ phép</p>
      <Button size="sm" level="flat" onClick={() => setItems(0)}>Xoá để xem lại empty state</Button>
    </div>
  );
}

export function Cart() {
  return (
    <EmptyState
      icon={IconShoppingCartLine}
      title="Giỏ hàng trống"
      description="Thêm sản phẩm yêu thích để thanh toán nhanh hơn."
      actions={<><Button block>Mua sắm ngay</Button><Button block level="tertiary">Xem sản phẩm đã xem</Button></>}
    />
  );
}

export function Small() {
  return <EmptyState size="sm" icon={IconSearchMdLine} title="Không tìm thấy kết quả" description="Thử từ khoá khác, vd “tủ lạnh inverter”." />;
}
