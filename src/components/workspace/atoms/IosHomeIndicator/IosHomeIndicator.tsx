/**
 * DỰNG — Home Indicator iOS (thư viện iOS · Device, QC 2026-11-29). Vùng 34pt dính đáy màn, thanh 134×5 bo tròn cách đáy 8pt (`IOS_HOME_INDICATOR`).
 * `content`: `dark` = thanh đen trên nền sáng (mặc định) · `light` = thanh trắng trên nền tối. Nền vùng trong suốt.
 */
import { cn } from '@/components/zen/lib/cn';
import { IOS_HOME_INDICATOR as H } from '@/lib/device';

export type IosHomeIndicatorProps = {
  content?: 'dark' | 'light';
  dataId?: string;
};

export function IosHomeIndicator({ content = 'dark', dataId = 'ios-home-indicator' }: IosHomeIndicatorProps) {
  return (
    <div data-id={dataId} aria-hidden className="flex w-full items-end justify-center" style={{ height: H.area, paddingBottom: H.bottom }}>
      <span
        data-id={`${dataId}-bar`}
        className={cn('rounded-full', content === 'light' ? 'bg-bg-white-solid' : 'bg-bg-black-solid')}
        style={{ width: H.w, height: H.h }}
      />
    </div>
  );
}
