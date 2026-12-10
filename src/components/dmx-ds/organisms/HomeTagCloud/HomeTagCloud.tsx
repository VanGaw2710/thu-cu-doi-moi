import { HOME_TAGS } from '@/data/dmx-ds/coreflow/home';

interface HomeTagCloudProps {
  /** Bấm 1 từ khoá → trang tìm kiếm */
  onSearch?: (q: string) => void;
}

/**
 * Khối "Mọi người cũng tìm kiếm" (Xu hướng) cuối trang chủ: 12 từ khoá = ngành + 1–2 hãng bán chạy nhất ngành (catalog THẬT), chip nhỏ cao 32 xuống dòng tự do.
 * Chip có chữ bo 8 theo rule nút Core Flow (QC 2026-10-19). Viết lại từ `home-tag-cloud` trong `dmx/DMXHome.dc.html` (2026-10-28).
 */
export function HomeTagCloud({ onSearch }: HomeTagCloudProps) {
  return (
    <section data-id="home-tag-cloud" className="text-text-primary">
      <h2 className="mb-sm text-lg leading-6 font-semibold uppercase">Mọi người cũng tìm kiếm</h2>
      <div className="flex flex-wrap gap-sm">
        {HOME_TAGS.map((t) => (
          <button key={t} type="button" data-id="home-tag" onClick={() => onSearch?.(t)} className="h-10 cursor-pointer rounded-cf-btn-40 bg-bg-surface px-lg text-sm font-medium text-text-primary hover:bg-cf-hover" /* prototype ZEN Chip small secondary: nền trắng chữ đen cao 40 bo 10 (đối chiếu 2026-11-17) */>
            {t}
          </button>
        ))}
      </div>
    </section>
  );
}
