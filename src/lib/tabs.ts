/** Nhãn 4 tab của rail (D4) — 1 nguồn cho rail (WorkspaceRail) + đầu side panel (v3, 2026-11-29: tiêu đề panel = tên tab, dòng phụ = tên dự án).
 *  File thường (không 'use client') → server component đọc được giá trị */
export type TabId = 'overview' | 'flow' | 'design-system' | 'research';

export const TAB_LABEL: Record<TabId, string> = {
  overview: 'Tổng quan dự án',
  flow: 'Flow viewer',
  'design-system': 'Design System',
  research: 'Research',
};
