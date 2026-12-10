import { IconPhoneLine } from '@/components/dmx-ds/atoms/Icon/icons';
import { SCENARIO_HOTLINE, SCENARIO_HOTLINE_HOURS } from '@/data/dmx-ds/coreflow/scenario';

export type ScenarioNoticeKind = 'stop' | 'none' | 'rumor' | 'new';

interface ScenarioStatusNoticeProps {
  kind: ScenarioNoticeKind;
}

/** Tiêu đề theo trạng thái kinh doanh — chữ hoa viết sẵn như Figma (chưa chốt `uppercase` cho chữ Việt) */
const TITLE: Record<ScenarioNoticeKind, string> = {
  stop: 'NGƯNG KINH DOANH',
  none: 'KHÔNG KINH DOANH',
  rumor: 'TIN ĐỒN',
  new: 'MỚI RA MẮT',
};

/**
 * Khối thay toàn bộ giá + KM + nút mua khi SP không bán được (không còn cụm "Giá tại {tỉnh}" — QC 2026-11-03): tiêu đề trạng thái đỏ `error` 18 đậm ·
 * hotline tư vấn. KHÔNG có thanh mua. Bỏ dòng bảo hành chính hãng ở mọi trạng thái (QC 2026-11-03).
 * Viết theo Figma New Core 2026 › "Các trường hợp khác" (node 1962:171355: Ngưng kinh doanh · Không kinh doanh · Tin đồn · Mới ra mắt) — 2026-11-03.
 */
export function ScenarioStatusNotice({ kind }: ScenarioStatusNoticeProps) {
  return (
    <div data-id={`pdp-scn-notice-${kind}`} className="flex flex-col gap-sm bg-bg-surface p-lg">
      <div data-id="pdp-scn-notice-title" className="text-lg font-bold text-error">
        {TITLE[kind]}
      </div>
      <p data-id="pdp-scn-notice-hotline" className="flex items-center gap-xs text-cf-promo text-cf-ink-2">
        <IconPhoneLine className="size-4 flex-none" />
        <span>
          Liên hệ{' '}
          <a href={`tel:${SCENARIO_HOTLINE.replaceAll(' ', '')}`} className="text-link">
            {SCENARIO_HOTLINE}
          </a>{' '}
          ({SCENARIO_HOTLINE_HOURS}) để được tư vấn
        </span>
      </p>
    </div>
  );
}
