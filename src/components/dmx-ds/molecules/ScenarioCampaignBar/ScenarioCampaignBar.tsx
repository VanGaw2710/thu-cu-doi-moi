import type { ScenarioCampaign } from '@/data/dmx-ds/coreflow/scenario';

type ScenarioCampaignBarProps = ScenarioCampaign;

/**
 * Chữ "Flash sale" của Figma (`_Flash sale`, node 2902:141663): Inter Bold 16 tracking -0,16 màu `cf-flash-sale-ink`, tia chớp SVG thay chữ "l"
 * (Figma: text "F  ash sale" + Vector đặt đè). Tia chớp = SVG xuất từ Figma `public/coreflow/scenario/flash-sale-bolt.svg` (9,11 × 19,85, giữ nguyên kích thước gốc).
 * Kịch bản khác ("Ưu đãi online") → chữ thường cùng cỡ.
 */
function Label({ label, burnt = false }: { label: string; burnt?: boolean }) {
  // QC 2026-11-11 #3: đã cháy suất → chữ xám `text-secondary` (#667085), KHÔNG tia chớp — chữ kem trên ảnh nền gần trắng không đọc được
  const flash = !burnt && /^flash sale$/i.test(label);
  return (
    <span
      data-id="pdp-scn-campaign-label"
      aria-label={label}
      className={`flex h-5 flex-none items-center text-base leading-5 font-bold tracking-[-0.01em] ${burnt ? 'text-text-secondary' : 'text-cf-flash-sale-ink'}`}
    >
      {flash ? (
        <>
          <span aria-hidden>F</span>
          <img src="/coreflow/scenario/flash-sale-bolt.svg" alt="" aria-hidden width={9.1106} height={19.8538} className="-mx-px block flex-none" />
          <span aria-hidden>ash sale</span>
        </>
      ) : (
        label
      )}
    </span>
  );
}

/** Ô số đồng hồ "00:33:11" — ô 20 bo 4 nền `cf-flash-sale-ink`, số `cf-flash-sale-from` (Figma `_Countdown`). Chuỗi DỰNG, trang tự chạy đồng hồ thật */
function Countdown({ value }: { value: string }) {
  return (
    <span data-id="pdp-scn-campaign-countdown" className="flex items-center gap-0.5 text-xs tabular-nums" aria-label={`Còn ${value}`}>
      {value.split(':').map((n, i) => (
        <span key={i} className="flex items-center gap-0.5">
          {i > 0 && (
            <span aria-hidden className="font-bold text-cf-flash-sale-ink">
              :
            </span>
          )}
          <span className="flex size-5 items-center justify-center rounded-sm bg-cf-flash-sale-ink text-cf-flash-sale-from">{n}</span>
        </span>
      ))}
    </span>
  );
}

/** Pill suất (Figma `Flash sale countdown bar`): cao 24 bo tròn · cháy suất ôm nội dung + căn phải (QC 2026-11-11 #3, trước: rộng cố định 160 như Figma) · icon lửa 16 (cùng `icon-fire.svg` của OSP Flash Sale trang chủ) · chữ 12 */
function Quota({ text, burnt }: { text: string; burnt?: boolean }) {
  return (
    <span
      data-id="pdp-scn-campaign-quota"
      className={`flex h-6 items-center gap-xs overflow-hidden rounded-full px-sm text-xs text-text-primary ${burnt ? 'ml-auto flex-none bg-fs-stock-track' : 'flex-none bg-linear-to-r from-fs-stock-from to-fs-stock-to'}`}
    >
      <img src="/coreflow/home/icon-fire.svg" alt="" aria-hidden className="block h-4 w-3.25 flex-none" />
      <span className="truncate">{text}</span>
    </span>
  );
}

/**
 * Dải kịch bản dưới giá buybox theo Figma "Flash sale / Product detail" (node 4975:240899 · 8068:192210): bo 12 · lề 12 / 8 · gradient 108,75°
 * `cf-flash-sale-from` #E70127 → `-via` #FF437B → `-to` #FF9900 (QC 2026-11-03 lần 2: đúng màu Figma).
 * Có đếm suất → mốc kết thúc cạnh tên (đồng hồ) hoặc dòng dưới (ngày), pill "Còn x/y suất" (gradient `fs-stock-*` + icon lửa) bên phải.
 * Không đếm suất → "Kết thúc sau …" bên phải. Đã cháy suất → nền ẢNH của Figma (`flash-sale-burnt-bg.png`) + chữ xám không tia chớp + pill "Đã cháy suất" nền `fs-stock-track` ôm nội dung, căn phải
 * (QC 2026-11-11 #3 — giá về giá thường, `ScenarioPrice regularLabel`).
 */
export function ScenarioCampaignBar({ label, end, quota, burnt = false }: ScenarioCampaignBarProps) {
  if (burnt) {
    return (
      <div
        data-id="pdp-scn-campaign"
        className="flex min-h-11 items-center justify-between gap-sm rounded-lg bg-[url(/coreflow/scenario/flash-sale-burnt-bg.png)] bg-cover bg-center px-md py-sm"
      >
        <Label label={label} burnt />
        <Quota text="Đã cháy suất" burnt />
      </div>
    );
  }

  return (
    <div
      data-id="pdp-scn-campaign"
      className="flex min-h-9 items-center justify-between gap-sm rounded-lg bg-linear-[108.75deg] from-cf-flash-sale-from from-23% via-cf-flash-sale-via via-79% to-cf-flash-sale-to to-98% px-md py-sm text-text-inverse"
    >
      {quota ? (
        <>
          <div className="min-w-0">
            <div className="flex items-center gap-sm">
              <Label label={label} />
              {end?.type === 'countdown' && <Countdown value={end.value} />}
            </div>
            {end?.type === 'date' && <div className="mt-0.5 text-xs">Kết thúc sau {end.value}</div>}
          </div>
          <Quota text={`Còn ${quota.left}/${quota.total} suất`} />
        </>
      ) : (
        <>
          <Label label={label} />
          {end && (
            <span data-id="pdp-scn-campaign-end" className="flex flex-none items-center gap-xs text-xs">
              Kết thúc sau {end.type === 'countdown' ? <Countdown value={end.value} /> : <b>{end.value}</b>}
            </span>
          )}
        </>
      )}
    </div>
  );
}
