'use client';

import { useEffect, useRef, useState } from 'react';
import { AssistantLauncher } from '@/components/dmx-ds/molecules/AssistantLauncher/AssistantLauncher';
import { AssistantChatHeader } from '@/components/dmx-ds/molecules/AssistantChatHeader/AssistantChatHeader';
import { AssistantWelcome } from '@/components/dmx-ds/molecules/AssistantWelcome/AssistantWelcome';
import { AssistantMessage } from '@/components/dmx-ds/molecules/AssistantMessage/AssistantMessage';
import { AssistantComposer } from '@/components/dmx-ds/molecules/AssistantComposer/AssistantComposer';
import { NUDGE_TEXT, WELCOME_CHIPS, reply, type AssistantReply } from '@/data/dmx-ds/coreflow/assistant';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

type Msg = { id: number; role: 'user'; text: string } | { id: number; role: 'ai'; pending: boolean; r?: AssistantReply };

interface CoreAssistantProps {
  /** Mở sẵn khung chat (demo / deep link). Mặc định chỉ hiện nút nổi */
  defaultOpen?: boolean;
  /** Bong bóng nhắc cạnh nút nổi — null = không nhắc */
  nudge?: keyof typeof NUDGE_TEXT | null;
  /** `fixed` = nổi góc phải dưới màn hình (mặc định) · `contained` = nằm trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
  /** Chừa chỗ thanh điều hướng mobile — đẩy nút nổi lên trên navbar */
  aboveNavbar?: boolean;
  onOpenProduct?: (p: CoreProduct) => void;
  /** "Mở rộng" sang AI Mode toàn màn hình */
  onExpand?: () => void;
}

const THINK_MS = 900;

/**
 * Trợ lý ĐMX — viết lại TSX từ `dmx/DMXAssistant.dc.html` (DMX-AI-UI, 2026-10-27), phần dùng trên mọi trang (AI Panel):
 * nút nổi mascot 48px + bong bóng gợi ý · khung chat bên phải (desktop 400px) / toàn màn hình (mobile): chào mừng + chip gợi ý,
 * bong bóng người dùng xanh, AI trả lời chữ + "Em hiểu mình cần" + thẻ SP sinh ngay trong luồng chat (KHÔNG mở drawer/sheet — CLAUDE.md §12),
 * chấm "đang trả lời", ô nhập bo tròn (Enter gửi, Shift+Enter xuống dòng).
 * Ghép 5 molecule (tách 2026-10-28): `AssistantLauncher` · `AssistantChatHeader` · `AssistantWelcome` · `AssistantMessage` · `AssistantComposer` — file này chỉ giữ state.
 * Trả lời là [Mock] rút gọn từ ai-mode-engine.js. CHƯA port: AI Mode toàn màn hình, lịch sử trò chuyện, gửi ảnh, giọng nói, card đặt hàng / OTP / địa chỉ, cột phải.
 */
export function CoreAssistant({ defaultOpen = false, nudge = 'default', position = 'fixed', aboveNavbar = false, onOpenProduct, onExpand }: CoreAssistantProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [showNudge, setShowNudge] = useState(!!nudge);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [lastCate, setLastCate] = useState<string>();
  const scroll = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const busy = msgs.some((m) => m.role === 'ai' && m.pending);

  useEffect(() => {
    scroll.current?.scrollTo({ top: scroll.current.scrollHeight, behavior: 'smooth' });
  }, [msgs]);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t || busy) return;
    const id = Date.now();
    setMsgs((m) => [...m, { id, role: 'user', text: t }, { id: id + 1, role: 'ai', pending: true }]);
    setInput('');
    timer.current = setTimeout(() => {
      const r = reply(t, lastCate);
      if (r.cate) setLastCate(r.cate);
      setMsgs((m) => m.map((x) => (x.id === id + 1 ? { id: x.id, role: 'ai', pending: false, r } : x)));
    }, THINK_MS);
  };

  const fixed = position === 'fixed';

  return (
    <div data-id="ai-root" className={fixed ? '' : 'absolute inset-0 overflow-hidden'}>
      {!open && (
        <AssistantLauncher
          nudge={showNudge && nudge ? NUDGE_TEXT[nudge] : null}
          busy={busy}
          position={position}
          aboveNavbar={aboveNavbar}
          onOpen={() => setOpen(true)}
          onDismissNudge={() => setShowNudge(false)}
        />
      )}

      {open && (
        <section
          data-id="ai-chat"
          aria-label="Trợ lý ĐMX"
          className={`${fixed ? 'fixed' : 'absolute'} inset-0 z-50 flex flex-col bg-bg-page md:inset-y-sm md:right-sm md:left-auto md:w-100 md:overflow-hidden md:rounded-2xl md:shadow-overlay`}
        >
          <AssistantChatHeader onExpand={onExpand} onClose={() => setOpen(false)} />

          <div ref={scroll} className="min-h-0 flex-1 overflow-y-auto">
            <div className="mx-auto flex max-w-190 flex-col gap-lg p-lg">
              {!msgs.length && <AssistantWelcome chips={WELCOME_CHIPS} onPick={send} />}
              {msgs.map((m) =>
                m.role === 'user' ? (
                  <AssistantMessage key={m.id} role="user" text={m.text} />
                ) : (
                  <AssistantMessage key={m.id} role="ai" pending={m.pending} reply={m.r} onChip={send} onOpenProduct={onOpenProduct} />
                ),
              )}
            </div>
          </div>

          <AssistantComposer value={input} onChange={setInput} onSend={send} busy={busy} />
        </section>
      )}
    </div>
  );
}
