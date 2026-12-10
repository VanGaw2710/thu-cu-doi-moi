'use client';

import { useMemo, useState } from 'react';
import { cn } from '@/components/zen/lib/cn';
import { Icon } from '@/components/zen/atoms/Icon/Icon';
import { IconCheckLine, IconCopyLine } from '@/components/zen/atoms/Icon/icons';

/* Tô màu TSX tối giản (không thư viện): comment · string · keyword · tag JSX · số */
const RULES: Array<[RegExp, string]> = [
  [/^(\/\/[^\n]*|\/\*[\s\S]*?\*\/|\{\/\*[\s\S]*?\*\/\})/, 'text-[#8d8d8d]'],
  [/^(`(?:\\.|[^`])*`|'(?:\\.|[^'\n])*'|"(?:\\.|[^"\n])*")/, 'text-[#a6f8b1]'],
  [/^(<\/?[A-Z][\w.]*|<\/?[a-z][\w-]*|\/?>)/, 'text-[#ff94dd]'],
  [/^\b(import|from|export|function|return|const|let|type|as|if|else|true|false|null|undefined|new|async|await|default|=>)\b/, 'text-[#cae2ff]'],
  [/^\b\d+(\.\d+)?\b/, 'text-[#ffc759]'],
  [/^[A-Za-z_$][\w$-]*(?==)/, 'text-[#ffd4f0]'],
];

function highlight(code: string) {
  const out: Array<{ t: string; c?: string }> = [];
  let rest = code;
  while (rest.length) {
    let hit = false;
    for (const [re, c] of RULES) {
      const m = rest.match(re);
      if (m && m[0].length) {
        out.push({ t: m[0], c });
        rest = rest.slice(m[0].length);
        hit = true;
        break;
      }
    }
    if (!hit) {
      const m = rest.match(/^[\s\S][^<'"`/{A-Za-z0-9=]*/);
      out.push({ t: m![0] });
      rest = rest.slice(m![0].length);
    }
  }
  return out;
}

export function CodeBlock({ code, className, maxHeight = 520 }: { code: string; className?: string; maxHeight?: number }) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => highlight(code), [code]);
  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className={cn('group/code relative overflow-hidden rounded-xl bg-bg-black-solid text-content-on-dark-overlay-base', className)}>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy code"
        className="pressable absolute top-3 right-3 z-10 inline-flex h-8 items-center gap-1 rounded-full bg-bg-white-overlay px-3 text-button-xs font-semibold text-content-on-dark-overlay-strongest opacity-80 hover:bg-bg-white-overlay-hover hover:opacity-100"
      >
        <span key={String(copied)} className="inline-flex animate-pop">
          <Icon glyph={copied ? IconCheckLine : IconCopyLine} size={16} />
        </span>
        {copied ? 'Đã copy' : 'Copy'}
      </button>
      <pre className="overflow-auto p-5 pr-24 font-mono text-[12.5px] leading-5 tracking-normal" style={{ maxHeight }}>
        <code>
          {tokens.map((tk, i) =>
            tk.c ? (
              <span key={i} className={tk.c}>
                {tk.t}
              </span>
            ) : (
              tk.t
            ),
          )}
        </code>
      </pre>
    </div>
  );
}
