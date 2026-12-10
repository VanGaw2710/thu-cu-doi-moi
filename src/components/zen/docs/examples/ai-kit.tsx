'use client';

import { useState } from 'react';
import { AIInsightCard, AIThinkingSteps } from '@/components/zen/organisms/AIKit/AIKit';
import { Button } from '@/components/zen/atoms/Button/Button';
import { InlineMessage } from '@/components/zen/molecules/InlineMessage/InlineMessage';

/* DỰNG — nội dung mock */
export function Demo() {
  const [state, setState] = useState<'idle' | 'loading' | 'applied' | 'dismissed'>('idle');
  if (state === 'dismissed')
    return (
      <Button level="secondary" size="sm" onClick={() => setState('idle')} dataId="ai-demo-restore">
        Hiện lại gợi ý
      </Button>
    );
  return (
    <div className="w-full max-w-sm">
      <AIInsightCard
        impactTag={state === 'applied' ? 'Đã áp dụng' : 'Tiết kiệm ~120.000đ/tháng'}
        impactTone={state === 'applied' ? 'accent' : 'positive'}
        title="Dời giờ chạy máy giặt sang 11:00–14:00"
        description="Khung giờ tấm pin phát nhiều nhất trong ngày."
        reasoning="3 tuần gần đây bạn giặt lúc 20:00, khi điện lấy từ lưới. Từ 11:00–14:00 hệ thống thường dư khoảng 2,1 kWh."
        primaryAction={state === 'applied' ? undefined : { label: 'Áp dụng', loading: state === 'loading', onClick: () => { setState('loading'); setTimeout(() => setState('applied'), 900); } }}
        secondaryAction={{ label: 'Để tôi chỉnh giờ', onClick: () => {} }}
        onDismiss={() => setState('dismissed')}
        dataId="ai-demo"
      />
    </div>
  );
}

const STEPS = [
  { id: 'read', label: 'Đọc ảnh', detail: 'Ảnh rõ, đủ sáng' },
  { id: 'detect', label: 'Tìm vùng lá bị bệnh', detail: 'Thấy 2 vùng đốm nâu' },
  { id: 'match', label: 'Đối chiếu 48 loại bệnh phổ biến', detail: 'Gần nhất: đạo ôn lá (độ tin cậy 87%)' },
  { id: 'advise', label: 'Soạn gợi ý xử lý', detail: 'Ưu tiên biện pháp ít hoá chất' },
];

export function Steps() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <AIThinkingSteps
        key={run}
        steps={STEPS}
        autoPlay
        intervalMs={700}
        onComplete={() => setDone(true)}
        dataId="ai-steps-demo"
      />
      {done && (
        <div className="animate-slide-up">
          <InlineMessage tone="positive" title="Phân tích xong" dataId="ai-steps-done">
            Kết quả chỉ để tham khảo — hỏi cán bộ khuyến nông khi cần.
          </InlineMessage>
        </div>
      )}
      <Button level="secondary" size="sm" className="self-start" onClick={() => { setDone(false); setRun((r) => r + 1); }} dataId="ai-steps-replay">
        Chạy lại
      </Button>
    </div>
  );
}
