'use client';

/**
 * DỰNG — cột phải "Inspect" của trang màn Flow viewer (v3, 2026-11-29, D13 — mẫu của thầy; trước là panel phải chỉ ở mode Dev, 320px).
 * Hiện ở mode Default (chỉ đọc — prototype bấm thử bình thường, chọn bằng cây) + Dev (trỏ chọn element trong prototype — mode Dev thay
 * công tắc "Trỏ element" của thầy, D7). Mode Note / Comment ẩn (panel nổi cạnh khung). Prototype URL ngoài → trạng thái khoá.
 *   Đầu: "Inspect" · Quét lại (đọc lại DOM sau khi bấm thử) · thu panel (nhớ ở prefs `inspect`) · dòng trạng thái theo mode.
 *   Cấu trúc: Segmented Comp này | Toàn màn · Viền toàn bộ element · `N element · N comp DS · N ngoài DS` + công tắc Thu gọn / Mở hết · cây DOM
 *     (nhãn data-ds › data-id › class › tag, đếm con; bấm = chọn + nháy vị trí trong prototype, hover = khung hover).
 *   Token màu: Element đang chọn (+ cây con) · Toàn bộ token trong màn — ô màu · tên token · hex · thuộc tính · badge alias · ×số lần,
 *     xếp theo tần suất. Giữ của bản cũ: lọc "Chưa đặt tên" (soát hardcode) · nhóm Typography · nút định vị.
 *   Dưới mục Cấu trúc (QC 2026-11-29, trước ở đầu panel): Chép context cho AI (file · URL · flow / màn · selector · data-id · data-ds · token · CSS) — element đang chọn, chưa chọn = cả màn.
 * Rộng = cả cột phải (--ws-info-w), kéo mép trái như Thông tin luồng.
 * DS v2 (2026-11-29, PLAN §5.11 D — D14): dùng chung cho preview trang component Design System. Trang DS không có toolbar 4 mode (D7 chỉ Flow) →
 *   truyền `pickToggle` = công tắc "Trỏ element" như mẫu thầy (tắt = preview bấm thử bình thường). Thêm 2 mục cho cả Flow lẫn DS:
 *   Effect (đổ bóng · blur nền · filter — element đang chọn + toàn màn) · Asset (ảnh · icon ZEN · svg · ảnh nền — ảnh nhỏ + đường dẫn).
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Checkbox } from '@/components/zen/atoms/Checkbox/Checkbox';
import { Toggle } from '@/components/zen/atoms/Toggle/Toggle';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { EmptyState } from '@/components/zen/organisms/EmptyState/EmptyState';
import {
  IconCheckLine,
  IconChevronRight01Line,
  IconCopyLine,
  IconLayoutRightLine,
  IconLock01Line,
  IconRefreshCw01Line,
  IconTarget04Line,
} from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';
import { Keycap } from '@/components/workspace/atoms/Keycap/Keycap';
import { ResizeHandle } from '@/components/workspace/atoms/ResizeHandle/ResizeHandle';
import { findNode, type DomNode, type Inspection, type ScreenScan, type TokenTable, type Usage } from '@/lib/dev-inspect';
import { applyInfoWidth, INFO_WIDTH, readPrefs, writePrefs } from '@/lib/workspace-prefs';

type Filter = 'all' | 'unnamed';
type Scope = 'comp' | 'screen';

export type DevInspectorProps = {
  mode: 'default' | 'dev';
  /** Prototype URL ngoài — không đọc được DOM */
  locked: boolean;
  screen: ScreenScan | null;
  data: Inspection | null;
  /** Khung có vỏ iPhone (dòng trạng thái mode Dev nhắc "bấm vỏ máy") */
  shell: boolean;
  outline: boolean;
  onOutline: (on: boolean) => void;
  onRescan: () => void;
  onSelect: (el: Element | null) => void;
  onHover: (el: Element | null) => void;
  onLocate: (els: Element[]) => void;
  /** Chép context cho AI — trả chuỗi markdown */
  getContext: () => string;
  /** Trang DS (không có toolbar mode): công tắc "Trỏ element" thay dòng trạng thái theo mode — `mode` dev = đang bật */
  pickToggle?: { onChange: (on: boolean) => void; shortcut?: string };
  /** QC 2026-11-29 (đợt 10): Inspect thu gọn → cụm nút này nằm ngay bên trái nút "Hiện Inspect" (Flow viewer dời cụm trên-phải canvas vào đây) */
  collapsedActions?: ReactNode;
  /** Báo trang khi Inspect thu / mở (trang quyết định cụm nút đứng ở canvas hay cạnh nút "Hiện Inspect") */
  onOpenChange?: (open: boolean) => void;
  /** Tên comp DS (`data-ds`) → trang Design System: badge DS trên cây DOM thành link (mở tab mới). Không có = badge thường */
  dsLinks?: Record<string, string>;
  dataId?: string;
};

const sectionTitle = 'text-body-base font-bold text-content-neutral-strongest';
const caption = 'text-body-small text-content-neutral-light';

export function DevInspector(props: DevInspectorProps) {
  const { mode, locked, screen, data, outline, onOutline, onRescan, onSelect, onHover, onLocate, getContext, pickToggle, collapsedActions, onOpenChange, dsLinks, dataId = 'flow-dev' } = props;
  const [open, setOpen] = useState<boolean | null>(null);
  const [scope, setScope] = useState<Scope>('screen');
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => setOpen(readPrefs().inspect), []);
  useEffect(() => {
    if (open !== null) onOpenChange?.(open);
  }, [open, onOpenChange]);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(t);
  }, [copied]);

  const setPanel = (v: boolean) => {
    setOpen(v);
    writePrefs({ inspect: v });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getContext());
      setCopied(true);
    } catch {
      /* clipboard bị chặn */
    }
  };

  /* Cây: Toàn màn = gốc <body> · Comp này = comp DS gần nhất chứa element đang chọn (không có → chính element) */
  const path = useMemo(() => findNode(screen?.root ?? null, data?.el ?? null), [screen, data]);
  const compRoot = path.length ? ([...path].reverse().find((n) => n.ds) ?? path[path.length - 1]) : null;
  const treeRoot = scope === 'screen' ? (screen?.root ?? null) : compRoot;

  if (open === null) return null;
  if (!open)
    return (
      <div data-id={`${dataId}-collapsed-row`} className="flex items-center justify-end gap-2 self-end">
        {collapsedActions}
        <div data-id={`${dataId}-collapsed`} className="ws-float p-1">
          <Tooltip content="Hiện Inspect" side="left" dataId={`${dataId}-expand-tooltip`}>
            <IconButton dataId={`${dataId}-expand`} icon={IconLayoutRightLine} label="Hiện Inspect" size="sm" level="flat" onClick={() => setPanel(true)} />
          </Tooltip>
        </div>
      </div>
    );

  const usages = (u: Usage[] | undefined, group: Usage['group']) => (u ?? []).filter((x) => x.group === group && (filter === 'all' || !x.named));
  const screenColors = (screen?.usages ?? []).filter((u) => u.group === 'color');
  const unnamed = screenColors.filter((u) => !u.named).length;
  const assetsOf = (u: Usage[] | undefined) => (u ?? []).filter((x) => x.group === 'asset');

  return (
    <aside ref={panelRef} data-id={dataId} aria-label="Inspect" className="ws-float relative flex min-h-0 flex-1 flex-col">
      <ResizeHandle
        edge="left"
        limits={INFO_WIDTH}
        label="Kéo để đổi độ rộng panel Inspect"
        dataId={`${dataId}-resize`}
        getWidth={() => panelRef.current?.getBoundingClientRect().width ?? INFO_WIDTH.default}
        onResize={(w, persist) => {
          applyInfoWidth(w);
          if (persist) writePrefs({ infoWidth: w });
        }}
      />
      <header data-id={`${dataId}-header`} className="flex flex-col gap-1 border-b py-3 pl-4 pr-2">
        <div className="flex items-center gap-1">
          <h2 data-id={`${dataId}-title`} className="flex-1 text-subheading font-bold text-content-neutral-strongest">
            Inspect
          </h2>
          {!locked && (
            <Button dataId={`${dataId}-rescan`} size="xs" level="flat" leadingIcon={IconRefreshCw01Line} onClick={onRescan}>
              Quét lại
            </Button>
          )}
          <Tooltip content="Thu gọn" side="left" dataId={`${dataId}-collapse-tooltip`}>
            <IconButton dataId={`${dataId}-collapse`} icon={IconLayoutRightLine} label="Thu gọn Inspect" size="sm" level="flat" onClick={() => setPanel(false)} />
          </Tooltip>
        </div>
        {!locked && pickToggle && (
          <div data-id={`${dataId}-pick`} className="flex items-start gap-2 pr-2 pt-1">
            <div className="min-w-0 flex-1">
              <Checkbox dataId={`${dataId}-pick-toggle`} label="Trỏ element" checked={mode === 'dev'} onChange={(e) => pickToggle.onChange(e.target.checked)} />
              <p data-id={`${dataId}-status`} className="pl-7 text-body-small text-content-neutral-light">
                {mode === 'dev' ? 'Đang bật: bấm element trong preview để xem · Esc bỏ chọn' : 'Đang tắt: preview chạy bình thường, bấm thử được'}
              </p>
            </div>
            {pickToggle.shortcut && <Keycap dataId={`${dataId}-pick-key`} label={`Phím tắt ${pickToggle.shortcut}`}>{pickToggle.shortcut}</Keycap>}
          </div>
        )}
        {/* QC 2026-11-29: bỏ dòng trạng thái theo mode (`-status`) ở Flow viewer — trang DS vẫn giữ dòng dưới công tắc "Trỏ element" */}
      </header>

      {locked ? (
        <div data-id={`${dataId}-locked`} className="flex flex-1 items-center justify-center p-4">
          <EmptyState dataId={`${dataId}-locked-state`} size="sm" icon={IconLock01Line} title="Không inspect được" description="Prototype là URL ngoài (khác origin) — trình duyệt không cho đọc DOM. Đưa prototype vào project/demos/ để inspect." />
        </div>
      ) : (
        <>
          <div data-id={`${dataId}-body`} className="min-h-0 flex-1 overflow-y-auto pb-12">
            {/* Cấu trúc */}
            <section data-id={`${dataId}-structure`} className="flex flex-col gap-2 border-b px-4 py-3">
              {/* QC 2026-11-29: Segmented phạm vi nằm cùng hàng tiêu đề (trước: hàng riêng, giãn hết bề ngang) */}
              <div data-id={`${dataId}-structure-head`} className="flex items-center justify-between gap-2">
                <h3 data-id={`${dataId}-structure-title`} className={sectionTitle}>
                  Cấu trúc
                </h3>
                <Segmented
                  dataId={`${dataId}-scope`}
                  aria-label="Phạm vi cấu trúc"
                  size="sm"
                  value={scope}
                  onChange={(v) => setScope(v as Scope)}
                  options={[
                    { value: 'comp', label: 'Comp này' },
                    { value: 'screen', label: 'Toàn màn' },
                  ]}
                />
              </div>
              <Checkbox dataId={`${dataId}-outline`} label="Viền toàn bộ element" checked={outline} onChange={(e) => onOutline(e.target.checked)} />
              {treeRoot ? (
                <DomTree key={`${scope}:${treeRoot.key}`} root={treeRoot} selected={data?.el ?? null} path={path} onSelect={onSelect} onHover={onHover} onLocate={onLocate} dsLinks={dsLinks} dataId={`${dataId}-tree`} />
              ) : (
                <p data-id={`${dataId}-tree-empty`} className={caption}>
                  {scope === 'comp' ? 'Chọn một element (bấm trong cây, hoặc mode Dev bấm trong prototype) để xem cấu trúc comp.' : 'Chưa quét được DOM — bấm Quét lại.'}
                </p>
              )}
              {/* Chép context cho AI — QC 2026-11-29: dời từ đầu panel xuống dưới Cấu trúc · đợt sau: nằm CÙNG section Cấu trúc (bỏ khối riêng có viền) */}
              <div data-id={`${dataId}-copy`} className="pt-1">
                <Button dataId={`${dataId}-copy-btn`} size="sm" level="primary" block leadingIcon={copied ? IconCheckLine : IconCopyLine} onClick={copy}>
                  {copied ? 'Đã chép' : data ? 'Chép context cho AI · element' : 'Chép context cho AI · cả màn'}
                </Button>
              </div>
            </section>

            {/* Token màu */}
            <section data-id={`${dataId}-token`} className="flex flex-col gap-3 border-b px-4 py-3">
              {/* QC 2026-11-29 (đợt 7): Segmented lọc token lên cùng hàng tiêu đề (như Cấu trúc) — trước: hàng riêng, giãn hết bề ngang */}
              <div className="flex items-center justify-between gap-2">
                <h3 data-id={`${dataId}-token-title`} className={sectionTitle}>
                  Token màu
                </h3>
                <Segmented
                  dataId={`${dataId}-token-filter`}
                  aria-label="Lọc token"
                  size="sm"
                  value={filter}
                  onChange={(v) => setFilter(v as Filter)}
                  options={[
                    { value: 'all', label: `Tất cả · ${screenColors.length}` },
                    { value: 'unnamed', label: `Chưa đặt tên · ${unnamed}` },
                  ]}
                />
              </div>
              <div data-id={`${dataId}-color-selected`} className="flex flex-col gap-1">
                <h4 className="text-body-small font-medium text-content-neutral-base">Element đang chọn{data && ` · ${data.label}`}</h4>
                {data ? (
                  <UsageList dataId={`${dataId}-color-selected-list`} items={usages(data.usages, 'color')} table={screen?.tokens} onLocate={onLocate} empty={filter === 'unnamed' ? 'Không có màu chưa đặt tên.' : 'Không có màu nào.'} />
                ) : (
                  <p data-id={`${dataId}-color-selected-empty`} className={caption}>
                    Chọn một element để xem màu và token.
                  </p>
                )}
              </div>
              <div data-id={`${dataId}-color-screen`} className="flex flex-col gap-1">
                <h4 className="text-body-small font-medium text-content-neutral-base">
                  Toàn bộ token trong màn · {usages(screen?.usages, 'color').length}
                </h4>
                <UsageList dataId={`${dataId}-color-screen-list`} items={usages(screen?.usages, 'color')} table={screen?.tokens} onLocate={onLocate} empty={filter === 'unnamed' ? 'Không có màu chưa đặt tên — đã dùng token hết.' : 'Không có màu nào.'} />
              </div>
              <p data-id={`${dataId}-token-scope`} className={caption}>
                Màn có {screen?.tokens.count ?? 0} token · quét {screen?.scanned ?? 0} element{screen?.truncated && ' (đã cắt)'}
              </p>
            </section>

            {/* Typography — element đang chọn, chưa chọn = cả màn */}
            <section data-id={`${dataId}-type`} className="flex flex-col gap-1 border-b px-4 py-3">
              <h3 data-id={`${dataId}-type-title`} className={sectionTitle}>
                Typography <span className="text-body-small font-regular text-content-neutral-light">· {data ? 'element đang chọn' : 'cả màn'}</span>
              </h3>
              <UsageList dataId={`${dataId}-type-list`} items={usages(data ? data.usages : screen?.usages, 'typography')} table={screen?.tokens} onLocate={onLocate} empty="Không có chữ nào." />
            </section>

            {/* Effect — đổ bóng · blur nền · filter (DS v2) */}
            <section data-id={`${dataId}-effect`} className="flex flex-col gap-3 border-b px-4 py-3">
              <h3 data-id={`${dataId}-effect-title`} className={sectionTitle}>
                Effect
              </h3>
              <div data-id={`${dataId}-effect-selected`} className="flex flex-col gap-1">
                <h4 className="text-body-small font-medium text-content-neutral-base">Element đang chọn{data && ` · ${data.label}`}</h4>
                {data ? (
                  <UsageList dataId={`${dataId}-effect-selected-list`} items={usages(data.usages, 'effect')} table={screen?.tokens} onLocate={onLocate} empty="Không có blur nền, đổ bóng hay filter." />
                ) : (
                  <p data-id={`${dataId}-effect-selected-empty`} className={caption}>
                    Chọn một element để xem blur nền, đổ bóng và filter.
                  </p>
                )}
              </div>
              <div data-id={`${dataId}-effect-screen`} className="flex flex-col gap-1">
                <h4 className="text-body-small font-medium text-content-neutral-base">Toàn bộ effect trong màn · {usages(screen?.usages, 'effect').length}</h4>
                <UsageList dataId={`${dataId}-effect-screen-list`} items={usages(screen?.usages, 'effect')} table={screen?.tokens} onLocate={onLocate} empty={filter === 'unnamed' ? 'Không có effect chưa đặt tên.' : 'Không có effect nào.'} />
              </div>
            </section>

            {/* Asset — ảnh · icon · svg · ảnh nền (DS v2) */}
            <section data-id={`${dataId}-asset`} className="flex flex-col gap-3 px-4 py-3">
              <h3 data-id={`${dataId}-asset-title`} className={sectionTitle}>
                Asset
              </h3>
              {data && (
                <div data-id={`${dataId}-asset-selected`} className="flex flex-col gap-1">
                  <h4 className="text-body-small font-medium text-content-neutral-base">Trong element đang chọn · {assetsOf(data.usages).length}</h4>
                  <AssetList dataId={`${dataId}-asset-selected-list`} items={assetsOf(data.usages)} onLocate={onLocate} empty="Element này không có ảnh, icon hay svg." />
                </div>
              )}
              <div data-id={`${dataId}-asset-screen`} className="flex flex-col gap-1">
                <h4 className="text-body-small font-medium text-content-neutral-base">Asset trong màn · {assetsOf(screen?.usages).length}</h4>
                <AssetList dataId={`${dataId}-asset-screen-list`} items={assetsOf(screen?.usages)} onLocate={onLocate} empty="Không có ảnh, icon hay svg nào trong màn." />
              </div>
            </section>
          </div>

        </>
      )}
    </aside>
  );
}

/* ---------- Cây DOM ---------- */

function DomTree({ root, selected, path, onSelect, onHover, onLocate, dsLinks, dataId }: { root: DomNode; selected: Element | null; path: DomNode[]; onSelect: (el: Element | null) => void; onHover: (el: Element | null) => void; onLocate: (els: Element[]) => void; dsLinks?: Record<string, string>; dataId: string }) {
  /** Nhánh đang mở — mặc định 2 tầng đầu; chọn element → mở đường tới nó */
  const [open, setOpen] = useState<Set<string>>(() => {
    const s = new Set<string>([root.key]);
    root.children.forEach((c) => s.add(c.key));
    return s;
  });
  const listRef = useRef<HTMLDivElement>(null);
  const pathKey = path.map((n) => n.key).join('|');
  useEffect(() => {
    if (!path.length) return;
    setOpen((prev) => (path.every((n) => prev.has(n.key)) ? prev : new Set([...prev, ...path.map((n) => n.key)])));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- theo đường dẫn
  }, [pathKey]);
  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [selected, open]);

  /** Mọi nhánh có con — công tắc Mở hết bật khi tất cả đang mở */
  const expandable = useMemo(() => {
    const s: string[] = [];
    const walk = (n: DomNode) => {
      if (n.children.length) s.push(n.key);
      n.children.forEach(walk);
    };
    walk(root);
    return s;
  }, [root]);
  const allOpen = expandable.length > 0 && expandable.every((k) => open.has(k));

  const row = (n: DomNode, depth: number): React.ReactNode => {
    const isOpen = open.has(n.key);
    const active = n.el === selected;
    const dsHref = n.ds ? dsLinks?.[n.ds] : undefined;
    return (
      <li key={n.key} role="treeitem" aria-expanded={n.children.length ? isOpen : undefined} aria-selected={active}>
        <div
          className={cn(
            'group/row flex min-w-0 items-center gap-1 rounded-xs pr-1 transition-colors duration-(--motion-fast) ease-standard',
            active ? 'bg-bg-accent-subtle' : 'hover:bg-bg-neutral-flat-hover',
          )}
          style={{ paddingLeft: depth * 12 }}
          onMouseEnter={() => onHover(n.el)}
          onMouseLeave={() => onHover(null)}
        >
          {n.children.length ? (
            <button
              type="button"
              data-id={`${dataId}-toggle`}
              aria-label={isOpen ? 'Thu nhánh' : 'Mở nhánh'}
              onClick={() =>
                setOpen((prev) => {
                  const next = new Set(prev);
                  if (!next.delete(n.key)) next.add(n.key);
                  return next;
                })
              }
              className="flex size-5 shrink-0 items-center justify-center rounded-xs text-content-neutral-light hover:text-content-neutral-strongest"
            >
              <Icon glyph={IconChevronRight01Line} size={12} className={cn('transition-transform duration-(--motion-fast) ease-standard', isOpen && 'rotate-90')} />
            </button>
          ) : (
            <span aria-hidden className="size-5 shrink-0" />
          )}
          {/* Badge DS có trang trong Design System → link mở tab mới (đứng ngoài nút chọn — không lồng phần tử tương tác) */}
          {dsHref && (
            <Tooltip content={`Mở trang DS: ${n.ds}`} side="left" dataId={`${dataId}-node-ds-tooltip`}>
              <a data-id={`${dataId}-node-ds-link`} href={dsHref} target="_blank" rel="noopener noreferrer" aria-label={`Mở trang DS: ${n.ds}`} className="flex shrink-0 rounded-xs transition-opacity duration-(--motion-fast) ease-standard hover:opacity-80">
                <Badge dataId={`${dataId}-node-ds`} size="xs" tone="violet" className="animate-none">
                  DS
                </Badge>
              </a>
            </Tooltip>
          )}
          <button
            type="button"
            data-id={`${dataId}-node`}
            title={[n.tag, n.ds && `data-ds="${n.ds}"`, n.dataId && `data-id="${n.dataId}"`].filter(Boolean).join(' ')}
            onClick={() => {
              onSelect(n.el);
              onLocate([n.el]);
            }}
            className="flex min-w-0 flex-1 items-center gap-1.5 py-0.5 text-left font-mono text-body-small"
          >
            {n.ds && !dsHref && (
              <Badge dataId={`${dataId}-node-ds`} size="xs" tone="violet" className="animate-none">
                DS
              </Badge>
            )}
            <span className={cn('truncate', n.ds ? 'font-medium text-content-neutral-strongest' : n.dataId ? 'text-content-neutral-strongest' : 'text-content-neutral-base')}>{n.label}</span>
            {n.label !== n.tag && <span className="shrink-0 text-content-neutral-light">{n.tag}</span>}
          </button>
          {n.children.length > 0 && <span className="shrink-0 font-mono text-body-small tabular-nums text-content-neutral-light">{n.children.length}</span>}
        </div>
        {isOpen && n.children.length > 0 && <ul role="group">{n.children.map((c) => row(c, depth + 1))}</ul>}
      </li>
    );
  };

  const st = root.stats;
  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <p data-id={`${dataId}-stats`} className="flex-1 text-body-small text-content-neutral-base">
          <span className="font-medium text-content-neutral-strongest tabular-nums">{st.total}</span> element ·{' '}
          <span className="font-medium text-content-neutral-strongest tabular-nums">{st.ds}</span> comp DS ·{' '}
          <span className="font-medium text-content-neutral-strongest tabular-nums">{st.outside}</span> ngoài DS
        </p>
        {/* QC 2026-11-29: 2 nút Mở hết · Thu hết → 1 chữ + công tắc. Giữ data-id `-expand-all`, bỏ `-collapse-all`
            Đợt 7: nhãn tiếng Anh cho gọn — tắt = "Hide", bật = "Show" */}
        <Toggle
          dataId={`${dataId}-expand-all`}
          size="sm"
          label={allOpen ? 'Show' : 'Hide'}
          checked={allOpen}
          onChange={(e) => setOpen(e.target.checked ? new Set(expandable) : new Set())}
          className="shrink-0 gap-2 text-body-small text-content-neutral-base"
        />
      </div>
      <div ref={listRef} data-id={dataId} className="max-h-80 overflow-y-auto rounded-sm border py-1" onMouseLeave={() => onHover(null)}>
        <ul role="tree" aria-label="Cây DOM">
          {row(root, 0)}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Danh sách màu / chữ ---------- */

function UsageList({ items, table, onLocate, empty, dataId }: { items: Usage[]; table?: TokenTable; onLocate: (els: Element[]) => void; empty: string; dataId: string }) {
  if (!items.length)
    return (
      <p data-id={`${dataId}-empty`} className={caption}>
        {empty}
      </p>
    );
  return (
    <ul data-id={dataId} className="flex flex-col">
      {items.map((u) => (
        <li key={u.key} data-id={`${dataId}-row`} className="flex items-start gap-2 rounded-action-xs py-1">
          {/* QC 2026-11-29: có token = vuông bo góc · chưa map token (giá trị tự do) = tròn (trước: tròn hết — rounded-action-xs là 1000px) */}
          {/* QC 2026-11-30 (đợt 9 #9): màu có token → ô màu đứng trước TỪNG token (1 mã màu khớp nhiều token xuống dòng trông như mục riêng mà thiếu ô màu) · hàng chỉ giữ ô tròn cho giá trị tự do */}
          {u.swatch && !(u.group === 'color' && u.named) && <span data-id={`${dataId}-swatch`} aria-hidden title={u.named ? 'Có token' : 'Giá trị tự do — chưa map token'} className={cn('mt-0.5 size-5 shrink-0 border', u.named ? 'rounded-xs' : 'rounded-full')} style={{ background: u.swatch }} />}
          <div className="min-w-0 flex-1">
            {u.group === 'color' || u.group === 'effect' ? (
              <p className="flex flex-wrap items-center gap-1 font-mono text-body-small">
                {u.named ? (
                  u.tokens.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 break-all text-content-neutral-strongest">
                      {u.group === 'color' && u.swatch && <span data-id={`${dataId}-swatch`} aria-hidden title="Có token" className="size-5 shrink-0 rounded-xs border" style={{ background: u.swatch }} />}
                      {t}
                      {table?.alias.has(t) && (
                        <span title={`alias → ${table.alias.get(t)}`} className="inline-flex">
                          <Badge dataId={`${dataId}-alias`} size="xs" tone="blue" className="animate-none">
                            alias
                          </Badge>
                        </span>
                      )}
                    </span>
                  ))
                ) : null}
                {u.named && u.alt?.length ? (
                  <span data-id={`${dataId}-alt`} title={`Cùng giá trị: ${u.alt.join(', ')}`} className="text-content-neutral-light">
                    +{u.alt.length} token cùng giá trị
                  </span>
                ) : null}
                {u.named ? null : (
                  <span className="text-content-warning-base">Chưa đặt tên</span>
                )}
              </p>
            ) : (
              <p className="flex flex-wrap gap-x-2 text-body-small">
                {u.parts?.map((p) => (
                  <span key={p.label} title={p.tokens.length ? p.tokens.join(', ') : 'Chưa đặt tên'} className={p.tokens.length ? 'text-content-neutral-strongest' : 'text-content-warning-base'}>
                    {p.label} {p.tokens.length ? <span className="font-mono">{p.tokens[0]}</span> : p.value}
                  </span>
                ))}
              </p>
            )}
            <p className="truncate text-body-small text-content-neutral-light">
              <span className="font-mono">{u.value}</span> · {u.props.join(', ')}
            </p>
          </div>
          <span data-id={`${dataId}-count`} className="mt-0.5 shrink-0 font-mono text-body-small tabular-nums text-content-neutral-base">
            ×{u.elements.length}
          </span>
          <Tooltip content="Định vị trong prototype" side="left" dataId={`${dataId}-locate-tooltip`}>
            <IconButton dataId={`${dataId}-locate`} icon={IconTarget04Line} label="Định vị trong prototype" size="xs" level="flat" onClick={() => onLocate(u.elements)} />
          </Tooltip>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Asset: ảnh nhỏ + tên + đường dẫn ---------- */

const ASSET_KIND: Record<NonNullable<Usage['asset']>['kind'], string> = { img: 'ảnh', icon: 'icon', svg: 'svg', bg: 'ảnh nền' };

function AssetList({ items, onLocate, empty, dataId }: { items: Usage[]; onLocate: (els: Element[]) => void; empty: string; dataId: string }) {
  if (!items.length)
    return (
      <p data-id={`${dataId}-empty`} className={caption}>
        {empty}
      </p>
    );
  return (
    <ul data-id={dataId} className="flex flex-col">
      {items.map((u) => {
        const a = u.asset!;
        return (
          <li key={u.key} data-id={`${dataId}-row`} className="flex items-center gap-2 py-1">
            <span data-id={`${dataId}-thumb`} className="flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-action-xs border bg-bg-neutral-pale">
              {/* eslint-disable-next-line @next/next/no-img-element -- ảnh của chính prototype / preview, cỡ tuỳ ý */}
              <img src={a.thumb} alt="" className="max-h-full max-w-full object-contain" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-body-small text-content-neutral-strongest" title={a.name}>
                {a.name}
              </p>
              <p className="truncate text-body-small text-content-neutral-light" title={a.kind === 'svg' || a.src.startsWith('data:') ? undefined : a.src}>
                {ASSET_KIND[a.kind]}
                {a.kind !== 'icon' && ` · ${a.src.startsWith('data:') ? 'data URL' : a.src}`}
              </p>
            </div>
            <span data-id={`${dataId}-count`} className="shrink-0 font-mono text-body-small tabular-nums text-content-neutral-base">
              ×{u.elements.length}
            </span>
            <Tooltip content="Định vị trong màn" side="left" dataId={`${dataId}-locate-tooltip`}>
              <IconButton dataId={`${dataId}-locate`} icon={IconTarget04Line} label="Định vị trong màn" size="xs" level="flat" onClick={() => onLocate(u.elements)} />
            </Tooltip>
          </li>
        );
      })}
    </ul>
  );
}
