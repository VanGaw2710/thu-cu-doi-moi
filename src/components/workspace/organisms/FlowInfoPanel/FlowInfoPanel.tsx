'use client';

/**
 * DỰNG — panel phải "Thông tin luồng" của Flow viewer, mode Default (2026-11-22 user): luồng này là gì · mục tiêu · bối cảnh / yêu cầu ·
 * tài liệu liên quan. Nội dung = thân project/flows/{flow}/flow.md theo khung project/flows/TEMPLATE.md (store: flowInfoSections),
 * markdown render ở server. Tài liệu .md trong repo → drawer phải (DocDrawer, cần DocDrawerProvider bọc ngoài) · URL / link app → DocLink.
 * Nút thu gọn ở góc trên phải panel; thu gọn còn 1 nút cùng chỗ để mở lại. Trạng thái nhớ ở workspace-prefs (flowInfo).
 * Đọc prefs trong layout effect → khung đầu tiên hiện ra đã đúng trạng thái (SSR chưa vẽ panel — không nháy mở rồi đóng).
 * 2026-11-22 (user): kéo mép trái đổi độ rộng y như side panel trái (ResizeHandle · prefs infoWidth — cả cột phải Flow viewer theo bề rộng này) ·
 *   thu gọn = khung panel co đúng vào ô nút mở lại ở góc trên phải (clip-path, nội dung mờ dần), mở lại = nở ra từ ô đó.
 *   Ô nút luôn nằm sẵn dưới panel (inert khi panel mở) → panel co xong là lộ đúng nút, không giật.
 * v2 (2026-11-23 user): mỗi mục (Luồng này là gì · Mục tiêu · Bối cảnh · yêu cầu · mục tự do · Tài liệu liên quan) là 1 mục Accordion ZEN
 *   `type="multiple"`, thu / mở riêng, mặc định mở hết. Panel nằm ở flow/[flow]/layout.tsx (FlowRightColumn) → đổi màn giữ nguyên mục đang thu.
 *   Chữ trước mục `##` đầu tiên (không tiêu đề) hiện trên cùng, không thu được.
 * v3 (2026-11-29, D13): chỉ trang Tổng quan ảnh dùng kiểu cột + thu gọn như trên. Trang màn truyền `onClose` → panel nổi đè Inspect
 *   (FlowRightColumn), luôn mở, cao hết cột, nút góc trên phải = Đóng (Esc), không có ô thu gọn. Nội dung giữ nguyên.
 */
import { useLayoutEffect, useRef, useState } from 'react';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Accordion } from '@/components/zen/molecules/Accordion/Accordion';
import { Segmented } from '@/components/zen/molecules/Segmented/Segmented';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconButton } from '@/components/zen/atoms/IconButton/IconButton';
import { IconFileDocLine, IconLayoutRightLine, IconXMediumLine } from '@/components/zen/atoms/Icon/icons';
import { Tooltip } from '@/components/zen/atoms/Tooltip/Tooltip';
import { cn } from '@/components/zen/lib/cn';
import { ResizeHandle } from '@/components/workspace/atoms/ResizeHandle/ResizeHandle';
import { DocLink } from '@/components/workspace/atoms/DocLink/DocLink';
import { useDocDrawer } from '@/components/workspace/organisms/DocDrawer/DocDrawer';
import { isRepoMarkdown } from '@/lib/store/doc-path';
import { motionMs, motionToken, reducedMotion } from '@/lib/motion';
import { applyInfoWidth, INFO_WIDTH, readPrefs, writePrefs, type IosCutout } from '@/lib/workspace-prefs';
import { useIosCutout } from '@/lib/use-ios-cutout';

export type FlowInfoDoc = { id: string; title: string; type: string; href: string; /** id không có trong library.md */ missing?: boolean };

export type FlowInfoPanelProps = {
  flowTitle: string;
  stateCount: number;
  /** Theo thứ tự khung — `key` rỗng = mục ngoài khung · `html` rỗng = chưa viết */
  sections: { key: string; title: string; html: string }[];
  docs: FlowInfoDoc[];
  /** Đường dẫn flow.md — chỉ chỗ viết khi mục còn trống */
  file: string;
  /** Trang màn (v3): panel nổi đè Inspect — có hàm này thì luôn mở, nút góc = đóng */
  onClose?: () => void;
  dataId?: string;
};

export function FlowInfoPanel({ flowTitle, stateCount, sections, docs, file, onClose, dataId = 'flow-info' }: FlowInfoPanelProps) {
  const drawer = useDocDrawer();
  const [cutout, setCutout] = useIosCutout();
  const [open, setOpen] = useState<boolean | null>(null);
  const panelRef = useRef<HTMLElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  /** Vừa bấm mở → chạy hiệu ứng nở (lần dựng đầu theo prefs thì không) · đang co → bỏ qua bấm thêm */
  const growing = useRef(false);
  const closing = useRef(false);

  useLayoutEffect(() => setOpen(readPrefs().flowInfo), []);

  /** Khung panel co về / nở từ đúng ô nút (góc trên phải). Nội dung mờ nhanh hơn khung — khung co / nở là chính */
  const morph = (el: HTMLElement, collapse: boolean, done?: () => void) => {
    const box = boxRef.current?.getBoundingClientRect();
    if (!box || reducedMotion()) return done?.();
    const { width, height } = el.getBoundingClientRect();
    const radius = getComputedStyle(el).borderTopRightRadius;
    const full = `inset(0px 0px 0px 0px round ${radius})`;
    const small = `inset(0px 0px ${height - box.height}px ${width - box.width}px round ${radius})`;
    const duration = motionMs('--motion-base');
    const fade = motionMs('--motion-fast');
    const easing = motionToken('--ease-standard') || 'ease-out';
    const anim = el.animate({ clipPath: collapse ? [full, small] : [small, full] }, { duration, easing });
    for (const child of Array.from(el.children))
      child.animate(
        { opacity: collapse ? [1, 0] : [0, 1] },
        collapse ? { duration: fade, easing, fill: 'forwards' } : { duration: fade, easing, delay: duration - fade, fill: 'backwards' },
      );
    if (done) anim.onfinish = done;
  };

  const expand = () => {
    growing.current = true;
    setOpen(true);
    writePrefs({ flowInfo: true });
  };
  const collapse = () => {
    if (closing.current) return;
    writePrefs({ flowInfo: false });
    const el = panelRef.current;
    if (!el) return setOpen(false);
    closing.current = true;
    morph(el, true, () => {
      closing.current = false;
      setOpen(false);
    });
  };

  useLayoutEffect(() => {
    if (!open || !growing.current || !panelRef.current) return;
    growing.current = false;
    morph(panelRef.current, false);
  }, [open]);

  if (open === null) return null;
  const shown = !!onClose || open;

  /** Mục có tiêu đề → mục accordion. `dom` = tiền tố data-id cũ (`${dataId}-section-{key|i}`) */
  const titled = sections.flatMap((s, i) => (s.title ? [{ ...s, id: s.key || `extra-${i}`, dom: `${dataId}-section-${s.key || i}` }] : []));

  return (
    <div className={cn('relative flex min-h-0 flex-col', onClose && 'flex-1')}>
      {/* Ô nút mở lại — luôn ở góc trên phải; panel mở thì nằm dưới panel (inert), panel thu gọn co đúng vào ô này */}
      {!onClose && (
        <div ref={boxRef} data-id={`${dataId}-collapsed`} inert={open} className="ws-float absolute right-0 top-0 p-1">
          <Tooltip content="Hiện thông tin luồng" side="left" dataId={`${dataId}-expand-tooltip`}>
            <IconButton dataId={`${dataId}-expand`} icon={IconLayoutRightLine} label="Hiện thông tin luồng" size="sm" level="flat" onClick={expand} />
          </Tooltip>
        </div>
      )}

      {shown && (
        <section ref={panelRef} data-id={dataId} aria-labelledby={`${dataId}-title`} className={cn('ws-float relative flex min-h-0 flex-col', onClose && 'flex-1 shadow-popover')}>
          <ResizeHandle
            edge="left"
            limits={INFO_WIDTH}
            label="Kéo để đổi độ rộng panel thông tin luồng"
            dataId={`${dataId}-resize`}
            getWidth={() => panelRef.current?.getBoundingClientRect().width ?? INFO_WIDTH.default}
            onResize={(w, persist) => {
              applyInfoWidth(w);
              if (persist) writePrefs({ infoWidth: w });
            }}
          />
          <header data-id={`${dataId}-header`} className="flex items-start gap-2 border-b py-3 pl-4 pr-2">
            <div className="min-w-0 flex-1">
              <h2 id={`${dataId}-title`} data-id={`${dataId}-title`} className="text-subheading font-bold text-content-neutral-strongest">
                Thông tin luồng
              </h2>
              <p data-id={`${dataId}-meta`} title={`Flow - ${flowTitle}`} className="truncate text-body-small text-content-neutral-base">
                Flow - {flowTitle} · {stateCount} màn
              </p>
            </div>
            {onClose ? (
              <Tooltip content="Đóng (Esc)" side="left" dataId={`${dataId}-close-tooltip`}>
                <IconButton dataId={`${dataId}-close`} icon={IconXMediumLine} label="Đóng thông tin luồng" size="sm" level="flat" onClick={onClose} />
              </Tooltip>
            ) : (
              <Tooltip content="Thu gọn" side="left" dataId={`${dataId}-collapse-tooltip`}>
                <IconButton dataId={`${dataId}-collapse`} icon={IconLayoutRightLine} label="Thu gọn thông tin luồng" size="sm" level="flat" onClick={collapse} />
              </Tooltip>
            )}
          </header>

          <div data-id={`${dataId}-body`} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pb-4 pt-1">
            {/* QC 2026-11-29: chọn vỏ iPhone của khung Mobile — tai thỏ | Dynamic Island (pill). Nhớ ở prefs, canvas đổi ngay */}
            <div data-id={`${dataId}-device-frame`} className="flex items-center justify-between gap-2 border-b py-3">
              <span data-id={`${dataId}-device-frame-label`} className="text-body-base font-bold text-content-neutral-strongest">
                Khung iPhone
              </span>
              <Segmented
                dataId={`${dataId}-device-frame-switch`}
                aria-label="Khung iPhone"
                size="sm"
                value={cutout}
                onChange={(v) => setCutout(v as IosCutout)}
                options={[
                  { value: 'notch', label: 'Tai thỏ' },
                  { value: 'island', label: 'Dynamic Island' },
                ]}
              />
            </div>
            {sections
              .filter((s) => !s.title)
              .map((s, i) => (
                <div key={i} data-id={`${dataId}-section-${i}-content`} className="zen-prose pt-3 text-body-base" dangerouslySetInnerHTML={{ __html: s.html }} />
              ))}
            <Accordion
              dataId={`${dataId}-sections`}
              // Tiêu đề mục body-base đậm (Accordion sm là body-extra medium) · nội dung giữ màu prose — sửa từ ngoài, không đụng zen/
              className="[&_button>span:first-child]:min-w-0 [&_button>span:first-child]:text-body-base [&_button>span:first-child]:font-bold [&>div:last-child]:border-b-0"
              size="sm"
              type="multiple"
              defaultOpen={[...titled.map((s) => s.id), 'docs']}
              items={[
                ...titled.map((s) => ({
                  id: s.id,
                  title: (
                    <span id={`${s.dom}-title`} data-id={`${s.dom}-title`}>
                      {s.title}
                    </span>
                  ),
                  content: s.html ? (
                    <div data-id={`${s.dom}-content`} className="zen-prose text-body-base" dangerouslySetInnerHTML={{ __html: s.html }} />
                  ) : (
                    <p data-id={`${s.dom}-empty`} className="text-body-small text-content-neutral-light">
                      Chưa viết — thêm mục <code>## {s.title}</code> vào <code>{file}</code>
                    </p>
                  ),
                })),
                {
                  id: 'docs',
                  title: (
                    <span id={`${dataId}-docs-title`} data-id={`${dataId}-docs-title`}>
                      Tài liệu liên quan
                    </span>
                  ),
                  content: docs.length ? (
                    <ul data-id={`${dataId}-docs-list`} className="flex flex-col">
                      {docs.map((d) => (
                        <li key={d.id} data-id={`${dataId}-doc-${d.id}`} className="flex items-center gap-2 border-b py-2 last:border-b-0">
                          <div className="flex min-w-0 flex-1">
                            {d.missing ? (
                              <span data-id={`${dataId}-doc-${d.id}-missing`} className="text-body-small text-content-warning-base">
                                <code>{d.id}</code> không có trong library.md
                              </span>
                            ) : isRepoMarkdown(d.href) ? (
                              <button
                                type="button"
                                data-id={`${dataId}-doc-${d.id}-link`}
                                title={d.href}
                                onClick={() => drawer.open(d.id, d.title)}
                                className="inline-flex min-w-0 items-center gap-1 rounded-xs text-left text-body-small text-content-hyperlink underline-offset-2 hover:underline"
                              >
                                <Icon glyph={IconFileDocLine} size={16} className="shrink-0" />
                                <span className="truncate">{d.title}</span>
                              </button>
                            ) : (
                              <DocLink href={d.href} icon={IconFileDocLine} dataId={`${dataId}-doc-${d.id}-link`}>
                                {d.title}
                              </DocLink>
                            )}
                          </div>
                          {d.type && (
                            <Badge dataId={`${dataId}-doc-${d.id}-type`} size="sm">
                              {d.type}
                            </Badge>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p data-id={`${dataId}-docs-empty`} className="text-body-small text-content-neutral-light">
                      Chưa gắn — thêm <code>docs: [id]</code> (id trong <code>project/library.md</code>) vào frontmatter <code>{file}</code>
                    </p>
                  ),
                },
              ]}
            />
          </div>
        </section>
      )}
    </div>
  );
}
