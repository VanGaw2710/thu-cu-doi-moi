import { Card } from '@/components/zen/molecules/Card/Card';
import { TextField } from '@/components/zen/molecules/Input/Input';
import { Button } from '@/components/zen/atoms/Button/Button';
import { ZenLogo } from '@/components/zen/atoms/ZenLogo/ZenLogo';
import { IconLock01Line } from '@/components/zen/atoms/Icon/icons';

// Trang nhập mật khẩu chung (src/middleware.ts rewrite vào đây khi chưa có cookie). Form POST về /__login — middleware kiểm.
const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/');

export default async function SiteLoginPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const next = safeNext(sp.next);
  const wrong = sp.e === '1';
  return (
    <main data-id="login" className="flex min-h-dvh items-center justify-center bg-ws-canvas p-4">
      <Card appearance="shadow" dataId="login-card" className="w-full max-w-sm gap-6">
        <div data-id="login-head" className="flex flex-col gap-3">
          <ZenLogo variant="full" size={28} dataId="login-logo" />
          <div className="flex flex-col gap-1">
            <h1 data-id="login-title" className="text-heading-4 font-bold text-content-neutral-strongest">Thu cũ đổi mới</h1>
            <p data-id="login-desc" className="text-body-base text-content-neutral-light">Nhập mật khẩu để xem workspace dự án.</p>
          </div>
        </div>
        <form data-id="login-form" method="post" action="/__login" className="flex flex-col gap-4">
          <TextField
            dataId="login-password"
            id="login-password"
            type="password"
            name="password"
            label="Mật khẩu"
            placeholder="Nhập mật khẩu"
            size="lg"
            leadingIcon={IconLock01Line}
            autoComplete="current-password"
            required
            autoFocus
            error={wrong ? 'Mật khẩu chưa đúng, thử lại.' : undefined}
          />
          <input type="hidden" name="next" value={next} />
          <Button dataId="login-submit" type="submit" level="primary" size="lg" block>
            Vào xem
          </Button>
        </form>
      </Card>
    </main>
  );
}
