'use client';

import { tokens } from '@/components/zen/docs/data/tokens.generated';
import { TokenChip } from '@/components/zen/docs/TokenChip';
import { useThemeSettings } from '@/components/workspace/molecules/DocsTheme/DocsTheme';

export function Scale() {
  const { settings } = useThemeSettings();
  const list = tokens.radius.filter((r) => !r.cssVar.includes('action') && !r.cssVar.includes('input'));
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {list.map((r) => {
        const val = settings.radius === 'standard' ? r.standard : r.rounded;
        return (
          <div key={r.name} className="group/r flex flex-col gap-2 rounded-2xl border border-border-neutral-pale p-3">
            <div className="flex h-24 items-center justify-center rounded-xl bg-bg-neutral-pale">
              <div
                className="size-16 border-2 border-border-accent-solid bg-bg-accent-subtle transition-all duration-(--motion-slow) ease-smooth group-hover/r:size-20"
                style={{ borderRadius: `var(${r.cssVar})` }}
              />
            </div>
            <p className="text-body-small font-medium">{r.name.replace('Corner-Radius/', '')}</p>
            <TokenChip value={`rounded-${r.cssVar.replace('--radius-', '')}`} className="self-start" />
            <p className="font-mono text-[11px] tracking-normal text-content-neutral-light">Rounded {r.rounded} · Standard {r.standard} → <strong>{val}</strong></p>
          </div>
        );
      })}
    </div>
  );
}

export function Controls() {
  const list = tokens.radius.filter((r) => r.cssVar.includes('action') || r.cssVar.includes('input'));
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full min-w-[520px] text-left text-body-small">
        <thead className="text-content-neutral-light">
          <tr><th className="py-2 font-medium">Token</th><th className="py-2 font-medium">Class</th><th className="py-2 font-medium">Rounded</th><th className="py-2 font-medium">Standard</th><th className="py-2 font-medium">Xem</th></tr>
        </thead>
        <tbody>
          {list.map((r) => (
            <tr key={r.name} className="border-t border-border-neutral-pale transition-colors hover:bg-bg-neutral-pale">
              <td className="py-2 font-medium">{r.name.replace('Corner-Radius/', '')}</td>
              <td className="py-2"><TokenChip value={`rounded-${r.cssVar.replace('--radius-', '')}`} /></td>
              <td className="py-2">{r.rounded}</td>
              <td className="py-2">{r.standard}</td>
              <td className="py-2">
                {/* Xem trước đúng ngữ cảnh: token Action → khối nút, token Input → ô nhập (khối đen đặc trước đây khó đọc) */}
                {r.cssVar.includes('action') ? (
                  <span className="inline-flex h-8 w-24 items-center justify-center border border-border-neutral-subtle bg-bg-neutral-subtle text-caption font-semibold text-content-neutral-strongest transition-[border-radius] duration-(--motion-slow) ease-smooth" style={{ borderRadius: `var(${r.cssVar})` }}>Button</span>
                ) : (
                  <span className="inline-flex h-8 w-24 items-center border border-border-neutral-subtle bg-(--c-input-bg) px-2.5 text-caption text-content-placeholder shadow-input transition-[border-radius] duration-(--motion-slow) ease-smooth" style={{ borderRadius: `var(${r.cssVar})` }}>Input</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
