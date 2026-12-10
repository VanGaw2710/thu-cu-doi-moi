'use client';

import { useState } from 'react';
import { PopoverMenu } from '@/components/zen/molecules/PopoverMenu/PopoverMenu';
import { ListItem } from '@/components/zen/molecules/ListItem/ListItem';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Avatar } from '@/components/zen/atoms/Avatar/Avatar';
import { IconCopyLine, IconDotsHorizontalLine, IconEdit02Line, IconLogOut01Line, IconSettings01Line, IconShare01Line, IconTrashLine, IconUserLine } from '@/components/zen/atoms/Icon/icons';

export function Demo() {
  const [last, setLast] = useState('Chưa chọn');
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <ListItem
        leading={<Avatar src="/zen/avatars/9.jpg" name="Đơn A1024" shape="square" />}
        title="Đơn #A1024 · ZEN Store"
        subtitle="Giao trước 18:00 hôm nay"
        trailing={
          <PopoverMenu
            label="Tuỳ chọn đơn"
            trigger={<IconButton icon={IconDotsHorizontalLine} label="Tuỳ chọn" level="flat" size="sm" />}
            groups={[
              [
                { id: 'edit', label: 'Sửa đơn', icon: IconEdit02Line, onSelect: () => setLast('Sửa đơn') },
                { id: 'copy', label: 'Sao chép mã', icon: IconCopyLine, shortcut: '⌘C', onSelect: () => setLast('Sao chép mã') },
                { id: 'share', label: 'Chia sẻ', description: 'Gửi link theo dõi đơn', icon: IconShare01Line, onSelect: () => setLast('Chia sẻ') },
              ],
              [{ id: 'delete', label: 'Huỷ đơn', icon: IconTrashLine, danger: true, onSelect: () => setLast('Huỷ đơn') }],
            ]}
            dataId="pm-demo"
          />
        }
      />
      <p className="px-3 text-body-small text-content-neutral-light" data-id="pm-demo-result">
        Vừa chọn: <span key={last} className="inline-block animate-pop font-medium text-content-neutral-strongest">{last}</span>
      </p>
    </div>
  );
}

export function Account() {
  return (
    <div className="flex h-72 w-full max-w-sm items-end rounded-3xl bg-bg-canvas p-4">
      <PopoverMenu
        align="start"
        side="top"
        label="Tài khoản"
        trigger={
          <button type="button" className="pressable rounded-full" aria-label="Mở menu tài khoản">
            <Avatar src="/zen/avatars/4.jpg" name="Mai" />
          </button>
        }
        groups={[
          [
            { id: 'profile', label: 'Hồ sơ', icon: IconUserLine, onSelect: () => {} },
            { id: 'settings', label: 'Cài đặt', icon: IconSettings01Line, onSelect: () => {} },
            { id: 'pro', label: 'Nâng cấp gói', description: 'Sắp ra mắt', disabled: true, onSelect: () => {} },
          ],
          [{ id: 'logout', label: 'Đăng xuất', icon: IconLogOut01Line, danger: true, onSelect: () => {} }],
        ]}
        dataId="pm-avatar"
      />
    </div>
  );
}
