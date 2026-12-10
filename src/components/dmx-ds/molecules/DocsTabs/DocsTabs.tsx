'use client';

import { useId, useState, type ReactNode } from 'react';
import { DocsRules } from '@/components/dmx-ds/molecules/DocsRules/DocsRules';
import { DocsSegmented } from '@/components/dmx-ds/molecules/DocsSegmented/DocsSegmented';
import { SECTION_RULES } from '@/data/dmx-ds/docs/rules';

export interface DocsTab {
  /** `anatomy` · `props` = 2 tab của mục Cấu trúc (QC 2026-10-29) */
  id: 'preview' | 'rules' | 'values' | 'code' | 'anatomy' | 'props';
  content: ReactNode;
}

const LABEL: Record<DocsTab['id'], string> = { preview: 'Xem thử', rules: 'Rule', values: 'Giá trị', code: 'Code', anatomy: 'Thành phần', props: 'Props' };

interface DocsTabsProps {
  /** Tiền tố `data-id` — sinh `${dataId}-tab-{preview|rules|values|code|anatomy|props}` · `${dataId}-panel` */
  dataId: string;
  tabs: DocsTab[];
  /** Tab Xem thử tự lo lề (dải màu, iframe, DocsDemo) — không bọc thêm p-lg */
  previewFlush?: boolean;
  /** Tab Xem thử đổi nền theo giao diện sáng / tối của docs (QC 2026-10-29) — cho demo trung tính (khoảng cách, chữ, icon, logo)
   *  và tab chứa `DocsPreviewFrame` (khung tự giữ sáng vùng component, thanh công cụ theo docs).
   *  Bỏ trống = luôn sáng: component / màu / bóng phải thấy đúng như sản phẩm (DS chỉ có light) */
  previewFollowsTheme?: boolean;
  /** Tiêu đề mục đặt CHUNG HÀNG với dải Segmented (ZEN DocSection: tiêu đề trái · Segmented phải). Bỏ trống = dải Segmented đứng riêng */
  title?: ReactNode;
  /** Đoạn mô tả dưới hàng tiêu đề */
  note?: ReactNode;
}

/**
 * Khung tab cho mỗi mục docs: Xem thử (demo sống) · Rule (mục đích + rule hiển thị — chỉ trang Pattern, QC 2026-10-28) · Giá trị (token / class thật trong source) · Code (đoạn dùng được ngay).
 * Mục tiêu: người hoặc AI đọc DS là code lại đúng component. Phím ← → chuyển tab (WAI-ARIA tabs).
 */
export function DocsTabs({ dataId, tabs: given, previewFlush = false, previewFollowsTheme = false, title, note }: DocsTabsProps) {
  // Mục docs ngoài Pattern có rule theo `dataId` (SECTION_RULES) → tự chèn tab Rule ngay sau Xem thử (QC 2026-10-28: mọi mục trong DS đều có Rule)
  const extra = SECTION_RULES[dataId];
  const tabs: DocsTab[] =
    extra && !given.some((t) => t.id === 'rules')
      ? [...given.slice(0, 1), { id: 'rules', content: <DocsRules rule={extra} sectionId="" sectionTitle="" dataId={`${dataId}-rules`} /> }, ...given.slice(1)]
      : given;
  const [cur, setCur] = useState(tabs[0]?.id);
  const uid = useId();
  const active = tabs.find((t) => t.id === cur) ?? tabs[0];
  return (
    <div data-id={dataId} className={title ? '' : 'my-lg'}>
      {/* ZEN Kaiz DocSection (2026-11-03): dải Segmented trên khung — thay tab folder nối liền khung (QC 2026-10-29), theo sáng / tối docs */}
      <div
        className={title ? 'mb-sm flex flex-wrap items-center justify-between gap-md' : 'mb-sm'}
        onKeyDown={(e) => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          const i = tabs.findIndex((t) => t.id === cur);
          const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
          setCur(next.id);
          document.getElementById(`${uid}-${next.id}`)?.focus();
        }}
      >
        {title}
        <DocsSegmented
          tabs={tabs.map((t) => ({ id: t.id, label: LABEL[t.id] }))}
          value={active.id}
          onChange={(id) => setCur(id as DocsTab['id'])}
          dataId={`${dataId}-tab`}
          listDataId={`${dataId}-tabs`}
          ariaLabel="Cách xem"
          idPrefix={uid}
        />
      </div>
      {note && <p className="mb-md text-sm text-docs-ink-2">{note}</p>}
      {/* Mọi tab đều có trong HTML (tab không chọn chỉ `hidden`) — AI đọc trang không chạy JS vẫn thấy Giá trị + Code */}
      <div data-id={`${dataId}-panel`} className="overflow-hidden rounded-2xl border border-docs-line bg-bg-surface">
        {tabs.map((t) => (
          <div
            key={t.id}
            id={`${uid}-panel-${t.id}`}
            className={t.id === active.id ? 'animate-v2-fade' : undefined}
            role="tabpanel"
            aria-labelledby={`${uid}-${t.id}`}
            hidden={t.id !== active.id}
            data-id={`${dataId}-panel-${t.id}`}
          >
            {t.id === 'preview' ? (
              // Xem thử luôn sáng — DS chỉ có light, docs tối vẫn phải thấy đúng màu thật (trừ previewFollowsTheme)
              <div data-light-scope={!previewFollowsTheme || undefined} className={`bg-bg-surface text-text-primary ${previewFlush ? '' : 'p-lg'}`}>
                {t.content}
              </div>
            ) : (
              t.content
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
