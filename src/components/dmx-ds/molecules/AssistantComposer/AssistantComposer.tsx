'use client';

import type { FormEvent } from 'react';
import { IconArrowUpLine, IconMicrophoneLine, IconPlusLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface AssistantComposerProps {
  value: string;
  onChange: (value: string) => void;
  /** Gửi — Enter (không Shift, không đang gõ dấu) hoặc nút mũi tên */
  onSend: (value: string) => void;
  /** Trợ lý đang trả lời — khoá nút gửi */
  busy?: boolean;
  /** Nút + đính kèm ảnh SP (chưa port) */
  onAttach?: () => void;
  /** Nút micro (chưa port) */
  onVoice?: () => void;
}

/**
 * Ô nhập khung chat Trợ lý ĐMX: bo tròn · + đính kèm · ô chữ tự giãn (Enter gửi, Shift+Enter xuống dòng) · micro · nút gửi xanh (xám khi trống / đang trả lời).
 * Tách từ `CoreAssistant` (2026-10-28), viết lại từ `ai-composer` trong `dmx/DMXAssistant.dc.html`.
 */
export function AssistantComposer({ value, onChange, onSend, busy = false, onAttach, onVoice }: AssistantComposerProps) {
  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSend(value);
  };
  return (
    <form onSubmit={submit} className="bg-bg-page p-md">
      <div data-id="ai-composer" className="flex min-h-13 items-end gap-xs rounded-cf-composer bg-bg-surface p-1.5 ring-1 ring-border-light ring-inset">
        <button
          type="button"
          data-id="ai-composer-attach"
          onClick={onAttach}
          aria-label="Đính kèm ảnh sản phẩm"
          title="Đính kèm ảnh"
          className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-full text-cf-ink-2 hover:bg-bg-subtle"
        >
          <IconPlusLine className="size-5" />
        </button>
        <textarea
          data-id="ai-composer-input"
          rows={1}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              onSend(value);
            }
          }}
          placeholder="Mình cần tìm gì ạ?"
          aria-label="Nhắn Trợ lý ĐMX"
          className="max-h-30 min-w-0 flex-1 resize-none bg-transparent px-xs py-2.25 text-base"
        />
        <button
          type="button"
          data-id="ai-composer-voice"
          onClick={onVoice}
          aria-label="Nói"
          title="Nói"
          className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-full text-cf-ink-2 hover:bg-bg-subtle"
        >
          <IconMicrophoneLine className="size-5" />
        </button>
        <button
          type="submit"
          data-id="ai-composer-send"
          aria-label="Gửi"
          disabled={!value.trim() || busy}
          className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-full bg-action text-text-inverse disabled:cursor-default disabled:bg-border-light disabled:text-text-secondary"
        >
          <IconArrowUpLine className="size-5" />
        </button>
      </div>
    </form>
  );
}
