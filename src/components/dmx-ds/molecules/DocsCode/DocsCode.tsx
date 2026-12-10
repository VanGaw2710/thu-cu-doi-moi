'use client';

import { useState } from 'react';
import { IconCheckLine, IconClipboardLine } from '@/components/dmx-ds/atoms/Icon/icons';

interface DocsCodeProps {
  code: string;
  /** Tiền tố `data-id` — sinh `${dataId}-code` · `${dataId}-code-copy-btn` */
  dataId: string;
  /** Bỏ bo góc trên khi dính dưới khung demo */
  attached?: boolean;
  /** Nằm trong tab — không bo góc */
  flush?: boolean;
}

/** Khối code nền tối + nút chép. */
export function DocsCode({ code, dataId, attached = false, flush = false }: DocsCodeProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Trình duyệt chặn clipboard — bỏ qua, người dùng vẫn bôi đen chép được
    }
  };

  // ZEN Kaiz CodeBlock (2026-11-03): nền đen bo 12 · nút "Copy" dạng pill nền xám đậm góc phải
  return (
    <div data-id={`${dataId}-code`} className={`relative bg-docs-code text-docs-code-ink ${flush ? '' : attached ? 'rounded-b-xl' : 'rounded-xl'}`}>
      <pre className="overflow-x-auto p-5 pr-24 font-mono text-xs leading-5">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        data-id={`${dataId}-code-copy-btn`}
        aria-label={copied ? 'Đã chép' : 'Chép code'}
        onClick={copy}
        className="absolute top-md right-md inline-flex h-8 cursor-pointer items-center gap-xs rounded-full bg-docs-code-btn px-md text-xs font-semibold text-docs-code-ink opacity-80 transition-[opacity,scale] duration-200 ease-zen hover:opacity-100 active:scale-95"
      >
        {copied ? <IconCheckLine className="size-4" /> : <IconClipboardLine className="size-4" />}
        {copied ? 'Đã chép' : 'Copy'}
      </button>
    </div>
  );
}
