'use client';

/**
 * DỰNG — Preview 1 Snowflake trong thư viện TCDM Hand-off (QC 2026-12-12: "button / element / property bên trong dùng DS ZEN Kaiz").
 * Thay iframe trang preview HTML tự vẽ bằng bảng điều khiển ZEN: Segmented chế độ · dropdown QC state (= mã ca §8, mở thẳng bằng ?case=) ·
 * Button Đặt lại / Đánh số cấu tạo · Chip khổ rộng · InlineMessage kỳ vọng · Nhật ký sự kiện.
 * Iframe chỉ còn sân khấu: trang chứa riêng SFTradeInHost chạy component thật DMXTradeIn (hoặc PDP thật ở chế độ Trong trang chứa).
 * Chạm iframe (dựng ca, nghe thao tác, vẽ số) ở `src/lib/sf-preview.ts`.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Chip } from '@/components/zen/atoms/Chip/Chip';
import { IconCheckLine, IconHash01Line, IconRefreshCcw01Line, IconTrashLine } from '@/components/zen/atoms/Icon/icons';
import { InlineMessage } from '@/components/zen/molecules/InlineMessage/InlineMessage';
import { PopoverMenu } from '@/components/zen/molecules/PopoverMenu/PopoverMenu';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { loadSfDef, sfAnatomy, sfAttach, sfDriver, sfFrameSrc, SF_BP, SF_PDP, type SfDef } from '@/lib/sf-preview';

type Mode = 'standalone' | 'container';
type LogItem = { key: number; name: string; data: string; n: number };

// QC 2026-12-12: chữ tối thiểu 14px — Chip / Badge / Segmented cỡ md (sm = chữ 12px)
const WIDTHS = [375, SF_BP - 1, SF_BP, 1280];
const wLabel = (w: number) => (w === SF_BP - 1 ? `${w} (sheet)` : w === SF_BP ? `${w} (popup)` : String(w));
const clampW = (w: number) => Math.max(320, Math.min(1440, w));

export type SfPreviewProps = {
  /** Thư mục preview, vd `/proto/handoff/sf-01-chon-model-may-cu` */
  dir: string;
  dataId?: string;
};

export function SfPreview({ dir, dataId = 'sf-preview' }: SfPreviewProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [def, setDef] = useState<SfDef | null>(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState<Mode>('standalone');
  const [caseId, setCaseId] = useState('');
  const [width, setWidth] = useState(375);
  const [numOn, setNumOn] = useState(false);
  const [status, setStatus] = useState('Đang nạp bộ ca…');
  const [log, setLog] = useState<LogItem[]>([]);
  const counts = useRef<Record<string, number>>({});
  const runId = useRef(0);
  const setup = useRef(false);
  const seq = useRef(0);

  // Nạp bộ ca + đọc ?case= ?mode= ?w= của trang
  useEffect(() => {
    let alive = true;
    loadSfDef(dir)
      .then((d) => {
        if (!alive) return;
        const q = new URLSearchParams(location.search);
        setDef(d);
        setCaseId(d.cases.some((c) => c.id === q.get('case')) ? q.get('case')! : d.cases[0].id);
        setMode(q.get('mode') === 'container' ? 'container' : 'standalone');
        if (Number(q.get('w'))) setWidth(clampW(Number(q.get('w'))));
      })
      .catch((e: Error) => alive && setError(e.message));
    return () => { alive = false; };
  }, [dir]);

  const addLog = useCallback((name: string, data: Record<string, unknown>) => {
    if (setup.current) return;
    counts.current[name] = (counts.current[name] || 0) + 1;
    const n = counts.current[name];
    setLog((l) => [{ key: ++seq.current, name, data: JSON.stringify(data || {}), n }, ...l]);
  }, []);
  const clearLog = () => { counts.current = {}; setLog([]); };

  // Ghi ca / chế độ / khổ lên URL trang → mở thẳng lại được bằng link
  useEffect(() => {
    if (!caseId) return;
    const u = new URL(location.href);
    u.searchParams.set('case', caseId);
    u.searchParams.set('mode', mode);
    u.searchParams.set('w', String(width));
    history.replaceState(history.state, '', u);
  }, [caseId, mode, width]);

  // Dựng ca: nạp lại iframe → chờ khối hiện → gắn nhật ký → chạy bước (lượt cũ dừng khi đổi ca giữa chừng)
  useEffect(() => {
    const f = frame.current;
    if (!def || !caseId || !f) return;
    const my = ++runId.current;
    const c = def.cases.find((x) => x.id === caseId)!;
    const load = (src: string) => new Promise<void>((res) => { f.onload = () => res(); f.src = src; });
    const drv = sfDriver(f);
    counts.current = {};
    setLog([]);
    (async () => {
      if (mode === 'container') {
        setup.current = false;
        setStatus('Đang nạp PDP…');
        await load(SF_PDP);
        setTimeout(() => f.contentDocument && sfAttach(f.contentDocument, def.track, addLog), 1500);
        if (my === runId.current) setStatus('Sẵn sàng');
        return;
      }
      setup.current = true;
      setStatus('Đang dựng ca…');
      if (c.w) setWidth(c.w);
      await load(sfFrameSrc(c, my));
      try {
        await drv.waitFor(c.ready || '[data-id="ti-model"],[data-id="ti-not-found"]', c.readyText);
        if (f.contentDocument) sfAttach(f.contentDocument, def.track, addLog);
        for (const s of c.steps || []) { if (my !== runId.current) return; await drv.step(s); }
        if (my === runId.current) setStatus(`Sẵn sàng · ${c.id}`);
      } catch (e) {
        if (my === runId.current) setStatus(`Lỗi dựng ca: ${(e as Error).message}`);
      }
      if (my === runId.current) setup.current = false;
    })();
  }, [def, caseId, mode, addLog]);

  // Sự kiện trang chứa riêng gửi ra (ti.onClose…)
  useEffect(() => {
    const on = (e: MessageEvent) => { if (e.origin === location.origin && e.data?.sf === 'event') addLog(e.data.name, e.data.data); };
    window.addEventListener('message', on);
    return () => window.removeEventListener('message', on);
  }, [addLog]);

  // Đánh số cấu tạo — vẽ lại liên tục (ca đổi, iframe nạp lại)
  useEffect(() => {
    if (!numOn || !def?.anatomy || !frame.current) return;
    return sfAnatomy(frame.current, def.anatomy);
  }, [numOn, def]);

  if (error) return <InlineMessage dataId={`${dataId}-error`} tone="negative" title="Không nạp được preview">{error}</InlineMessage>;

  const c = def?.cases.find((x) => x.id === caseId);
  const reset = () => { setMode('standalone'); setWidth(375); if (def) setCaseId(def.cases[0].id); };
  const total = log.length;

  return (
    <div data-id={dataId} className="flex flex-col gap-4 p-4 text-body-base">
      <div data-id={`${dataId}-bar`} className="flex flex-wrap items-center gap-3">
        <Segmented
          dataId={`${dataId}-mode`}
          size="md"
          aria-label="Chế độ xem"
          value={mode}
          onChange={(v) => setMode(v as Mode)}
          options={[{ value: 'standalone', label: 'Độc lập' }, { value: 'container', label: 'Trong trang chứa (PDP)' }]}
        />
        <Badge dataId={`${dataId}-sim`} tone="orange" variant="subtle" size="md">Mô phỏng</Badge>
        <span className="flex-1" />
        {def?.anatomy && (
          <Chip dataId={`${dataId}-anatomy`} size="md" icon={IconHash01Line} selected={numOn} aria-pressed={numOn} onClick={() => setNumOn((x) => !x)}>
            Đánh số cấu tạo
          </Chip>
        )}
        <Button dataId={`${dataId}-reset`} level="secondary" size="md" leadingIcon={IconRefreshCcw01Line} onClick={reset}>Đặt lại</Button>
      </div>

      {/* QC 2026-12-12 #2 #7: "Ca kiểm" → QC state, chọn bằng dropdown (Chip mở PopoverMenu) thay hàng chip */}
      <div data-id={`${dataId}-cases`} className="flex flex-wrap items-center gap-3">
        <span className="font-medium text-content-neutral-strongest">QC state</span>
        {mode === 'container' ? (
          <span className="text-content-neutral-light">Không áp ở chế độ Trong trang chứa</span>
        ) : (
          <PopoverMenu
            dataId={`${dataId}-case`}
            align="start"
            label="Chọn QC state"
            trigger={
              <Chip dataId={`${dataId}-case-trigger`} size="md" trailing="dropdown" aria-label="Chọn QC state">
                {c ? `${c.id} · ${c.label}` : 'Đang nạp…'}
              </Chip>
            }
            groups={[
              (def?.cases ?? []).map((x) => ({
                id: x.id,
                label: `${x.id} · ${x.label}`,
                icon: x.id === caseId ? IconCheckLine : undefined,
                onSelect: () => setCaseId(x.id),
              })),
            ]}
          />
        )}
      </div>

      <InlineMessage
        dataId={`${dataId}-expect`}
        tone="info"
        title={mode === 'container' ? 'Trong trang chứa' : c ? `${c.id} · ${c.label}` : 'Đang nạp…'}
      >
        <span aria-live="polite">
          {mode === 'container' ? 'PDP iPhone 18 Pro — bấm dòng «Thu cũ» ở khung giá để mở popup.' : c?.expect ? `Phải xảy ra: ${c.expect}` : ''}
        </span>
      </InlineMessage>

      <div data-id={`${dataId}-width`} className="flex flex-wrap items-center gap-3">
        {/* QC 2026-12-12 #1: bỏ thanh kéo khổ rộng — chỉ giữ 4 khổ chuẩn */}
        <span className="font-medium text-content-neutral-strongest">Khổ rộng</span>
        <div className="flex flex-wrap gap-2">
          {WIDTHS.map((w) => (
            <Chip key={w} dataId={`${dataId}-w-${w}`} size="md" selected={width === w} onClick={() => setWidth(w)}>{wLabel(w)}</Chip>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span data-id={`${dataId}-status`} role="status" className="text-content-neutral-light">{status}</span>
        <span className="text-content-neutral-light">{width}px · {width >= SF_BP ? 'popup' : 'sheet đáy'}</span>
      </div>

      <div data-id={`${dataId}-stage`} className="overflow-x-auto rounded-2xl bg-bg-canvas-alt p-2">
        <iframe
          ref={frame}
          data-id={`${dataId}-frame`}
          title={def ? `Preview ${def.code}` : 'Preview'}
          className="mx-auto block h-[47.5rem] border-0 bg-bg-surface shadow-bottom-1"
          style={{ width }}
        />
      </div>

      <section data-id={`${dataId}-log`} aria-label="Nhật ký sự kiện" className="flex flex-col gap-2 rounded-2xl border border-border-container-subtle p-4">
        <div className="flex items-center justify-between gap-3">
          <span className="font-semibold text-content-neutral-strongest">Nhật ký sự kiện</span>
          <Button dataId={`${dataId}-log-clear`} level="flat" size="md" leadingIcon={IconTrashLine} onClick={clearLog}>Xoá nhật ký</Button>
        </div>
        <p data-id={`${dataId}-log-count`} className="text-content-neutral-base">
          {total} sự kiện{total > 0 && ` · ${Object.entries(counts.current).map(([k, v]) => `${k} ×${v}`).join(' · ')}`}
        </p>
        {total > 0 && (
          <ol data-id={`${dataId}-log-list`} className="flex max-h-80 flex-col gap-1 overflow-y-auto">
            {log.map((l) => (
              <li key={l.key} data-id={`${dataId}-log-item`} className="rounded-lg bg-bg-neutral-pale px-3 py-1.5 break-words">
                <code className="font-mono">{l.name}</code> <span className="text-content-neutral-base">{l.data}</span>{' '}
                <span className="text-content-neutral-light">#{l.n}</span>
              </li>
            ))}
          </ol>
        )}
        <p className="text-content-neutral-light">Khối không phát sự kiện ra trang chứa — nhật ký ghi thao tác nội bộ (tên = data-id) để đếm số lần. Thao tác lúc dựng ca không ghi.</p>
      </section>
    </div>
  );
}
