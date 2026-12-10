'use client';

/**
 * DỰNG — vùng nội dung trang màn Flow viewer: canvas kiểu FigJam (D6) + khung thiết bị chứa iframe prototype + toolbar 4 mode (D7).
 * v3 (2026-11-29, D13 — mẫu /flow của thầy: Điều hướng · Sân khấu · Inspect): canvas CHỈ chứa khung màn; mọi điều khiển cố định ở mép
 *   vùng canvas (CanvasBar, `data-chrome`): trên-trái pill breadcrumb `Nhóm › Flow › n. Màn` (thay tiêu đề 2 dòng bám khung) ·
 *   trên-giữa đổi thiết bị (DeviceSwitch — dời từ chân side panel) · trên-phải Thông tin luồng (mở nổi đè cột phải) + Chạy lại + mở tab mới ·
 *   dưới-giữa toolbar 4 mode · dưới-phải zoom (dời khỏi đáy cột phải — hết bị nút "Ghi chú UI" của UI Annotate đè).
 *   Khung Mobile = vỏ iPhone (viền, bo lớn, Dynamic Island, status bar giả — iframe bắt đầu DƯỚI status bar, không che prototype; màu status bar
 *   lấy theo đỉnh prototype). Desktop / Tablet: khung phẳng như cũ.
 *   Cột phải = Inspect (DevInspector, cắm vào FlowRightColumn qua portal) ở mode Default (chỉ đọc — overlay vẽ khung, không chặn bấm) + Dev
 *   (trỏ chọn element). Mode Dev: bấm vỏ máy = chép context cả màn cho AI.
 * Canvas (canvas-view.ts): cuộn / trackpad = pan · Ctrl/Cmd + cuộn hoặc pinch = zoom quanh con trỏ · giữ Space + kéo / nút giữa = pan ·
 *   MỌI mode: giữ CHUỘT PHẢI kéo = pan (cả trên prototype). Shift+1 = vừa khung · Shift+0 = 100%.
 *   Phím mode: V Default · N Note · C Comment · D Dev. Cmd/Ctrl + \ = ẩn / hiện chrome. ← / → (side panel — FlowPanel) = màn trước / sau;
 *   bấm trong prototype thì chuyển ra qua FLOW_NAV_EVENT.
 * 1 iframe / trang (v2). Đổi mode V/N/C/D KHÔNG nạp lại iframe (2026-11-24): `applyMode` gỡ lớp mode cũ, gắn lớp mode mới.
 *   Chạy lại = dựng lại iframe về src của màn (giữ mode / zoom / cỡ). Inspect quét DOM lúc nạp, lúc đổi cỡ / vào mode Default · Dev, và khi bấm Quét lại.
 * Mode Comment (UI Annotate): danh sách ghi chú của engine ở khối cạnh phải khung. Mode Note (NOTE RULE): dot đỏ trong iframe + NotePanel cạnh khung,
 *   editable (next dev): click element → soạn rule → POST /api/notes → router.refresh().
 */
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { useRouter } from 'next/navigation';
import { createPortal } from 'react-dom';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Button } from '@/components/zen/atoms/Button/Button';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { IconInfoCircleLine, IconLinkExternalLine, IconRefreshCw01Line } from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';
import { DeviceSwitch, useBreakpoint } from '@/components/workspace/molecules/BreakpointSwitch/BreakpointSwitch';
import { CanvasBar } from '@/components/workspace/molecules/CanvasBar/CanvasBar';
import { FlowBreadcrumb } from '@/components/workspace/molecules/FlowBreadcrumb/FlowBreadcrumb';
import { FlowToolbar, type FlowMode } from '@/components/workspace/molecules/FlowToolbar/FlowToolbar';
import { ZoomControls } from '@/components/workspace/molecules/ZoomControls/ZoomControls';
import { DevInspector } from '@/components/workspace/organisms/DevInspector/DevInspector';
import { useInfoOverlay } from '@/components/workspace/organisms/FlowRightColumn/FlowRightColumn';
import { NotePanel, type NoteDoc, type NoteDraft, type NoteFields } from '@/components/workspace/organisms/NotePanel/NotePanel';
import { attachNoteOverlay, describe, selectorOf, type NoteOverlay } from '@/lib/note-overlay';
import type { Note } from '@/lib/store/notes';
import { injectUiAnnotate, type UiAnnotateHandle } from '@/lib/ui-annotate';
import { isChromeToggleKey, toggleChrome } from '@/lib/chrome';
import { aiContext, attachDevInspector, inspect, scanScreen, type DevInspector as DevHandle, type ScreenScan } from '@/lib/dev-inspect';
import { clampZoom, useCanvasView, type View } from '@/lib/canvas-view';
import { deviceHeight, deviceName, frameSize, hasPhoneShell, IOS_MODELS } from '@/lib/device';
import { iosModelForCutout, useIosCutout } from '@/lib/use-ios-cutout';
import { IosDeviceFrame } from '@/components/workspace/organisms/IosDeviceFrame/IosDeviceFrame';
import { FLOW_NAV_EVENT, stateLabel } from '@/lib/flow-nav';
import { isTypingTarget, plainKey } from '@/lib/keys';
import type { FlowState } from '@/lib/store/flows';

const GRID = 24;
/** Chừa chỗ hàng điều khiển (trên) + toolbar (dưới) khi "vừa khung" */
const FIT_PAD = { top: 68, bottom: 76, side: 48 };
/** Panel Ghi chú cạnh khung — w-90 (360) · khe với khung · cao tối thiểu khi zoom nhỏ */
const NOTE = { w: 360, gap: 24, minH: 320 };

/** Mode nhớ qua các lần đổi state trong phiên (reload = về Default) */
let lastMode: FlowMode = 'default';

/** Phím chọn nhanh mode toolbar */
const MODE_KEYS: Record<string, FlowMode> = { KeyV: 'default', KeyN: 'note', KeyC: 'comment', KeyD: 'dev' };

/** Màu nền ở đỉnh prototype (cho status bar giả) — đi ngược tổ tiên tới nền không trong suốt. null = không đọc được */
function topColor(doc: Document, w: number): string | null {
  const win = doc.defaultView;
  let el = doc.elementFromPoint(w / 2, 1);
  while (el && win) {
    const c = win.getComputedStyle(el).backgroundColor;
    if (c && !/rgba?\([^)]*,\s*0\)$/.test(c) && c !== 'transparent') return c;
    el = el.parentElement;
  }
  return null;
}
const isDark = (rgb: string) => {
  const [r, g, b] = (rgb.match(/[\d.]+/g) ?? []).map(Number);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
};

export type FlowViewerProps = {
  flowId: string;
  flowTitle: string;
  /** Nhóm của flow (field `group`) — đoạn đầu breadcrumb */
  group: string;
  /** Luồng có trang Tổng quan → đoạn Flow của breadcrumb bấm về đó */
  hasOverview: boolean;
  /** Số màn trong flow (từ 1) */
  stateNo: number;
  state: FlowState;
  /** Ghi chú mode Note của state này (project/flows/{flow}/notes/{state}.json) */
  notes: Note[];
  /** library.md — chip dẫn nguồn của ghi chú */
  docs: NoteDoc[];
  /** next dev → soạn / sửa / xoá ghi chú được */
  editable: boolean;
  /** Tên comp DS (`data-ds`) → trang Design System — badge DS trong Inspect thành link. Không truyền = badge thường */
  dsLinks?: Record<string, string>;
  dataId?: string;
};

export function FlowViewer({ flowId, flowTitle, group, hasOverview, stateNo, state, notes, docs, editable, dsLinks, dataId = 'flow-viewer' }: FlowViewerProps) {
  const router = useRouter();
  const { bp } = useBreakpoint();
  const { dock, infoOpen, setInfoOpen } = useInfoOverlay();
  const [inspectOpen, setInspectOpen] = useState(true);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  /** Khối nổi cạnh phải khung (panel Ghi chú / danh sách Comment) — cuộn trong khối không pan canvas */
  const noteBoxRef = useRef<HTMLDivElement>(null);
  const commentHostRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  /** Engine Comment của document đang nạp (null = chưa bơm) · đang bơm (tránh bơm 2 lần khi đổi mode liên tục) */
  const annotateRef = useRef<{ win: Window; handle: UiAnnotateHandle | null; pending: boolean } | null>(null);
  const inspectable = state.inspectable;
  const [mode, setModeState] = useState<FlowMode>(() => (inspectable ? lastMode : 'default'));
  const { view, viewRef, setView, zoomAt, dragging, startDrag, moveDrag, endDrag } = useCanvasView(viewportRef, {
    // Cuộn trong panel Ghi chú (nằm trên canvas) = cuộn panel, không pan
    ignoreWheel: (e) => !(e.ctrlKey || e.metaKey) && !!noteBoxRef.current?.contains(e.target as Node),
  });
  const [ready, setReady] = useState(false);
  const [space, setSpace] = useState(false);
  /** Chạy lại = đổi key iframe → nạp lại src của màn */
  const [run, setRun] = useState(0);
  /** Người dùng đã pan / zoom → thôi tự đặt lại camera khi vùng canvas đổi cỡ */
  const touchedRef = useRef(false);
  const modeRef = useRef(mode);
  modeRef.current = mode;
  const h = deviceHeight(bp);
  const shell = hasPhoneShell(bp);
  const frame = frameSize(bp);
  /** Đời iPhone của vỏ (QC 2026-11-29 — khung chung thư viện iOS): 375 → 13 mini · 390 → 14.
   *  QC 2026-11-29 đợt sau: chọn tai thỏ | Dynamic Island ở Thông tin luồng (useIosCutout) — island = iPhone 16 Pro, giữ bề rộng breakpoint */
  const [cutout] = useIosCutout();
  const phone = iosModelForCutout(bp, cutout);
  const [statusBg, setStatusBg] = useState<string | null>(null);

  /* Inspect */
  const devRef = useRef<DevHandle | null>(null);
  const [screen, setScreen] = useState<ScreenScan | null>(null);
  const screenRef = useRef(screen);
  screenRef.current = screen;
  const [selected, setSelected] = useState<Element | null>(null);
  const [outline, setOutline] = useState(false);
  const outlineRef = useRef(outline);
  outlineRef.current = outline;
  const [shellCopied, setShellCopied] = useState(false);
  /* Note */
  const noteRef = useRef<NoteOverlay | null>(null);
  const notesRef = useRef(notes);
  notesRef.current = notes;
  const [draft, setDraft] = useState<NoteDraft | null>(null);
  const [draftEl, setDraftEl] = useState<Element | null>(null);
  const [activeNote, setActiveNote] = useState<string | null>(null);
  const [missing, setMissing] = useState<string[]>([]);

  const setMode = (m: FlowMode) => {
    lastMode = m;
    setModeState(m);
    setSelected(null);
    setDraft(null);
    setDraftEl(null);
    setActiveNote(null);
  };

  /** Vùng nhìn thấy (main, giữa các khối nổi) — toạ độ trong canvas */
  const stageRect = useCallback(() => {
    const c = viewportRef.current?.getBoundingClientRect();
    const m = stageRef.current?.getBoundingClientRect();
    if (!c || !m) return null;
    return { x: m.left - c.left, y: m.top - c.top, width: m.width, height: m.height };
  }, []);

  /** Vừa khung (gồm vỏ máy) — mode Note / Comment canh giữa cả cụm khung + panel cạnh khung (panel không scale) */
  const fitView = useCallback((): View | null => {
    const r = stageRect();
    if (!r) return null;
    const extra = mode === 'note' || mode === 'comment' ? NOTE.w + NOTE.gap : 0;
    const availH = r.height - FIT_PAD.top - FIT_PAD.bottom;
    const s = clampZoom(Math.min(1, (r.width - FIT_PAD.side * 2 - extra) / frame.w, availH / frame.h));
    return { s, x: r.x + Math.max(FIT_PAD.side, (r.width - frame.w * s - extra) / 2), y: r.y + FIT_PAD.top + Math.max(0, (availH - frame.h * s) / 2) };
  }, [frame.w, frame.h, mode, stageRect]);

  const fit = useCallback(() => {
    const v = fitView();
    if (v) setView(v);
  }, [fitView, setView]);
  const zoomCenter = useCallback(
    (next: number) => {
      touchedRef.current = true;
      const r = stageRect();
      if (r) zoomAt(r.x + r.width / 2, r.y + r.height / 2, next);
    },
    [zoomAt, stageRect],
  );

  /* Đặt camera lúc mở màn + khi đổi breakpoint (trước khi vẽ). Đổi mode / Chạy lại KHÔNG tự zoom — giữ tỉ lệ đang xem */
  const placeRef = useRef(() => {});
  placeRef.current = () => {
    const v = fitView();
    if (v) setView(v, true);
  };
  useLayoutEffect(() => {
    placeRef.current();
    setReady(true);
    touchedRef.current = false;
  }, [bp, h]);
  /* Vùng canvas đổi cỡ (đo lần đầu chưa ổn định, thu / mở side panel, kéo rộng cột phải) mà người dùng CHƯA chạm camera → đặt lại vừa khung */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (!touchedRef.current) placeRef.current();
    });
    ro.observe(el);
    const touch = () => (touchedRef.current = true);
    const vp = viewportRef.current;
    vp?.addEventListener('wheel', touch, { capture: true, passive: true });
    vp?.addEventListener('pointerdown', touch, { capture: true });
    return () => {
      ro.disconnect();
      vp?.removeEventListener('wheel', touch, { capture: true });
      vp?.removeEventListener('pointerdown', touch, { capture: true });
    };
  }, []);

  /* Note: danh sách đổi (sau khi ghi + refresh) → cắm lại dot · element đang soạn → viền */
  useEffect(() => {
    noteRef.current?.setNotes(notes.map((n) => ({ id: n.id, sel: n.sel })));
  }, [notes]);
  useEffect(() => {
    noteRef.current?.setTarget(draftEl);
  }, [draftEl]);

  const postNote = async (body: Record<string, unknown>) => {
    const res = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ flow: flowId, state: state.id, ...body }) });
    const out = (await res.json().catch(() => ({}))) as { error?: string; notes?: Note[] };
    if (!res.ok) throw new Error(out.error ?? `Lỗi ${res.status}`);
    router.refresh();
    return out.notes ?? [];
  };
  const saveNote = async (f: NoteFields) => {
    const target = draft?.target ?? {};
    if (draft?.id) await postNote({ action: 'update', id: draft.id, note: { ...f, ...target } });
    else {
      const list = await postNote({ action: 'add', note: { ...f, ...target } });
      setActiveNote(list[list.length - 1]?.id ?? null);
    }
    setDraft(null);
    setDraftEl(null);
  };
  const deleteNote = async (id: string) => {
    await postNote({ action: 'remove', id });
    if (draft?.id === id) {
      setDraft(null);
      setDraftEl(null);
    }
  };

  /** Quét lại DOM của document đang nạp (Inspect) */
  const rescan = useCallback(() => {
    let doc: Document | null = null;
    try {
      doc = frameRef.current?.contentDocument ?? null;
    } catch {
      doc = null;
    }
    if (!doc?.body) return;
    setScreen(scanScreen(doc));
    setSelected((el) => (el?.isConnected ? el : null));
  }, []);

  /* Đổi cỡ (layout prototype đổi) → quét lại sau khi DOM cập nhật */
  useEffect(() => {
    if (modeRef.current === 'default' || modeRef.current === 'dev') rescan();
  }, [bp, rescan]);

  /* Chọn thẻ → khung chọn trong prototype; dữ liệu Inspect tính từ bảng token của lần quét */
  useEffect(() => {
    devRef.current?.select(selected);
  }, [selected]);
  // Tính 1 lần / lần chọn (getComputedStyle cả cây con) — không chạy lại mỗi khung hình khi pan / zoom
  const inspection = useMemo(() => (selected?.isConnected && screen ? inspect(selected, screen.tokens) : null), [selected, screen]);

  useEffect(() => () => {
    devRef.current?.destroy();
    noteRef.current?.destroy();
  }, []);

  const contextText = (pick: boolean) => {
    const sc = screenRef.current;
    if (!sc) return '';
    const file = state.app || !inspectable ? '' : state.path.replace(/^\.?\//, '').split(/[?#]/)[0];
    return aiContext({
      title: `${group ? `${group} › ` : ''}${flowTitle} › ${stateLabel(stateNo, state.title)}`,
      source: [
        `- Flow / màn: \`${flowId}\` / \`${state.id}\` (Flow viewer: /flow/${flowId}/${state.id})`,
        file ? `- File prototype: \`${file}\`` : '',
        `- URL: ${new URL(state.src, window.location.origin).href}`,
        `- Khung: ${deviceName(bp)} ${bp}px`,
      ].filter(Boolean),
      screen: sc,
      pick: pick && inspection ? inspection : null,
    });
  };
  const copyScreen = async () => {
    try {
      await navigator.clipboard.writeText(contextText(false));
      setShellCopied(true);
      setTimeout(() => setShellCopied(false), 1500);
    } catch {
      /* clipboard bị chặn */
    }
  };

  /* Phím: Space giữ = tay kéo · Shift+1 vừa khung · Shift+0 = 100% · Esc = bỏ chọn / huỷ soạn */
  const onKey = useCallback(
    (e: KeyboardEvent) => {
      if (isTypingTarget(e)) return;
      if (e.key === 'Escape' && e.type === 'keydown' && (modeRef.current === 'dev' || modeRef.current === 'default')) {
        setSelected(null);
        return;
      }
      if (e.key === 'Escape' && e.type === 'keydown' && modeRef.current === 'note') {
        setDraft(null);
        setDraftEl(null);
        setActiveNote(null);
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setSpace(e.type === 'keydown');
        return;
      }
      const next = MODE_KEYS[e.code];
      if (next && e.type === 'keydown' && !e.repeat && plainKey(e)) {
        if (next !== 'default' && !inspectable) return;
        e.preventDefault();
        if (next !== modeRef.current) setMode(next);
        return;
      }
      if (e.type !== 'keydown' || !e.shiftKey || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === 'Digit1') fit();
      else if (e.code === 'Digit0') zoomCenter(1);
      else return;
      e.preventDefault();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- setMode chỉ gọi setter
    [fit, zoomCenter, inspectable],
  );
  useEffect(() => {
    const blur = () => setSpace(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKey);
    window.addEventListener('blur', blur);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('keyup', onKey);
      window.removeEventListener('blur', blur);
    };
  }, [onKey]);

  /* Prototype cùng origin: chuyển Ctrl+cuộn + phím canvas / ← → từ iframe ra ngoài; lớp theo mode do applyMode gắn */
  const onFrameLoad = (frameEl: HTMLIFrameElement) => {
    let win: Window | null = null;
    try {
      win = frameEl.contentWindow;
      if (!win?.document) return; // khác origin → truy cập ném lỗi
    } catch {
      setStatusBg(null);
      return;
    }
    win.addEventListener(
      'wheel',
      (e) => {
        // Cuộn thường = cuộn prototype; Ctrl/Cmd + cuộn = zoom canvas quanh con trỏ
        if (!viewportRef.current || !(e.ctrlKey || e.metaKey)) return;
        e.preventDefault();
        const fr = frameEl.getBoundingClientRect();
        const vr = viewportRef.current.getBoundingClientRect();
        const s = viewRef.current.s;
        zoomAt(fr.left - vr.left + e.clientX * s, fr.top - vr.top + e.clientY * s, s * Math.exp(-e.deltaY * 0.01));
      },
      { passive: false },
    );
    win.addEventListener('keydown', onKey);
    win.addEventListener('keydown', (e) => {
      // Cmd/Ctrl + \ khi focus trong prototype → ẩn / hiện chrome (ChromeToggle chỉ nghe window ngoài)
      if (isChromeToggleKey(e) && !e.repeat) {
        e.preventDefault();
        toggleChrome();
        return;
      }
      // ← / → không bị prototype dùng (không gõ, không preventDefault) → side panel chuyển màn
      if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !e.defaultPrevented && plainKey(e) && !isTypingTarget(e)) {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(FLOW_NAV_EVENT, { detail: e.key === 'ArrowLeft' ? -1 : 1 }));
      }
    });
    win.addEventListener('keyup', onKey);
    // Giữ chuột phải trên prototype = pan canvas, mọi mode (capture ở window — chạy trước engine trong iframe)
    win.addEventListener(
      'pointerdown',
      (e) => {
        if (e.button !== 2) return;
        e.preventDefault();
        e.stopPropagation();
        startDrag(e);
      },
      true,
    );
    win.addEventListener('pointermove', (e) => moveDrag(e), true);
    win.addEventListener('pointerup', endDrag, true);
    win.addEventListener('contextmenu', (e) => e.preventDefault(), true);
    annotateRef.current = null; // document mới (trang trong prototype đổi) → engine cũ đã mất
    setStatusBg(topColor(win.document, bp));
    setSelected(null);
    setScreen(scanScreen(win.document));
    applyMode(frameEl);
  };

  /** Gỡ lớp của mode cũ, gắn lớp mode hiện tại vào document đang nạp — KHÔNG nạp lại iframe */
  const applyMode = (frameEl: HTMLIFrameElement) => {
    let win: Window | null = null;
    try {
      win = frameEl.contentWindow;
      if (!win?.document?.body) return;
    } catch {
      return;
    }
    const mode = modeRef.current;
    devRef.current?.destroy();
    devRef.current = null;
    noteRef.current?.destroy();
    noteRef.current = null;
    setSelected(null);
    const ann = annotateRef.current?.win === win ? annotateRef.current : null;
    if (mode !== 'comment') ann?.handle?.pause();
    if (mode === 'comment') {
      if (ann?.handle) ann.handle.resume(commentHostRef.current);
      else if (!ann) {
        const slot = { win, handle: null as UiAnnotateHandle | null, pending: true };
        annotateRef.current = slot;
        injectUiAnnotate(frameEl, { panelHost: commentHostRef.current })
          .then((h) => {
            slot.handle = h;
            slot.pending = false;
            // Đổi mode trong lúc đang nạp engine → áp theo mode hiện tại (khối Comment có thể đã dựng lại)
            if (h && modeRef.current !== 'comment') h.pause();
            else h?.resume(commentHostRef.current);
          })
          .catch((err) => console.warn(err));
      }
    }
    if (mode === 'dev' || mode === 'default') {
      const root = getComputedStyle(document.documentElement);
      devRef.current = attachDevInspector(frameEl, {
        onSelect: setSelected,
        pick: mode === 'dev',
        colors: {
          accent: root.getPropertyValue('--color-border-accent-solid').trim(),
          onAccent: root.getPropertyValue('--color-content-on-accent').trim(),
          flash: root.getPropertyValue('--color-border-negative-solid').trim(),
        },
      });
      devRef.current?.outlineAll(outlineRef.current);
    }
    if (mode === 'note') {
      const root = getComputedStyle(document.documentElement);
      const v = (name: string) => root.getPropertyValue(name).trim();
      noteRef.current = attachNoteOverlay(frameEl, {
        editable,
        colors: { accent: v('--color-border-accent-solid'), onAccent: v('--color-content-on-accent'), note: v('--color-bg-negative-solid'), onNote: v('--color-content-on-colors') },
        onPick: (el) => {
          setDraftEl(el);
          setActiveNote(null);
          // Đang soạn → đổi chỗ gắn, giữ chữ đã gõ. Chưa soạn → mở rule mới
          setDraft((d) => ({ id: d?.id ?? null, target: { sel: selectorOf(el), ...describe(el) } }));
        },
        onDot: (id) => setActiveNote((cur) => (cur === id ? null : id)),
        onResolve: setMissing,
      });
      noteRef.current?.setNotes(notesRef.current.map((n) => ({ id: n.id, sel: n.sel })));
    }
  };
  const applyModeRef = useRef(applyMode);
  applyModeRef.current = applyMode;
  /* Đổi mode → áp lên iframe đang có (lần nạp đầu do onLoad lo). Chạy sau commit: khối Comment / Note đã có trong DOM */
  const firstModeRef = useRef(true);
  useEffect(() => {
    if (firstModeRef.current) {
      firstModeRef.current = false;
      return;
    }
    if (frameRef.current) applyModeRef.current(frameRef.current);
    if (mode === 'default' || mode === 'dev') rescan();
  }, [mode, rescan]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Pan: chuột phải (mọi mode) · nút giữa · Space + chuột trái. Chuột trái thường không pan
    if (!(e.button === 2 || e.button === 1 || (e.button === 0 && space))) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    startDrag(e);
  };

  const grid = GRID * view.s * (view.s < 0.5 ? 2 : 1);
  const showInspect = mode === 'default' || mode === 'dev';
  /* QC 2026-11-29 (đợt 10): cụm nút trên-phải (Thông tin luồng · Chạy lại · Mở tab mới) — Inspect thu gọn thì dời vào cột phải,
     nằm ngay cạnh nút "Hiện Inspect" (trước đứng giữa khoảng trống của cột), dạng icon · mở Inspect thì về mép phải canvas như cũ */
  const renderActions = (inColumn: boolean) => (
    <div data-id={`${dataId}-actions`} className="flex items-center gap-1 rounded-full border bg-bg-container p-1 shadow-container">
      <span className={inColumn ? 'hidden' : 'hidden @2xl:inline-flex'}>
        <Button dataId={`${dataId}-info-btn`} size="sm" level={infoOpen ? 'secondary' : 'primary'} leadingIcon={IconInfoCircleLine} aria-pressed={infoOpen} onClick={() => setInfoOpen((v) => !v)}>
          Thông tin luồng
        </Button>
      </span>
      <span className={inColumn ? 'inline-flex' : 'inline-flex @2xl:hidden'}>
        <Tooltip content="Thông tin luồng" side="bottom" dataId={`${dataId}-info-icon-tooltip`}>
          <IconButton dataId={`${dataId}-info-icon`} icon={IconInfoCircleLine} label="Thông tin luồng" size="sm" level={infoOpen ? 'secondary' : 'primary'} aria-pressed={infoOpen} onClick={() => setInfoOpen((v) => !v)} />
        </Tooltip>
      </span>
      <Tooltip content="Chạy lại — nạp lại prototype từ đầu" side="bottom" dataId={`${dataId}-rerun-tooltip`}>
        <IconButton dataId={`${dataId}-rerun`} icon={IconRefreshCw01Line} label="Chạy lại prototype" size="sm" level="flat" onClick={() => setRun((n) => n + 1)} />
      </Tooltip>
      <Tooltip content={`Mở prototype ở tab mới · ${state.path}`} side="bottom" dataId={`${dataId}-open-tooltip`}>
        <IconButton dataId={`${dataId}-open`} icon={IconLinkExternalLine} label="Mở prototype ở tab mới" size="sm" level="flat" onClick={() => window.open(state.src, '_blank', 'noopener')} />
      </Tooltip>
    </div>
  );

  const iframe = (
    <iframe
      ref={frameRef}
      key={`${state.src}#${run}`}
      data-id={`${dataId}-frame`}
      title={`Prototype — ${state.title}`}
      src={state.src}
      onLoad={(e) => onFrameLoad(e.currentTarget)}
      className="block w-full border-0 bg-bg-container"
      style={{ height: shell ? h - IOS_MODELS[phone].statusBar : h }}
    />
  );

  return (
    <>
      {/* Canvas — tràn cả khung workspace (định vị theo `workspace`), nằm dưới mọi khối nổi; chỉ chứa khung màn */}
      <div
        ref={viewportRef}
        data-id={`${dataId}-canvas`}
        onPointerDown={onPointerDown}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onContextMenu={(e) => e.preventDefault()}
        /* QC 2026-11-29: canvas lùi 8px cả 4 cạnh (đợt sau thêm cạnh trái — sát rail) + bo góc so với khung chứa (trước tràn cả workspace-body) — dải ngoài = nền container (layout.tsx)
            QC 2026-11-29 (đợt 7): thêm viền + shadow nhẹ (shadow-bottom-1) — như Tổng quan
            Đợt 8: lùi / viền / shadow dời lên khung `workspace-canvas` (layout.tsx, mọi trang) — canvas chấm trải inset-0 trong khung */
        data-flow-canvas=""
        className={cn('absolute inset-0 overflow-hidden rounded-lg touch-none bg-ws-canvas', dragging ? 'cursor-grabbing' : space && 'cursor-grab')}
        style={{
          backgroundImage: 'radial-gradient(circle, var(--ws-canvas-dot) 1px, transparent 1px)',
          backgroundSize: `${grid}px ${grid}px`,
          backgroundPosition: `${view.x}px ${view.y}px`,
        }}
      >
        <div className={cn('absolute left-0 top-0 origin-top-left', !ready && 'invisible')} style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.s})` }}>
          {shell ? (
            /* Vỏ iPhone — mode Dev: bấm viền = chép context cả màn. QC 2026-11-29: khung chung thư viện iOS (IosDeviceFrame), iframe bắt đầu dưới status bar */
            <IosDeviceFrame
              dataId={dataId}
              model={phone}
              width={bp}
              height={h}
              safeArea="top"
              statusBg={statusBg ?? undefined}
              content={statusBg && isDark(statusBg) ? 'light' : 'dark'}
              homeContent="dark" /* QC 2026-11-29: home indicator luôn đen — đáy màn prototype nền sáng */
              onClick={mode === 'dev' ? copyScreen : undefined}
              title={mode === 'dev' ? 'Bấm vỏ máy = chép context cả màn cho AI' : undefined}
              className={mode === 'dev' ? 'cursor-copy' : undefined}
            >
              {iframe}
            </IosDeviceFrame>
          ) : (
            <div data-id={`${dataId}-device`} className="overflow-hidden rounded-base border bg-bg-container shadow-bottom-3" style={{ width: bp, height: h }}>
              {iframe}
            </div>
          )}
        </div>

        {/* Panel Ghi chú — nổi cạnh phải khung (wireframe Frame 2), cao bằng khung */}
        {mode === 'note' && (
          <div
            ref={noteBoxRef}
            data-id={`${dataId}-note-box`}
            className={cn('absolute flex', !ready && 'invisible')}
            style={{ left: view.x + frame.w * view.s + NOTE.gap, top: view.y, height: Math.max(frame.h * view.s, NOTE.minH) }}
          >
            <NotePanel
              dataId="flow-note"
              notes={notes}
              missing={missing}
              breakpoint={bp}
              activeId={activeNote}
              editable={editable}
              docs={docs}
              draft={draft}
              onEdit={(n) => {
                setActiveNote(null);
                setDraft({ id: n.id, target: null });
                setDraftEl(null);
                noteRef.current?.reveal(n.id);
              }}
              onCancel={() => {
                setDraft(null);
                setDraftEl(null);
              }}
              onSave={saveNote}
              onDelete={deleteNote}
              onHover={(id) => noteRef.current?.highlight(id ?? activeNote)}
              onReveal={(id) => {
                setActiveNote(id);
                noteRef.current?.reveal(id);
              }}
            />
          </div>
        )}

        {/* Danh sách Comment (UI Annotate) — cùng chỗ panel Ghi chú; ui-annotate.ts dời panel của engine vào shadow root của khối này */}
        {mode === 'comment' && (
          <div
            ref={noteBoxRef}
            data-id={`${dataId}-comment-box`}
            className={cn('absolute flex w-90', !ready && 'invisible')}
            style={{ left: view.x + frame.w * view.s + NOTE.gap, top: view.y, height: Math.max(frame.h * view.s, NOTE.minH) }}
          >
            <div ref={commentHostRef} data-id={`${dataId}-comment-list`} className="flex min-w-0 flex-1" />
          </div>
        )}

        {/* Space / đang kéo → phủ lên iframe để nó không ăn chuột */}
        {(space || dragging) && <div data-id={`${dataId}-pan-shield`} className="absolute inset-0" />}
      </div>

      {/* Vùng nhìn thấy: chỉ chứa hàng điều khiển cố định — chuột xuyên qua xuống canvas */}
      <main ref={stageRef} data-id={dataId} className="@container pointer-events-none relative z-10 min-w-0 flex-1">
        <CanvasBar
          dataId={`${dataId}-bar`}
          topLeft={
            <>
              <FlowBreadcrumb
                dataId={`${dataId}-breadcrumb`}
                group={group}
                flowTitle={flowTitle}
                flowHref={hasOverview ? `/flow/${flowId}` : undefined}
                current={stateLabel(stateNo, state.title)}
                readOnly={!inspectable}
              />
              {shellCopied && (
                <Badge dataId={`${dataId}-shell-copied`} size="sm" tone="green">
                  Đã chép context cả màn
                </Badge>
              )}
            </>
          }
          topCenter={
            <div className="rounded-full border bg-bg-container p-1 shadow-container">
              <DeviceSwitch dataId={`${dataId}-device-switch`} />
            </div>
          }
          topRight={showInspect && !inspectOpen ? undefined : renderActions(false)}
          bottomCenter={<FlowToolbar dataId={`${dataId}-toolbar`} mode={mode} onChange={setMode} inspectable={inspectable} />}
          bottomRight={<ZoomControls dataId={`${dataId}-zoom`} scale={view.s} onZoom={zoomCenter} onFit={fit} />}
        />
      </main>
      {/* Cột phải (FlowRightColumn): Inspect ở mode Default + Dev; Note / Comment để trống (panel nổi cạnh khung) */}
      {dock &&
        showInspect &&
        createPortal(
          <div className="pointer-events-auto flex min-h-0 flex-1 flex-col">
            <DevInspector
              dataId="flow-dev"
              mode={mode}
              locked={!inspectable}
              screen={screen}
              data={inspection}
              shell={shell}
              outline={outline}
              onOutline={(on) => {
                setOutline(on);
                devRef.current?.outlineAll(on);
              }}
              onRescan={rescan}
              onSelect={setSelected}
              onHover={(el) => devRef.current?.hover(el)}
              onLocate={(els) => devRef.current?.flash(els)}
              getContext={() => contextText(true)}
              collapsedActions={renderActions(true)}
              onOpenChange={setInspectOpen}
              dsLinks={dsLinks}
            />
          </div>,
          dock,
        )}
    </>
  );
}
