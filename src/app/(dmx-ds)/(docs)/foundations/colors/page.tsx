import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { ColorStrip } from '@/components/dmx-ds/molecules/ColorStrip/ColorStrip';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';
import { colorGroups, contrastOnWhite, themeCode } from '@/data/dmx-ds/docs/tokens';

export const metadata: Metadata = { title: 'Màu sắc' };

const ratio = (n: number | null) => (n === null ? '' : `${n.toFixed(2).replace('.', ',')}:1 trên trắng${n >= 4.5 ? ' (đạt AA)' : n >= 3 ? ' (chỉ đạt chữ lớn / UI)' : ' (dưới AA)'}`);

export default function Page() {
  const groups = colorGroups();
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <DocsPage
      href="/foundations/colors"
      title="Màu sắc"
      lead={`${total} token màu, đọc trực tiếp từ globals.css. Mỗi nhóm có dải màu (Xem thử), bảng biến CSS · class · tương phản (Giá trị) và khối @theme chép được (Code).`}
    >
      <p className="mt-lg">
        Dùng qua class <InlineCode>bg-{'{tên}'}</InlineCode> · <InlineCode>text-{'{tên}'}</InlineCode> · <InlineCode>border-{'{tên}'}</InlineCode>. Màu dưới AA
        (vd <InlineCode>text-muted</InlineCode> 2,58:1) KHÔNG dùng cho chữ cần đọc.
      </p>
      {groups.map((g) => (
        // Khung ZEN Kaiz (2026-11-22): tiêu đề nhóm chung hàng dải Segmented, đoạn dẫn ngay dưới
        <section key={g.id} data-id={`colors-group-${g.id}`} className="mt-12">
          <DocsTabs
            title={
              <DocsHeading id={g.id} flush>
                {g.title}
              </DocsHeading>
            }
            note={g.lead}
            dataId={`colors-${g.id}`}
            previewFlush
            tabs={[
              {
                id: 'preview',
                content: (
                  <ColorStrip
                    dataId={`colors-strip-${g.id}`}
                    items={g.items.map((c) => ({ name: c.name, value: c.value, contrast: contrastOnWhite(c.value) }))}
                  />
                ),
              },
              {
                id: 'values',
                content: (
                  <DocsTokenTable
                    dataId={`colors-values-${g.id}`}
                    rows={g.items.map((c) => ({
                      token: `--color-${c.name}`,
                      value: c.value,
                      classes: [`bg-${c.name}`, `text-${c.name}`, `border-${c.name}`],
                      note: [ratio(contrastOnWhite(c.value)), c.note].filter(Boolean).join(' · '),
                    }))}
                  />
                ),
              },
              {
                id: 'code',
                content: (
                  <DocsCode
                    dataId={`colors-code-${g.id}`}
                    flush
                    code={themeCode(
                      g.items.map((c) => ({ ...c, name: `color-${c.name}` })),
                      `/* Dùng */\n<div className="bg-${g.items[0].name} text-${g.items[g.items.length > 1 ? 1 : 0].name}" />`,
                    )}
                  />
                ),
              },
            ]}
          />
        </section>
      ))}
    </DocsPage>
  );
}
