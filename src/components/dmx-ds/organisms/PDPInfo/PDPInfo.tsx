'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { IconChevronDownLine, IconChevronRightLineMedium, IconPauseSolid, IconPlaySolid } from '@/components/dmx-ds/atoms/Icon/icons';
import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { CORE_CATES, type CoreProduct } from '@/data/dmx-ds/coreflow';
import { infoDoc, type InfoSection } from '@/data/dmx-ds/coreflow/pdp';

interface PDPInfoProps {
  product: CoreProduct;
  /** Mở sẵn popup bài viết (demo) */
  defaultOpen?: boolean;
  /** `fixed` = popup phủ màn hình (mặc định) · `contained` = trong khung cha `relative` (demo) */
  position?: 'fixed' | 'contained';
}

type Mode = 'short' | 'full';
type Voice = 'male' | 'female';

// Tốc độ đọc ước tính (ký tự / giây) để vẽ thanh tiến độ — prototype dùng 14,5
const CPS = 14.5;
const split = (t: string) => t.split(/(?<=[.!?])\s+/).filter(Boolean);
const fmtTime = (sec: number) => {
  const s = Math.max(0, Math.round(sec));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
};

/** Mỗi tiêu đề / câu = 1 đoạn đọc to; `start` = vị trí ký tự để tính tiến độ */
function chunksOf(secs: InfoSection[]) {
  const out: { t: string; start: number }[] = [];
  let at = 0;
  const push = (t: string) => {
    out.push({ t, start: at });
    at += t.length + 1;
  };
  const view = secs.map((s) => {
    const h = out.length;
    push(s.h + '.');
    return {
      h: s.h,
      hk: h,
      paras: (s.p ?? []).map((p) => split(p).map((t) => (push(t), { t, k: out.length - 1 }))),
      items: (s.li ?? []).map((t) => (push(t), { t, k: out.length - 1 })),
    };
  });
  return { chunks: out, total: at, view };
}

// Ưu tiên giọng vi-VN; máy không có giọng nam / nữ thì đổi cao độ giọng có sẵn (DMXPDP ttsVoicePick)
function pickVoice(voice: Voice) {
  const male = voice === 'male';
  const vs = window.speechSynthesis.getVoices().filter((v) => /^vi/i.test(v.lang));
  const M = /nam ?minh|\bnam\b|male|tuấn|tuan|đức|duc|quang/i;
  const F = /hoai ?my|hoài|linh|female|nữ|my\b|\blan\b|\bmai\b|google/i;
  if (!vs.length) return { voice: null, pitch: male ? 0.7 : 1.1, none: true };
  const hit = vs.find((x) => (male ? M : F).test(x.name));
  if (hit) return { voice: hit, pitch: 1, none: false };
  return { voice: vs.find((x) => !(male ? F : M).test(x.name)) ?? vs[0], pitch: male ? 0.7 : 1.15, none: false };
}

/** Phần tóm tắt "Điểm nổi bật của sản phẩm" (nền gradient + nhãn AI) — ngoài trang chỉ xem trước, trong popup có thanh đọc to */
function SummaryHead() {
  return (
    <div className="flex flex-wrap items-center gap-x-sm gap-y-xs pb-sm text-base font-semibold">
      <span>Điểm nổi bật của sản phẩm</span>
      <span data-id="pdp-ai-summary-badge" className="rounded-sm bg-brand-subtle px-sm py-0.5 text-xs font-medium whitespace-nowrap text-cf-ai-badge-ink">
        Nội dung được tóm tắt bởi AI
      </span>
    </div>
  );
}

/**
 * Khối "Thông tin sản phẩm" PDP (QC 2026-10-20 theo mẫu dmx-demo, cùng cấp h2 với "Thông số kỹ thuật" — QC 2026-10-21): thẻ "Điểm nổi bật" nền gradient
 * (xem trước 150px, mờ đáy) + "Xem tất cả" mở popup bài viết — desktop hộp giữa 760px · mobile bottom sheet 92dvh. Trong popup: tóm tắt đọc to bằng
 * Web Speech API (câu đang đọc tô sáng, bấm câu đọc từ đó, Ngắn gọn / Đầy đủ, giọng Nam / Nữ) · mục lục thu gọn được · bài viết · câu hỏi thường gặp.
 * Nội dung DỰNG (`infoDoc`) từ tên, điểm nổi bật, bảng thông số, cam kết THẬT của SP — catalog chưa có bài viết thật.
 * Viết lại từ `pdp-info` trong `dmx/DMXPDP.dc.html` (DMX-AI-UI, 2026-10-28).
 */
export function PDPInfo({ product: p, defaultOpen = false, position = 'fixed' }: PDPInfoProps) {
  const cateLower = (CORE_CATES.find((c) => c.slug === p.cate)?.label ?? p.cate).toLowerCase();
  const doc = useMemo(() => infoDoc(p, cateLower), [p, cateLower]);
  const [open, setOpen] = useState(defaultOpen);
  const [mode, setMode] = useState<Mode>('short');
  const [voice, setVoice] = useState<Voice>('male');
  const [playing, setPlaying] = useState(false);
  const [idx, setIdx] = useState(0);
  const [cur, setCur] = useState(0);
  const [note, setNote] = useState('');
  const [toc, setToc] = useState(true);
  const [faq, setFaq] = useState<number | null>(null);
  const body = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const tok = useRef<object | null>(null);
  const clock = useRef({ base: 0, at: 0 });

  const tts = useMemo(() => chunksOf(doc[mode]), [doc, mode]);
  const peek = useMemo(() => chunksOf(doc.short).view, [doc]);

  const stop = (reset: boolean) => {
    tok.current = null;
    try {
      window.speechSynthesis?.cancel();
    } catch {}
    setPlaying(false);
    if (reset) {
      setIdx(0);
      setCur(0);
    }
  };

  const speak = (i: number) => {
    const S = window.speechSynthesis;
    if (!S) return;
    S.cancel();
    if (i >= tts.chunks.length) return stop(true);
    const c = tts.chunks[i];
    const u = new SpeechSynthesisUtterance(c.t);
    const v = pickVoice(voice);
    const me = {};
    tok.current = me;
    u.lang = 'vi-VN';
    if (v.voice) u.voice = v.voice;
    u.pitch = v.pitch;
    clock.current = { base: c.start, at: Date.now() };
    setCur(c.start);
    u.onboundary = (e) => {
      if (tok.current === me) clock.current = { base: c.start + e.charIndex, at: Date.now() };
    };
    u.onend = () => {
      if (tok.current === me) speak(i + 1);
    };
    u.onerror = (e) => {
      if (tok.current === me && e.error !== 'interrupted' && e.error !== 'canceled') stop(false);
    };
    setIdx(i);
    // Câu đang đọc trượt vào khung cuộn tóm tắt
    const el = text.current?.querySelector<HTMLElement>(`[data-tts="${i}"]`);
    if (el && text.current) {
      const b = text.current.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      if (r.top < b.top + 8 || r.bottom > b.bottom - 8) text.current.scrollTo({ top: text.current.scrollTop + (r.top - b.top) - 40, behavior: 'smooth' });
    }
    S.speak(u);
  };

  const play = (from = idx) => {
    if (!('speechSynthesis' in window)) {
      setNote('Trình duyệt này chưa hỗ trợ đọc to.');
      return;
    }
    const v = pickVoice(voice);
    setNote(v.none ? 'Máy chưa có giọng tiếng Việt — đang đọc bằng giọng mặc định của trình duyệt.' : '');
    setPlaying(true);
    speak(from);
  };

  // Tiến độ chạy theo đồng hồ giữa 2 mốc onboundary — 5 lần / giây
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      const c = tts.chunks[idx];
      if (!c) return;
      setCur((prev) => Math.max(prev, Math.min(clock.current.base + ((Date.now() - clock.current.at) / 1000) * CPS, c.start + c.t.length)));
    }, 200);
    return () => clearInterval(t);
  }, [playing, idx, tts]);

  // Đóng popup / rời trang thì ngừng đọc
  useEffect(() => () => window.speechSynthesis?.cancel(), []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const close = () => {
    stop(false);
    setOpen(false);
  };
  const changeMode = (m: Mode) => {
    if (m === mode) return;
    stop(true);
    setMode(m);
  };
  const changeVoice = (v: Voice) => {
    if (v === voice) return;
    setVoice(v);
    if (playing) stop(false);
  };
  const seek = (pct: number) => {
    const at = pct * tts.total;
    const i = Math.max(0, tts.chunks.findLastIndex((c) => c.start <= at));
    setCur(tts.chunks[i]?.start ?? 0);
    if (playing) speak(i);
    else setIdx(i);
  };
  const goSec = (id: string) => body.current?.querySelector<HTMLElement>(`[data-art-sec="${id}"]`)?.scrollIntoView({ block: 'start', behavior: 'smooth' });

  const frac = tts.total ? Math.min(1, cur / tts.total) : 0;
  const dur = tts.total / CPS;
  const sent = (k: number) => `cursor-pointer rounded-sm transition-colors duration-200 hover:bg-bg-subtle ${playing && k === idx ? 'bg-brand-subtle text-cf-tts-reading' : ''}`;
  const seg = (on: boolean) =>
    `flex-1 cursor-pointer rounded-full px-sm text-sm whitespace-nowrap md:flex-none md:px-3.5 ${on ? 'bg-bg-surface font-medium text-link shadow-card' : 'text-text-secondary hover:text-text-primary'}`;

  return (
    <div data-id="pdp-info" className="mt-lg text-text-primary">
      <h2 data-id="pdp-info-title" className="mb-sm text-lg font-semibold">
        Thông tin sản phẩm
      </h2>
      <div data-id="pdp-info-card" className="rounded-lg bg-linear-110 from-action/12 to-cf-ai-pink/10 px-lg py-md">
        <SummaryHead />
        <div data-id="pdp-info-peek" className="relative max-h-37.5 overflow-hidden cf-peek-fade">
          {peek.map((s) => (
            <section key={s.h} className="border-border-light py-0.5 pb-2.5 not-first:border-t not-first:pt-md">
              <h4 className="mb-1.5 text-cf-article leading-5 font-semibold">{s.h}</h4>
              {s.paras.map((x, i) => (
                <p key={i} className="mb-1.5 text-sm leading-5.5 text-cf-ink-2">
                  {x.map((y) => y.t).join(' ')}
                </p>
              ))}
              {s.items.length > 0 && (
                <ul className="list-disc pl-4.5 text-sm leading-5.5 text-cf-ink-2">
                  {s.items.map((y) => (
                    <li key={y.k} className="mb-0.75">
                      {y.t}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <button
          type="button"
          data-id="pdp-info-more"
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          className="flex min-h-10 w-full cursor-pointer items-center justify-center gap-xs px-2.5 py-sm text-sm font-semibold text-link hover:underline"
        >
          Xem tất cả
          <IconChevronRightLineMedium className="size-4" />
        </button>
      </div>

      {open && (
        <div
          data-id="pdp-info-dialog"
          onClick={close}
          className={`${position === 'fixed' ? 'fixed' : 'absolute'} inset-0 z-50 flex animate-v2-fade items-end justify-center bg-bg-inverse/45 md:items-center md:p-xl`}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Thông tin sản phẩm"
            onClick={(e) => e.stopPropagation()}
            className={`flex w-full flex-col overflow-hidden rounded-t-2xl bg-bg-surface md:max-h-220 md:max-w-190 md:rounded-dialog ${position === 'fixed' ? 'h-[92dvh] md:h-[86vh]' : 'h-[92%] md:h-[86%]'}`}
          >
            <div className="flex min-h-14 flex-none items-center justify-between gap-sm border-b border-border-light py-sm pr-sm pl-lg">
              <h2 className="text-lg font-semibold">Thông tin sản phẩm</h2>
              <button
                type="button"
                data-id="pdp-info-dialog-close"
                aria-label="Đóng"
                onClick={close}
                className="flex size-10 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-bg-subtle"
              >
                {/* X thường (prototype dmx-dw-x), không vòng tròn */}
                <CloseIcon className="size-5.5" />

              </button>
            </div>
            <div ref={body} data-id="pdp-info-dialog-body" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-md pt-md pb-5 md:px-5 md:pb-xl">
              <div data-id="pdp-info-ai" className="mb-4.5 rounded-lg bg-linear-110 from-action/12 to-cf-ai-pink/10 px-lg py-md">
                <SummaryHead />
                <div ref={text} data-id="pdp-info-ai-text" tabIndex={0} className="max-h-65 overflow-y-auto pr-2.5 md:max-h-55">
                  {tts.view.map((s) => (
                    <section key={s.h} className="border-border-light pt-0.5 pb-2.5 not-first:border-t not-first:pt-md">
                      <h4 className="mb-1.5 text-cf-article leading-5 font-semibold">
                        <span data-tts={s.hk} onClick={() => play(s.hk)} className={sent(s.hk)}>
                          {s.h}
                        </span>
                      </h4>
                      {s.paras.map((x, i) => (
                        <p key={i} className="mb-1.5 text-sm leading-5.5 text-cf-ink-2">
                          {x.map((y) => (
                            <span key={y.k} data-tts={y.k} onClick={() => play(y.k)} className={sent(y.k)}>
                              {y.t}{' '}
                            </span>
                          ))}
                        </p>
                      ))}
                      {s.items.length > 0 && (
                        <ul className="list-disc pl-4.5 text-sm leading-5.5 text-cf-ink-2">
                          {s.items.map((y) => (
                            <li key={y.k} className="mb-0.75">
                              <span data-tts={y.k} onClick={() => play(y.k)} className={sent(y.k)}>
                                {y.t}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  ))}
                </div>
                <div data-id="pdp-info-ai-ctrl" className="mt-2.5 flex flex-wrap items-center gap-1.5 pr-1.5 md:gap-sm md:pr-sm">
                  <div className="flex h-10.5 min-w-0 flex-[1_1_100%] items-center gap-2.5 rounded-full bg-bg-surface py-1.5 pr-3.5 pl-1.5 md:h-11 md:flex-[1_1_260px]">
                    <button
                      type="button"
                      data-id="pdp-info-ai-play"
                      aria-label={playing ? 'Tạm dừng đọc' : 'Đọc to phần tóm tắt'}
                      onClick={() => (playing ? stop(false) : play())}
                      className="flex size-8 flex-none cursor-pointer items-center justify-center rounded-full hover:bg-border-light"
                    >
                      {playing ? <IconPauseSolid className="size-4.5" /> : <IconPlaySolid className="size-4.5" />}
                    </button>
                    <span className="flex-none text-sm tabular-nums">
                      {fmtTime(frac * dur)} / {fmtTime(dur)}
                    </span>
                    <div
                      data-id="pdp-info-ai-bar"
                      role="slider"
                      tabIndex={0}
                      aria-label="Tiến độ đọc"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(frac * 100)}
                      onClick={(e) => {
                        const r = e.currentTarget.getBoundingClientRect();
                        seek((e.clientX - r.left) / r.width);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight') seek(Math.min(1, frac + 0.05));
                        if (e.key === 'ArrowLeft') seek(Math.max(0, frac - 0.05));
                      }}
                      className="relative h-1.5 min-w-10 flex-1 cursor-pointer rounded-sm bg-rating-empty before:absolute before:inset-x-0 before:-inset-y-sm"
                    >
                      {/* Bề ngang = tiến độ đọc — giá trị động */}
                      <i className="absolute inset-y-0 left-0 rounded-sm bg-cf-ink-2 transition-[width] duration-200 ease-linear" style={{ width: `${frac * 100}%` }} />
                    </div>
                  </div>
                  <div role="group" aria-label="Độ dài tóm tắt" data-id="pdp-info-ai-mode" className="flex h-10 min-w-0 flex-1 gap-0.5 rounded-full bg-bg-subtle p-xs md:h-11 md:flex-none">
                    {(
                      [
                        ['short', 'Ngắn gọn'],
                        ['full', 'Đầy đủ'],
                      ] as const
                    ).map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={mode === v} onClick={() => changeMode(v)} className={seg(mode === v)}>
                        {l}
                      </button>
                    ))}
                  </div>
                  <div role="group" aria-label="Giọng đọc" data-id="pdp-info-ai-voice" className="flex h-10 min-w-0 flex-1 gap-0.5 rounded-full bg-bg-subtle p-xs md:h-11 md:flex-none">
                    {(
                      [
                        ['male', 'Nam'],
                        ['female', 'Nữ'],
                      ] as const
                    ).map(([v, l]) => (
                      <button key={v} type="button" aria-pressed={voice === v} onClick={() => changeVoice(v)} className={seg(voice === v)}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>
                {note && (
                  <div data-id="pdp-info-ai-note" role="status" className="mt-sm mr-sm text-xs text-text-secondary">
                    {note}
                  </div>
                )}
              </div>

              <nav data-id="pdp-info-toc" aria-label="Nội dung chính" className="mt-0.5 mb-lg rounded-md bg-brand-subtle px-3.5 pt-md pb-2.5 md:px-5 md:pt-3.5 md:pb-md">
                <button
                  type="button"
                  data-id="pdp-info-toc-toggle"
                  aria-expanded={toc}
                  onClick={() => setToc(!toc)}
                  className="flex min-h-6 w-full cursor-pointer items-center justify-between text-left"
                >
                  <b className="text-base font-semibold">Nội dung chính</b>
                  <IconChevronDownLine className={`size-5 transition-transform duration-150 ${toc ? 'rotate-180' : ''}`} />
                </button>
                {toc && (
                  <ol className="mt-sm">
                    {doc.art.map((x, i) => (
                      <li key={x.id} className="mt-0.5 mb-sm">
                        <button type="button" data-id="pdp-info-toc-item" onClick={() => goSec(x.id)} className="cursor-pointer text-left text-sm leading-5.25 text-link hover:underline md:text-cf-article md:leading-5.5">
                          {i + 1}. {x.title}
                        </button>
                      </li>
                    ))}
                    {doc.faq.length > 0 && (
                      <li className="mt-0.5 mb-sm">
                        <button type="button" data-id="pdp-info-toc-item" onClick={() => goSec('faq')} className="cursor-pointer text-left text-sm leading-5.25 text-link hover:underline md:text-cf-article md:leading-5.5">
                          {doc.art.length + 1}. Câu hỏi thường gặp
                        </button>
                      </li>
                    )}
                  </ol>
                )}
              </nav>

              <div data-id="pdp-info-article" className="text-cf-article">
                <p className="mb-md font-semibold italic">{doc.intro}</p>
                {doc.art.map((s) => (
                  <section key={s.id} data-art-sec={s.id}>
                    <h3 className="mt-5 mb-sm scroll-mt-md text-base font-semibold md:text-lg md:leading-6.5 md:tracking-tight">{s.title}</h3>
                    {s.paras.map((t, i) => (
                      <p key={i} className="mb-md">
                        {t}
                      </p>
                    ))}
                    {s.img && (
                      <figure className="mb-md overflow-hidden rounded-lg bg-bg-subtle">
                        <img src={s.img} alt={s.title} loading="lazy" className="block max-h-105 w-full object-contain" />
                      </figure>
                    )}
                  </section>
                ))}
                <p className="text-cf-promo leading-5 text-text-secondary">Bảng thông số kỹ thuật là nguồn đúng khi có khác biệt với phần mô tả này.</p>
              </div>

              {doc.faq.length > 0 && (
                <section data-id="pdp-info-faq" data-art-sec="faq" className="mt-5 border-t border-border-light pt-5 pb-xs">
                  <h2 className="mb-md text-lg font-semibold md:mb-3.5 md:text-xl md:tracking-tight">Câu hỏi thường gặp</h2>
                  {doc.faq.map((f, i) => (
                    <div
                      key={f.q}
                      data-id="pdp-info-faq-item"
                      className={`mt-sm rounded-cf-btn-40 transition-colors duration-200 md:mt-2.5 md:rounded-lg ${faq === i ? 'bg-border-light' : 'bg-bg-subtle'}`}
                    >
                      <button
                        type="button"
                        aria-expanded={faq === i}
                        onClick={() => setFaq(faq === i ? null : i)}
                        className="flex w-full cursor-pointer items-center justify-between gap-lg p-3.5 text-left text-sm leading-5 font-semibold md:px-5 md:py-lg md:text-cf-article md:leading-5.5"
                      >
                        <span>{f.q}</span>
                        <IconChevronDownLine className={`size-4.5 flex-none transition-transform duration-150 ${faq === i ? 'rotate-180' : ''}`} />
                      </button>
                      {faq === i && (
                        <div role="region" aria-label={f.q} className="px-3.5 pb-3.5 text-sm leading-5.5 text-cf-ink-2 md:px-5 md:pb-lg">
                          {f.a.map((t, j) => (
                            <p key={j} className="mb-1.5 last:mb-0">
                              {t}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
