import { FlowLoading } from '@/components/workspace/organisms/FlowLoading/FlowLoading';

/** Đổi LUỒNG (/flow/A → /flow/B…) — layout [flow] (cột Thông tin luồng) dựng lại nên vẽ cả khung cột phải */
export default function Loading() {
  return <FlowLoading withInfo />;
}
