import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PATTERN_DEMOS } from '@/components/dmx-ds/organisms/DocsPatternDemos/DocsPatternDemos';
import { findPattern } from '@/data/dmx-ds/docs/patterns';

export const metadata: Metadata = { title: 'Preview', robots: { index: false } };

/** Trang trần 1 mục (biến thể) component — nút "Mở trong tab mới" của khung Xem thử (khung docs render thẳng, không iframe từ QC 2026-10-28). `?s={id section}`, bỏ trống = mục đầu. Breakpoint theo bề ngang cửa sổ. */
export default async function PreviewPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ s?: string }> }) {
  const [{ slug }, { s }] = await Promise.all([params, searchParams]);
  const pattern = findPattern(slug);
  const section = pattern?.sections.find((x) => x.id === s) ?? pattern?.sections[0];
  const demo = pattern && section && PATTERN_DEMOS[pattern.name]?.[section.id];
  if (!pattern || !section || !demo) notFound();

  return (
    <div data-id="preview" className="bg-bg-page">
      {section.padded ? <div className="flex min-h-40 items-center justify-center p-lg md:p-xl">{demo()}</div> : demo()}
    </div>
  );
}
