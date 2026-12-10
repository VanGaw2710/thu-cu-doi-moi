'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { FormField } from '@/components/dmx-ds/molecules/FormField/FormField';
import { OtpInput } from '@/components/dmx-ds/molecules/OtpInput/OtpInput';
import { OtpResend } from '@/components/dmx-ds/molecules/OtpResend/OtpResend';
import { LoginForm, type LoginStep } from '@/components/dmx-ds/organisms/LoginForm/LoginForm';
import { LOGIN_WHY, OTP_DEMO_CODE, OTP_MAX_WRONG, OTP_RESEND_SECONDS, otpWrongMessage, phoneError } from '@/data/dmx-ds/coreflow/auth';

const noop = () => {};
const PHONE = '0912345678';

/** Luồng đầy đủ bấm thử được (mục "Xem tương tác") — DỰNG: mã đúng 123456. Không có bước tạo tài khoản (PO 30/11) */
function LoginFlowDemo() {
  const [step, setStep] = useState<LoginStep>('phone');
  const [phone, setPhone] = useState('');
  const [pErr, setPErr] = useState('');
  const [otp, setOtp] = useState('');
  const [wrong, setWrong] = useState(0);
  const [left, setLeft] = useState(0);
  const [remember, setRemember] = useState(true);
  const [done, setDone] = useState('');
  const t = useRef<ReturnType<typeof setInterval>>(undefined);
  useEffect(() => () => clearInterval(t.current), []);
  const count = () => {
    clearInterval(t.current);
    setLeft(OTP_RESEND_SECONDS);
    t.current = setInterval(() => setLeft((s) => (s <= 1 ? (clearInterval(t.current), 0) : s - 1)), 1000);
  };
  if (done) return <p className="rounded-lg bg-bg-surface p-md text-center text-sm text-text-primary">{done} <button className="ml-xs cursor-pointer font-semibold text-link" onClick={() => { setDone(''); setStep('phone'); setPhone(''); setOtp(''); }}>Làm lại</button></p>;
  return (
    <div className="flex flex-col gap-sm">
      <LoginForm
        step={step}
        brandName="Điện Máy Xanh"
        phone={phone}
        onPhoneChange={(v) => { setPhone(v); setPErr(''); }}
        phoneError={pErr}
        onSubmitPhone={() => { const e = phoneError(phone); setPErr(e); if (!e) { setStep('otp'); setOtp(''); setWrong(0); count(); } }}
        otp={otp}
        onOtpChange={setOtp}
        otpError={wrong ? otpWrongMessage(wrong) : ''}
        otpLocked={wrong >= OTP_MAX_WRONG}
        onSubmitOtp={(v) => { if (v !== OTP_DEMO_CODE) { setWrong((w) => w + 1); setOtp(''); return; } clearInterval(t.current); setDone('Đã đăng nhập — về trang đích (callback) hoặc Trang chủ.'); }}
        seconds={left}
        onResend={() => { setWrong(0); setOtp(''); count(); }}
        onChangePhone={() => { clearInterval(t.current); setStep('phone'); }}
        remember={remember}
        onRememberChange={setRemember}
      />
      <p className="text-center text-xs text-text-secondary">Demo: mã đúng {OTP_DEMO_CODE}</p>
    </div>
  );
}

function FieldDemo({ kind, init, error, label }: { kind: 'phone' | 'name'; init: string; error?: string; label?: string }) {
  const [v, setV] = useState(init);
  return <FormField kind={kind} value={v} onChange={setV} error={error} label={label} hint={kind === 'phone' && !label ? 'Mã xác thực 6 số sẽ gửi qua SMS tới số này.' : undefined} dataId={kind === 'phone' ? 'login-phone-field' : 'checkout-name'} />;
}
function OtpDemo({ init, error, disabled }: { init: string; error?: string; disabled?: boolean }) {
  const [v, setV] = useState(init);
  return <OtpInput value={v} onChange={setV} error={error} disabled={disabled} dataId="login-otp-input" />;
}

function Static({ step, ...o }: { step: LoginStep } & Partial<Parameters<typeof LoginForm>[0]>) {
  return (
    <LoginForm
      step={step} brandName="Điện Máy Xanh" phone={PHONE} onPhoneChange={noop} onSubmitPhone={noop}
      otp="" onOtpChange={noop} onSubmitOtp={noop} seconds={45} onResend={noop} onChangePhone={noop} remember onRememberChange={noop}
      {...o}
    />
  );
}

const Box = ({ children }: { children: ReactNode }) => <div className="w-full rounded-lg bg-bg-surface p-md">{children}</div>;

/** Demo component Đăng nhập (2026-11-30) — 1 hàm cho mọi mục của `patterns-auth.ts`, chọn theo tên + id mục */
export function DocsAuthDemo({ name, section }: { name: string; section: string }): ReactNode {
  switch (name) {
    case 'LoginForm':
      return ({
        interactive: <LoginFlowDemo />,
        phone: <Static step="phone" phone="" />,
        'phone-why': <Static step="phone" phone="" why={LOGIN_WHY.vip} />,
        'phone-error': <Static step="phone" phone="091234" phoneError={phoneError('091234')} />,
        otp: <Static step="otp" otp="12" />,
        'otp-alive': <Static step="otp" sentAt="14:02" seconds={0} />,
        'otp-error': <Static step="otp" otpError={otpWrongMessage(1)} />,
        'otp-locked': <Static step="otp" otpLocked otpError={otpWrongMessage(OTP_MAX_WRONG)} />,
        'otp-resend': <Static step="otp" seconds={0} />,
      } as Record<string, ReactNode>)[section];
    case 'FormField':
      return <Box>{({ phone: <FieldDemo kind="phone" init="" />, filled: <FieldDemo kind="phone" init={PHONE} />, error: <FieldDemo kind="phone" init="091234" error={phoneError('091234')} />, label: <FieldDemo kind="name" init="" label="Họ và tên" /> } as Record<string, ReactNode>)[section]}</Box>;
    case 'OtpInput':
      return <Box>{({ empty: <OtpDemo init="" />, typing: <OtpDemo init="123" />, error: <OtpDemo init="" error={otpWrongMessage(1)} />, disabled: <OtpDemo init="" disabled /> } as Record<string, ReactNode>)[section]}</Box>;
    case 'OtpResend':
      return <Box><OtpResend seconds={section === 'counting' ? 45 : 0} onResend={noop} dataId="login-otp-resend" /></Box>;
    default:
      return null;
  }
}
