import type { ReactNode } from 'react';

/** Code trong dòng chữ (tên class, prop, token). Giao diện ZEN Kaiz (2026-11-03): nền subtle bo 6, chữ 0,9em đậm màu chữ chính */
export function InlineCode({ children }: { children: ReactNode }) {
  return <code className="rounded-variant bg-docs-subtle px-1.5 py-0.5 font-mono text-[0.9em] text-docs-ink">{children}</code>;
}
