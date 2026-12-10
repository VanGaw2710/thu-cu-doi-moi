'use client';

/**
 * DỰNG — phần client của trang component Design System (D14, 2026-11-29 — PLAN §5.11 C · D). Nhận HTML 2 tab đã dựng ở server (DsComponentArticle).
 *   <main>: đầu trang · dòng import + nút chép · tab `Tổng quan | Properties` (nhớ tab qua các trang trong phiên) · khung preview · nội dung tab · Trước / Tiếp
 *   Cột phải: Inspect (DevInspector dùng chung Flow viewer) soi iframe preview `/ds-preview/{lib}/{slug}` — 1 trang đúng 1 iframe.
 *     Không có toolbar 4 mode (D7 chỉ Flow) → công tắc "Trỏ element" (phím D): tắt = preview bấm thử bình thường, bật = trỏ chọn. Esc bỏ chọn.
 *     Quét DOM: lúc nạp · iframe báo `ready` (đã hydrate) / `mode` (đổi mode token ở SettingsPanel / theme) · bấm Quét lại.
 *   Preview luôn gắn trong DOM kể cả ở tab Properties (ẩn bằng khung cao 0) → Inspect không mất dữ liệu, đổi tab không nạp lại.
 *   Inspect (DevInspector + dev-inspect) nạp chunk riêng sau khi trang hiện — giữ First Load trang docs (đo 2026-11-29: nạp thẳng 144 → 165 kB).
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/zen/atoms/Button/Button';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { IconCheckLine, IconCode02Line, IconCopyLine, IconLinkExternalLine, IconRefreshCw01Line } from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';
import { Tabs } from '@/components/zen/molecules/Tabs/Tabs';
import { CodeBlock } from '@/components/zen/docs/CodeBlock';
import dynamic from 'next/dynamic';
import type { DevInspector as DevHandle, ScreenScan } from '@/lib/dev-inspect';
import { PREVIEW_MSG, type PreviewMsg } from '@/lib/ds-preview';
import { isTypingTarget, plainKey } from '@/lib/keys';
import { bridgeUiAnnotateNow } from '@/lib/ui-annotate-bridge';

type Tab = 'overview' | 'properties';
type DI = typeof import('@/lib/dev-inspect');
const DevInspector = dynamic(() => import('@/components/workspace/organisms/DevInspector/DevInspector').then((m) => m.DevInspector), { ssr: false });
/** Tab nhớ qua các trang component trong phiên (reload = Tổng quan) */
let lastTab: Tab = 'overview';
/** Cao tối thiểu khung preview — modal / popover trong Demo có chỗ mở */
const MIN_H = 360;

export type DsComponentShellProps = {
  lib: string;
  libLabel: string;
  slug: string;
  name: string;
  importCode: string;
  importNoteHtml: string;
  /** Section Demo của ZEN — null = comp không có example */
  preview: { src: string; title: string; ruleHtml: string; code: string } | null;
  header: ReactNode;
  overview: ReactNode;
  properties: ReactNode;
  pager: ReactNode;
  dataId?: string;
};

export function DsComponentShell({ lib, libLabel, slug, name, importCode, importNoteHtml, preview, header, overview, properties, pager, dataId = 'design-system-doc' }: DsComponentShellProps) {
  const [tab, setTabState] = useState<Tab>(lastTab);
  const setTab = (t: Tab) => {
    lastTab = t;
    setTabState(t);
  };
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [run, setRun] = useState(0);
  const [height, setHeight] = useState(MIN_H);

  /* Inspect — module dev-inspect nạp sau (chunk riêng) */
  const [di, setDi] = useState<DI | null>(null);
  const diRef = useRef<DI | null>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const devRef = useRef<DevHandle | null>(null);
  const [pick, setPickState] = useState(false);
  const pickRef = useRef(pick);
  pickRef.current = pick;
  const [screen, setScreen] = useState<ScreenScan | null>(null);
  const [selected, setSelected] = useState<Element | null>(null);
  const [outline, setOutline] = useState(false);
  const outlineRef = useRef(outline);
  outlineRef.current = outline;

  const rescan = useCallback(() => {
    let doc: Document | null = null;
    try {
      doc = frameRef.current?.contentDocument ?? null;
    } catch {
      doc = null;
    }
    if (!doc?.body || !diRef.current) return;
    setScreen(diRef.current.scanScreen(doc));
    setSelected((el) => (el?.isConnected ? el : null));
  }, []);

  /** Gắn overlay Inspect vào document đang nạp (lần nạp + đổi công tắc Trỏ element) */
  const attach = useCallback(() => {
    const frame = frameRef.current;
    devRef.current?.destroy();
    devRef.current = null;
    if (!frame || !diRef.current) return;
    const root = getComputedStyle(document.documentElement);
    devRef.current = diRef.current.attachDevInspector(frame, {
      onSelect: setSelected,
      pick: pickRef.current,
      colors: {
        accent: root.getPropertyValue('--color-border-accent-solid').trim(),
        onAccent: root.getPropertyValue('--color-content-on-accent').trim(),
        flash: root.getPropertyValue('--color-border-negative-solid').trim(),
      },
    });
    devRef.current?.outlineAll(outlineRef.current);
  }, []);

  const setPick = useCallback(
    (on: boolean) => {
      pickRef.current = on;
      setPickState(on);
      setSelected(null);
      attach();
    },
    [attach],
  );

  useEffect(() => {
    devRef.current?.select(selected);
  }, [selected]);
  useEffect(() => () => devRef.current?.destroy(), []);
  // 1 lần / lần chọn (getComputedStyle cả cây con)
  const inspection = useMemo(() => (di && selected?.isConnected && screen ? di.inspect(selected, screen.tokens) : null), [di, selected, screen]);

  /* Phím: D bật / tắt Trỏ element · Esc bỏ chọn (cả khi focus trong preview) */
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.type !== 'keydown' || isTypingTarget(e) || e.repeat) return;
      if (e.key === 'Escape') setSelected(null);
      else if (e.code === 'KeyD' && plainKey(e)) {
        e.preventDefault();
        setPick(!pickRef.current);
      }
    },
    [setPick],
  );
  useEffect(() => {
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onKey]);

  /* Tin từ iframe: cao nội dung · đã hydrate · đổi mode token → quét lại */
  useEffect(() => {
    const onMsg = (e: MessageEvent<PreviewMsg>) => {
      if (e.source !== frameRef.current?.contentWindow || e.data?.source !== PREVIEW_MSG) return;
      if (e.data.type === 'size' && e.data.height) setHeight(Math.max(MIN_H, e.data.height));
      else rescan();
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [rescan]);

  const onLoad = (frame: HTMLIFrameElement) => {
    try {
      frame.contentWindow?.addEventListener('keydown', onKey);
    } catch {
      /* khác origin — không xảy ra với /ds-preview */
    }
    setSelected(null);
    attach();
    rescan();
    // UI Annotate (A + click) chọn được element trong preview + Esc thoát khi focus đang trong iframe (2026-11-30)
    bridgeUiAnnotateNow(frame);
  };

  /* Nạp dev-inspect xong → gắn overlay + quét (iframe có thể đã nạp trước) */
  useEffect(() => {
    let alive = true;
    import('@/lib/dev-inspect').then((m) => {
      if (!alive) return;
      diRef.current = m;
      setDi(m);
      attach();
      rescan();
    });
    return () => {
      alive = false;
    };
  }, [attach, rescan]);

  /* iframe nạp xong TRƯỚC khi hydrate (SSR có sẵn src) → lỡ sự kiện load + tin `ready` → tự chạy onLoad 1 lần */
  const onLoadRef = useRef(onLoad);
  onLoadRef.current = onLoad;
  useEffect(() => {
    const f = frameRef.current;
    try {
      if (f?.contentDocument?.readyState === 'complete' && f.contentDocument.body?.childElementCount) onLoadRef.current(f);
    } catch {
      /* khác origin */
    }
  }, []);

  const copyImport = async () => {
    try {
      await navigator.clipboard.writeText(importCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard bị chặn */
    }
  };

  const contextText = () =>
    screen && diRef.current
      ? diRef.current.aiContext({
          title: `${libLabel} › ${name}`,
          source: [
            `- Thư viện / comp: ${libLabel} (\`${lib}\`) › ${name} (\`${slug}\`) — trang docs: /design-system/${lib}/${slug}`,
            preview ? `- URL preview (export Demo): ${new URL(preview.src, window.location.origin).href}` : '',
          ].filter(Boolean),
          importCode,
          screen,
          pick: inspection,
        })
      : '';

  return (
    <>
      <main data-id={`${dataId}-scroll`} className="ws-float min-w-0 flex-1 overflow-y-auto">
        <article data-id={`${dataId}-${slug}`} className="mx-auto max-w-4xl px-8 pt-6 pb-16">
          {header}

          {importCode && (
            <div data-id={`${dataId}-import`} className="mb-6 flex flex-col gap-1.5">
              <div className="flex items-start gap-2 rounded-lg border bg-bg-neutral-pale py-2 pl-4 pr-2">
                <pre className="min-w-0 flex-1 overflow-x-auto py-1 font-mono text-body-small text-content-neutral-strongest">
                  <code>{importCode}</code>
                </pre>
                <Tooltip content={copied ? 'Đã chép' : 'Chép dòng import'} side="left" dataId={`${dataId}-import-copy-tooltip`}>
                  <IconButton dataId={`${dataId}-import-copy`} icon={copied ? IconCheckLine : IconCopyLine} label="Chép dòng import" size="sm" level="flat" onClick={copyImport} />
                </Tooltip>
              </div>
              {importNoteHtml && <div className="zen-prose text-body-small" dangerouslySetInnerHTML={{ __html: importNoteHtml }} />}
            </div>
          )}

          <Tabs
            dataId={`${dataId}-tabs`}
            aria-label="Nội dung trang component"
            className="mb-6"
            value={tab}
            onChange={(v) => setTab(v as Tab)}
            items={[
              { value: 'overview', label: 'Tổng quan' },
              { value: 'properties', label: 'Properties' },
            ]}
          />

          {/* Preview: luôn gắn — tab Properties thu về cao 0 (Inspect giữ dữ liệu, không nạp lại) */}
          {preview && (
            <section
              data-id={`${dataId}-preview`}
              aria-hidden={tab !== 'overview' || undefined}
              className={cn('flex flex-col gap-2', tab === 'overview' ? 'mb-10' : 'invisible h-0 overflow-hidden')}
            >
              <div className="flex items-center gap-2">
                {/* div (không phải p): ruleHtml của ZEN có <p> — p lồng p làm lỗi hydrate */}
                <div data-id={`${dataId}-preview-title`} className="min-w-0 flex-1 text-body-small text-content-neutral-base">
                  <span className="font-medium text-content-neutral-strongest">{preview.title}</span>
                  {preview.ruleHtml && <div className="inline [&_p]:inline" dangerouslySetInnerHTML={{ __html: ' · ' + preview.ruleHtml }} />}
                </div>
                <Button dataId={`${dataId}-preview-code`} size="xs" level={showCode ? 'secondary' : 'flat'} leadingIcon={IconCode02Line} aria-pressed={showCode} onClick={() => setShowCode((v) => !v)}>
                  Code
                </Button>
                <Tooltip content="Chạy lại — nạp lại preview từ đầu" side="bottom" dataId={`${dataId}-preview-rerun-tooltip`}>
                  <IconButton dataId={`${dataId}-preview-rerun`} icon={IconRefreshCw01Line} label="Chạy lại preview" size="xs" level="flat" onClick={() => setRun((n) => n + 1)} />
                </Tooltip>
                <Tooltip content="Mở preview ở tab mới" side="bottom" dataId={`${dataId}-preview-open-tooltip`}>
                  <IconButton dataId={`${dataId}-preview-open`} icon={IconLinkExternalLine} label="Mở preview ở tab mới" size="xs" level="flat" onClick={() => window.open(preview.src, '_blank', 'noopener')} />
                </Tooltip>
              </div>
              <div className="overflow-hidden rounded-2xl border border-border-container-subtle">
                <iframe
                  ref={frameRef}
                  key={run}
                  data-id={`${dataId}-preview-frame`}
                  title={`Preview — ${name}`}
                  src={preview.src}
                  onLoad={(e) => onLoad(e.currentTarget)}
                  className="block w-full border-0 bg-bg-canvas-alt"
                  style={{ height }}
                />
              </div>
              {showCode && <CodeBlock code={preview.code || '// Chưa có code'} />}
            </section>
          )}

          <div key={tab} data-id={`${dataId}-panel-${tab}`} role="tabpanel" className="animate-fade-in">
            {tab === 'overview' ? overview : properties}
          </div>

          {pager}
        </article>
      </main>

      {/* Cột phải — Inspect; thu gọn thì cột co về nút mở */}
      {preview && (
        <div data-id={`${dataId}-inspect-column`} className="flex w-(--ws-info-w) shrink-0 flex-col has-[[data-id=ds-inspect-collapsed]]:w-auto">
          <DevInspector
            dataId="ds-inspect"
            mode={pick ? 'dev' : 'default'}
            locked={false}
            screen={screen}
            data={inspection}
            shell={false}
            outline={outline}
            onOutline={(on) => {
              setOutline(on);
              devRef.current?.outlineAll(on);
            }}
            onRescan={rescan}
            onSelect={setSelected}
            onHover={(el) => devRef.current?.hover(el)}
            onLocate={(els) => devRef.current?.flash(els)}
            getContext={contextText}
            pickToggle={{ onChange: setPick, shortcut: 'D' }}
          />
        </div>
      )}
    </>
  );
}
