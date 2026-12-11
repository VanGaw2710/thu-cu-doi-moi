import type { Metadata } from 'next';
import { DocsPage } from '@/components/dmx-ds/organisms/DocsPage/DocsPage';
import { DocsTabs } from '@/components/dmx-ds/molecules/DocsTabs/DocsTabs';
import { DocsTokenTable } from '@/components/dmx-ds/molecules/DocsTokenTable/DocsTokenTable';
import { DocsCode } from '@/components/dmx-ds/molecules/DocsCode/DocsCode';
import { DocsHeading } from '@/components/dmx-ds/molecules/DocsHeading/DocsHeading';
import { InlineCode } from '@/components/dmx-ds/atoms/InlineCode/InlineCode';

export const metadata: Metadata = { title: 'Illustration' };

/**
 * Bộ illustration 3D (ảnh AI DỰNG / PO gửi) của prototype Core Flow — chép từ kho `/assets` của DMX-AI-UI (2026-12-11).
 * `size` = cỡ hiển thị thật trên prototype · `where` = data-id nơi dùng · `bg` = nền thẻ đặt ảnh (để xem đúng ngữ cảnh).
 */
const ILLOS = [
  { id: 'thu-cu-doi-moi', file: '/coreflow/promo/illo-thu-cu-doi-moi.webp', name: 'Thu cũ đổi mới', size: 24, where: 'pdp-cond-promo-icon (BuyboxCondPromo)', bg: 'bg-cf-tradein-bg', note: 'Dùng chung MỌI ngành — ảnh AI DỰNG (Codex) QC 2026-12-10, thay ảnh PO gửi 01/12' },
  { id: 'hssv', file: '/coreflow/promo/illo-hssv.webp', name: 'Học sinh - Sinh viên', size: 24, where: 'pdp-edu-promo-icon (BuyboxCondPromo edu)', bg: 'bg-cf-edu-bg', note: 'CHỈ ngành ICT — QC 2026-12-01 đợt 22' },
  { id: 'bao-hanh-chinh-hang', file: '/coreflow/illo/bao-hanh-chinh-hang.webp', name: 'Bảo hành chính hãng', size: 40, where: 'pdp-commit-col-illo (khối Cam kết bán hàng PDP)', bg: 'bg-bg-surface', note: 'Ảnh PO gửi — QC 2026-12-10 đợt 2' },
  { id: 'hu-gi-doi-nay', file: '/coreflow/illo/hu-gi-doi-nay.webp', name: 'Hư gì đổi nấy', size: 40, where: 'pdp-commit-col-illo (khối Cam kết bán hàng PDP)', bg: 'bg-bg-surface', note: 'Khớp cả tiêu đề "1 đổi 1" / "đổi trả" — QC 2026-12-10 đợt 2' },
  { id: 'lap-dat-mien-phi', file: '/coreflow/illo/lap-dat-mien-phi.webp', name: 'Lắp đặt miễn phí', size: 40, where: 'pdp-commit-col-illo (khối Cam kết bán hàng PDP)', bg: 'bg-bg-surface', note: 'Ảnh PO gửi — QC 2026-12-10 đợt 2' },
  { id: 'khien-bao-hanh', file: '/coreflow/illo/khien-bao-hanh.webp', name: 'Khiên gói bảo hành', size: 32, where: 'pdp-service-sheet-item-plan (popup Gói dịch vụ)', bg: 'bg-bg-surface', note: 'Ảnh user gửi, gốc 42px — QC 2026-12-07 đợt 13' },
];

const SIZE = { 24: 'size-6', 32: 'size-8', 40: 'size-10' } as const;

export default function Page() {
  return (
    <DocsPage
      href="/foundations/illustration"
      title="Illustration"
      lead="Hình minh hoạ 3D (xanh ĐMX, bo tròn, không chữ) đặt cạnh ưu đãi, cam kết, gói dịch vụ — file WebP nền trong trong public/coreflow."
    >
      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="bo-illustration" flush>Bộ illustration</DocsHeading>} dataId="illo-set" previewFollowsTheme tabs={[{ id: 'preview', content: (
<div data-id="illo-set" className="grid gap-md sm:grid-cols-3">
        {ILLOS.map((i) => (
          <figure key={i.id} data-id={`illo-set-${i.id}`} className="overflow-hidden rounded-lg border border-border-light">
            <div className="flex h-32 items-center justify-center bg-bg-subtle p-lg">
              <img src={i.file} alt={i.name} className={`object-contain ${i.id === 'khien-bao-hanh' ? 'size-10' : 'size-24'}`} /> {/* khiên gốc 42px — không phóng to cho khỏi mờ */}
            </div>
            <figcaption className="flex flex-col gap-0.5 p-md">
              <span className="font-semibold text-heading">{i.name}</span>
              <span className="font-mono text-xs text-text-secondary">{i.file}</span>
              <span className="text-xs text-text-secondary">{i.note}</span>
            </figcaption>
          </figure>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="illo-set-values" rows={ILLOS.map((i) => ({ token: i.name, value: i.file, note: `${i.size}px · ${i.where}` }))} />) }, { id: 'code', content: <DocsCode dataId="illo-set-code" flush code={`<img src="/coreflow/promo/illo-thu-cu-doi-moi.webp" alt="" aria-hidden width={24} height={24} className="block size-6 flex-none object-contain" />`} /> }]} />
      </section>

      <section className="mt-12">
        <DocsTabs title={<DocsHeading id="co-dung" flush>Cỡ dùng thật</DocsHeading>} dataId="illo-sizes" tabs={[{ id: 'preview', content: (
<div data-id="illo-sizes" className="flex flex-col gap-sm">
        {ILLOS.map((i) => (
          <div key={i.id} data-id={`illo-sizes-${i.id}`} className={`flex items-center gap-md rounded-md border border-border-light p-sm ${i.bg}`}>
            <img src={i.file} alt="" aria-hidden width={i.size} height={i.size} className={`block flex-none object-contain ${SIZE[i.size as keyof typeof SIZE]}`} />
            <span className="min-w-0 flex-1 text-sm font-semibold text-text-primary">{i.name}</span>
            <span className="font-mono text-xs text-text-secondary">{i.size}px</span>
          </div>
        ))}
      </div>
) }, { id: 'values', content: (<DocsTokenTable dataId="illo-sizes-values" rows={ILLOS.map((i) => ({ token: i.name, value: `${i.size}px`, note: i.where }))} />) }]} />
      </section>

      <DocsHeading id="them-moi">Thêm illustration mới</DocsHeading>
      <p>
        Tạo theo prompt mẫu ở kho ảnh DMX-AI-UI (<InlineCode>project/assets/prompts/thu-cu-doi-moi-2026-12-10.md</InlineCode>): 3D mềm glassy / clay, gradient xanh{' '}
        <InlineCode>#2A83E9</InlineCode>, không chữ / số / logo, chủ thể chiếm ~85% khung, đọc được ở 24px. Xuất WebP nền trong → <InlineCode>public/coreflow/illo/</InlineCode>.
      </p>
    </DocsPage>
  );
}
