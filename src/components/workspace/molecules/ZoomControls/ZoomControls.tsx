'use client';

/**
 * DỰNG — khối zoom nổi của canvas Flow viewer (tách từ FlowViewer 2026-11-23 — dùng chung với FlowOverview):
 * thu nhỏ · tỉ lệ hiện tại (bấm = về 100%, Shift+0) · phóng to · vừa khung (Shift+1). Bước ×1.25.
 * v3 (2026-11-29): đặt ở góc dưới-phải vùng canvas (CanvasBar) — trước nằm đáy cột phải, bị nút "Ghi chú UI" của UI Annotate đè ở 1440×900.
 * `dataId` = tiền tố khối (vd `flow-viewer-zoom`) → `-out` · `-reset` · `-in` · `-fit` (+ `-tooltip`).
 */
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { IconExpand01Line, IconMinusLine, IconPlusLine } from '@/components/zen/atoms/Icon/icons';

export type ZoomControlsProps = {
  /** Tỉ lệ đang xem (1 = 100%) */
  scale: number;
  /** Zoom quanh tâm vùng nhìn tới tỉ lệ `next` */
  onZoom: (next: number) => void;
  onFit: () => void;
  dataId: string;
};

export function ZoomControls({ scale, onZoom, onFit, dataId }: ZoomControlsProps) {
  return (
    <div data-id={dataId} className="ws-float flex items-center gap-1 p-1">
      <IconButton dataId={`${dataId}-out`} icon={IconMinusLine} label="Thu nhỏ" size="sm" level="flat" onClick={() => onZoom(scale / 1.25)} />
      <Tooltip content="Về 100% (Shift+0)" side="top" dataId={`${dataId}-reset-tooltip`}>
        <button
          type="button"
          data-id={`${dataId}-reset`}
          onClick={() => onZoom(1)}
          className="h-(--button-sm-h) min-w-12 rounded-action-sm px-1 text-body-small tabular-nums text-content-neutral-strongest transition-colors duration-(--motion-fast) ease-standard hover:bg-bg-neutral-flat-hover"
        >
          {Math.round(scale * 100)}%
        </button>
      </Tooltip>
      <IconButton dataId={`${dataId}-in`} icon={IconPlusLine} label="Phóng to" size="sm" level="flat" onClick={() => onZoom(scale * 1.25)} />
      <Tooltip content="Vừa khung (Shift+1)" side="top" dataId={`${dataId}-fit-tooltip`}>
        <IconButton dataId={`${dataId}-fit`} icon={IconExpand01Line} label="Vừa khung" size="sm" level="flat" onClick={onFit} />
      </Tooltip>
    </div>
  );
}
