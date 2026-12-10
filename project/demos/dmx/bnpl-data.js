// F30 — trả chậm + phương án cứu đơn. Dùng chung cho Giỏ, Checkout, Trợ lý ĐMX. Toàn bộ giả lập, không gọi nhà tài chính.
export const PROVIDERS = [
  { id: 'hc', name: 'Home Credit', mul: 1 },
  { id: 'fe', name: 'FE Credit', mul: 0.9 },
  { id: 'hd', name: 'HD Saison', mul: 1.35 },
];
export const STRAIGHT_PCT = 2.5;
export const FORCE_KEY = 'dmx-bnpl-force-v1';
const fmt = (n) => Math.round(n).toLocaleString('vi-VN') + 'đ';
const r1k = (n) => Math.ceil(n / 1000) * 1000;
const r100k = (n) => Math.ceil(n / 100000) * 100000;

export function getForce() { try { return localStorage.getItem(FORCE_KEY) || 'auto'; } catch (e) { return 'auto'; } }
export function setForce(v) { try { localStorage.setItem(FORCE_KEY, v); } catch (e) {} }

// Giống DMXAccount.score — CCCD tận cùng 000 → hồ sơ yếu.
export function score(cccd) {
  const low = /000$/.test(cccd), sum = cccd.split('').reduce((a, b) => a + Number(b), 0);
  const rate = low ? 41 : 78 + (sum % 12);
  const sc = 300 + Math.round(rate / 100 * 550);
  const tier = sc >= 740 ? 3 : sc >= 670 ? 2 : sc >= 580 ? 1 : 0;
  const m = new Date().getMonth() + 1;
  return {
    rate, tier, score: sc, low, limit: [5e6, 12e6, 25e6, 40e6][tier], minDown: [40, 20, 0, 0][tier],
    providers: [['Home Credit', Math.min(97, rate + 5)], ['FE Credit', rate], ['HD Saison', Math.max(10, rate - 12)]],
    factors: low
      ? [[-1, 'Có khoản vay đang quá hạn tại tổ chức khác'], [-1, 'CCCD mới xác thực, chưa có lịch sử mua tại ' + window.dmxBrand.short], [1, 'Số điện thoại chính chủ']]
      : [[1, '3 đơn đã mua tại ' + window.dmxBrand.short + ', thanh toán đủ'], [1, 'Số điện thoại chính chủ, dùng trên 2 năm'], [-1, 'Chưa có khoản trả chậm nào đã tất toán']],
    tip: low ? 'Trả trước từ 40% hoặc chọn Home Credit để tăng khả năng được duyệt.' : '',
    cccdMask: '••• ••• ••• ' + cccd.slice(-3), at: Date.now(),
    history: [{ m: (m + 9) % 12 + 1, score: sc - (low ? 12 : 38) }, { m: (m + 10) % 12 + 1, score: sc - (low ? 20 : 15) }, { m, score: sc }],
  };
}

export const scoreOf = (bn) => (bn ? bn.score || 300 + Math.round((bn.rate || 0) * 5.5) : 0);
export const TIER = ['Thấp', 'Trung bình', 'Tốt', 'Rất tốt'];
export const tierColor = (t) => ['var(--zen-negative)', 'var(--zen-warning)', 'var(--zen-positive)', 'var(--zen-positive)'][t] || 'var(--zen-fg)';

// Kết quả hồ sơ cho một tổng tiền. force: auto | approve | reject (công tắc demo).
// rescue: id phương án cứu đơn khách đã chọn → trả về kế hoạch sau khi áp.
export function evaluate(bn, total, o = {}) {
  if (!bn) return { state: 'none' };
  const force = o.force || 'auto';
  const L = force === 'approve' ? Math.max(bn.limit, total * 1.2) : force === 'reject' ? Math.min(bn.limit, Math.floor(total * 0.62 / 1e5) * 1e5) : bn.limit;
  const minPct = bn.minDown || 0;
  const pctDown = (p) => r100k(total * p / 100);
  const mk = (id, pid, term, rate, down) => {
    const pv = PROVIDERS.find((x) => x.id === pid), loan = Math.max(0, total - down);
    return { id, pid, prov: pv.name, term, rate, down, loan, downPct: Math.round(down / total * 100),
      monthly: r1k(loan * (1 + rate / 100 * term) / term), limit: L * pv.mul,
      rateText: rate ? 'phí ' + String(rate).replace('.', ',') + '%/tháng' : 'lãi 0%',
      summary: pv.name + ' · ' + term + ' tháng · ' + (rate ? 'phí ' + String(rate).replace('.', ',') + '%/tháng' : 'lãi 0%') };
  };
  const plans = [mk('hc12', 'hc', 12, 0, pctDown(minPct)), mk('fe6', 'fe', 6, 0, pctDown(Math.max(minPct, 20))), mk('hd18', 'hd', 18, 1.2, pctDown(Math.max(minPct, 10)))]
    .map((p) => ({ ...p, fits: p.loan <= p.limit }));
  const base = plans[0], gap = Math.max(0, base.loan - base.limit), straightOff = r1k(total * STRAIGHT_PCT / 100);
  const out = { total, plans, gap, gapF: fmt(gap), straightOff, straightOffF: fmt(straightOff), force };
  if (!gap) { const plan = plans.find((p) => p.id === o.planId && p.fits) || base; return { ...out, state: 'approved', plan }; }

  const downNeed = r100k(total - base.limit);
  const hdDown = Math.max(pctDown(Math.max(minPct, 10)), r100k(total - L * 1.35));
  const pDown = mk('hc12-down', 'hc', 12, 0, downNeed), pHd = mk('hd18-alt', 'hd', 18, 1.2, hdDown);
  const R = [
    { id: 'down', icon: 'IconBankNote01Line', title: 'Tăng trả trước lên ' + fmt(downNeed),
      desc: 'Giữ Home Credit 12 tháng lãi 0%. Khoản vay nằm trong mức duyệt ước tính.',
      impact: 'Trả trước ' + pDown.downPct + '% · góp ' + fmt(pDown.monthly) + '/tháng × 12', plan: pDown,
      score: downNeed / total <= 0.5 ? 90 - downNeed / total * 40 : 25 },
    { id: 'provider', icon: 'IconBuilding02Line', title: 'Đổi sang HD Saison',
      desc: 'Mức duyệt cao hơn cho hồ sơ như của bạn. Kỳ hạn dài hơn, có phí.',
      impact: 'Trả trước ' + fmt(hdDown) + ' · góp ' + fmt(pHd.monthly) + '/tháng × 18', plan: pHd,
      score: hdDown / total <= 0.5 ? 85 - hdDown / total * 40 : 20 },
    { id: 'straight', icon: 'IconPercent01Line', title: 'Trả thẳng, giảm ' + fmt(straightOff),
      desc: 'Chuyển khoản toàn bộ, giảm thêm ' + String(STRAIGHT_PCT).replace('.', ',') + '% giá trị đơn thay cho trả chậm.',
      impact: 'Cần thanh toán ' + fmt(total - straightOff), plan: null, score: 40 },
  ].sort((a, b) => b.score - a.score);
  const picked = o.rescue ? R.find((x) => x.id === o.rescue) : null;
  if (picked && picked.plan) return { ...out, state: 'approved', plan: picked.plan, rescued: picked, rescues: R, best: R[0] };
  if (picked) return { ...out, state: 'rescued', rescued: picked, rescues: R, best: R[0] };
  return { ...out, state: 'rejected', plan: base, rescues: R, best: R[0] };
}
