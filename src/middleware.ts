// Lớp mật khẩu chung cho bản deploy (2026-12-11, user yêu cầu) — 1 mật khẩu cho mọi người, KHÔNG phải tài khoản / phân quyền.
// Chỉ bật khi có biến môi trường SITE_PASSWORD (đặt trên Vercel). Local `npm run dev` không có biến → không hỏi mật khẩu.
// Nhập đúng → cookie lưu bản băm SHA-256 của mật khẩu, nhớ 30 ngày. Đổi mật khẩu trên Vercel = mọi phiên cũ phải nhập lại.
import { NextResponse, type NextRequest } from 'next/server';

const COOKIE = 'site-auth';
const LOGIN_PATH = '/__login';

async function hash(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('thu-cu-doi-moi:' + text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Chỉ nhận đường dẫn nội bộ cho tham số quay lại — chặn chuyển hướng ra site ngoài
const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/');

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string);

// Trang đăng nhập dựng sẵn trong middleware (chưa nạp CSS của app) — dùng màu hệ thống của trình duyệt, không hardcode mã màu
function loginPage(next: string, wrong: boolean) {
  const html = `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex"><title>Đăng nhập · Thu cũ đổi mới</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:16px;font-family:Inter,system-ui,sans-serif;background:Canvas;color:CanvasText}
form{width:100%;max-width:360px;display:flex;flex-direction:column;gap:12px}
h1{margin:0;font-size:20px;line-height:28px;font-weight:600}p{margin:0;font-size:14px;line-height:20px;color:GrayText}
input{height:44px;padding:0 12px;border:1px solid GrayText;border-radius:8px;font:inherit;font-size:16px;background:Canvas;color:CanvasText}
button{height:44px;border:0;border-radius:8px;font:inherit;font-size:16px;font-weight:600;background:Highlight;color:HighlightText;cursor:pointer}
.err{color:CanvasText;font-weight:600}
</style></head><body>
<form method="post" action="${LOGIN_PATH}">
<h1>Thu cũ đổi mới</h1><p>Nhập mật khẩu để xem workspace dự án.</p>
${wrong ? '<p class="err" role="alert">Mật khẩu chưa đúng, thử lại.</p>' : ''}
<input type="password" name="password" aria-label="Mật khẩu" placeholder="Mật khẩu" autocomplete="current-password" required autofocus>
<input type="hidden" name="next" value="${esc(next)}">
<button type="submit">Vào xem</button>
</form></body></html>`;
  return new NextResponse(html, { status: 401, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export async function middleware(req: NextRequest) {
  const password = process.env.SITE_PASSWORD;
  if (!password) return NextResponse.next();
  const expected = await hash(password);
  const { pathname, search } = req.nextUrl;

  if (pathname === LOGIN_PATH && req.method === 'POST') {
    const form = await req.formData();
    const next = safeNext(form.get('next'));
    if ((await hash(String(form.get('password') ?? ''))) !== expected) return loginPage(next, true);
    const res = NextResponse.redirect(new URL(next, req.url), 303);
    res.cookies.set(COOKIE, expected, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
    return res;
  }

  if (req.cookies.get(COOKIE)?.value === expected) return NextResponse.next();
  return loginPage(pathname === LOGIN_PATH ? '/' : pathname + search, false);
}

export const config = {
  // Mọi đường dẫn trừ file tĩnh đã băm tên của Next (không lộ nội dung dự án)
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
