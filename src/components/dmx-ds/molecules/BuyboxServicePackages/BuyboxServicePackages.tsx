import type { ReactNode } from 'react';
import { fmtPrice } from '@/data/dmx-ds/coreflow';
import { PDP_SVC_PKGS, svcDefault, svcOriginal, svcPkgOriginal, svcPrice, type SvcPkg } from '@/data/dmx-ds/coreflow/pdp';

interface BuyboxServicePackagesProps {
  /** Gói của SP. Mặc định gói tivi `PDP_SVC_PKGS` */
  pkgs?: SvcPkg[];
  /** id gói đang chọn — `standard` = gói tiêu chuẩn */
  value: string;
  /** Chọn gói (radio). Không có thẻ gói tiêu chuẩn → bấm lại gói đang chọn gọi `onChange('standard')` (bỏ chọn) */
  onChange: (id: string) => void;
  /** Dịch vụ con đang chọn của gói đang mở. Bỏ trống = dịch vụ tick sẵn (`svcDefault`: dòng bắt buộc, không có thì dòng đầu) */
  items?: string[];
  /** Bật / tắt 1 dịch vụ con (dòng bắt buộc không gọi) */
  onToggleItem?: (id: string) => void;
  /** Nút "Xem quyền lợi và tùy chỉnh gói" (gói An tâm đang chọn) — mở `BuyboxServiceSheet` */
  onOpenSheet?: () => void;
  /** Thẻ thêm cuối khối — vd khung treo tivi (`BuyboxAddons part="wall"`) */
  children?: ReactNode;
}

type Kind = 'basic' | 'install' | 'care';
/** Kiểu thẻ (Figma ServiceType): gói THẬT staging có id riêng (pk1, pk4…) → nhận theo tên */
export const svcKind = (k: SvcPkg): Kind =>
  /^care/.test(k.id) || /an tâm/i.test(k.name) ? 'care' : k.id === 'lapdat' || /lắp đặt trọn bộ/i.test(k.name) ? 'install' : 'basic';

/** Asset SVG tải từ Figma MWG UI kit 2026-11-24 (radio · ô chọn · icon cạnh tên · kim cương dải vàng · icon nút quyền lợi) */
const A = '/coreflow/service/';
const RADIO: Record<Kind, string> = { basic: 'radio-blue-on', install: 'radio-white-on', care: 'radio-gold-on' };
const CHECK: Record<Kind, string> = { basic: 'check-true', install: 'check-true', care: 'check-black' };

/** Radio 20 — chưa chọn: tròn trắng viền Neutral/300 · chọn: asset theo kiểu gói */
function Radio({ on, kind }: { on: boolean; kind: Kind }) {
  return on ? (
    <img src={`${A}${RADIO[kind]}.svg`} alt="" aria-hidden width={20} height={20} className="block size-5 flex-none" />
  ) : (
    <span aria-hidden className="size-5 flex-none rounded-full border border-cf-svc-check-off bg-bg-surface" />
  );
}

/**
 * Khối "Dịch vụ vượt trội" cuối thẻ buybox PDP — QC 2026-11-24 (#2, PO): dựng theo Figma MWG UI kit
 * (ServiceBundle 12571:111733 · ServiceType 13041:182116 / 13041:182102 / 13034:181354 · ServiceList 13041:180712 · ServiceCard 13037:181805 · ServiceBadge 15502:245759).
 * Gói = RADIO chọn 1, HIỆN cả gói tiêu chuẩn (khi có gói khác để chọn — trước: checkbox bật / tắt, gói tiêu chuẩn ẩn). 3 kiểu thẻ:
 * - **basic** (Gói tiêu chuẩn / Chỉ giao): đầu có vạch dưới + 1 dòng mô tả 14/20 · chọn = nền brand-tint viền action
 * - **install** (Lắp đặt trọn bộ): đầu gradient xanh nhạt chữ xanh đậm · chọn = đầu gradient xanh đậm chữ trắng, nền xanh nhạt · nhãn PHỔ BIẾN
 * - **care** (An tâm sử dụng): dải vàng + kim cương (chưa chọn mờ 50%) · chọn = nền vàng nhạt viền vàng đậm, nút "Xem quyền lợi và tùy chỉnh gói" nền vàng · nhãn KHUYÊN DÙNG
 * Chưa chọn: dịch vụ con = danh sách chấm (care có mô tả 10/16) · đang chọn: ServiceCard — thẻ trắng (đang bật) có ô chọn, giá 12/18 + giá gạch 10/16 dưới (QC 2026-11-16 #11), dòng bắt buộc mờ 30%.
 * Gói không có dịch vụ con (gói THẬT chỉ có mô tả) → 1 chấm = mô tả gói. Thay QC 2026-11-12 #11 ("bỏ nền vàng / nhãn Khuyên dùng") theo Figma PO gửi 24/11.
 * Giá gói: giá gạch = tổng giá gạch dịch vụ đang chọn (QC 2026-11-16 #12). Viết lại từ `pdp-services-block` trong `dmx/DMXPDPBuybox.dc.html` (DMX-AI-UI, 2026-11-24).
 */
export function BuyboxServicePackages({ pkgs = PDP_SVC_PKGS, value, onChange, items, onToggleItem, onOpenSheet, children }: BuyboxServicePackagesProps) {
  const hasChoice = pkgs.some((k) => k.id !== 'standard');
  const list = hasChoice ? pkgs : [];
  const hasStd = list.some((k) => k.id === 'standard');
  if (!list.length && !children) return null;
  return (
    <section data-id="pdp-services-block" aria-label="Dịch vụ vượt trội" className="mt-md border-t border-border-light pt-md">
      <h3 data-id="pdp-services-title" className="mb-lg text-cf-promo font-semibold text-text-primary">
        Dịch vụ vượt trội
      </h3>
      {/* Cách 16 — nhãn gói nhô lên 10px */}
      <div role="radiogroup" className="flex flex-col gap-lg" aria-label="Gói dịch vụ giao lắp">
        {list.map((k) => {
          const on = k.id === value;
          const kind = svcKind(k);
          const care = kind === 'care';
          const inst = kind === 'install';
          const sel = on && items ? items : svcDefault(k);
          const price = svcPrice(k, sel);
          const orig = price > 0 ? svcPkgOriginal(k, sel) : 0;
          const ink = inst ? (on ? 'text-text-inverse' : 'text-cf-svc-install-ink') : 'text-cf-svc-title';
          const frame = care
            ? on ? 'border-cf-svc-care-line' : 'border-cf-svc-check-off'
            : inst
              ? on ? 'border-cf-svc-install-line bg-cf-svc-install-bg' : 'border-border-light'
              : on ? 'border-action bg-brand-tint' : 'border-border-light';
          const head = inst
            ? on
              ? 'bg-linear-to-r from-cf-svc-install-1 via-cf-svc-install-2 via-50% to-cf-svc-install-3'
              : 'bg-linear-to-r from-cf-svc-install-soft-1 via-cf-svc-install-soft-2 via-50% to-cf-svc-install-soft-3'
            : kind === 'basic'
              ? 'border-b border-border-light'
              : '';
          const summary = k.items.length ? (on ? [] : k.items) : k.desc ? [{ id: 'desc', name: k.desc, desc: '' }] : [];
          return (
            <div key={k.id} data-id={`pdp-service-${k.id}`} className={`relative rounded-md ${care && on ? 'bg-cf-svc-care-bg' : 'bg-bg-surface'}`}>
              {care && (
                // Dải vàng 56px + kim cương 65px lệch trái (Figma BG "17975129 2")
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-0 top-0 h-14 overflow-hidden rounded-t-md ${
                    on
                      ? 'bg-linear-[94deg,var(--color-cf-svc-gold-on-1)_2%,var(--color-cf-svc-gold-on-2)_81%,var(--color-cf-svc-gold-on-3)_108%]'
                      : 'bg-linear-[97deg,var(--color-cf-svc-gold-1)_2%,var(--color-cf-svc-gold-2)_39%,var(--color-cf-svc-gold-3)_73%,var(--color-cf-svc-gold-4)_108%] opacity-50'
                  }`}
                >
                  <img src={`${A}${on ? 'diamond-active' : 'diamond-default'}.svg`} alt="" width={65} height={65} className="absolute top-2.5 -left-6.75 size-16.25 opacity-70" />
                </div>
              )}
              <div className={`relative flex flex-col gap-sm overflow-hidden rounded-md border pb-md ${frame}`}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={on}
                  data-id={`pdp-service-${k.id}-head`}
                  onClick={() => (!on ? onChange(k.id) : !hasStd && k.id !== 'standard' && onChange('standard'))}
                  className={`flex w-full cursor-pointer items-center gap-sm text-left ${care ? 'px-md py-lg' : 'p-md'} ${head}`}
                >
                  <Radio on={on} kind={kind} />
                  <span className="flex min-w-0 flex-1 items-center gap-xs">
                    <span className={`truncate text-sm font-semibold ${ink}`}>{k.name}</span>
                    {(care || inst) && (
                      <img
                        src={`${A}${care ? (on ? 'wrench-dark-active' : 'wrench-dark') : on ? 'wrench-white' : 'wrench-navy'}.svg`}
                        alt=""
                        aria-hidden
                        width={20}
                        height={20}
                        className="block size-5 flex-none"
                      />
                    )}
                  </span>
                  <span data-id="pdp-service-price" className="flex flex-none flex-col items-end text-right whitespace-nowrap">
                    <span className={`text-sm font-semibold ${ink}`}>{price === 0 ? '0đ' : `+${fmtPrice(price)}`}</span>
                    {orig > price && (
                      <span data-id="pdp-service-original" className={`text-xs line-through ${inst && on ? 'text-text-inverse/75' : 'text-text-muted'}`}>
                        {fmtPrice(orig)}
                      </span>
                    )}
                  </span>
                </button>
                {kind === 'basic' && <div data-id="pdp-service-desc" className="px-md text-sm text-text-secondary-strong">{k.desc || 'Bảo hành theo nhà sản xuất'}</div>}
                {kind !== 'basic' && summary.length > 0 && (
                  <div data-id="pdp-service-summary" className="flex flex-col gap-xs px-md">
                    {summary.map((i) => (
                      <div key={i.id} className="flex flex-col">
                        <div className="flex items-start gap-xs">
                          <img src={`${A}dot.svg`} alt="" aria-hidden width={16} height={16} className="mt-px block size-4 flex-none" />
                          <span className="min-w-0 flex-1 text-xs leading-4.5 text-cf-svc-title">{i.name}</span>
                        </div>
                        {care && i.desc && <div className="pl-5 text-2xs leading-4 text-cf-svc-desc">{i.desc}</div>}
                      </div>
                    ))}
                  </div>
                )}
                {on && kind !== 'basic' && k.items.length > 0 && (
                  <div data-id="pdp-service-items" className="flex flex-col gap-xs px-md">
                    {k.items.map((i) => {
                      const ion = sel.includes(i.id);
                      const io = svcOriginal(i);
                      return (
                        <button
                          key={i.id}
                          type="button"
                          role="checkbox"
                          aria-checked={ion}
                          aria-disabled={!!i.required}
                          onClick={() => !i.required && onToggleItem?.(i.id)}
                          className={`flex w-full items-start gap-xs p-md text-left ${ion ? `rounded-md bg-bg-surface ${care && !i.required ? 'drop-shadow-[1px_1px_3.5px_rgb(0_0_0/0.05)]' : ''}` : 'rounded-sm'} ${i.required ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                        >
                          {ion ? (
                            <img src={`${A}${CHECK[kind]}.svg`} alt="" aria-hidden width={16} height={16} className={`mt-px block size-4 flex-none ${i.required ? 'opacity-30' : ''}`} />
                          ) : (
                            <span aria-hidden className="mt-px flex size-4 flex-none items-center justify-center">
                              <span className="size-3.25 rounded-full border border-cf-svc-check-off bg-bg-surface" />
                            </span>
                          )}
                          <span className="flex min-w-0 flex-1 flex-col">
                            <span className={`text-xs leading-4.5 ${i.required ? 'text-text-secondary-strong' : 'text-cf-svc-title'}`}>{i.name}</span>
                            {care && i.desc && <span className="text-2xs leading-4 text-cf-svc-desc">{i.desc}</span>}
                          </span>
                          <span className="flex w-17.5 flex-none flex-col items-end text-right">
                            <span className={`text-xs leading-4.5 ${i.required ? 'text-text-secondary-strong' : 'text-cf-svc-title'}`}>{i.price === 0 ? '0đ' : fmtPrice(i.price)}</span>
                            {io > i.price && (
                              <span data-id="pdp-service-item-original" className="text-2xs leading-4 whitespace-nowrap text-text-muted line-through">
                                {fmtPrice(io)}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                    {care && (k.benefits ?? []).length > 0 && (
                      <button
                        type="button"
                        data-id="pdp-service-open-sheet"
                        aria-haspopup="dialog"
                        onClick={onOpenSheet}
                        className="mt-xs flex min-h-7 w-full cursor-pointer items-center justify-center gap-xs rounded-sm bg-cf-svc-care-btn px-sm py-xs text-sm font-semibold text-cf-svc-badge-dark-2"
                      >
                        <img src={`${A}btn-icon.svg`} alt="" aria-hidden width={16} height={16} className="block size-4 flex-none" />
                        Xem quyền lợi và tùy chỉnh gói
                      </button>
                    )}
                  </div>
                )}
              </div>
              {(care || inst) && (
                // ServiceBadge: PHỔ BIẾN (gradient xanh) · KHUYÊN DÙNG (xám → đen, chữ gradient vàng nhạt)
                <span
                  data-id={`pdp-service-${k.id}-badge`}
                  className={`absolute -top-2.5 right-md inline-flex items-center rounded-2xl px-sm py-0.5 ${
                    care ? 'bg-linear-to-r from-cf-svc-badge-dark-1 to-cf-svc-badge-dark-2' : 'bg-linear-to-r from-cf-svc-install-1 via-cf-svc-install-2 via-50% to-cf-svc-install-3'
                  }`}
                >
                  <span
                    className={`text-2xs leading-4 font-semibold whitespace-nowrap ${
                      care ? 'bg-linear-to-r from-cf-svc-badge-gold-1 to-cf-svc-badge-gold-2 bg-clip-text text-transparent' : 'text-text-inverse'
                    }`}
                  >
                    {care ? 'KHUYÊN DÙNG' : 'PHỔ BIẾN'}
                  </span>
                </span>
              )}
            </div>
          );
        })}
        {children}
      </div>
    </section>
  );
}
