// Lớp mật khẩu chung cho bản deploy (2026-12-11, user yêu cầu) — 1 mật khẩu cho mọi người, KHÔNG phải tài khoản / phân quyền.
// Chỉ bật khi có biến môi trường SITE_PASSWORD (đặt trên Vercel). Local `npm run dev` không có biến → không hỏi mật khẩu.
// Nhập đúng → cookie lưu bản băm SHA-256 của mật khẩu, nhớ 30 ngày. Đổi mật khẩu trên Vercel = mọi phiên cũ phải nhập lại.
// Nhiều mật khẩu (2026-12-12, user yêu cầu): SITE_PASSWORD ghi cách nhau dấu phẩy, vd `MK1,MK2` — khớp 1 trong số đó là vào.
// Bỏ 1 mật khẩu khỏi danh sách = chỉ phiên đăng nhập bằng mật khẩu đó phải nhập lại.
import { NextResponse, type NextRequest } from 'next/server';

const COOKIE = 'site-auth';
const LOGIN_PATH = '/__login';
const LOGIN_PAGE = '/site-login';

async function hash(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('thu-cu-doi-moi:' + text));
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('');
}

// Chỉ nhận đường dẫn nội bộ cho tham số quay lại — chặn chuyển hướng ra site ngoài
const safeNext = (v: unknown) => (typeof v === 'string' && v.startsWith('/') && !v.startsWith('//') ? v : '/');

// Trang đăng nhập = route Next thật `src/app/(login)/site-login` dựng bằng ZEN Kaiz (2026-12-11 — trước: HTML thô trong file này).
// Rewrite giữ nguyên URL trên thanh địa chỉ; file CSS/JS của trang nằm ở /_next/static nên không bị chặn.
function loginPage(req: NextRequest, next: string, wrong: boolean) {
  const url = new URL(LOGIN_PAGE, req.url);
  url.search = '';
  url.searchParams.set('next', next);
  if (wrong) url.searchParams.set('e', '1');
  const res = NextResponse.rewrite(url);
  res.headers.set('cache-control', 'no-store');
  res.headers.set('x-robots-tag', 'noindex');
  return res;
}

export async function middleware(req: NextRequest) {
  const passwords = (process.env.SITE_PASSWORD ?? '').split(',').map((p) => p.trim()).filter(Boolean);
  if (!passwords.length) return NextResponse.next();
  const accepted = await Promise.all(passwords.map(hash));
  const { pathname, search } = req.nextUrl;

  if (pathname === LOGIN_PATH && req.method === 'POST') {
    const form = await req.formData();
    const next = safeNext(form.get('next'));
    // Sai → về GET /__login?e=1 (trang Next không nhận POST)
    const given = await hash(String(form.get('password') ?? ''));
    if (!accepted.includes(given)) {
      const back = new URL(LOGIN_PATH, req.url);
      back.searchParams.set('next', next);
      back.searchParams.set('e', '1');
      return NextResponse.redirect(back, 303);
    }
    const res = NextResponse.redirect(new URL(next, req.url), 303);
    res.cookies.set(COOKIE, given, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 * 30 });
    return res;
  }

  if (accepted.includes(req.cookies.get(COOKIE)?.value ?? '')) return NextResponse.next();
  if (pathname === LOGIN_PATH) {
    const q = req.nextUrl.searchParams;
    return loginPage(req, safeNext(q.get('next')), q.get('e') === '1');
  }
  return loginPage(req, pathname + search, false);
}

export const config = {
  // Mọi đường dẫn trừ file tĩnh đã băm tên của Next (không lộ nội dung dự án)
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
