import { Button } from '@/components/dmx-ds/atoms/Button/Button';
import { Logo } from '@/components/dmx-ds/atoms/Logo/Logo';

interface SiteGateFormProps {
  /** Trang cần mở sau khi nhập đúng */
  next: string;
  /** Lần nhập trước sai */
  error: boolean;
}

/** Lớp mật khẩu của trang docs DS (2026-10-29, chép SiteGateForm của DMX-AI-UI). Form POST thẳng /api/login — chạy không cần JS; script nhỏ chỉ chép #hash để quay lại đúng mục. */
export function SiteGateForm({ next, error }: SiteGateFormProps) {
  return (
    <main data-id="site-gate" className="flex min-h-screen items-center justify-center bg-bg-page p-lg">
      <form
        data-id="site-gate-form"
        id="site-gate-form"
        method="post"
        action="/api/login"
        className="flex w-full max-w-90 flex-col overflow-hidden rounded-lg border border-border-light bg-bg-surface shadow-card"
      >
        <div data-id="site-gate-header" className="flex justify-center bg-header px-lg py-xl">
          <Logo className="h-8" />
        </div>
        <div className="flex flex-col gap-md p-xl">
          <h1 data-id="site-gate-title" className="text-base font-bold text-text-primary">
            Nhập mật khẩu để xem Design System
          </h1>
          <input type="hidden" name="next" value={next} />
          <input type="hidden" name="hash" id="site-gate-hash" defaultValue="" />
          <label data-id="site-gate-label" htmlFor="site-gate-password" className="text-sm text-text-secondary">
            Mật khẩu
          </label>
          <input
            data-id="site-gate-password"
            id="site-gate-password"
            name="password"
            type="password"
            required
            autoFocus
            autoComplete="current-password"
            aria-invalid={error || undefined}
            aria-describedby={error ? 'site-gate-error' : undefined}
            className={`h-control-md rounded-lg border bg-bg-surface px-lg text-base text-text-primary ${error ? 'border-price' : 'border-border-light'}`}
          />
          {error && (
            <p data-id="site-gate-error" id="site-gate-error" role="alert" className="text-sm text-price">
              Mật khẩu chưa đúng, vui lòng thử lại.
            </p>
          )}
          <Button dataId="site-gate-submit" type="submit" size="lg" shape="scaled">
            Vào xem
          </Button>
        </div>
        {/* Chép #hash lúc bấm gửi (không chép lúc tải: hydrate trả input về giá trị rỗng) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.getElementById('site-gate-form').addEventListener('submit',function(){document.getElementById('site-gate-hash').value=location.hash})",
          }}
        />
      </form>
    </main>
  );
}
