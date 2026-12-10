'use client';

/**
 * DỰNG — thân side panel tab Flow viewer. v3 (2026-11-29, D13 — mẫu /flow của thầy):
 *   Cây 3 tầng có kẻ dọc nối cấp: NHÓM (chữ hoa nhỏ, đếm flow — field `group` của flow.md; flow không nhóm nằm thẳng tầng 1)
 *   → Flow (tên đậm, đếm màn) → Màn (badge số đánh lại từ 1 trong từng flow + tên; "Tổng quan" = mục đầu, badge icon).
 *   Nhóm màn trong flow (tiêu đề trước " · ") giữ tiêu đề nhóm con như v2. Màn đang xem: nền brand nhạt + badge tô đặc brand.
 *   ZEN FREE không có Tree / Sidebar nav → dựng ở đây theo token ZEN. Không dùng Accordion ZEN: cây cần mở / đóng ĐIỀU KHIỂN được
 *   (← → sang flow kề thì tự mở flow đó, không dựng lại cây) — Accordion ZEN chỉ có defaultOpen.
 *   Ô tìm "Tìm nhóm, flow, màn" (bỏ dấu; khớp tên nhóm → cả nhóm, khớp flow → cả flow) · phím `/` focus ô tìm (PanelSearch).
 *   Phím ← / → = mục trước / sau theo đúng thứ tự cây (Tổng quan → màn 1…n → flow kề) — bỏ qua khi đang gõ / dialog mở / kèm phím bổ trợ;
 *   FlowViewer chuyển phím từ trong iframe prototype ra qua sự kiện FLOW_NAV_EVENT. Chân panel: keycap ← → (FlowPanelFooter).
 * Nằm ở flow/layout.tsx (v2, 2026-11-23) — đổi màn không dựng lại (giữ cuộn, nhánh đang mở). Màn đang chọn đọc theo URL.
 * Mục vừa bấm hiện chấm shimmer (LinkPending, 2026-11-24) tới khi màn mới tải xong.
 */
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Badge } from '@/components/zen/atoms/Badge/Badge';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconArrowLeftLine, IconArrowRightLine, IconChevronRight01Line, IconGrid01Line } from '@/components/zen/atoms/Icon/icons';
import { cn } from '@/components/zen/lib/cn';
import { Keycap } from '@/components/workspace/atoms/Keycap/Keycap';
import { LinkPending } from '@/components/workspace/atoms/LinkPending/LinkPending';
import { PanelSearch } from '@/components/workspace/molecules/PanelSearch/PanelSearch';
import { matchQuery } from '@/lib/format';
import { isTypingTarget, plainKey } from '@/lib/keys';
import { FLOW_NAV_EVENT, flowPath, groupSlug, navGroups, navSequence, type NavFlow } from '@/lib/flow-nav';

export type FlowPanelProps = {
  flows: NavFlow[];
  dataId?: string;
};

const rowBase = 'flex w-full min-w-0 items-center gap-2 rounded-sm px-2 py-1.5 text-left transition-colors duration-(--motion-fast) ease-standard';
const rowIdle = 'text-content-neutral-base hover:bg-bg-neutral-flat-hover hover:text-content-neutral-strongest';
const rowActive = 'bg-bg-accent-subtle font-medium text-content-neutral-strongest';
const countClass = 'ml-auto shrink-0 text-body-small font-regular tabular-nums text-content-neutral-light';

/** Mở / đóng 1 nhánh — chiều cao 0fr → 1fr, nhanh, không nảy (ui.md › ngoại lệ workspace) */
function Branch({ open, children, dataId }: { open: boolean; children: ReactNode; dataId: string }) {
  return (
    <div className={cn('grid transition-[grid-template-rows] duration-(--motion-fast) ease-standard', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')} inert={!open}>
      <ul data-id={dataId} className="ml-3 flex min-h-0 flex-col gap-0.5 overflow-hidden border-l pl-2">
        {children}
      </ul>
    </div>
  );
}

function Toggle({ open, onClick, children, dataId, title }: { open: boolean; onClick: () => void; children: ReactNode; dataId: string; title: string }) {
  return (
    <button type="button" data-id={dataId} aria-expanded={open} title={title} onClick={onClick} className={cn(rowBase, rowIdle)}>
      <Icon glyph={IconChevronRight01Line} size={16} className={cn('transition-transform duration-(--motion-fast) ease-standard', open && 'rotate-90')} />
      {children}
    </button>
  );
}

export function FlowPanel({ flows, dataId = 'flow-panel' }: FlowPanelProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { flow: activeFlow, state: activeState } = flowPath(pathname);
  const navRef = useRef<HTMLElement>(null);

  const [q, setQ] = useState('');
  const searching = !!q.trim();
  const shown = useMemo(() => {
    const groups = navGroups(flows);
    if (!searching) return groups;
    return groups
      .map((g) =>
        g.name && matchQuery(g.name, q)
          ? g
          : {
              ...g,
              flows: g.flows
                .map((f) => (matchQuery(`${f.title} ${f.id}`, q) ? f : { ...f, overview: false, states: f.states.filter((s) => matchQuery(`${s.title} ${s.id}`, q)) }))
                .filter((f) => f.states.length),
            },
      )
      .filter((g) => g.flows.length);
  }, [flows, q, searching]);
  const count = shown.reduce((n, g) => n + g.flows.reduce((m, f) => m + f.states.length, 0), 0);

  /* Nhánh đang mở: mặc định nhóm + flow đang xem; đổi màn sang flow khác (← →, link) → mở thêm nhánh đó, không đóng nhánh khác */
  const [open, setOpen] = useState<Set<string>>(() => new Set());
  const activeGroup = flows.find((f) => f.id === activeFlow)?.group ?? '';
  useEffect(() => {
    setOpen((prev) => {
      const keys = [`f:${activeFlow}`, ...(activeGroup ? [`g:${activeGroup}`] : [])];
      if (keys.every((k) => prev.has(k))) return prev;
      return new Set([...prev, ...keys]);
    });
  }, [activeFlow, activeGroup]);
  const isOpen = (key: string) => searching || open.has(key);
  const toggle = (key: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(key)) next.add(key);
      return next;
    });

  /* Phím ← / → — theo thứ tự cây (flows đã xếp theo nhóm ở flow-nav) */
  const seq = useMemo(() => navSequence(flows), [flows]);
  useEffect(() => {
    const go = (dir: -1 | 1) => {
      const cur = seq.indexOf(activeState ? `/flow/${activeFlow}/${activeState}` : `/flow/${activeFlow}`);
      const next = seq[cur < 0 ? 0 : cur + dir];
      if (next) router.push(next);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.defaultPrevented || !plainKey(e) || isTypingTarget(e)) return;
      // Focus đang ở tay kéo đổi độ rộng panel (← → = đổi rộng) / nút trong tablist → để phần tử đó xử lý
      if ((e.target as Element | null)?.closest?.('[role="separator"], [role="tablist"], [role="slider"]')) return;
      e.preventDefault();
      go(e.key === 'ArrowLeft' ? -1 : 1);
    };
    const onForward = (e: Event) => go((e as CustomEvent<-1 | 1>).detail);
    window.addEventListener('keydown', onKey);
    window.addEventListener(FLOW_NAV_EVENT, onForward);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener(FLOW_NAV_EVENT, onForward);
    };
  }, [seq, activeFlow, activeState, router]);

  /* Mục đang xem luôn trong tầm nhìn (đổi màn bằng phím) */
  useEffect(() => {
    navRef.current?.querySelector('[aria-current="page"]')?.scrollIntoView({ block: 'nearest' });
  }, [pathname]);

  const flowNode = (f: NavFlow) => {
    const key = `f:${f.id}`;
    const fOpen = isOpen(key);
    return (
      <li key={f.id} data-id={`${dataId}-flow-${f.id}`}>
        <Toggle open={fOpen} onClick={() => toggle(key)} dataId={`${dataId}-flow-${f.id}-toggle`} title={f.title}>
          <span data-id={`${dataId}-flow-${f.id}-title`} className="min-w-0 truncate text-body-base font-bold text-content-neutral-strongest">
            {f.title}
          </span>
          <span data-id={`${dataId}-flow-${f.id}-count`} className={countClass}>
            {f.states.length}
          </span>
        </Toggle>
        <Branch open={fOpen} dataId={`${dataId}-states-${f.id}`}>
          {f.overview && (
            <li>
              <StateLink
                dataId={`${dataId}-overview-${f.id}`}
                href={`/flow/${f.id}`}
                active={f.id === activeFlow && !activeState}
                badge={{ icon: IconGrid01Line }}
                label="Tổng quan"
              />
            </li>
          )}
          {f.states.map((s, i) => {
            const groupStart = s.group && f.states[i - 1]?.group !== s.group;
            return (
              <Fragment key={s.id}>
                {groupStart && (
                  <li data-id={`${dataId}-group-${f.id}-${s.id}`} title={s.group} className="truncate px-2 pb-0.5 pt-2 text-body-small font-medium text-content-neutral-light">
                    {s.group}
                  </li>
                )}
                <li className={cn(s.group && 'pl-2')}>
                  <StateLink
                    dataId={`${dataId}-state-${f.id}-${s.id}`}
                    href={`/flow/${f.id}/${s.id}`}
                    active={f.id === activeFlow && s.id === activeState}
                    badge={{ no: s.no }}
                    label={s.label}
                    title={s.title}
                  />
                </li>
              </Fragment>
            );
          })}
        </Branch>
      </li>
    );
  };

  return (
    <>
      <PanelSearch dataId={`${dataId}-search`} value={q} onChange={setQ} placeholder="Tìm nhóm, flow, màn" count={count} />
      <nav ref={navRef} data-id={`${dataId}-nav`} aria-label="Danh sách flow" className="px-3 pb-3">
        <ul data-id={`${dataId}-flows`} className="flex flex-col gap-0.5">
          {shown.map((g) => {
            if (!g.name) return flowNode(g.flows[0]);
            const key = `g:${g.name}`;
            const gOpen = isOpen(key);
            return (
              <li key={key} data-id={`${dataId}-group-${groupSlug(g.name)}`}>
                <Toggle open={gOpen} onClick={() => toggle(key)} dataId={`${dataId}-group-${groupSlug(g.name)}-toggle`} title={g.name}>
                  <span className="min-w-0 truncate text-caps-s font-bold uppercase tracking-wide text-content-neutral-light">{g.name}</span>
                  <span className={countClass}>{g.flows.length}</span>
                </Toggle>
                <Branch open={gOpen} dataId={`${dataId}-group-${groupSlug(g.name)}-flows`}>
                  {g.flows.map(flowNode)}
                </Branch>
              </li>
            );
          })}
        </ul>
        {searching && !count && (
          <p data-id={`${dataId}-empty`} className="px-2 py-3 text-body-small text-content-neutral-light">
            Không có nhóm, flow hay màn nào khớp.
          </p>
        )}
      </nav>
    </>
  );
}

function StateLink({ href, active, badge, label, title, dataId }: { href: string; active: boolean; badge: { no?: number; icon?: typeof IconGrid01Line }; label: string; title?: string; dataId: string }) {
  return (
    <Link data-id={dataId} href={href} title={title ?? label} aria-current={active ? 'page' : undefined} className={cn(rowBase, 'text-body-base', active ? rowActive : rowIdle)}>
      {/* Badge ZEN — bỏ hiệu ứng pop khi dựng (danh sách điều hướng không nảy — ui.md › ngoại lệ workspace)
          QC 2026-11-29 (đợt 8): badge số = chấm tròn 20×20 (trước pill — min-w-5 + padding ngang) */}
      <Badge dataId={`${dataId}-badge`} size="xs" tone={active ? 'accent' : 'neutral'} variant={active ? 'solid' : 'subtle'} icon={badge.icon} className={cn('animate-none tabular-nums', badge.no != null ? 'size-5 px-0' : 'min-w-5')}>
        {badge.no}
      </Badge>
      <span className="min-w-0 truncate">{label}</span>
      <LinkPending dataId={`${dataId}-pending`} />
    </Link>
  );
}

/** Chân side panel: keycap ← → "chuyển màn" (v3 — thay chọn breakpoint, breakpoint dời lên hàng điều khiển trên canvas) */
export function FlowPanelFooter({ dataId = 'flow-panel-keys' }: { dataId?: string }) {
  return (
    <p data-id={dataId} className="flex items-center gap-1 text-body-small text-content-neutral-light">
      <Keycap dataId={`${dataId}-prev`} icon={IconArrowLeftLine} label="Mũi tên trái" />
      <Keycap dataId={`${dataId}-next`} icon={IconArrowRightLine} label="Mũi tên phải" />
      <span className="pl-1">chuyển màn</span>
    </p>
  );
}
