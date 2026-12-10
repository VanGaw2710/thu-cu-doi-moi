'use client';

import { CloseIcon } from '@/components/dmx-ds/atoms/CloseIcon/CloseIcon';
import { useState } from 'react';
import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { ProductCard } from '@/components/dmx-ds/molecules/ProductCard/ProductCard';
import { QUIZ, quizResult } from '@/data/dmx-ds/coreflow/evaluate';
import type { CoreProduct } from '@/data/dmx-ds/coreflow';

interface CoreQuizProps {
  title?: string;
  /** Có thì hiện nút X ẩn khối (listing) */
  onClose?: () => void;
  /** "So sánh 3 model" — nhận 3 SP kết quả */
  onCompare?: (products: CoreProduct[]) => void;
  onOpenProduct?: (p: CoreProduct) => void;
  /** Bước mở sẵn (biến thể tĩnh ở docs): -1 giới thiệu · 0–4 câu hỏi · 5 kết quả */
  defaultStep?: number;
  /** Câu trả lời sẵn có — cần đủ 5 khi `defaultStep` = 5 */
  defaultAnswers?: string[];
}

/**
 * Khối "Tư vấn nhanh" tivi — viết lại TSX từ `dmx/DMXQuiz.dc.html` (DMX-AI-UI, 2026-10-27). Nằm trong listing / tìm kiếm.
 * Giới thiệu → 5 câu chọn nhanh (thanh tiến độ, Bỏ qua) → 3 model hợp nhất (chấm điểm tấm nền · tần số quét · cỡ · đánh giá, cùng công thức
 * prototype) + nút so sánh. Nội dung mới mờ dần vào khi đổi bước (QC 2026-10-18); tắt khi người dùng giảm chuyển động.
 */
export function CoreQuiz({ title = 'Không biết chọn TV nào?', onClose, onCompare, onOpenProduct, defaultStep = -1, defaultAnswers = [] }: CoreQuizProps) {
  const [step, setStep] = useState(defaultStep);
  const [answers, setAnswers] = useState<string[]>(defaultAnswers);
  const q = QUIZ[step];
  const results = step === 5 ? quizResult(answers) : [];
  const reset = () => {
    setStep(-1);
    setAnswers([]);
  };

  return (
    <div data-id="quiz-block" className="relative rounded-2xl bg-brand-subtle p-lg text-text-primary">
      <div key={step} className="motion-safe:animate-v2-rise">
        {step === -1 && (
          <div className="flex items-stretch gap-md">
            <div className="min-w-0 flex-1">
              <div className="text-xs font-semibold text-link uppercase">Tư vấn nhanh</div>
              <div className="mt-0.5 text-lg font-semibold">{title}</div>
              <div className="mt-0.5 text-sm text-cf-ink-2">Trả lời 5 câu — gợi ý 3 model phù hợp với phòng và ngân sách bạn. Luôn tuỳ chọn, bỏ qua được.</div>
            </div>
            {/* QC 2026-10-18: X và "Bắt đầu ngay" chung 1 cột bên phải — X trên, nút dưới */}
            <div data-id="quiz-intro-actions" className="-mt-md -mr-md flex flex-none flex-col items-end justify-between gap-xs">
              {onClose && (
                <button
                  type="button"
                  data-id="quiz-close"
                  onClick={onClose}
                  aria-label="Ẩn tư vấn nhanh"
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full text-cf-ink-2 hover:bg-action/10"
                >
                  <CloseIcon className="size-5" />
                </button>
              )}
              <span className="mt-auto mr-md">
                <Button size="sm" shape="scaled" dataId="quiz-start" onClick={() => setStep(0)}>
                  Bắt đầu ngay!
                </Button>
              </span>
            </div>
          </div>
        )}

        {q && (
          <>
            <div className="flex items-center justify-between gap-sm">
              <span className="text-xs font-semibold text-link">Câu {step + 1}/5</span>
              <button type="button" data-id="quiz-skip" onClick={reset} className="h-11 cursor-pointer px-sm text-sm text-cf-ink-2">
                Bỏ qua
              </button>
            </div>
            <div role="progressbar" aria-valuemin={0} aria-valuemax={5} aria-valuenow={step + 1} className="h-1 overflow-hidden rounded-full bg-bg-surface">
              <div className="h-full rounded-full bg-action transition-[width] duration-300 ease-zen" style={{ width: `${((step + 1) / 5) * 100}%` }} />
            </div>
            <div className="my-md text-lg font-semibold">{q.q}</div>
            <div className="flex flex-wrap gap-sm">
              {q.opts.map((label) => (
                <Button
                  key={label}
                  variant="neutral"
                  shape="scaled"
                  dataId={`quiz-option-${step}-${label}`}
                  onClick={() => {
                    setAnswers([...answers, label]);
                    setStep(step + 1);
                  }}
                >
                  {label}
                </Button>
              ))}
            </div>
          </>
        )}

        {step === 5 && (
          <>
            <div className="mb-sm flex items-center justify-between gap-sm">
              <div className="text-lg font-semibold">3 model phù hợp bạn</div>
              <button type="button" data-id="quiz-reset" onClick={reset} className="h-11 cursor-pointer px-sm text-sm text-link">
                Làm lại
              </button>
            </div>
            <div data-id="quiz-results" className="flex flex-col rounded-xl bg-bg-surface px-md">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} variant="mini" onOpen={() => onOpenProduct?.(p)} />
              ))}
            </div>
            <div className="mt-md flex flex-col">
              <Button variant="outline" size="lg" shape="scaled" dataId="quiz-compare" onClick={() => onCompare?.(results)}>
                So sánh 3 model
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
